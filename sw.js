/* Service worker mínimo. Existe por dos razones:
   1. sin él el navegador no ofrece instalar la app, y sin instalarla TikTok no la enseña al compartir;
   2. de paso da modo sin conexión.
   Estrategia: red primero y caché de reserva. Al revés (caché primero) se quedaría servida una versión
   vieja de app.js después de cada despliegue. */
const CACHE='guardias-v7';
/* Absolutas y contra el ámbito del registro. En GitHub Pages la app no cuelga de la raíz sino de
   /app-organizador-MIR/, y una ruta relativa suelta no siempre cae donde uno cree. */
const RAIZ=new URL('./',self.registration?self.registration.scope:self.location.href);
const INDEX=new URL('index.html',RAIZ).href;
/* las dos figuras del sueño (claro y oscuro) también: se abren dentro de la app y tienen que ir sin red */
const BASE=['index.html','app.js','styles.css','icon.svg','manifest.json','version.json','fig/sueno.html','fig/sueno-light.html','fig/conductor.html','fig/conductor.js','fig/estacion.js','fig/calendario.js','fig/carretera.js','fig/carretera.html','fig/iconos.js','fig/ejercicios.js','data/recetario.json']
  .map(function(f){return new URL(f,RAIZ).href;});

self.addEventListener('install',function(e){
  self.skipWaiting();
  /* uno a uno y cada cual con su red de seguridad: addAll es atómico, así que un solo archivo que
     falle (o que el servidor no sirva el directorio) dejaba la caché ENTERA vacía, y con la caché
     vacía la reserva sin conexión no tenía nada que servir. */
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(BASE.map(function(u){return c.add(u).catch(function(){});}));
  }).catch(function(){}));
});

self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){return k===CACHE?null:caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});

self.addEventListener('fetch',function(e){
  const req=e.request;
  if(req.method!=='GET')return;
  let url;
  try{url=new URL(req.url);}catch(err){return;}
  if(url.origin!==location.origin)return;   /* nada de tocar peticiones a otros sitios */
  /* vendor/ (el lector de capturas: ~6 MB) es inmutable: caché primero y SIN el límite de 7 s. Con
     «red primero» se bajaría entero en cada uso, y con datos móviles 4 MB no caben en 7 segundos:
     el límite servía la reserva, que la primera vez está vacía, y el lector no arrancaba nunca. */
  if(url.pathname.indexOf('/vendor/')>=0){e.respondWith(cachePrimero(req));return;}
  const navegacion=req.mode==='navigate';
  /* app.js y styles.css CON marca de versión (?v=…, la pone navegacionSellada): lo que hay detrás de
     esa URL no cambia nunca, así que si ya está guardado se sirve AL MOMENTO. Medido con la app
     instalada y app.js tardando 9 s (1,5 MB con mala cobertura): la pantalla se quedaba 7 s en negro
     esperando a la red antes de tirar de la copia, y a veces el usuario la cerraba creyendo que no
     arrancaba. Si la versión nueva aún no está, se espera como mucho 2,5 s; si no llega, arranca con
     la de antes y la nueva se sigue bajando para la próxima vez. */
  if(!navegacion&&/[?&]v=/.test(url.search)&&/\/(app\.js|styles\.css)$/.test(url.pathname)){
    /* también con el reloj de la frontera: en una instalación nueva no hay copia de antes y una red
       que acepta y no contesta dejaba esta respuesta colgada para siempre */
    e.respondWith(conLimite(versionada(req,url),LIMITE_TOTAL,function(){return reservaOSinRed(req,false);}));return;}
  const responder=(navegacion&&!url.search)?navegacionSellada(req,url):desdeLaRed(req,url,navegacion);
  /* El reloj va AQUÍ, en la frontera, y no alrededor de cada fetch. Es la diferencia que importa:
     fetch() resuelve en cuanto llegan las CABECERAS, así que un servidor que contesta «200, es
     HTML» y luego se calla pasaba el filtro y se colgaba después, al leer el cuerpo. Con el límite
     en respondWith() queda cubierto todo lo que hay detrás —leer el cuerpo, buscar en la caché— y
     también lo que se añada mañana. */
  e.respondWith(conLimite(responder,LIMITE_TOTAL,function(){return reservaOSinRed(req,navegacion);}));
});
function versionada(req,url){
  return caches.open(CACHE).then(function(c){
    return c.match(req).then(function(exacta){
      if(exacta)return exacta;
      const red=pedirFresco(req,url).then(function(res){
        /* guardada la nueva, las versiones anteriores sobran: sin esto cada despliegue dejaba otra
           copia de app.js (1,5 MB) en el móvil para siempre. La entrada sin marca se queda: es la
           que pide la portada guardada cuando no hay red */
        if(res&&res.ok){const copia=res.clone(),sinMarca=res.clone();
          /* y la misma copia bajo la URL SIN marca: es la que pide la portada guardada sin red. Antes
             se quedaba la de la instalación, y ese código viejo borraba al guardar los campos que no
             conocía (las fases de los hábitos, por ejemplo) */
          c.put(url.origin+url.pathname,sinMarca).catch(function(){});
          c.put(req,copia).then(function(){
          return c.keys(req,{ignoreSearch:true}).then(function(ks){return Promise.all(ks.filter(function(k){
            return k.url!==req.url&&/[?&]v=/.test(new URL(k.url).search);}).map(function(k){return c.delete(k);}));});
        }).catch(function(){});}
        return res;});
      /* la de antes (sin mirar la marca) como reserva, pero solo si la red tarda o falla */
      /* si sale la de antes, el código lo sabe: así la app avisa de «hay una versión nueva» aunque
         version.json ya diga la nueva (antes nunca avisaba en este caso) */
      const antes=function(){return c.match(req,{ignoreSearch:true}).then(function(v){
        if(!v||!/\.js$/.test(url.pathname))return v;
        return v.text().then(function(t){return new Response(t+'\n;self.__codigoViejo=true;\n',
          {status:v.status,statusText:v.statusText,headers:v.headers});});});};
      return conLimite(red.then(function(res){return res.ok?res:antes().then(function(v){return v||res;});}),2500,
        function(){return antes().then(function(v){return v||red;});});});
  }).catch(function(){return fetch(req);});}
function desdeLaRed(req,url,navegacion){
  /* «red primero» NO se cumple con un fetch() a secas: por encima del service worker está la caché
     HTTP del navegador, y GitHub Pages sirve con Cache-Control: max-age=600. Medido: tras desplegar
     una versión nueva y reabrir la app, llegaban CERO peticiones al servidor y se seguía viendo la
     versión vieja. Con no-store la petición sale de verdad a la red. */
  return pedirFresco(req,url).then(function(res){
    /* Un 404 o un 500 NO son una respuesta válida para app.js: si el servidor está a medio
       desplegar, el navegador se traga el error, la página se queda con la cabecera pintada y nada
       más, y parece que la app «se ha quedado pillada». Teniendo copia buena, servir el error es lo
       peor que se puede hacer. */
    if(!res.ok)return reserva(req,navegacion).then(function(r){return r||res;});
    /* no se guarda la navegación de un «compartir»: su URL lleva la receta en la query, así que
       cada vídeo compartido dejaría una copia distinta engordando la caché para siempre */
    if(!(navegacion&&url.search)){
      guardaCopia(req,res);
    }
    return res;
  }).catch(function(){return reservaOSinRed(req,navegacion);});}
function guardaCopia(req,res){
  const copia=res.clone();
  caches.open(CACHE).then(function(c){return c.put(req,copia);}).catch(function(){});}
function reservaOSinRed(req,navegacion){
  return reserva(req,navegacion).then(function(r){return r||respuestaSinRed();});}
function reserva(req,navegacion){
  /* La mejor respuesta guardada para esta petición, o null si no hay ninguna. Antes esto estaba
     escrito tres veces con tres respuestas distintas para el mismo caso; ahora la decisión vive en
     un sitio. Compartir desde TikTok entra por index.html?title=…&text=…&url=…, que como URL no
     está en la caché: por eso una navegación cae a la portada guardada y la propia página se
     encarga de leer la query. */
  return caches.match(req,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    /* una figura de fig/ va dentro de un marco de la app: la portada ahí metería la app dentro de sí misma */
    return navegacion&&!/\/fig\//.test(new URL(req.url).pathname)?caches.match(INDEX):null;
  }).catch(function(){return null;});}

/* Una promesa que NUNCA se resuelve cuelga respondWith() para siempre y el usuario se queda
   mirando una pantalla en blanco, sin error y sin nada que tocar. No hace falta estar sin cobertura:
   basta una wifi que acepta la conexión y luego no contesta —la del hospital, un portal cautivo, o
   GitHub Pages a mitad de despliegue—. Un fetch así no falla: se queda ahí. Por eso todo lo que
   entra en respondWith() lleva reloj y una alternativa. */
function conLimite(promesa,ms,alternativa){
  return new Promise(function(res){
    let listo=false;
    const dar=function(v){if(listo)return;listo=true;clearTimeout(t);res(v);};
    const alt=function(){dar(typeof alternativa==='function'?alternativa():alternativa);};
    const t=setTimeout(alt,ms);
    promesa.then(dar,alt);
  });}
const LIMITE_SELLO=1500;    /* la marca de versión es un adorno: si tarda, se sigue sin ella */
const LIMITE_TOTAL=7000;    /* tope de TODA la respuesta. index.html espera algo más que esto antes
                               de sacar su pantalla de rescate: si se toca uno, hay que tocar el otro */
const VERSION_URL=new URL('version.json',RAIZ).href;
function leerSello(){
  /* la marca del despliegue. Se pide sin caché y es un archivo de dos líneas. Con reloj: sin marca
     se sirve el HTML tal cual —lo peor que pasa es que tardes un rato en ver la versión nueva—,
     que es infinitamente mejor que no abrir la app. */
  return conLimite(
    fetch(VERSION_URL,{cache:'no-store'}).then(function(r){
      return r.ok?r.json():null;}).then(function(d){
      return (d&&d.v)?String(d.v).replace(/[^0-9A-Za-z-]/g,''):'';}),
    LIMITE_SELLO,'');}
function navegacionSellada(req,url){
  /* EL problema de verdad para que se actualice una app instalada: la caché EN MEMORIA del
     navegador sirve app.js y styles.css sin pasar siquiera por el service worker, así que da igual
     lo que haga aquí y da igual cómo recargues: con Cache-Control: max-age=600 te comes hasta diez
     minutos de código viejo, y si la página lleva rato abierta, lo que sea. Lo único que la vence
     es que la URL cambie, así que el propio service worker le pega la marca de la versión al
     enlace de app.js y styles.css antes de entregar el HTML. Cuando despliego, la marca cambia,
     la URL cambia y no hay caché que valga. */
  /* solo leerSello lleva reloj propio: si la marca tarda pero el HTML ya está, servir el HTML sin
     marca es mucho mejor que esperar. Del resto se encarga el límite de la frontera. */
  return Promise.all([pedirFresco(req,url),leerSello()]).then(function(r){
    const res=r[0],sello=r[1];
    if(!res.ok)return reservaOSinRed(req,true);   /* 404/500: mejor la portada guardada que un error */
    guardaCopia(req,res);   /* la portada de ahora (sin marca) para abrir sin red */
    if(!sello)return res;
    const ct=res.headers.get('content-type')||'';
    if(!/text\/html/i.test(ct))return res;
    return res.text().then(function(html){
      const sellado=html.replace(/(src|href)="(\.\/)?(app\.js|styles\.css)"/g,
        function(_,attr,punto,archivo){return attr+'="'+(punto||'')+archivo+'?v='+sello+'"';});
      const h=new Headers(res.headers);h.set('cache-control','no-store');
      return new Response(sellado,{status:res.status,statusText:res.statusText,headers:h});});
  }).catch(function(){
    /* sin red: la portada guardada, que apunta a app.js sin marca — y esa sí está en la caché */
    return reservaOSinRed(req,true);});}
function pedirFresco(req,url){
  /* no se puede reutilizar un Request de navegación cambiándole el modo de caché, así que se pide
     por URL. Si el navegador no admite la opción, se cae al fetch de siempre en vez de romper. */
  try{
    return fetch(url.href,{cache:'no-store',credentials:'same-origin',
      headers:req.headers,redirect:'follow'});
  }catch(err){return fetch(req);}}
function respuestaSinRed(){
  /* devolver undefined desde respondWith() es un error de red en seco: mejor decir qué pasa */
  return new Response(
    '<!doctype html><meta charset="utf-8"><title>Sin conexión</title>'+
    '<body style="font:16px/1.5 system-ui;background:#070b14;color:#e9f2ff;padding:24px">'+
    '<h1 style="font-size:19px">Sin conexión</h1>'+
    '<p>Todavía no tengo una copia guardada de la app. Abre «Guardias» una vez con datos o wifi y '+
    'a partir de ahí funcionará también sin conexión.</p>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
}

function cachePrimero(req){
  return caches.match(req).then(function(hit){
    if(hit)return hit;
    return fetch(req).then(function(res){
      if(res.ok)guardaCopia(req,res);
      return res;});
  }).catch(function(){return fetch(req);});}

/* ===================== AVISOS =====================
   El DESCANSO: la app manda cuántos milisegundos quedan y el service worker avisa al acabar, aunque
   la pantalla esté apagada. Si la app está delante, no avisa (ya vibra ella). Un evento del service
   worker no puede durar para siempre —Chrome lo corta a los ~5 minutos—, así que es para descansos,
   no para programar avisos de dentro de horas (eso va por Google Calendar). */
let _descanso=null;
const _temps={};
/* lo común a todos los avisos: el icono y a dónde lleva tocarlos */
const AVISO_BASE={icon:new URL('icon.svg',RAIZ).href,data:{url:RAIZ.href}};
self.addEventListener('message',function(e){
  const d=e.data||{};
  if(d.tipo==='descanso-cancel'){
    if(_descanso){clearTimeout(_descanso);_descanso=null;}
    e.waitUntil(self.registration.getNotifications({tag:'descanso'})
      .then(function(ns){ns.forEach(function(n){n.close();});}).catch(function(){}));
    return;}
  if(d.tipo==='descanso'){
    if(_descanso){clearTimeout(_descanso);_descanso=null;}
    const ms=Math.max(0,Math.min(290000,+d.ms||0));
    e.waitUntil(new Promise(function(fin){
      _descanso=setTimeout(function(){_descanso=null;
        self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
          if(cs.some(function(c){return c.visibilityState==='visible';}))return;
          return self.registration.showNotification(d.titulo||'Descanso terminado',Object.assign({body:d.cuerpo||'',tag:'descanso',
            renotify:true,vibrate:[250,120,250]},AVISO_BASE));
        }).then(fin,fin);},ms);}));
    return;}
  if(d.tipo==='temporizadores'){
    /* los temporizadores de cocina a los que les quedan menos de ~5 min: la lista entera cada vez (sustituye a la anterior) */
    Object.keys(_temps).forEach(function(k){clearTimeout(_temps[k].t);_temps[k].fin();delete _temps[k];});
    (Array.isArray(d.lista)?d.lista:[]).slice(0,12).forEach(function(x){
      if(!x||typeof x.id!=='string')return;
      const ms=Math.max(0,Math.min(290000,+x.ms||0));
      e.waitUntil(new Promise(function(fin){
        _temps[x.id]={fin:fin,t:setTimeout(function(){delete _temps[x.id];
          self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
            if(cs.some(function(c){return c.visibilityState==='visible';}))return;
            return self.registration.showNotification(String(x.titulo||'Temporizador').slice(0,80),Object.assign({body:String(x.cuerpo||'').slice(0,120),tag:x.id,
              renotify:true,vibrate:[250,120,250,120,250]},AVISO_BASE));
          }).then(fin,fin);},ms)};}));});
    return;}
  if(d.tipo==='aviso'){
    e.waitUntil(self.registration.showNotification(d.titulo||'Guardias',Object.assign({body:d.cuerpo||'',tag:d.tag||'aviso'},AVISO_BASE)).catch(function(){}));}
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    for(let i=0;i<cs.length;i++){if('focus' in cs[i])return cs[i].focus();}
    if(self.clients.openWindow)return self.clients.openWindow(RAIZ.href);}));
});
