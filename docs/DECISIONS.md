# Decisiones

Qué se eligió, qué se consideró y se descartó, y por qué. Una entrada por tarea, la más reciente
arriba. Lo lleva la habilidad `tarea-a-fondo`.

## 2026-11-10 · Pulido de toda la app (la cara se queda)

**Elegido** (el usuario, 10/11: «Pulido de toda la app», «la cara se queda», «despliégalo»), tras medir las 13 pantallas a 412×915: (1) Mes: horas y etiquetas de las casillas de 10 a 11,5 px (`.cal.ext .dbox .dline` y el `small` del número); caben y las casillas miden lo mismo (53×92), el Mes sigue en 930 px. (2) Un solo tamaño de título de pantalla, `--t-titulo:19px`, para `.subtit` (Hábitos, Dinero, Estudio, 4:20, Eventos, Notas, Ajustes: antes 17) y `.cstit` (Comer: ya 19); los `h3` sueltos de tarjeta, a 16 como los `h2` (`.card>h3`). (3) Hábitos: «PLANTILLAS» separado de «un toque y empiezas» (`.acap>.mini`). (4) 4:20: casilla «con tabaco» de 16 a 22 px. (5) Hoy: el botón de subtítulo de la cabina (`.cd-sub`, `fig/conductor.js`) con 44 px de alto mínimo (medía 35).
**Descartado:** acortar Hoy (3,3 pantallas), Comer·Casa (3,2) y Comer·Hoy (2,5) y reordenar la portada de Entreno: cambian cosas de sitio y piden maquetas (el usuario eligió solo el pulido). Subir la letra de dentro de los dibujos (cabina, carretera, panel de Entreno: rótulos de 2 a 11 px reales): es rehacer los dibujos, y cada uno tiene ya su texto para lectores de pantalla. Dos alarmas del primer barrido que no lo eran: los 19 «botones de 34 px» de Hoy son la lista `.cd-sr`/`.ct-sr` (solo lectores de pantalla) y los 8,6 px de la barra de abajo son el número del icono del calendario.
**Supuestos:** (a) 19 px (el de Comer) y no 17 como tamaño común: separa mejor el título de los `h2` de tarjeta (16). (b) 11,5 px en el Mes y no el suelo de 13: a 13 «saliente» no cabe en una casilla de 53 px. (c) Dinero, Estudio y Eventos se midieron vacíos.
**Pruebas:** 686 (Hoy → Mes → Hábitos → 4:20 → Comer·Casa). **Cae con X revertido:** con `styles.css` y `fig/conductor.js` de antes caen sus 3 comprobaciones (10 px; título 17 ≠ 19 y hueco 0; casilla 16 y cabina sin mínimo) — comprobado.
**Pruebas viejas cambiadas (por lo decidido):** la 397a esperaba casillas de 16 px en el 4:20; ahora 22.

## 2026-11-03 · La Competencia · T2a Entreno (C7·c y X3)

**Elegido:** (1) Con la tarjeta de Entreno de hoy vacía: «Copiar mi último entreno» (rutina `suelta` con los ejercicios y las series kg × reps de la última sesión con series; entra directo al entreno, confirmas cada serie), «Plan recomendado: <la que sigue en tu orden>» con «Encaja: no tienes guardia hasta el …» (sustituye al «Empezar X igualmente») y «Empezar vacío» (= el «＋ serie» de siempre, que solo cambia de nombre cuando hay algo que copiar). (2) Al terminar una copia, hoja `rutg` «¿Guardar como rutina?» (nombre, tipos de día, «Ahora no» / «Guardar rutina»); guardar quita la marca `suelta`; «Ahora no» borra la rutina suelta y la sesión se queda en el historial con su nombre (`sesiones[].nombre`, nuevo). (3) Tras guardia, saliente o guardia no se propone nada de fuerza. (4) X3: tarjeta «Récords · <ejercicio>» tras la tarjeta de hoy: mejor serie de cada semana (hasta 6), récord en verde, «cambiar ›» recorre los ejercicios con ≥2 semanas de datos.
**Descartado:** guardar la copia como rutina de golpe (sin pregunta); ocultar las rutinas sueltas en todas las listas (se borran al «Ahora no» o al volver a la portada sin sesión); días L-D en la hoja (las rutinas van pegadas a tipos de día, no a días de la semana).
**Supuestos:** (a) «¿Qué días?» = los tipos de día no guardia ni saliente (como el editor de rutinas). (b) «Última sesión» = la más reciente con series, sea de la rutina que sea (no cardio/agua). (c) Si cierras la app a mitad de la copia, la rutina suelta se limpia al volver a la portada. (d) Capturas 412×915 pendientes del verificador.
**Pruebas:** 540-549 (cabeceras 540, 543, 545, 547: `--solo 540 543 545 547`). Con app.js/styles.css de antes caen 540-544 (la 543 rompe en `ses-copiar`; 545-549 ya no se alcanzan) — comprobado, **cae con X revertido**. Viejas pasadas en verde: 77, 82, 203, 205, 207, 209-213, 243, 268, 311, 323, 348-358, 387-391, 461-463 (sin cambios de lo que esperaban); la 18 no corre suelta (necesita la cadena de arranque).

## 2026-11-02 · La Competencia · C4 Mes

**Elegido:** (1) Una sola cuenta de guardias en el Mes: «Guardias de noviembre: 2 hechas · 3 por hacer · 5 en total» (`mesGuardiasLineaHTML`, debajo del carné; hecha = antes de hoy), repetida igual en la hoja del mes (`mesGuardiasCuentaTxt`). Con 0, la misma frase más el motivo («Marca 0 porque tu semana está en modo plantilla y aún no hay guardias con fecha», o «…aún no has puesto guardias con fecha este mes» en modo fecha) y «Poner mis guardias» (lleva a Importar planning). `mesAbono` devuelve además `porHacer` y `total`. El contador doble se quita del carné: su primera cifra pasa de «hechas/cupo» a «CUPO» (el que pide el servicio), así no hay dos cuentas del mismo asunto. (2) «Pegar lo copiado» (`plan-pegar`) arriba de Importar mi planning: lee el portapapeles y abre la vista previa de siempre; si el móvil no deja (o está vacío) avisa y deja la caja de texto, que siempre estuvo abierta, con el cursor. Para C4b: `planningVistaPrevia(texto)` abre la pantalla desde donde estés, pone el texto en la caja y analiza (`planningAnaliza`, que ahora usa también «Analizar»). (3) En las pantallas de Ajustes la cabecera esconde su «‹ atrás» y queda «‹ Ajustes» (`navTras`); el atrás del móvil sigue funcionando. Extra: en claro, la cifra de las pastillas «Urg» y «UMI» (`.r1p`) pasa a #b91c1c y #1d4ed8 (de 3,4:1 y 3,2:1 a ≥4,5:1); el oscuro no cambia; las `.dline` de las casillas no se tocan.
**Descartado:** la cabecera plegada, el pincel a la vista y la puerta de cinco opciones de la maqueta (no estaban entre lo elegido); quitar el carné; dar «Es esto» como nombre nuevo de «Aplicar al planning» (se deja el de siempre).
**Supuestos:** (a) «Hecha» = fecha anterior a hoy (como ya hacía la hoja); hoy cuenta «por hacer». (b) El permiso del portapapeles no se probó en un móvil real: de ahí la caja de reserva. (c) «Poner mis guardias» sale solo con 0 guardias en el mes, no siempre. (d) Los ajustes sin «‹ Ajustes» propio no cambian de cabecera.
**Pruebas:** 490-496. Caen con X revertido: sin el nuevo app.js/styles.css caen 490 (frase y hoja), 491, 495 y 496 (3,4:1) —492-494 piden `plan-pegar` y `planningVistaPrevia`, que no existen—, comprobado.
**Pruebas viejas cambiadas (por lo decidido):** la 277 (carné) esperaba «guardias hechas» en el aria-label del carné; ahora «cupo de N guardias». Probadas y en verde: 5, 5b, 30b, 44, 49, 50, 54, 74, 77, 206, 220, 224, 265, 270, 297, 299, 315, 321, 325, 352, 393, 412, 449g. La 80 cae en solitario (ancho 1280, falta el viewport de 412) también sin mis cambios.

## 2026-11-02 · La Competencia · C1 Letra y calma

**Elegido:** (1) Suelo de letra 13 px (Dinero 14), el de la maqueta, con `tools/suelo-letra.mjs`: reescribe los px sueltos <14 de `styles.css` a `var(--suelo)` (o `max(Npx,var(--suelo))` entre 13 y 14) y los `style="font-size:Npx"` ≤13 de `app.js`; el suelo vive en `--t-13` (`:root{--suelo:var(--t-13)}`) y Dinero lo sube con una regla `body[data-tab="dinero"]{--suelo:14px}`; `small` sin tamaño propio también tiene suelo. Repetible (la segunda vez dice 0 cambios; lo prueba la 474). `small` usa `:where()` para que las excepciones no pisen reglas más específicas. Excepciones fijadas en el script: `.dbox` y su interior, `.carril`, `.ico .num`, impresión (`html.imp-mes`, `@media print`), `.cal.ext`, `.snord`, `.snreloj`, `.manana`. Cambió **710 tamaños** en styles.css y **18** en app.js. (2) Avisos de mantenimiento de Hoy de uno en uno: `avisoCola()` elige un id (modo plantilla, copia, cierra el mes, hábitos, conflicto de entreno, cama, Tu semana pasada, dinero, 4:20) y cada pintor solo sale si es el elegido; «Ahora no» reutiliza `asist-sil` (hoy+14 días). Los P0 no pasan por la cola. (3) Oscuro: `.tm-a` #4ade80 (12:1) y `.tm-gbtn` con fondo de tarjeta y borde #22d3ee, bajo `html.dark`.
**Descartado:** un escalón (10→11, 11→12, 12→13) del acta: manda el suelo de la maqueta; contador «1 de 4» con «Siguiente»; mover las franjas de guardia al suelo.
**Supuestos:** (a) Se pierde la diferencia 12,5/13 dentro de una tarjeta (todo a 13); lo de 13,5 se conserva en no-Dinero. (b) La sugerencia de cama conserva su botón «Aún no» (fija el escalón, no 14 días) y su «Vale, 23:15»; al resolverse deja la cola igual. (c) Las tarjetas de dinero y 4:20 de Hoy salen abiertas, ya que son el único aviso. (d) «Ahora no» sustituye la × de `asistTjHTML` en todas partes (Hoy, Hábitos, 4:20). (e) El modo plantilla solo entra en la cola en Hoy; en Mes sigue como estaba.
**Pruebas:** 470 (suelo en Hoy/Mes/Comer/Dinero), 471 (cola y 14 días), 472 (P0 a la vista), 473 (contraste), 474 (script repetible). Caen con X revertido: sin el nuevo styles.css/app.js caen 470, 471, 472 y 473 (comprobado).
**Pruebas viejas cambiadas (por lo decidido):** «la portada de Ajustes cabe en una pantalla» (tope 1220 → 1320 px: el suelo de 13 px alarga cada fila); 397a (`.mini` pasa de 12 a 13 px); «4:20 en pantalla», «asistente: check-in en Hoy y UNA tarjeta», «las cuentas y sus saldos… frase de dinero en Hoy» y las pruebas 359-363 de La Noche (la cama «Vale» sale en la cola): ahora apartan 14 días los avisos de delante (`asistS().sil`) antes de mirar su tarjeta, porque de uno en uno ya no salen todos a la vez. Además `.lau-cab/.lau-cols` ensanchan columnas (68/62/80 px) para que las cifras de «Compras» quepan a 14 px. Fallan también en la rama base (no son de C1): «Entreno abre con la semana en la lámina», «tocar un día de la lámina» y «la rutina pegada a propósito al saliente» (la cinta de C2 quitó la lámina).

## 2026-11-02 · La Competencia · S1 Sueño de un toque

**Elegido:** (1) Bajo el cartel de La Noche (los 4 modos de Hoy), con «He vuelto» (`store.lloret.vuelta[ayer]`) y «En pie» (`store.manana[hoy].pie`) dados, sale
la fila «Anoche 23:40–7:10 · 7 h 30 · Vale · cambiar · otras noches» (`anocheHTML`/`anocheDatos`, app.js). «Vale» (`anocheVale`) guarda la noche en `suenoReal`
con la misma forma que `snTGuardar` (h, acostar, desp, tramo, kss 0) y `amanece:'pend'`; tras «Vale» salen las 3 caras Roto · Normal · Fresco con «Saltar»
(`amanece` = roto|normal|fresco|no; sin nota ni racha; el KSS queda dentro de «cambiar»; `snTGuardar` y el normalize conservan el campo). Tras guardia
(`salidaDeGuardia`) la fila no sale. (2) Se quita «Te faltan N noches» (`suenoFaltaHTML`, `.snfalta`); «otras noches» abre la vista Sueño (`sn-abrir`).
(3) Víspera: línea `l4` en el cartel «Faltan X h Y en tus 3 últimas noches · cama HH:MM» (cifra de `suenoEstado`, sumando las horas exactas; sin falta o sin noches, solo
«cama HH:MM»; sin rojo) y debajo `snOrdenesHTML` (con su «Avisarme», `sn-avisa3`) sin duplicar lógica. Día de guardia: la línea es la primera orden. (4) Botones de la mañana
sin emoji (En pie, Vestido, He salido, He vuelto, He llegado). Pruebas 450-459 (un bloque); **cae con `app.js` revertido** (la 450 no encuentra `.nanoche [data-a="anoche-vale"]`).
Pruebas viejas cambiadas: 397b (ya no hay `.snfalta`: ahora comprueba la fila «Anoche», «otras noches» y «cambiar»), 397d (abre la hoja con el botón de la noche del Reloj),
360/361/401/402 (texto sin emoji).
**Descartado:** caras dentro de «cambiar» o ninguna; solo la línea de texto sin las tres horas; dejar «Te faltan N noches» (con 2 o más, o como antes); la palabra «Debes» (el usuario pidió «Faltan … en tus 3 últimas noches»).
**Supuestos:** la hora de cama de la fila es la de «He vuelto» (no hay otra marca real de cama), así que sin «He vuelto» no sale la fila (se anota por «otras noches» / hoja); la
duración es la diferencia simple cama→en pie; la fila «Anoche guardada» + caras desaparece al elegir o «Saltar»; las caras no cambian el KSS; en día de guardia la primera orden puede ser «Entra descansado» si no hace falta siesta.
La 397d falla en lunes por sí sola (la semana del informe cambia; ajeno a S1).

## 2026-10-30 · El Cierre · horas de comer que siguen a la guardia (Consejo por delegación)

**Elegido:** `cjeHoraMom` (app.js) lee lo que la app ya sabe: `cjeDia(k)` (guardia / trabajo), `salidaDeGuardia(k)` (el relevo del día
anterior, aunque el saliente no esté marcado), `mananaRegleta(k)` (hora del paso «café») y `finEntrenoDe(k)`. Día de trabajo o de guardia:
desayuno en el café de la mañana (o levantarse + 20 min). Guardia: comida 14:00 y cena 21:00 en el hospital. Saliente: desayuno = relevo + 45 min,
comida 15:00, cena 21:30. Entreno real conocido: post-entreno = fin del entreno + 15 min. Libre: 9:00 / 21:30 / 18:30 / 17:00 como antes.
Prueba 398 (guardia ayer → Comer de ayer → «›» a hoy), que cae al revertir. **Descartado:** guardar las horas en ajustes (ya salen de la
rotación) y una tabla nueva por tipo de día. **Supuestos:** `sup-2026-10-30-comer-reloj2`: la comida de guardia usa `comidasCfg().sinEntreno.de`;
el saliente come a las 15:00 fija; el post-entreno va 15 min después de acabar el entreno; sin plan de la mañana, 9:00.

## 2026-10-29 · Recopilación de webs y apps médicas

**Elegido:** una lista por temas en `docs/webs-medicas.md` (intensivos y ventilación, cardiología, urgencias y
fiebre neutropénica, estudio MIR, guardias y nutrición), con enlace, resumen e informe de cada una. VentLoop y
el visor aórtico quedan «guardados» como enlace + informe. **Descartado:** guardar copia de su código o de sus
textos en el repositorio (son ajenos y sin licencia libre). **Supuestos:** `sup-2026-10-29-webs-medicas`.

## 2026-10-29 · Estudio del visor de la raíz aórtica (artefacto público)

**Elegido:** solo informe (`docs/informe-raiz-aortica-2026-10.md`): qué calcula (SC, z con Devereux, Lang y WASE,
índices, rigidez, crecimiento, umbrales ACC/AHA 2022 y ESC 2024), cómo dibuja (Three.js con shader Fresnel,
eco simulada píxel a píxel, Canvas 2D, PDF con jsPDF) y qué patrones nos sirven. Leído como datos de terceros,
sin copiar código ni textos. **Descartado:** construir nada: no se pidió. **Supuestos:** `sup-2026-10-29-aorta`.

## 2026-10-29 · Estudio del simulador de ventilación VentLoop

**Elegido:** solo informe (`docs/informe-ventilador-2026-10.md`): qué hace VentLoop y cómo calcula
(VC/PC/PSV, Rohrer, 64 unidades con apertura y cierre, pared torácica, Pmus, gases y circulación,
Canvas 2D con paso fijo de 2 ms), y qué aprovechar o cambiar para un simulador nuestro de residente.
Leído de la web pública, sin copiar código ni textos (lo descargado queda fuera del repositorio).
**Descartado:** entrar en la app con cuenta (`vent.nodefield.jp`) y construir nada todavía: falta que el
usuario decida dónde va y qué modos y casos lleva. **Supuestos:** los del registro `sup-2026-10-29-ventilador`.

## 2026-10-27 · Gastar menos tokens por sesión

**Elegido** (visto bueno del usuario): REA deja de cargarse en cada sesión (`.mcp.json` → `tools/rea.mcp.json`;
se usa por terminal con `npx -y rea-agents@6.8.0` o se vuelve a activar para una sesión de ingeniería inversa);
el parte cierra con «Gasto» (tokens estimados, qué decidir antes, con qué juntar) y la revisión de salud solo
corre si `main` cambió; reglas de «Gastar poco» en `CLAUDE.md`. **Descartado:** borrar la lista de tareas (en
esta sesión ya estaba vacía: es de cada sesión) y quitar Google Drive y Claude Docs desde el repositorio (son
conectores de la cuenta: se apagan en claude.ai). **Supuestos:** las cifras de gasto son estimaciones a partir
del estudio de Comer (~150–250 mil por sesión), no mediciones.

## 2026-10-27 · REA instalado para las sesiones futuras

**Elegido** (lo eligió el usuario): REA como servidor siempre conectado (`.mcp.json`, `rea-agents@6.8.0`)
y su skill `reverse-engineer-anything` copiada en `.claude/skills/`. **Descartado:** usarlo solo por terminal
desde `/ingenieria-reversa` (no gastaba nada hasta usarlo). **Supuestos:** activarlo sin que pregunte
(`enabledMcpjsonServers` en `.claude/settings.json`) lo decide el usuario; no se ha tocado.

## 2026-10-27 · Apuntar el sueño desde la radio del conductor

**Elegido:** que toda la pantalla verde de la radio abra la hoja de anotar (antes solo una pastilla de
81×16 px), y que al abrirse la radio la página baje lo justo para que no la tape la barra de abajo.
La pista dice «toca para apuntar» cuando falta la noche. Informe completo: `docs/informe-sueno-2026-10.md`.
**Descartado:** que tocar la radio cerrada abra directamente la hoja (se perderían el café y el
«¿cómo amaneces?» de un toque), y rediseñar dónde vive el sueño en Hoy (es un rediseño: maquetas primero).
**Supuestos:** el fallo al pulsar era el dedo cayendo fuera de la pastilla. La hoja en sí funcionaba
(lo comprobado). También se arregló la prueba 221 de Dinero, que caía en `main` a final de mes por la
fecha (con la nómina ya cobrada, el mes en curso cuenta como cerrado): congela «hoy» al día 15, como la 263.

## 2026-10-11 · Las cuatro decisiones pendientes del informe

**Hábitos que no existían.** Elegido: un hábito «toca» desde que existe, que es el día en que se
creó o el primero que se marcó, si fue antes. Los hábitos de antes de guardar la fecha de creación
recibieron la del día de la migración; por eso manda lo marcado y no se pierde historia.
Descartado: dejarlo como estaba (bajaba el % de «Tu semana» y el «antes» de los experimentos), y
usar solo la fecha de creación (habría borrado historia real).

**Nota pasada a evento.** Elegido: el evento manda. Moverlo desde Eventos mueve su nota y en Google
sale solo el evento. Quitarlo quita también su nota, y la confirmación lo dice antes: «¿Quitar este
evento y su nota de la libreta?». Lo cambió el usuario en el cuestionario: la primera versión dejaba
la nota suelta en su fecha y él esperaba que se borrara. Descartado: dejar la nota suelta, fusionar
nota y evento al convertirla, y dejarlos separados (salían dos veces y en fechas distintas).

**«Cuándo llegas» de las huchas.** Elegido: la hoja, la lista y el Excel usan la cuenta del
asistente (metaHucha), en la que la fecha («para julio») y la lista de casa mandan. Con fecha, la
línea dice «para <mes> · X €/mes». Descartado: mantener la cuenta propia de cada pantalla.

**Aviso de copia.** Elegido: 13 días, que es lo que ya hacía la app. El 7 «una vez a la semana» del
código nunca se usaba, porque normalize guarda 13. Descartado: 7 y 3 días.

## 2026-10-11 · Escáner de códigos de barras

**Elegido:** pedir a Open Food Facts los nombres en español y otros idiomas (manda el español; sin
ninguno, la marca), y enseñar una ficha con el nombre editable antes de guardar. Los ya guardados
como «… sin nombre» pasan a llamarse por su marca al cargar.

**Descartado:**
- Guardar al momento y dejar renombrar después: el fallo era precisamente no ver el nombre.
- Traducir el nombre portugués o inglés: sin red de traducción en el móvil; se prefiere el que
  Open Food Facts ya tiene en español.
- Renombrar «Salmão com legumes» ya guardado: no se sabe su nombre en español sin volver a consultar.

## 2026-10-12 · El banco del sueño con tu guardia

**Elegido:** la figura isométrica (fig/sueno.html, hecha con la skill anatomy) vive dentro de la app
y se abre con «cómo funciona» en Sueño → Guardia. Recibe el plan de la guardia elegida (horas, lo
dormido, los cafés, la siesta que hayas movido) detrás de «#p=», que el navegador nunca manda a
ningún servidor: no sale del móvil. Si la guardia está en marcha, abre en la hora de ahora. Va en una
capa propia, fuera de #main y de la hoja del día, para que un repintado no recargue la figura; «atrás»
y «Cerrar» la quitan sin salir de Guardia. Sigue el tema: claro u oscuro.

**Descartado:**
- Pintarla dentro de la tarjeta del simulador: se rehace en cada render y la figura se recargaría.
- Pasar el plan por «?…»: viajaría en la petición; además el service worker trata esa URL aparte.
- Leer la guardia desde la figura (localStorage compartido): la ataría al formato de los datos de la
  app; con el plan ya calculado por snPlanSim la figura no repite la lógica de turnos.
- La guardia típica fija (la maqueta A): el usuario pidió su guardia real.

## 2026-10-12 · Del banco de pruebas al reloj de arena

**Elegido:** la figura de Sueño → Guardia pasa a ser un reloj de arena de madera y latón
(design/sueno-reloj/). El usuario eligió esta máquina porque el banco «no se entiende» y era
«frío»; la quiere para entender, no para planear. Cada pieza es una parte del modelo:
- la arena es el cansancio: cae al bulbo de la tapa de latón despierto; al dormir el bastidor gira
  y ese bulbo se vacía (más rápido de lo que se llenó);
- una esfera de día y noche tras un horizonte es el reloj interno: el sol asoma de 11:00 a 23:00,
  cuando el término principal del ritmo es positivo, y está en lo más alto a las 17:00;
- el café es un manguito de latón translúcido que tapa parte de la arena (enmascara, no quita);
- la regla de la izquierda, con zonas roja, ámbar y verde, es la alerta.
Mismo modelo que la app; los colores (madera, latón, arena, cielo) son lo que se explica.

**Descartado:** la balanza (lee bien la alerta pero no el sueño como vaciado), el riel con levas
(mejor para planear, y el usuario quiere entender) y el cuadro de mandos (otra vez abstracto).
La esfera no dibuja el bajón de después de comer ni la inercia al despertar: están en la cifra.

## 2026-10-12 · Sin pestaña Guardia: tres órdenes y tu reloj de ahora

**Contexto:** el usuario no usaba la pestaña Guardia ni le encontraba sentido a sus cifras («19 → 26»,
«tuyo → mejor»). El reloj de arena le gustaba, pero «debería tener algo de importancia».

**Elegido:**
- Sueño tiene tres pestañas: Hoy, Mejorar y Datos. Un enlace viejo a Guardia cae en Hoy.
- La víspera y el día de guardia, la tarjeta de Sueño (en Hoy y en Sueño → Hoy) da tres órdenes con
  hora, sin cifras: la siesta antes de entrar (o «esta noche, a la cama a tu hora»), el último café y
  la salida (siesta antes de conducir si conduces y hace falta; si no, la siesta al llegar). Salen
  del mejor plan de la app, o del tuyo si ya lo guardaste. «Avisarme a esas horas» guarda ese plan y
  enciende sus avisos (suenan con la app abierta y van al calendario suscrito).
- Tu reloj de ahora sustituye a la curva «Tu energía hoy» en Sueño → Hoy: el reloj de arena con lo que
  has dormido de verdad (lo apuntado), parado en la hora de ahora; el día de guardia y el saliente,
  con tu guardia. «Qué es cada pieza» lo abre entero con su leyenda.
- Fuera el simulador (gráfico arrastrable, cifras con flecha, tabla, paso a paso con «Avisar» por
  paso) y su CSS: unas 290 líneas.

**Descartado:** dejar la pestaña con otra cara (el usuario dijo que no la usa), un aviso de una sola
línea, y el reloj solo como botón en el aviso de guardia (no le daba importancia).

**Supuestos:** los días normales el reloj no lleva cafés (la app no apunta la cafeína que tomas); la
siesta del saliente es la que elige el mejor plan (de 2 a 4 h).

## 2026-10-12 · Tus platos por el nombre → semana prototipo → compra

**Contexto:** el usuario quiere escribir platos con texto, que la app los entienda con sus ingredientes
y su preparación, montar con ellos una semana prototipo y sacar de ahí la compra («qué hay que tener»).
Respuestas: solo el nombre; la preparación la propone la app; desayuno, comida y cena; la compra de
las dos formas (con cantidades y sin ellas). Maqueta aprobada («Me vale, móntalo»).

**Elegido:**
- Vive en **Comer → Plan**, al pie de la semana: una tarjeta «Tus platos» con un campo de texto (un
  plato por línea). No es una pestaña nueva: el plan ya es donde se monta la semana.
- La app lee cada línea sin conexión, en tres escalones: un recetario de 44 platos de casa (con
  cantidades por ración y pasos escritos); si no está, los ~85 platos que ya conoce el lector de frases
  (con pasos según cómo se cocinan); y si tampoco, patrones («crema de X», «X al horno con Y», «X con
  Y»), que deducen ingredientes y pasos. Lo que no reconoce no se lo inventa: lo dice y va a la compra
  tal cual.
- La lectura se puede corregir antes de guardar: para qué comida va, ± gramos, quitar o añadir un
  ingrediente, contestar la duda (el curry: ¿leche de coco, nata o nada?) y cambiar los pasos.
- Los platos guardados son platos normales de la app (con macros, pasos e ingredientes) con la marca
  «tuyo»; volver a escribir uno no lo duplica, lo actualiza.
- La semana prototipo se enseña antes de usarla, con tres opciones: cocinar para 2 días (el segundo
  son sobras), no repetir en días seguidos y, en guardia, táper para la comida (la cena es del
  hospital). «Otra combinación» baraja. «Usar esta semana» la escribe en el plan de esa semana (lo de
  Cocina y la compra se recalculan solos) y te lleva a la compra.
- La compra tiene un tercer modo, «Qué tener»: los mismos ingredientes sin cantidades, con lo que ya
  hay en casa tachado. Marcar ahí es lo mismo que marcar en «Comprar».

**Descartado:** usar una IA externa para entender los platos (los datos no salen del móvil), una
pestaña nueva en Comer (son cuatro y Plan ya es la semana) y escribir los ingredientes a mano (el
usuario eligió «solo el nombre»).

**Supuestos:** las cantidades son por ración de adulto y aproximadas; los pasos de los platos fuera
del recetario son una propuesta genérica según el método (horno, plancha, guiso…); el desayuno se
repite en rotación con los platos de desayuno que tengas.

## 2026-10-13 · «Hoy» desde el asiento del conductor

**Contexto:** el usuario quería que «Hoy» entero fuera algo visual y vivo con los eventos del día,
el sueño y lo demás («una estación de autobuses indicando los eventos mientras se pone la hora»).
Se probaron tres maquetas: un panel de lamas (le hizo gracia, no le convenció), la estación vista
desde fuera (mejor, pero «tan alejada») y la vista del conductor: «Me gusta… súbela a main y vamos
modificándola».

**Elegido:**
- «Hoy» abre de serie en **🚌 Conductor**; «Reloj» y «Línea» siguen en el mismo interruptor y la
  elección se recuerda (clave nueva, para que el conductor le salga también a quien tenía el reloj).
- La vista vive en `fig/conductor.html` (va en la caché sin conexión) y recibe el día por la
  dirección: la agenda de Hoy (cada cosa con su índice), la hora (avanza sola con la app abierta),
  lo dormido anoche y el objetivo, el sol y cuántas cosas quedan en «Para hoy».
- Cada cosa es una parada con su letrero; el autobús está parado en la de ahora y va de camino en
  los ratos libres. Salpicadero: hora y lo que queda, depósito de sueño, próxima parada y lo de
  ahora; arriba la línea de hoy, en el retrovisor la última parada. De noche, en la cochera.
- Tocar un letrero, el visor o el retrovisor abre la hoja de esa cosa (la misma de siempre); el
  depósito abre Sueño; la máquina de billetes lleva a «Para hoy». Llega por postMessage y solo se
  acepta de nuestra página y de ese marco.
- Con el conductor, la tarjeta de Sueño no se repite debajo (está en el salpicadero).

**Descartado por ahora:** dibujarlo dentro de app.js sin marco (más trabajo; se hará si el parpadeo
al repintar molesta); la tira corta de «¿Cómo amaneces?» (sigue la tarjeta de siempre).

**Supuestos:** en otros días que no son hoy, el conductor se pone a las 10:00; la noche dura tu
objetivo de sueño si «a la cama» no tiene hora de fin; las cosas sin hora (un entreno sin hora) no
son parada.

## 2026-10-13 · El conductor, con el informe aplicado

**Contexto:** «Aplica todas las mejoras del documento»: el informe de errores, errores de concepto,
fallos, mejoras y partes que faltan del conductor (C1–C6, F1–F7, P1–P7, M1–M7).

**Elegido:**
- **Sin marco.** El conductor es un módulo (`fig/conductor.js`) que se pinta dentro de la página y
  se crea una sola vez: volver a pintar Hoy mueve el mismo dibujo a su hueco y le pasa los datos.
  Se acaba el parpadeo, el postMessage y la dirección larga. `fig/conductor.html` queda como
  envoltorio para la maqueta.
- **El modelo del día es el de la app:** la guardia o el turno de ayer que acaban hoy son el primer
  servicio (el saliente empieza de servicio hasta el relevo); de guardia por la noche el autobús va
  de «SERVICIO NOCTURNO ☾», no a la cochera; la siesta del saliente es «SIESTA EN LA COCHERA»;
  anoche va de tu hora de cama de ayer a la de levantarte.
- **Dos cosas a la vez** (una comida dentro del turno): el autobús se queda en la parada mientras
  dure algo y el visor dice las dos («Comida · en trabajo hasta 15:00»).
- **Un toque hace lo rápido:** en el cartel de una comida con platos que ya toca, la apunta; en el
  de un entreno con rutina, lo empieza. Mantener pulsado abre la hoja. Lo hecho lleva ✓ y lo que
  pasó sin apuntar pregunta «¿la apuntas?» (también en el retrovisor).
- **Lo que faltaba:** comida del día (kcal frente al plan) en el salpicadero, señales en la cuneta
  (las órdenes de la guardia o el último café), la nota con el entreno sin hora, «viendo las HH:MM ·
  volver» al arrastrar, día pasado («DÍA TERMINADO, n de m hechas») y futuro, tema claro, teclado y
  lector de pantalla (las paradas también como botones), y a las 24:00 pasa solo al día siguiente.
- Con el conductor, «¿Cómo amaneces?» va en una fila (solo la escala); «ánimo y lo que te propones»
  la abre entera.
- **Arreglo de paso:** la guardia de la agenda siempre sale al día siguiente. Antes, si la hora de
  salida era igual o mayor que la de entrada (la de 24 h de 09:00 a 09:00, la UMI de sábado de 10:00
  a 11:15) se leía como del mismo día: duraba un cuarto de hora, el reloj no la daba por «en curso»
  y el saliente no empezaba de servicio.

**Descartado:** mantener el marco (cada repintado lo recargaba y no compartía el tema ni el
teclado); una tercera pestaña para la vista (sigue el interruptor de tres).

**Supuestos:** «lo rápido» solo desde una hora antes de la parada y en el día de hoy; las cosas de
madrugada son de la guardia de esta noche si caen dentro de ella y si no, no son parada; las
señales sin guardia son solo el último café, seis horas antes de la cama.

## 2026-10-13 · Doble vista en Hoy y paisaje según lo que toca

**Contexto:** «se podría añadir doble visión, que se pueda cambiar con un botón, primero la del
autobusero y luego la del /anatomy… cuando tengo que trabajar que se vea la ciudad, cuando me toque
entrenar que se vea algo, cuando esté libre que se vea en un bosque… diferencia entre por la mañana y
por la tarde-noche».

**Elegido:**
- Un botón encima de la vista («⇄ 🏗 Estación» / «⇄ 🚌 Conductor») cambia entre el conductor (de
  serie) y la estación isométrica; se recuerda (clave propia). La estación se genera con el kit de
  /anatomy (`design/hoy-estacion/app.mjs` → `fig/estacion.js`) y se carga la primera vez que se
  elige, porque el dibujo pesa ~400 KB; va en la caché sin conexión.
- **El paisaje sale de las paradas.** Cada parada tiene su ambiente: la jornada es la ciudad, la
  guardia el hospital (fachada blanca, cruz roja, ventanas encendidas, helipuerto en la estación),
  el entreno el polideportivo (campo, valla, focos y el gimnasio violeta) y lo libre el bosque (pinos,
  árboles de copa, luciérnagas de noche). En el conductor cada tramo de carretera toma el de su
  parada y entre dos se mezclan manzana a manzana; en la estación el decorado de detrás del andén se
  funde con el de la hora.
- **La hora se nota:** el sol cruza el cielo (bajo y naranja por la mañana y por la tarde), de noche la
  luna y las estrellas; en la estación los materiales se templan de tarde y se apagan de noche, y se
  encienden ventanas, farolas y focos.

**Descartado:** que el ambiente lo elija el tipo de día entero (un día de trabajo con entreno por la
tarde perdería el polideportivo) y un decorado distinto para comidas (van dentro de lo que toque).

**Supuestos:** una comida dentro de la jornada es ciudad; fuera, bosque; la noche y la siesta son
bosque; el polideportivo se ve también en el rato de antes de entrenar (tres cuartos de hora).

## 2026-10-13 · El Lloretazo, en el acantilado

**Contexto:** «El LLORETAZO tiene que ser un poco diferente, tiene que salirse el conductor del
camión e irse a un acantilado con vistas al mar mientras se echa un cigarro».

**Elegido:**
- **Conductor:** mientras dura el Lloretazo, por el parabrisas se ve un mirador sobre el mar
  (apartadero de grava, barandilla abierta en el centro, el cabo con su faro y su haz de noche, el
  brillo del sol o de la luna en el agua). El conductor (camisa azul, chaleco con franja, gorra) baja
  del autobús y anda hasta el borde (el primer 12 % del rato), se queda fumando de cara al mar con la
  brasa y el humo vivos, y al final vuelve ya sin el cigarro. La carretera que lleva hasta allí va por
  la costa: mar a la izquierda tras un murete, roca a la derecha.
- **Estación:** el decorado pasa a «acantilado»: mar con olas, un acantilado de dos escalones con
  hierba y matas, el conductor fumando en el borde y el faro, que se enciende de noche.
- El Lloretazo se reconoce por su nombre en la agenda (marca `ll` en los datos del conductor).

**Supuestos:** todo el rato del Lloretazo (también la ida y la vuelta que lleva dentro) es la escena
del acantilado; el humo y la brasa se quedan quietos con «reducir movimiento».

## 2026-10-13 · Semana y Mes con el lenguaje del conductor

**Contexto:** con las maquetas planas e isométricas a la vista: «Sí a las tres, monta Semana y Mes»
(las dos vistas con un botón y la plana de serie; la guardia en azul noche en las dos; un toque en un
andén o una baldosa abre ese día en Hoy).

**Elegido:**
- **Semana, plana:** el tablón de la cochera sustituye a la tira de días y a las tarjetas. Una fila por
  día (más ayer) en la misma escala de 6 a 2: el autobús del tipo de día, sellos de hábitos, la jornada
  roja, la guardia azul noche, las paradas (en ámbar las que pasaron sin apuntar), la noche y al final lo
  dormido o lo que toca dormir. Debajo, la tarjeta de siempre del día que tocas (de serie, hoy).
- **Semana, isométrica:** la cochera con siete andenes desde el primer día de la ventana.
- **Mes, plano:** la rejilla de siempre (se edita igual), con la ficha del día en lugar del icono y el
  nombre: búho «☾ URG/UMI» la guardia, autobús rojo la jornada (violeta la de fuerza), flecha a la
  cochera el saliente, «F/S» el libre, autocar las vacaciones. El abono del mes arriba (guardias hechas
  de las que tocan, horas de servicio, findes libres); en «Este mes» se quita la barra de guardias.
- **Mes, isométrico:** el tablero de fichas con la canceladora (seis semanas).
- Las isométricas se generan con el kit de /anatomy (`design/semana-mes-iso/app.mjs` →
  `fig/calendario-iso.js`); lo fijo va dibujado y lo del día lo pinta el móvil con el kit dentro. Se
  cargan la primera vez que se eligen.

**Descartado:** mantener la tira de días encima del tablón (sería lo mismo dos veces).

**Supuestos:** las horas de servicio del abono son las de la guardia (de entrar a salir) y las de la
jornada; un finde libre es sábado y domingo libres o de vacaciones dentro del mes; un turno llamado
«Vacaciones» cuenta como vacaciones aunque no esté en un rango.

## 2026-10-13 · Propuestas para Calendario: fichas, carné y la carretera del mes

**Contexto:** «Propuestas de cambios visuales en el apartado calendario basándote en modelos estáticos
de /anatomy y construyendo un modelo alternativo como el de la visión en primera persona del conductor.
Evalúa qué se puede cambiar, qué se puede mejorar y cómo, y eliminar las partes largas y sobreinformadas».
Solo informe y maquetas: la app no se toca hasta el visto bueno.

**Medido (412 px, octubre de ejemplo):** Mes 1 911 px, 2,1 pantallas, 62 botones; Semana 1 224 px, 28
botones; Hoy 1 586 px, 37 botones. Lo que sobra: las guardias contadas tres veces en Mes, los eventos en
tres sitios, 845 px de cuadrícula con el 70 % vacío, «8–15» escrito 20 veces, los hábitos en cuatro
sitios, mandos apilados (118 px en Semana, 80 en Hoy) y un asistente de 482 px más alto que el día.

**Propuesto (`design/calendario-propuestas/`, informe publicado):**
- **Fig 1, las fichas estáticas** (`fichas.mjs`): los seis objetos del tablero como `<symbol>` fijos
  (73 KB) para la casilla, el tablón, la cabecera de Hoy y la leyenda; las horas solo cuando no son las de
  siempre.
- **Fig 2, el carné de abono** (`carne.mjs`): una tarjeta con el mes y el servicio grabados, las tres
  cifras, la regla del mes con la aguja de hoy y, en la versión completa, el mes en 5×7 con un agujero
  por día pasado. Tocarlo abre la hoja del mes (lo que hoy es «Este mes»). Recomendada la corta encima
  de la cuadrícula de cinco semanas.
- **Fig 3, la carretera del mes** (`carretera.mjs`): el modelo en primera persona. Los días como mojones,
  la guardia un túnel, el finde libre un área de descanso, las vacaciones la salida a la playa, los
  eventos señales azules; el salpicadero con la próxima guardia y la tira del mes arriba. Sustituye a la
  cuenta atrás, a «Próximos» y a «Eventos de octubre».
- **Recortes medidos sobre la app real:** Mes 1 911 → 645 px (32 botones); Semana 1 224 → 804 (10);
  Hoy 1 586 → 1 393 con la carretera dentro (18), 1 059 sin ella.

**Pendiente de decidir:** Mes A (carné corto + cuadrícula) o B (carné completo como vista); la carretera
en Hoy, en Mes o en los dos; si «Hábitos de la semana» sale de Semana; si el tablero isométrico de Mes se
queda.

**Supuestos:** las cifras de «después» son la app con bloques ocultos o sustituidos por CSS/DOM (±20 px al
construir); «las horas de siempre» son las de la jornada de diario de ajustes; la hoja del mes conserva
«Este mes» entero.

## 2026-10-13 · Calendario, tanda 1: Mes con las fichas estáticas, el carné y la hoja del mes

**Contexto:** del informe de propuestas, el usuario eligió la A («carné corto encima de la cuadrícula»),
la carretera en Hoy y en Mes, los hábitos plegados y que el tablero isométrico se quede.

**Elegido:**
- **Las fichas, estáticas** (`fig/calendario.js`, generado por `design/calendario-propuestas/build-fig.mjs`):
  los seis objetos como `<symbol>` y cada casilla un `<use>`. Las horas de la jornada de diario ya no se
  escriben: solo salen las que no son las de siempre («15→8», «→8», «10→11:15»).
- **El carné corto** en el sitio del abono: el mes y el servicio grabados, las tres cifras y la regla del
  mes con la aguja de hoy. Tocarlo abre **la hoja del mes**, que es «Este mes» tal cual (cupo, servicio,
  vacaciones, repartir, ⋯), fuera de la pantalla hasta que se pide. «+ vacaciones» cierra la hoja.
- **Cinco semanas desde la de hoy**, sin la semana pasada delante, y la casilla mide lo que su contenido
  (mínimo 92 px): la cuadrícula ya no se estira a la pantalla. Los otros meses van del 1 al último.
- **El aviso de mantener pulsado** es un aviso que sale una vez; **la leyenda** va detrás de un «?».
- Mes (412 px, octubre de ejemplo): 1 911 → 1 175 px con «Eventos de octubre» todavía (se va en la tanda 3
  con la carretera); la cuadrícula 845 → 585 px.

**Descartado:** cargar las fichas en diferido como la vista isométrica (parpadeaban al abrir la app en Mes);
van en un script fijo de 113 KB que el service worker guarda.

**Supuestos:** «las horas de siempre» son las de la jornada de diario de Ajustes; el `<use>` toma los
estilos del documento (Chrome y Firefox lo hacen; comprobado en claro y oscuro).

## 2026-10-13 · Calendario, tanda 2: Semana y Hoy con una fila de mandos, hábitos y asistente plegados

**Elegido:**
- **Semana:** una sola fila «▦ Tablón · 🏗 Cochera · ◷ Por horas» (el tablón y la cochera son dos formas de la
  misma agenda; eran tres filas de mandos, 118 px). La leyenda del tablón y «mi rutina por tipo de día» van en el
  ⓘ de la cabecera. **Hábitos de la semana** se pliega a una fila por hábito con «editar ›» en la cabecera
  (273 → 178 px con tres hábitos): se marcan en «Para hoy» y en la tarjeta del día. 1 224 → 986 px.
- **Hoy:** «🚌 Conductor · 🏗 Estación · ◷ Reloj · ☰ Línea» en una fila: la estación es un modo más, no una
  vista dentro de un modo (eran dos selectores apilados). El asistente deja abierta la tarjeta de hábitos y las
  de dinero y 4:20 van en una línea con el texto recortado, que se abre al tocar (482 → 399 px). 1 586 → 1 459 px;
  la cuenta atrás y «Próximos» se van en la tanda 3 con la carretera.

**Descartado:** plegar también la tarjeta de hábitos del asistente (sus botones son lo que se toca cada mañana) y
quitar del todo «Hábitos de la semana» (el usuario prefirió plegarlo).

**Supuestos:** el texto recortado de una tarjeta plegada sigue en el DOM (la prueba del dinero lo lee); «Estación»
guarda las dos claves (modo y vista) para que el conductor y la estación sigan siendo la misma cosa por dentro.

## 2026-10-13 · Calendario, tanda 3: la carretera del mes en Hoy y en Mes

**Elegido:**
- **`fig/carretera.js`**, un módulo como el conductor: la misma cabina y cámara, pero la carretera son los días
  que vienen. Mojones con el número y el color del tipo; la guardia es un túnel con su cartel (tipo, horas y
  «en N días»); el finde libre, un área de descanso; las vacaciones, la salida a la playa; cada evento con
  fecha, una señal azul. El salpicadero dice la fecha, la próxima guardia, el finde y la playa; la tira de
  arriba es el mes entero. Se arrastra (hacia delante = avanzar días), tocar un mojón, un cartel o una marca
  abre ese día en Hoy, y con el teclado van las flechas. Se carga la primera vez que hace falta.
- **En Hoy**, la tarjeta «Lo que viene» en el sitio de «Próximos»; la cuenta atrás se va (la lleva el
  salpicadero). **En Mes**, el tercer chip «▦ Plana · 🏗 Isométrica · 🛣 Carretera»; «Eventos de …» se va
  (los eventos están en la casilla, con el nombre entero en el title, y en la carretera).
- Solo los eventos con fecha van como señal: los semanales son rutina y saldrían cada semana.
- Medido (412 px, octubre de ejemplo): Hoy 1 586 → 1 560 px con la carretera dentro (48 botones de los que 14
  son los de la carretera); Mes plana 1 911 → 783 px; Mes carretera 585 px.

**Descartado:** meter la carretera en Semana (la semana ya es el tablón y a siete días la carretera queda vacía).

**Supuestos:** la carretera enseña 31 días desde hoy (desde el día 1 si miras otro mes); dentro del túnel
(cuando avanzas hasta el día de la guardia) no se pinta el portal, para no ver negro.

## 2026-10-13 · Carretera: lo que falta para salir del túnel y lo del día (del cuestionario de la tanda 3)

**Pedido:** «dentro del túnel que se vea cada x tiempo tantos km/tiempo para salir (terminar la guardia)» y «que
salten los eventos del Día, incluso que aparezcan algo también para hábitos, comida y entreno cuando toque».

**Elegido:**
- **El túnel de hoy.** De guardia (o saliente de madrugada, hasta el relevo), la carretera de Hoy empieza dentro
  del túnel: paredes, techo, lámparas y al fondo la boca de salida, que se acerca según pasan las horas (su
  distancia es lo que falta entre lo que dura la guardia). En la boca, «SALIDA · 9:15 / 6 h 40»; y cada 3 m, un
  cartel colgado «SALIDA · 3 h 35 / a las 9:15» con lo que faltará al llegar a ese punto. El salpicadero dice
  «guardia URG · sales 9:15». Si avanzas días, el túnel de hoy queda atrás. Los túneles de guardias futuras
  llevan los mismos carteles con lo que dura la guardia entera.
- **Lo del día, cuando toca.** El entreno de cada día es una señal violeta baja a la derecha («ENTRENO · 17:30 /
  Fuerza»), sacada del mismo bus que Hoy; las comidas de mañana y pasado, una verde baja a la izquierda
  («3 COMIDAS / 8:00 · 14:00 · 21:00»); los hábitos que tocan esos dos días, un banderín amarillo con el número en
  el mojón. Solo dos días de comidas y hábitos: más lejos son rutina y llenarían la carretera de lo mismo.
- Prueba 280 (en cadena con la 279): con el módulo cargado, la escena con una guardia en marcha (900 de 1 095 min)
  pinta la boca y tres carteles que bajan hasta «2 h 49», las señales de entreno y comidas y el banderín; en la
  app, la guardia de mañana lleva sus carteles. Sin los carteles caen 2 de las 3.

**Descartado:** señales de comida y hábitos para los 31 días (ruido), y un cartel por hora (a 11 m de túnel
caben tres como mucho antes de que se solapen).

**Supuestos:** «faltan» se calcula con la hora del teléfono al pintar; la carretera no se repinta sola cada minuto
(al volver a Hoy sí). Los carteles se saltan si en pantalla miden menos de 7 px o más de 330 px.

## 2026-10-13 · Mes: la guardia en rojo chillón con un tren grande; casa con jardín; dos autobuses distintos

**Pedido:** «los días de guardia tienen que aparecer con un color rojo chillón e incluso pon un tren de tamaño mucho
mayor al resto, y el día de saliente y las vacaciones en vez de un autobús deberías poner una casa con un jardín, y
los días de entreno y de trabajo un autobús pero que se diferencien».

**Elegido:**
- **La guardia es un tren rojo** (`#ff2b3a`, baldosa roja, borde rojo de la casilla): locomotora con la caldera,
  la chimenea con el humo, la cabina con el aro del tipo (ámbar URG, violeta UMI) y un vagón detrás. Es más largo
  que la baldosa y en la casilla va a 46 px frente a los 30 de las demás fichas (se sale de su sitio a propósito).
  El mismo rojo en el tablero isométrico, en la leyenda y en el mojón de la carretera; el túnel sigue como estaba.
- **Saliente y vacaciones, la casa con jardín**: césped, tejado a dos aguas, puerta, ventana, seto y árbol. El
  saliente lleva la luna sobre el tejado y la flecha que entra por la puerta (vienes de la guardia a dormir); las
  vacaciones, la misma casa de día con la piscina y la sombrilla.
- **Dos autobuses**: la jornada es el urbano, largo y claro con el letrero rojo-naranja; el entreno, el microbús
  violeta, más corto, con la barra de pesas en la baca.
- Las piezas viven una sola vez: `fichasDe(P, C)` en `design/calendario-propuestas/fichas.mjs` las da para
  cualquier proyección, y el tablero isométrico (`design/semana-mes-iso/app.mjs`) las toma de ahí. Generados:
  `fig/calendario.js` (159 KB; las fichas 112 KB, antes 73) y `fig/calendario-iso.js` (350 KB).
- Prueba 281 en cadena: borde y tren rojos y 46 px frente a 30, casa en saliente y vacaciones, microbús distinto del
  urbano, y el tablero isométrico sin el búho azul. Con las fichas anteriores caen las 3.

**Descartado:** un tren también en la carretera (ahí la guardia ya es el túnel) y escalar el tren con CSS en el
tablero isométrico (se dibuja grande de origen y se sale de la baldosa como en la casilla).

**Supuestos:** el tren se pinta por encima de la casilla vecina solo dentro de su propia casilla (la casilla
recorta); en el tablero, la baldosa siguiente tapa la cola del vagón, que es lo que se ve en una vía.

## 2026-10-13 · Ajustes: los colores del calendario (el tren, los autobuses, la casa, el árbol)

**Pedido:** «pon en ajustes para que se pueda cambiar el color de los días de la semana o del autobús y de la casa y eso».

**Elegido:**
- En **Ajustes → Cómo se ve → Calendario**, seis colores con su ficha delante: Guardia · el tren, Jornada · el
  autobús (su letrero), Entreno · el microbús, Saliente · el tejado, Vacaciones · el tejado, Libre · el árbol; y
  «colores de serie». Se guardan en `store.calcol` (solo los que cambias; lo demás, los de serie).
- Cada color tiñe **el mismo material del kit** en todas partes: la ficha de Mes y la leyenda (`.cf`), el tablero
  isométrico (`.ci`) y el mojón de la carretera (`D.col`), más el borde de la casilla y la variable `--cal-*`
  para el CSS. `aplicarColoresCal()` calcula las mismas sombras que `comun.mjs` al generar las figuras (con el
  tono oscuro del tren derivado del color) y las mete en `<style id="cal-col">`, con `html` delante para ganar al
  CSS generado. Para que el saliente y las vacaciones puedan ir de distinto color, cada casa lleva su tejado
  (`m-tejsal`, `m-tejvac`) y el árbol del libre es `m-arbol`.
- **Fallo que salió al hacerlo:** un `<use>` se tiñe según dónde está el símbolo original, no dónde se usa. Los
  símbolos vivían en un `div` sin `.cf`, así que ni la piel clara ni ningún color de contexto llegaban a las
  fichas (en modo claro salían con la baldosa oscura). El contenedor de símbolos lleva ahora `.cf`.
- Prueba 282 en cadena: la tarjeta con sus seis colores, el cambio llega a Mes, al tablero y a la carretera, y
  «de serie» lo devuelve. Con el ajuste quitado caen las 3.

**Descartado:** colores por día de la semana (lunes, martes…): el usuario habla de los tipos de día (guardia,
jornada…) y es lo que cambia la ficha; un color por tipo de guardia (URG/UMI) ya lo lleva el aro.

**Supuestos:** el color del autobús de la jornada es el del letrero del techo (la carrocería sigue clara para que
se lea en las dos pieles); las dos pieles usan el mismo color tuyo, con las sombras de cada una.

## 2026-10-13 · Rediseño de Hoy (conductor y estación): plan en cinco tandas, y la tanda 0

**Pedido:** rediseñar Hoy con /anatomy y /redisena-seccion manteniendo el autobús: la mañana real (ducha, café,
vestirse, salir 7:31, bus 7:35 o taxi), el taxi como hábito que desaparece si se quita, la cochera por dentro
(cama, ducha, móvil, estudio, play), la cabina con manos y la rotación, la sesión que no dura todo el día, la bici
a las 15:00, el parque de entrenamiento. Nunca andando (está lejos); dos duchas solo cuando hay gym.

**Elegido (plan):** tanda 0 el fallo de la sesión y las medidas; tanda 1 `estadoDe(día, minuto)`, modelo puro
del día; tanda 2 hoja de escenas con /anatomy y visto bueno; tanda 3 conductor; tanda 4 estación por dentro;
tanda 5 hábitos dentro del dibujo + pruebas + despliegue. Es un «Epic» de /anatomy (6 h o más) troceado en
tandas de 2–4 h que se despliegan solas.

**Tanda 0, hecha.** No era diseño: el autobús se quedaba aparcado en el cartel «10:00 Sesión» hasta las 15:00
(la parada tenía «hold» hasta el fin de la unión de intervalos) aunque el salpicadero dijera «Ahora: Trabajo».
Ahora `ruta()` añade, tras cada cosa que cae dentro de un turno, una parada de vuelta al turno (`cont`, con
`padre`), y en la línea de hoy esa vuelta no es otra bolita (el autobús vuelve a la del turno). Prueba 283
(módulo, en cadena con el conductor cargado); con la ruta anterior cae.

**Medido antes (412 px, jornada con sesión, 14:00):** Hoy 1 580 px (1,73 pantallas), 50 botones, 0 campos;
tarjetas: conductor 449, asistente 399, para hoy 332, lo que viene 333.

**Supuestos:** una vuelta de menos de 15 min no cuenta (dos sesiones seguidas son una parada y otra).

## 2026-10-13 · Tanda 1 · `diaEscenas` y `estadoDe`: el modelo del día que moverá el conductor y la estación

**Elegido:**
- `diaEscenas(día)` ordena en escenas lo que la app ya sabe, sin decidir nada nuevo: la cama (las noches y la
  siesta), la mañana de un turno (ducha salvo de libre o saliente, café si no hay desayuno apuntado, vestirse,
  parada desde «salir de casa» 7:31, bus 7:35 con el último bus 2 min después, o taxi si el hábito «Taxi» está
  marcado ese día; nunca andando), el turno (cabina o guardia) con lo que cae dentro (sesión, comida), la bici al
  acabar (y la ducha al llegar de saliente o de guardia), la ducha tras el gym, la rutina del tipo de día
  (estudio → escritorio, paseo, «pantallas fuera»), la ducha de libre en el último hueco de la tarde-noche, y
  lo demás en casa: salón (la play) de tarde, el móvil en la cama la última media hora o «sin pantallas» si las
  apagas. La jornada y la guardia que empieza al acabar son un solo bloque (no hay bici a las 15:00).
- `estadoDe(día, hora)`: la escena más concreta que contiene esa hora (la sesión manda sobre la jornada).
- `mananaRegleta(día)`: la cadena que explica por qué llegar a las 8 es salir a las 7:31 (levantarse, ducha,
  café, vestirse, salir, bus o taxi, último bus, hospital).
- `habitosEscena(día)`: qué hábitos tienen sitio en el dibujo, por su nombre o su automatismo (taxi, fumar/4:20,
  estudio, pantallas, agua, cama). Si quitas el hábito, su escena desaparece sola.
- Prueba 284 en cadena con cuatro días (jornada con sesión y taxi, guardia, saliente, libre).

**Descartado:** inventar la hora de salir de casa: sale de Ajustes → Ir y volver, que ya existía.

**Supuestos:** el último bus que te vale pasa 2 min después del tuyo; la ducha dura 15 min y el café 15; la bici
tarda lo que el viaje (20 min); «sin pantallas» solo si tienes el hábito o la rutina lo dice; de madrugada sin
noche apuntada no se inventa nada.

## 2026-10-13 · Tanda 2 · La hoja de escenas de Hoy (maquetas con /anatomy, a la espera del visto bueno)

**Elegido:** `design/hoy-escenas/build.mjs` genera `escenas.html` y `escenas-light.html` (390 px): la casa por dentro
en seis momentos (con el móvil en la cama, durmiendo, la ducha con vapor y mampara, el café en la encimera, el
estudio con el flexo, el salón con la play), la parada con el poste (línea, 7:35, último 7:37), el reloj, la
marquesina, tú con la mochila y el taxi detrás (solo si el hábito existe), la cabina en primera persona (manos a
las 10 y a las 2, el cartel de la rotación «Rayos», la radio con la sesión), el manillar de la bici con la mochila
en la cesta, el parque de calistenia (barra con el conductor colgado, paralelas, banco, mancuernas) y la regleta de
la mañana (de levantarse a las 6:50 al hospital a las 8:00, con el tramo de taxi en rojo). La figura es un
conductor de bloques con gorra, en cuatro posturas (de pie, tumbado, sentado, colgado), compartida por todas las
escenas. Capturas en `design/hoy-escenas/shots/`.

**Descartado:** dibujar la cabina y la bici en isométrico: en la app son primera persona (el conductor de ahora) y
la maqueta sigue ese estilo.

**Supuestos:** el conductor es una figura entera (no solo manos) en las escenas isométricas; en la cabina, solo
manos. El tamaño del conjunto es un «Epic» de /anatomy repartido en tandas: cada escena aquí es una Figure
(40–80 piezas), no un Hero.

## 2026-10-13 · Tanda 3a · La mañana en corto: la tira de levantarte a salir, «he salido» y los hábitos «salir a tiempo» y «taxi»

**Pedido:** «enfatizar bien sobre el tiempo antes de salir de casa, que es un hábito que fallo … como algo muy
minimalista simplista».

**Elegido:**
- En Hoy, encima del conductor y solo de mañana (de media hora antes de levantarte hasta llegar), una tira con
  los hitos (levantarse, ducha, café, vestirse, puerta 7:31, bus 7:35, último 7:37), el tramo bueno en verde y el
  de taxi en rojo, la marca de ahora, «Ahora vistiéndote · sales en 19 min» y un botón **«he salido»** que guarda
  la hora del móvil en `store.manana[día]`. Después: «Saliste a las 7:29 · a tiempo» (o «9 min tarde: taxi») y
  «deshacer». Debajo, «esta semana: 3 de 4 a tiempo · 1 taxi».
- Dos automatismos nuevos de hábito (`HAB_AUTO`): **salir de casa a tiempo** (ok ≤ 7:31, mínimo hasta el último
  bus) y **taxi al trabajo, a reducir** (marcado si saliste después del último bus). Salen de la hora apuntada y
  del plan del viaje, sin pasar por las escenas: las escenas leen los hábitos y se formaba un bucle (la app se
  quedaba colgada al pintar Hoy).
- La hora apuntada manda en las escenas: la parada empieza a esa hora y, si fue después del último bus, el viaje
  es en taxi.
- Prueba 285 en cadena (tira, hábitos automáticos, deshacer, «he salido»).

**Descartado:** un cronómetro por paso (ducha 15 min, café…): es la versión simplista que ha pedido; cada paso
sale de la hora de levantarte y el reparto es orientativo.

**Supuestos:** las clases de la tira llevan prefijo `mn` porque `.mbar` ya existía (la barra de dinero, con
`overflow:hidden`, se comía las horas).

## 2026-10-13 · Tanda 3b · El conductor con las escenas: manos, rotación, taxi, bici y barra

**Elegido:**
- **Cabina:** las manos en el volante (guantes de piel y manga azul) y, en el parasol, el cartel de la rotación con
  el servicio del mes («📷 RAYOS · RADIOLOGÍA», de `monthService`).
- **Taxi:** si hoy saliste después del último bus (hora apuntada) o el hábito está marcado, un taxi amarillo con la
  luz del techo delante de ti mientras vas hacia la primera parada.
- **Bici:** en los tramos de vuelta a casa (`diaEscenas` → `bici`), el volante y las manos se cambian por el
  manillar con los puños, el timbre y «🚲 a casa en bici».
- **Parque:** parado en el polideportivo, a la izquierda de la carretera (a la derecha lo tapaba la marquesina), la
  barra de dominadas con el conductor colgado subiendo y bajando.
- Las banderas llegan en `D.esc` (`conductorEscenas`, calculado en `hoyBusHTML`, no dentro de `hoyBusDatos`:
  las escenas leen `hoyBusDatos` y sería un bucle). Prueba 286 (módulo, en cadena con el conductor cargado).

**Descartado:** cambiar el paisaje de la parada por una marquesina nueva (ya la hay) y el taxi en la propia
parada (la cámara ya está encima: iba fuera de plano).

**Supuestos:** la rotación cabe en 22 letras; el taxi solo antes de llegar a la primera parada; la barra solo
mientras estás parado en un entreno.

## 2026-10-13 · Tanda 4 · La casa encima de la cochera (la estación por dentro)

**Elegido:**
- La cochera de la estación es ahora **un piso sobre la cochera**: abajo sigue entrando el autobús por la persiana;
  arriba, sin tejado y con un pretil bajo, la casa como una casa de muñecas: dormitorio (cama, mesilla con la
  lámpara y el móvil), baño (plato de ducha con mampara y vapor, lavabo), cocina (encimera con la cafetera y la
  taza, nevera, perchero con la chaqueta del uniforme), y delante el escritorio con el flexo y la silla, y el sofá
  con la tele y la play. Tabiques bajos para que la cámara vea por encima; la pared de la puerta solo llega al
  pretil del piso (más alta tapaba la cocina y el sofá). El indicador del sueño y el LCD «ANOCHE» pasan a la pared
  de la puerta.
- **El conductor está donde dice `estadoDe`**: cinco posturas dibujadas una vez (en la cama, en la ducha, en la
  cocina, en el perchero, en el escritorio, en el sofá) y la parte viva enseña la que toca por `D.esc.casa`;
  con él se encienden la lámpara y el móvil (móvil en la cama), el flexo (estudio), la tele (salón), la taza
  (café) y el vapor (ducha); la manta se quita cuando está acostado. Fuera de casa no se le ve: va en el autobús.
- La figura vive en `design/hoy-escenas/piezas.mjs`, compartida con la hoja de escenas. Prueba 287 (módulo, en
  cadena con la estación cargada).

**Descartado:** la casa en la planta baja detrás del autobús (lo tapaba entero) y quitar el autobús de la cochera
(es la metáfora de estar en casa: ahora se ven los dos).

**Supuestos:** `fig/estacion.js` pasa de 506 a 623 KB (se carga solo al elegir Estación); las luces de la
casa no cambian el decorado de fuera.

## 2026-10-13 · Tanda 5 · Los hábitos dentro del dibujo, y cierre del rediseño de Hoy

**Elegido:**
- **Fumar:** el cigarro del Lloretazo solo sale si fumar es cosa tuya (el hábito «Fumar…» o 4:20 apuntado en las
  dos últimas semanas); si lo dejas, desaparece del dibujo. **Taxi:** además de la semana, la tira de la mañana
  cuenta los taxis del mes (`mananaMes`). **Pantallas:** con el hábito, la última media hora en la cama es «sin
  pantallas»; sin él, el móvil encendido. **Estudio y paseo** salen de la rutina del tipo de día. Prueba 288.
- **Medido después (412 px, jornada con sesión, 11:00):** Hoy 1 580 px (1,73 pantallas), 50 botones, igual que
  antes: el rediseño cambia lo que se ve dentro del dibujo, no el largo de la pantalla. De mañana, la tira añade
  132 px (y se va al llegar al hospital).

**Descartado:** un hábito de agua en el dibujo (una botella en el escritorio): no aporta sin la cuenta de vasos.

**Supuestos:** el conductor no bebe ni come en el dibujo: las comidas ya son paradas.

## 2026-10-14 · Tanda A · La tira de la mañana, más contada, y el taxi de serie

**Elegido:**
- **El taxi se da por hecho** (`viajeCfg().taxi`, de serie `true`): cada día de jornada cuenta como taxi en el
  hábito automático, en la escena de la mañana, en la semana y en el mes, salvo que apuntes que saliste a tiempo.
  Se quita en Ajustes → Ir y volver («de serie voy en taxi») y en la hoja del hábito «taxi»; el botón «he salido»
  sigue, pero en secundario. Pasado el último bus, y en un día de jornada pasado sin hora, el botón es
  «🚌 fui en bus»: apunta la hora del plan (7:31) y el taxi deja de contar.
- **La tira, más contada:** debajo de la regleta, una ficha por paso (⏰ levantarse · 🚿 ducha · 👕 vestirse ·
  🚪 puerta · 🚕/🚌 · 🏥 hospital) con su hora; la de ahora encendida, las pasadas tachadas. La línea dice el paso
  de ahora, los minutos que le quedan (o los que vas tarde), la hora de la puerta y el bus, y una frase de qué pasa
  de serie. Prueba 289 (en cadena, conduce Hoy y Ajustes; con el taxi de serie revertido caen sus 3
  comprobaciones y ninguna otra).

**Descartado:** un hábito «taxi» marcado a mano cada día (justo lo que no se hacía) y esconder «he salido»
cuando el taxi es lo normal (sin el botón no hay forma de que un día cuente como bus).

**Supuestos:** «fui en bus» apunta la hora del plan, no una real: el dato vale para el hábito y la cuenta, no para
medir cuánto tardaste. La prueba 284 acepta la comida de las 14:00 dentro del hospital (según el menú del día de
la semana).

## 2026-10-14 · Tanda B · El taxi es un gasto

**Elegido:**
- **Un precio por viaje** en Ajustes → Ir y volver («un taxi al hospital (€)», `viajeCfg().taxiEur`, de serie
  10 €). `taxisMes(mes)` cuenta los taxis del mes (los apuntados y los de serie) y los pasa a euros.
- **Dinero → Hoy:** tarjeta «🚕 Taxis al hospital» con los del mes, lo que cuestan y el mes anterior, con el
  precio como enlace a Ajustes. **Dinero → Mes:** una línea en «Este mes». **La tira de la mañana:** «este mes:
  7 taxis (≈ 70 €)». Prueba 290 (en cadena: conduce el menú lateral → Dinero, Dinero → Mes y el campo del precio
  en Ajustes; sin la tarjeta cae solo ella).

**Descartado:** restar los taxis de «te queda para gastar» (el saldo del banco ya los lleva descontados: sería
contarlos dos veces) y meterlos como categoría de Fintonic (eso sale de la captura, no de la app).

**Supuestos:** el precio es uno fijo por viaje; si un día cuesta otra cosa no hay dónde apuntarlo.

## 2026-10-14 · Tanda C · La estación, más grande

**Elegido:** la cámara encuadra la franja de delante (calzada, andén y casa) en vez de la placa entera, y el
lienzo pasa de 600×400 a 600×480. Lo que mandaba el tamaño era el ancho de la placa (486 unidades): la casa salía
diminuta y encima el cielo ocupaba un tercio. **Medido a 380 px de ancho:** escala 1,10 → 1,38; la casa 74 × 47
px → 94 × 59 px; la figura 253 → 304 px de alto. Prueba 287 sigue en verde.

**Descartado:** cambiar el azimut (cambiaba qué pared de la casa se ve y toda la composición) y recortar la
placa (medio mundo con coordenadas colgando de ella).

**Supuestos:** las esquinas de atrás de la placa se salen del marco a propósito, como una maqueta que sigue
fuera de la foto.

## 2026-10-14 · Tanda D · La cabina cambia con la guardia

**Elegido:** dentro de la guardia la raíz del conductor lleva la clase `guardia`: las mangas pasan a bata blanca,
el panel y la pantalla de la próxima parada se tiñen de rojo (los coches de guardia de noche), el parasol dice
«☾ GUARDIA · sales 08:00» en vez de la rotación, y en el salpicadero aparece el busca con un LED que late y las
horas hechas y las que quedan («5 h · quedan 12 h»). La penumbra de noche de antes se queda. Prueba 291 (banco
del módulo en cadena con Hoy; sin la clase cae solo ella).

**Descartado:** cambiar el paisaje (el hospital ya es el ambiente de la guardia desde la tanda del paisaje) y un
contador de minutos en el busca (no cabe y no aporta: la carretera ya enseña las señales de salida).

**Supuestos:** la guardia es el turno `k:'guard'`; una guardia de día (sin noche) también enciende la cabina.

## 2026-10-14 · Tanda E · La cabina alta: sueño, hábitos, eventos y lo que viene dentro del salpicadero (maqueta)

**Medido antes (412 px, jornada con sesión, 11:00):** Hoy 1 580 px (1,73 pantallas), 50 botones. Debajo del
conductor van tres tarjetas: check-in y asistente (399 px: «¿Cómo amaneces?» KSS, ánimo, propósito, señales),
«Para hoy» (332 px: copia, recibos, notas, suplementos, hábitos con ✓) y «Lo que viene» (333 px: la carretera).

**Propuesto (maquetas en `design/hoy-cabina/maqueta.html`, capturas en `shots/`):**
- **E1 · Salpicadero largo:** debajo del volante el salpicadero continúa (600×330) con cuatro instrumentos:
  **Anoche** (lo dormido como aguja, la deuda, y «¿cómo amaneces?» KSS 1–9 a un toque), **GPS** (los eventos de
  hoy con hora y ✓, y «próximo importante»: el examen en 12 d, la guardia en 4 d), **Hábitos de hoy**
  (interruptores con LED; el taxi en ámbar porque de serie cuenta) y **Para hoy** (copia, recibos, notas con su
  casilla). Se van las tres tarjetas: la vista pasa de 1 580 a ≈ 1 050 px y la cabina ocupa 440 px más.
- **E2 · Guantera:** lo mismo en una franja de 176 unidades (≈ 115 px): Anoche + KSS en una línea, el GPS con
  el próximo evento y lo importante, los hábitos en una fila; «Para hoy» sigue como tarjeta. ≈ 1 250 px.

**Pendiente:** el visto bueno (E1 o E2, o mezcla) antes de tocar `fig/conductor.js` y `renderHoy`.

## 2026-10-14 · Arreglo · La sesión que empieza a la vez que la jornada, y el día de mañana ya levantado

**Elegido:** en la ruta del conductor, lo que empieza a la misma hora que el turno (la sesión general de las
8:00 con la jornada de las 8:00) va primero y el cartel del turno se pone donde acaba: antes la vuelta solo se
calculaba para lo que empezaba *después* del turno, y el autobús se quedaba en «8:00 Sesión general» hasta las
15:00. Y al mirar otro día, el conductor arranca seis minutos después de levantarse (de camino al desayuno),
no cinco minutos antes dentro de la cochera a oscuras. Prueba 292 (en cadena; revertida la ruta cae solo ella).

**Supuestos:** si dos cosas empiezan a la vez que el turno, manda la que acaba más tarde.

## 2026-10-14 · Mes: las horas vuelven a la casilla, con el entreno y los eventos a su hora

**Elegido:** cada casilla lleva otra vez la hora del día en UNA línea («8–15»; la guardia «15→8»; el saliente
«→8»): con las fichas la jornada de siempre había dejado de escribirse. El entreno sale con su hora (la misma
que pinta Hoy: la del día de fuerza, al salir del trabajo o la del gym), «🏋 17:30» en vez de «🏋 Fuerza»; el
nombre de la rutina va en el título. Cada evento lleva su hora en su color delante del nombre, donde iba el
punto («8:15 S. clínica»). Todo en una línea por cosa, recortado con «…». **Medido a 412 px:** casilla 92 →
100 px, cuadrícula 479 → 503 px, ninguna casilla desborda. Prueba 293 (en cadena; con el código anterior cae
solo ella); 46, 113 y 277 adaptadas (la marca del evento es el punto o la hora).

**Descartado:** poner jornada y entreno en la misma línea («8–15 · 🏋17:30» no cabe en 50 px).

**Supuestos:** el nombre del evento se recorta más («8:15 S. c…»): la hora es lo que no se adivina y el nombre
entero está al tocar el día y en el título.

## 2026-10-14 · Tanda E, segunda maqueta · La cabina con mandos de verdad (las de salpicadero, descartadas)

**Lo que pidió:** ninguna de las dos (E1, E2): ventana más alta y no un salpicadero lleno de datos, sino una
cabina que se parezca a la de verdad, con mandos que se tocan, y mirar a los lados para ver el resto del día.

**Propuesto (`design/hoy-cabina2/`, capturas en `shots/`):**
- **F · Al frente:** la ventana el doble de alta (la carretera llega al volante). Abajo solo mandos: el reloj del
  cuadro (la hora y cuánto queda de lo de ahora), la máquina de los billetes con «Para hoy», la palanca de
  cambios (R ayer · N hoy · D mañana), la radio y las dos manos en el volante.
- **I · Retrovisor izquierdo:** mira a la izquierda, la ciudad: cada evento de hoy es un cartel en su edificio;
  al fondo, más pálidas, las vallas de lo importante que viene (examen, guardia); en la acera, el quiosco de
  «Para hoy».
- **D · Retrovisor derecho:** mira a la derecha, el campo: el polideportivo en la ladera con el entreno y la
  cuenta de la semana, el merendero junto al río con la comida y las kcal, y el poste de madera con una flecha
  por hábito y su luz.
- **R · La radio:** «Radio Sueño» con lo dormido; los botones de emisora 1–9 son el «¿cómo amaneces?», el
  volumen el ánimo y el dial lo que te propones.

**Pendiente:** el visto bueno antes de tocar `fig/conductor.js`.

## 2026-10-14 · Tanda E, construida · La cabina con mandos de verdad

**Elegido (con el visto bueno a la maqueta `design/hoy-cabina2/`):**
- **Ventana el doble de alta:** el horizonte baja (HY 150 → 255) y el dibujo pasa de 600×440 a 600×900. El
  paisaje, la cochera, las paradas y el acantilado del Lloretazo son los mismos: solo cambia el encuadre.
- **Abajo, solo mandos:** el reloj del cuadro (lo de ahora con su barra, lo siguiente), la máquina de billetes
  con «Para hoy» (lleva al quiosco), la palanca de cambios (R el día de antes · N hoy · D el de después), la radio
  y el volante con las manos. El busca de la guardia y la nota «hoy toca» van a la derecha, bajo la radio.
- **Los retrovisores miran a los lados:** el izquierdo enseña la ciudad (los eventos del día en sus fachadas, las
  vallas de lo importante que viene y el quiosco de «Para hoy» con su ✓); el derecho, el campo (el entreno en
  el polideportivo con la cuenta de la semana, la comida en el merendero con las kcal y el poste con un hábito
  por flecha). Tocar marca o abre lo mismo que la tarjeta de antes, y la vista se queda donde estaba.
- **La radio es el sueño:** lo dormido anoche y ayer, la cama y el último café; los botones de emisora 1–9 son
  el «¿cómo amaneces?», las caras el ánimo y el dial lo que te propones; «abrir Sueño» lleva a Sueño.
- **Hoy, más corto:** con el conductor ya no salen debajo la tarjeta del check-in ni «Para hoy» (siguen en las
  vistas Reloj y Línea). `paraHoyItems()` da la lista como datos y la leen la tarjeta y la cabina.
- **Medido (412 px, jornada a las 11:00):** Hoy 1 580 → 1 379 px (1,73 → 1,51 pantallas), 50 → 35 botones; el
  dibujo 279 → 564 px de alto. Prueba 294 (en cadena: retrovisor izquierdo → nota marcada desde el quiosco,
  retrovisor derecho → hábito marcado en el poste, radio → 6 y 🙂, palanca D → mañana y N → hoy; con el
  conductor anterior caen sus 4 comprobaciones y ninguna otra); 275 adaptada (la radio en vez del depósito).

**Descartado:** la cabina con un salpicadero lleno de paneles (E1 y E2) y girar la cámara en 3D al mirar a los
lados (la ventana enseña directamente la vista lateral: se lee mejor en un móvil).

**Supuestos:** la palanca dice «ayer» y «mañana» aunque lleve al día anterior o siguiente al que miras; en el
quiosco caben 3 cosas y en el poste 4 hábitos (el resto se cuenta como «+N»).

## Tanda F · el conductor no se queda pillado, la casa en primera persona y la cámara que gira (2026-10-14)

**Elegido:**
- **La cama pasada la medianoche es la noche de hoy:** con «A la cama» a las 00:30 (24:30), `hoyBusDatos`
  descartaba ese punto por caer después de las 24:00 y el día se quedaba sin noche: el autobús se paraba en el
  último evento (el Lloretazo) hasta la mañana. Ahora la cama de hasta 12 h después de medianoche cuenta como la
  noche de hoy y `diaEscenas` la usa como hora de acostarse.
- **En casa, en primera persona:** cuando no hay nada en marcha (ni turno, ni evento; comer sí) y las escenas
  del día dicen que estás en casa, el conductor deja la cabina: desaparecen marco, volante y retrovisores y la
  ventana grande enseña la habitación de esa escena vista desde tus ojos — la cama (con el despertador y las
  Z si duermes, el móvil en las manos antes de dormir), la ducha, el café, vestirte, el escritorio con el flexo,
  el sofá con el mando y la mesa con el plato (desayuno con la taza). El cartel dice «EN CASA» y lo que haces
  hasta qué hora; dormido, «Te levantas a las …». El salpicadero (radio, palanca, «Para hoy») sigue.
- **Las comidas fuera de un turno se ven en casa** (escena «mesa»; en la estación, la cocina), y un día libre
  empieza con el café al levantarte: la rutina de estudio de las 10 ya no pisa la cama si te levantas a las 10:30.
- **La cámara gira al mirar a los lados:** el frente y la vista lateral se desplazan juntos en 0,55 s (la
  ciudad entra por la izquierda, el campo por la derecha, y de un lado al otro la cámara cruza por el frente);
  «volver al frente» la trae de vuelta. Con «reducir movimiento» el cambio es directo.
- **Pruebas:** 295 (en cadena: día libre con cama a las 00:30 → noche a las 24:30 y escenas de casa → conductor
  a las 21:00 en la carretera, a las 22:30 EN CASA y a las 3:00 durmiendo) y 296 (conduce Hoy: ◀ eventos →
  entreno ▶ → volver al frente, midiendo la posición de la cámara). Revirtiendo cada arreglo cae solo su
  comprobación. 294 adaptada (toca las etiquetas, no los retrovisores, que en casa no están; espera al giro).

**Descartado:** un giro 3D de la cabina (en el móvil se lee peor que un barrido lateral) y enseñar la casa también
de guardia (la guardia es trabajo aunque duermas allí).

**Supuestos:** si una comida cae fuera del turno, la comes en casa; mirar a los lados desde casa sigue enseñando
la ciudad y el campo (los eventos y el entreno), no otras habitaciones.

## Las guardias que te quedan de R1, en Mes (2026-10-14)

**Elegido:**
- **Una línea bajo el abono del mes:** «🩺 Quedan de R1 **43** · 28 Urg · 15 UMI · −2 🏖️». Al tocarla se abre
  mes a mes (Urg + UMI, con «cupo» en los meses que aún no has pintado) y cómo se cuenta.
- **Hasta el 31 de mayo de 2027**, cambiable en Ajustes → Rotación («Último día de R1»).
- **Cómo se cuenta:** los meses que ya has pintado, las guardias puestas de hoy en adelante; los que no, el cupo
  de ese mes repartido como lo repartes tú (4 Urgencias + 2 UMI); el mes en curso sin pintar, la parte que queda.
- **Vacaciones:** cada 5 días laborables de un mismo periodo de vacaciones ya puesto en el calendario, en un mes
  sin pintar, quitan una guardia de Urgencias (si no quedan, del siguiente tipo). En un mes pintado no se
  descuenta: al pintarlo ya has puesto las que haces de verdad.
- **Prueba 297** (en cadena: Ajustes fija el último día → Mes enseña la cuenta → pintar el mes siguiente con
  1 Urg + 1 UMI la cambia → dos semanas de vacaciones quitan 2 de Urgencias → al tocar, mes a mes). Sin el
  descuento o sin la línea, cae solo ella.

**Descartado:** un total fijo de R1 a mano (hay que saberlo y mantenerlo), descontar ya las vacaciones aún no
puestas o enseñar «si gastas tus 4 semanas» (preferiste solo lo puesto), y repartir el descuento entre Urgencias
y UMI.

**Supuestos:** una semana son 5 días laborables (lunes a viernes) del mismo periodo; las semanas sueltas de
menos de 5 laborables no descuentan; las guardias de días ya pasados no cuentan como «quedan».

## El conductor llega a la cama pasada la medianoche (2026-10-14)

**Elegido:** la línea del día acaba media hora después de la cama de esta noche cuando es pasada la medianoche
(cama a las 00:45 → se puede arrastrar hasta la 01:15); antes se cortaba a las 23:59 y, tras el Lloretazo, el
conductor se quedaba en el sofá sin irse nunca a la cama. De paso, las flechas del teclado en el conductor ya no
cambian también el día de la app. Prueba 298 (en cadena: 23:30 en el sofá → seis flechas → durmiendo pasada
la medianoche sin cambiar de día → la hora 00:55 de los datos no se corta); con el conductor anterior cae solo ella.

**Descartado:** seguir la línea hasta la mañana siguiente (eso ya es el día de mañana, con la palanca en D).

## Repaso de supuestos, tanda 1: reglas y arreglos rápidos (2026-10-14)

Del repaso de los 30 supuestos de la semana con el plan socialista: los que no valían pasan a esta tanda (lo
visual va en la tanda 2, con maquetas primero).

**Elegido:**
- **Vacaciones solo a mano.** Las pones tú: un periodo en Mes (🏖️) o un día pintado como «Vacaciones». El ciclo
  ya no pone vacaciones (un día «V» del ciclo es de trabajo, o libre en finde), el calendario de Google y el texto
  pegado solo avisan («ponlas tú en Mes»). Bajo «Quedan de R1»: **«🏖️ N de 22 días de vacaciones · quedan M (L–V)»**,
  contando de lunes a viernes, sin festivos, en el año de residencia que acaba el último día de R1; el 22 se
  cambia en Ajustes → Rotación.
- **Horas de servicio = solo trabajo:** la guardia desde que entras (con la jornada de ese día) hasta que sales, y
  la jornada de los días de trabajo. Saliente, vacaciones, festivos y libres no suman.
- **Mes: todo lo que tiene su día se ve.** Cada evento con fecha y cada nota del día en su línea, sin «+N» (la
  casilla crece). Lo de cada semana va aparte, como chapitas de color con su inicial (el nombre al tocar).
- **La carretera del mes es el mes natural** (del 1 al último día) y la cámara arranca en hoy.
- **Otro día, a la hora de levantarte** (antes y después), y **la noche dura hasta la hora de levantarte** del
  tipo de día de mañana, no tu objetivo de sueño.
- **Un toque apunta también lo de días pasados** (las comidas que se te olvidaron); un entreno solo se empieza hoy.
- **«Fui en bus»** guarda la hora del plan (para el hábito y la cuenta de taxis) **y se puede apuntar la hora
  real**. **El taxi de cada día tiene su precio** (de serie el de Ajustes) y Dinero suma lo de cada día.
- **Tiempos de la mañana en Ajustes → Ir y volver:** ducha, café, bici de vuelta y cuánto después pasa el último
  bus. Si un paso no cabe entero (te levantas tarde), se acorta en vez de desaparecer.
- **Cafés:** 2 de serie por la mañana (al levantarte y antes de la puerta) y los que sumes; en la radio del
  conductor, «☕ N · hora del último» con − y +, en rojo si el último es a menos de 6 h de la cama.
- **La siesta del saliente se apunta a mano:** hasta que la apuntas hay un hueco «Siesta · apúntala» al llegar,
  sin hora de fin; con lo apuntado (p. ej. 3 h) dura eso. Al dibujar la noche ya no se rellena una siesta de 6 h.
- **Platos fuera del recetario, sin pasos inventados:** solo sus ingredientes (los pasos, los del recetario o los
  tuyos).
- **Pruebas 299–303** (en cadena; al revertir cada arreglo cae solo la suya): vacaciones a mano y días gastados,
  todos los eventos en el Mes, la palanca R/D a la hora de levantarte y el toque de ayer, la mañana (ducha en
  Ajustes, bus con hora real, taxi de 14 €), cafés + siesta a mano + platos sin pasos.

**Descartado:** contar las vacaciones por año natural (se cuentan por año de residencia, como «Quedan de R1»),
borrar los periodos de vacaciones que ya trajo el calendario (siguen: los pusiste tú al importarlos), y planear
una siesta «sugerida» con duración.

**Supuestos:** los 2 cafés de serie van a la hora de levantarte (+6 min) y 9 min antes de salir (o media hora
después de levantarte si no sales); un café sumado en un día que no es hoy se pone a las 14:00; el plan de las
tres órdenes de guardia (Sueño) sigue proponiendo una siesta al llegar, como consejo, no como dato.

## Repaso de supuestos, tanda 2 · el conductor (2026-10-14)

Maquetas primero (`design/hoy-tanda2/`, 13 capturas a 412×915) y visto bueno («Sube a la app»).

**Elegido:**
- **El trabajo es una ciudad, «Trabajo».** Mientras dura la jornada el autobús avanza despacio entre los
  edificios (media manzana en todo el turno) en vez de quedarse parado. Cartel de entrada «TRABAJO · hasta las
  HH:MM»; en la **última media hora**, el cartel tachado de salida y uno azul de dirección: «→ 🍽 PUEBLO · comida»,
  «→ 🌳 PARQUE · entreno» o «→ 🏠 CASA». Si el turno va en trozos (una sesión o la comida dentro), la salida va al
  final del último trozo.
- **Comer fuera de la jornada es un pueblecito** (casas encaladas, teja, contraventanas verdes, campanario) y
  **entrenar, un parque rural** (camino de tierra, valla, árboles y barras), que rodea también la parada del entreno.
- **Lloretazo de ida y vuelta:** la ida y la vuelta son carretera de costa; el acantilado con el faro, solo el
  rato de estar allí. Al acabar, «LLORET» tachado y «→ 🏠 CASA».
- **Comer en la cabina:** en la parada de una comida dentro del trabajo o de la guardia, las manos sueltan el
  volante y sujetan el táper con el tenedor.
- **Desde casa, los lados son habitaciones:** a la izquierda la cocina (eventos de hoy en pósits en la nevera,
  «Para hoy» en una libreta, «Lo que viene» en el calendario); a la derecha la entrada y el dormitorio (entreno y
  comida en la puerta, con la bolsa y la fiambrera; la hoja de hábitos en la pared). Todo se toca como en la cabina.
- **Más sitio:** el quiosco de «Para hoy» enseña 6 cosas (antes 3) y el poste 7 hábitos (antes 4); el cartel del
  entreno, en lo alto del poste; el segundo evento se aparta a la izquierda del quiosco.
- **Pruebas:** 304 nueva (en cadena: avanza dentro de la ciudad, salida al final aunque el turno vaya en trozos,
  táper, cocina y dormitorio, 6 y 7) y 275 ampliada (Lloretazo: ida y vuelta en carretera). Con el conductor
  anterior caen esas dos; quitando solo el arreglo de los trozos, cae solo la 304.

**Descartado:** convertir también el Lloretazo en ciudad (es carretera y mirador), enseñar los carteles de salida
todo el turno (desde dentro no parecía que estuvieras en la ciudad) y dibujar habitaciones distintas según la hora.

**Supuestos:** la ida y la vuelta del Lloretazo ocupan como mucho 0,6 h cada una (el 27 % de lo que dure); el
cartel azul deja de pintarse cuando lo tienes casi al lado (salía enorme y cortado); con más de 6 cosas, 7 hábitos
o 4 eventos en la nevera sale «+N más».

## Las guardias de R1 bien contadas y sin guardias del ciclo (2026-10-14)

**Elegido:**
- **El año de R1 son los 12 meses que acaban el último día de R1** (de serie, de junio de 2026 a mayo de 2027).
  Lo que toca: el cupo de cada mes (4 Urgencias + 2 UMI → 48 + 24) **menos las 4 que te puedes quitar al año,
  de Urgencias** → **44 + 24 = 68**. Las 4 se cambian en Ajustes → Rotación («Guardias que te puedes quitar al año»).
- **Llevas:** los meses pasados cuentan lo que pintaste; uno pasado sin pintar cuenta **su cupo entero** (antes de
  usar la app); el mes en curso, lo pintado hasta ayer. **Quedan** = lo que toca − lo que llevas, por tipo, y de
  eso cuántas ya están **puestas** y cuántas faltan **por poner**.
- **Un mes que viene sin pintar no se rellena:** sale «sin poner» en el mes a mes (antes contaba el cupo).
- **El ciclo de semanas ya no pone guardias ni salientes en ningún modo.** Con las semanas tipo (el modo de
  serie) seguía poniéndolas en los meses que aún no habías pintado; solo se quitaban en el modo por fecha.
- En Mes: «🩺 R1 llevas/toca · quedan N» con Urgencias y UMI aparte; al tocar, el detalle por tipo y el mes a mes.
- **Prueba 297 rehecha** (en cadena: Ajustes 4 → 6, mes pasado sin pintar y pintado, mes por venir sin pintar y
  sin guardias del ciclo, y pintado). Al quitar solo el arreglo del ciclo cae solo ella; con el recuento anterior,
  también solo ella.

**Descartado:** seguir descontando una guardia por semana de vacaciones (las 4 que te quitas ya lo cubren) y
contar 0 en los meses pasados sin pintar.

**Supuestos:** las 4 que te quitas salen de Urgencias (si no hubiera, del siguiente tipo); una guardia del día
de hoy cuenta como «puesta», no como hecha, hasta mañana; el cupo de cada mes es el de «Guardias este mes» (6 de
serie, repartidas 4 + 2).

## Rediseño artístico · fases 0 y 1 (2026-10-14)

**Elegido:**
- **Fase 0:** auditoría visual con 5 agentes (Hoy, Calendario, Comer, Entreno y Sueño, Más y lo común), informes y
  capturas en `design/arte/auditoria/`.
- **Continuidad** como filosofía (palabras del usuario en `design/arte/continuidad.md`): el tiempo pasa, la energía se
  gasta y se recarga, lo hecho deja huella, sin cortes a medianoche.
- **Dirección «La jornada»** (`design/arte/direccion/`), con visto bueno: el cielo de la hora como fondo de toda la
  app; los 5 temas como tintes; el hilo de 24 h arriba (huella sólida, lo que viene punteado, el ahora que late); el
  depósito de energía; las tarjetas como piezas de maqueta; escalas cortas de letra, esquinas, espacio y movimiento;
  46 iconos vivos propios (`ico(nombre, estado)`).
- **Decisiones del usuario:** barra de secciones **abajo**; de guardia, el rojo al **65 %**; en los temas claros el
  cielo de la hora **suavizado** (lavado al 38 %).
- **Orden de construcción:** lo común primero, por tandas: (1) fichas y temas + cielo de la hora + barra abajo;
  (2) componentes únicos (botón, selector, chip, tarjeta, fila, hoja, aviso); (3) el hilo y la energía; (4) iconos vivos.

**Descartado:** el estilo «premium sobrio» y el «ilustrado cálido» (el usuario dejó elegir); seguir con el cajón lateral
de Más (pasa a hoja desde abajo).

**Supuestos:** la energía es de momento solo un dibujo, sin cálculo (se decide con el usuario antes de darle números);
los emojis de comida se quedan porque son datos.
## Fallos de la auditoría visual, arreglados con lo mínimo (2026-10-14)

**Elegido:**
- **Cajón «Más»:** las reglas de la pestaña activa (`nav button.on`, y su `:hover`) pasan a `#tabs`; el cajón también es
  un `<nav>` y le pintaban el degradado de marca con la línea gris encima. El recuadro activo se queda con su borde.
- **Franja gris a la derecha (temas claros):** comprobado quitando la sombra: era la del cajón cerrado. La sombra va
  solo con el cajón abierto.
- **Pantallita del conductor en temas claros:** «Ahora: …» en tinta oscura y lo siguiente en ámbar oscuro (#9a6700);
  de guardia la pantallita sigue oscura y no cambia.
- **Mirar a los lados:** el cielo es el de la hora (la misma `luz()` que de frente); el sol solo de día y las nubes se
  apagan de noche.
- **Barra con «8 series»:** con chapita, 9 px de relleno a los lados en vez de 13: «☰ Más» acaba en 393 px.
- **Carretera:** la letra de cada cartel se calcula con el ancho real de lo que dice (también la línea de debajo); un
  nombre que ni a letra mínima cabe se corta con «…» (entero en su `<title>`), y si pasado mañana también hay cartel
  de comidas, el de mañana va más bajo para no taparlo.
- **Pruebas 307–312**, una por arreglo; al quitar cada arreglo cae solo la suya.

**Descartado:** reescribir los estilos de las pestañas por clase (rediseño), cambiar el texto de la chapita («8»),
y separar todos los carteles de días seguidos (con perspectiva no hay una altura que valga para una cadena larga).

**No son fallos (investigado):** el récord que no salió (60 × 8 dejando 2 reps vale 80 de 1RM estimado; 62,5 × 8 sin
decir cuántas te quedaban, 79,2) y la comida a las 18:00 con el entreno a las 18:30 (es la ventana fija «si entrenas,
18:00–18:30» de Sueño → a qué hora comes; queda pendiente de decidir si debe seguir al fin del entreno).

**Supuestos:** «8 series» que sigue después de guardar es lo que se hizo hoy y está bien; los carteles de menos de
40 px de ancho no se miran (son puntos lejanos).

## «La jornada» · tanda 1 de lo común: el cielo de la hora y la barra abajo (2026-10-15)

**Elegido:**
- **El fondo de toda la app es el cielo de ahora**, con los colores del cielo del conductor (alba, día, tarde,
  anochecer, noche), un sol que recorre el día y estrellas de noche. Lo pinta `pintaCielo()` al pintar y cada minuto.
- **Un velo del fondo del tema** encima del cielo (52 % en los temas oscuros, 62 % en los claros: el cielo «lavado»)
  para que el texto que va directamente sobre el fondo se lea a cualquier hora; así el tema sigue tiñendo el cielo.
- **De guardia, rojo al 65 %**, solo dentro de las horas de la guardia (de que empieza a que sales, con el pase), no
  todo el día; en los temas claros el rojo es un rosa claro para que el texto oscuro siga leyéndose.
- **La barra de secciones, abajo**, fija y fuera de la cabecera (la cabecera se esconde al bajar y se la llevaría):
  botones de 52 px con su icono vivo (`fig/iconos.js`, `ico(nombre, estado)`; el calendario lleva el número de hoy).
- **Prueba 313** (en cadena): barra abajo con iconos y 44 px, ir a Entreno y volver, cielo de la hora y guardia en sus
  horas. Al devolver la barra a la cabecera cae solo ella; al no pintar el cielo, también solo ella.

**Descartado:** la rejilla «HUD» del fondo (la sustituye el cielo); teñir de rojo todo el día de guardia (solo sus
horas); pasar ya todas las tarjetas a «piezas de maqueta» (es la tanda 2, componentes).

**Supuestos:** las horas del sol son fijas (sale a las 7:00, se pone a las 19:20), como en la maqueta; las tarjetas
siguen siendo las de antes hasta la tanda 2.

## «La jornada» · tanda 2 de lo común: las piezas (2026-10-15)

**Elegido:**
- **Fichas del sistema** en `styles.css` (esquinas 4·8·12·16·24·redondo, letra 11·12,5·14·16·20·28·44, espacio,
  movimiento 120·200·320 ms, `--toque: 44px`, superficies 1·2·3, cara, estados, sombras 1·2·3) **sacadas de las 9
  variables de cada tema**, así siguen al tema y al rojo de guardia solas. Se definen por fin `--muted` y `--card2`,
  que se usaban sin existir.
- **La tarjeta es una pieza de maqueta**: opaca (el cielo nunca lleva texto), filo de luz arriba, cara lateral de 3 px y
  sombra que cae según el sol (`cieloDe` da ahora `luz`, `soldx`, `soldy`; `pintaCielo` los pone cada minuto). Fuera el
  brillo en diagonal, el desenfoque y la barrita de neón del título.
- **Un solo botón** (normal · principal liso · verde · peligro · borrar · pequeño) con cara de tecla que se hunde; **un
  solo selector** para las ~15 familias de pestañas (carril hundido y la elegida levantada con raya de la marca);
  chips, campos, hoja de abajo (la primera `.hoja`, pisada entera por la segunda, fuera) y aviso (rectángulo de 16 px
  al 92 %, en negativo) del mismo juego. Sin degradados cian→violeta en botones.
- **Nada tocable por debajo de 44 px**: de 135 de 276 en 9 pantallas a 0; un recorrido por todas las secciones y sus
  pestañas con datos deja solo un enlace dentro de una frase (Estudio) y una casilla dentro de su etiqueta (4:20).
- Las filas de día de la Semana y el resumen de cada sesión de cocina son listas apretadas a propósito: su zona de toque
  crece por fuera, invisible, sin engordar la fila (la Semana sigue cabiendo en poco más de dos pantallas).
- **Prueba 314** (en cadena): Comer → Hoy → abrir la hoja de una comida → «Apuntar» vacío (sale el aviso) → Más →
  Dinero → Mes: 44 px, piezas opacas, hoja de 24 px, aviso y sombra según el sol. Con el CSS de antes cae solo ella.
- **La prueba 308 (borde derecho en tema claro) compara ahora con la misma pantalla sin cajón**, no con el borde
  izquierdo: desde la tanda 1 el cielo lleva el sol, que por la mañana ilumina más la izquierda, y la prueba caía o no
  según la hora. Con la sombra del cajón cerrado asomando sigue cayendo (146 frente a 208).

**Descartado:** cambiar ya todos los tamaños de letra a la escala (39 tamaños, muchos dentro de dibujos y celdas del
calendario: va sección a sección); agrandar las casillas de la cuadrícula de hábitos de la Semana y los bloques del
carril de horas (su tamaño es dato: días y duración); el desplazamiento de sombra entero de la maqueta (con el sol
bajo llegaba al borde y en los temas claros se veía como una franja gris).

**Supuestos:** la cabecera crece unos 30 px por los botones de 44 (Hoy pasa de 1456 a 1508 px de alto); el aviso en
negativo (claro sobre oscuro y al revés) como en la maqueta.

## Guardias de R1: el mes en curso cuenta entero (2026-10-15)

**Elegido:** «R1 llevas/toca» cuenta los meses pasados **y el mes en curso entero**: lo que hayas pintado ese mes
(aunque el día no haya llegado) o su cupo si aún no lo has pintado. Las guardias van por meses: a mitad de octubre, con
6 al mes desde junio, sale 30 (no 24) y quedan 38. El texto lo dice: «a fin de octubre, 20 de 44 Urgencias…». Los meses
que vienen siguen contando solo lo que tú pongas. Prueba 315 en cadena (Ajustes → Mes → pintar el último día del mes):
con el código de antes cae solo ella.

**Descartado:** contar solo las guardias de días ya pasados (era lo de antes: a mitad de mes faltaban las del resto).

**Supuestos:** si a mitad de mes has pintado menos guardias que el cupo, cuenta lo pintado (lo que pintas manda).

## Montar la semana de comidas: arreglos sueltos y bebidas en ml (2026-10-17)

**Elegido:**
- **La semana con tus platos no propone los días que ya pasaron** ni los toca al usarla: el sábado proponía de lunes a
  domingo (5 días ya comidos). Salen solo de hoy en adelante, con una línea «N días ya pasaron» y, si quedan pocos,
  «La semana que viene ›».
- **El desayuno lleva los de la casa** (los mismos de Comer → Hoy) si no has escrito ninguno tuyo, en vez de «—».
- **El aviso «Mantén pulsado un día…» del Mes solo sale en el Mes**: salía a los 400 ms aunque ya estuvieras en Comer.
- **Las bebidas se cuentan en ml** (leche, zumo, cerveza, café, refrescos, caldos…): la base va por 100 g y en un
  líquido 1 g ≈ 1 ml, así que la cifra es la misma y cambia la unidad en «Te leo», en lo apuntado y en la ficha.
- Pruebas 316 (semana con tus platos + aviso del Mes) y 317 (ml) en cadena; con el código de antes caen solo ellas.
  Dos pruebas antiguas dependían del día: la 273 no aceptaba la «á» de «sáb» y la 274 suponía que toda la semana en
  curso estaba por venir (ahora usa la semana que viene).
- Maquetas de tres direcciones para montar la semana en `design/comer-plan/` (por cocinadas, asistente de 3 pasos,
  nevera viva): esperan elección.

**Descartado:** pintar los días pasados con «ya pasó» (ocupaban media pantalla); cambiar a ml las líneas de la compra
y de los ingredientes de los platos (se leen y suman por unidad; va aparte).

**Supuestos:** qué es bebida lo dice el grupo «bebida» o el nombre (leche, zumo, batido, café, caldo, gazpacho…); los
yogures líquidos y el kéfir siguen en g salvo «kéfir líquido».

## Tu nutricionista, más presente (2026-10-17)

**Elegido** (maquetas en `design/nutricionista/`, con visto bueno):
- **Tu semana, siempre arriba en Comer → Hoy**: las kcal de cada día de lunes a domingo frente al objetivo (el pico en
  rojo; lo que queda, rayado con lo que te propongo), el **techo de hoy** y cuatro indicadores: verdura al día,
  legumbre, chocolate frente al tope y desayunos de solo café. El domingo, un botón para cerrar la semana.
- **Compensar un pico repartiéndolo**: un día con más de max(300 kcal, 15 % del objetivo) de exceso se reparte en los
  3 días siguientes, como mucho 300 kcal menos al día y nunca por debajo de un suelo (80 % del objetivo, mínimo
  1.500). Lo dice con sus números: «Hoy, no pases de 1.900: el jueves te pasaste 950…».
- **Chocolate con tope semanal** (2, ajustable en `food.nutChocoTope`): al ir a apuntarlo, «Te leo» dice qué vez sería
  y ofrece el kit (yogur con fresas, palomitas, verdura con hummus); tocar una opción cambia la frase. Sin regañinas.
- **Día de Lloret** (la rutina de cada noche que ya existe): antes de salir, «deja la cena hecha» con una cena que
  llena y engorda poco (380–700 kcal, 22 g de proteína o más: lo cocinado en la nevera, uno de tus platos o una
  propuesta con cantidades) y «Ponerla en la cena»; el kit para la vuelta con sus kcal y «el kit, a la compra». Al
  volver, el aviso cambia a «primero la cena, luego el kit».
- **El informe de la semana** (Tu nutricionista, con ‹ › por semanas): kcal/día, exceso de la semana, proteína, y
  **bien · falta · a cambiar** con la causa (noches de Lloret frente a las otras —o frente al 45 % del día si vas casi
  a diario—, desayunos de solo café y lo que cenas esos días, chocolate y a qué hora). **Dos metas** para la semana
  siguiente a la que miras; «Ponerlas en el plan» escribe la cena saciante en las noches de Lloret que quedan y un
  desayuno con proteína donde no hay. **Semana a semana**: 4 semanas de kcal, verdura, chocolate y desayunos.
- Pruebas 318 (tu semana + techo + chocolate) y 319 (informe + metas al plan), en cadena; con el código de antes caen
  solo ellas.

**Descartado:** un presupuesto semanal (elegiste repartir en 2–3 días); avisos de chocolate durante el día (solo al
apuntarlo); compensar bajando de golpe al día siguiente.

**Supuestos:** el pico, el suelo y el tope son los de arriba; «chocolate» es lo que lo nombra (bombones, Nutella,
Kinder…); «solo café» es no apuntar desayuno o solo café/infusión de menos de 150 kcal; la hora del chocolate es la
de cuando lo apuntas.

## El Plan, las tres en una (2026-10-19)

**Elegido.** Plan tiene tres vistas con las flechas de la semana arriba: **Días** (resumen de 4 cifras —cocinadas,
táperes, proteína/día, a comprar—, tu nutricionista en una línea con las kcal previstas, el Lloret y la verdura, y una
tarjeta por día con sus tres comidas y su sello: 🍳 cocinas · ♻️ sobras · 🧊 descongelar · 🥡 táper · 🏥 · ⚡ rápido · 🌿
cena del Lloret · 📌 fijada), **Nevera** (la semana vista como táperes en una nevera isométrica, una balda por
cocinada, el congelador abajo, qué sacas hoy y qué caduca) y **Compra** (la de siempre, que estaba escondida en
Despensa). «Montar la semana» va en dos pasos: cuándo y qué cocinas (los días propuestos entre los que puedes, la
guardia y el saliente tachados, una olla por día con sus raciones repartidas y el nutricionista diciendo qué grupo
faltaba y que la cena del Lloret va hecha) y revisar y usar (la semana en pequeño con las cifras para tu objetivo;
tocar una casilla la fija). Lo fijado (📌, desde la hoja de cada comida o en el paso 2) no lo toca ni «Montar» ni
«Rellenar huecos» ni «Otra combinación». Si cocinas por la tarde, la tanda se hace el día de antes que se pueda: la
comida de ese día no puede ser la olla recién hecha. Las cenas propuestas por el nutricionista se guardan con su nombre
de plato y con sus alimentos (la migración de platos de texto les quitaba el aceite y bajaban de las 380 kcal).

**Descartado.** La rejilla de 7 filas con cocinas · compra · proteína arriba, el asistente de 3 pasos de la lámina B
(cuántas veces y qué días ahora van juntos), la «semana con tus platos» (sus opciones «cocinar para 2 días», «sin
repetir», «guardias: táper» se quedan dentro de Montar) y el kit del Lloret repetido en cada día (va una vez, en la
línea del nutricionista).

**Supuestos.** Cocinas una hora después de salir del trabajo, o a mediodía si libras; cada olla da para 2–6
raciones según los días que quedan; los días que dijiste que no cocinas (⚙️) valen si no hay otros, salvo la guardia y
el saliente; una cena de Lloret de una olla solo si llena y engorda poco (380–700 kcal y ≥22 g); el color de la olla
es su proteína principal (legumbre, pescado, carne, huevo); la nevera dibuja hasta 3 baldas y 4 táperes por balda.

## Lo mínimo primero y una auditoría de código muerto (2026-10-19)

**Elegido.** De Ponytail (un complemento de Claude Code para escribir menos código) se copia la idea, no el
complemento: una regla en `CLAUDE.md`, «Lo mínimo primero» (¿hace falta? → ¿ya existe en `app.js`? → ¿lo trae
el navegador? → ¿basta una línea?), y una auditoría de lo que sobra:
- `app.js`: 7 definiciones que nadie usaba (`hoyCuentaAtras`, `anilloHTML`, `jornadaDeSiempre`, `cjeCelda`,
  `plmCand`, `COCINA_GUIA` y `consumoEfectos`, que solo usaba una prueba: ahora lee lo mismo de `cnAfecta`),
  4 acciones que ningún botón disparaba (`hoy-busv`, `pulsar-visto`, `sem-ir`, `sem-pasados`) y 3 copias de la
  misma función de pantalla de Ajustes (`ajuPantalla`, `datosPantalla` → `cfgPantalla`). 27 647 → 27 595 líneas.
- `styles.css`: 404 reglas y 15 selectores que solo podían casar con clases que ya no pinta nadie (los
  restos de la rejilla vieja del Plan, Dinero v4–v7, el banco del sueño, la guía de cocina…). 4 223 → 3 838
  líneas, 361 → 328 KB.
- Comprobado: 14 pantallas a 412×915 con el código de antes y el de ahora, **idénticas píxel a píxel**
  (Mes, Semana, Hoy, Comer en sus cuatro pestañas, nutricionista, Entreno, Dinero, Hábitos, 4:20, Ajustes y
  Datos), y la suite completa en verde.

**Descartado.** Instalar Ponytail: su instrucción se carga en cada sesión (gasta lo que dice ahorrar), es de
un tercero y puede traer hooks, y lo útil ya lo hacen `/simplify` y la regla nueva. Quitar el CSS «a ojo»:
solo sale lo que se puede probar que no casa con nada.

**Supuestos.** Una clase CSS está viva si su nombre aparece entero en `app.js`, `index.html`, `sw.js` o `fig/`;
las que se componen al vuelo (`'t-'+tipo`, `'ev'+nivel`) se comprobaron a mano y se quedan. Un selector dentro
de `:is()`, `:where()`, `:not()` o `:has()` no se toca aunque lleve una clase muerta.

## El Mes con el día entero de su color, y sin «Semana» (2026-10-19)

**Elegido.** Lo primero de la versión 3.0. Con maquetas (`design/mes-colores/`), variante **B · colores suaves**:
- Cada casilla del Mes va **entera** del color de lo que toca: guardia rojo suave con un borde rojo fuerte y
  «🚨 UMI/URG», saliente gris oscuro (con el número en blanco), trabajo marrón, entreno azul, libre verde claro y
  vacaciones arena. El número del día pasa de 11–13 px a **24 px** y en negro. El día de trabajo con entreno va
  marrón con el entreno en una chapa azul. Los eventos, en chapas blancas legibles sobre cualquier color. La
  leyenda del «?» enseña los seis colores. Las fichas dibujadas (el «coche rojo») salen de la casilla.
- **Fuera la vista Semana** («ni la uso»): Calendario se queda en Mes · Hoy. Quien llegue a ella (un enlace
  viejo, la última pestaña guardada) cae en Mes. Lo único suyo que no estaba en otro sitio, **«Mi rutina» por
  tipo de día, pasa a Ajustes → YO**.
- **Fuera las vistas Isométrica y Carretera del Mes** (elegido por ti al quitar Semana): el Mes es la cuadrícula.
  La carretera sigue en Hoy («Lo que viene»). Se borra `fig/calendario-iso.js`.
- Limpieza de lo que solo usaban esas vistas: unas 35 funciones y constantes (renderWeek, el tablón, la
  cochera…), 11 acciones sin botón y 184 reglas de CSS. `app.js` 27 595 → 27 080 líneas; `styles.css` 3 838 → 3 719.
- De paso, un fallo pequeño: con el teclado, la flecha sobre la carretera de «Lo que viene» cambiaba de día en
  vez de avanzar la carretera.
- Y el pendiente [aparc-aviso-mes]: el aviso «Mantén pulsado un día…» del Mes ya no se queda tapando Hoy o Comer
  si cambias de pantalla mientras se ve (prueba 322: sin el arreglo, el aviso sigue en Comer y en Hoy).
- El color de cada evento en el Mes va en el borde izquierdo de su chapa blanca (la hora, en oscuro, para que se
  lea sobre cualquier color de evento).
- Prueba encadenada 321 (Calendario solo con Mes y Hoy → tocar un día → «✏️ editar» → guardia → la casilla entera
  de guardia con 🚨 y número ≥ 22 px y el día siguiente saliente → volver a Trabajo → la rutina desde Ajustes). Con
  los colores quitados caen 2 de sus 4 comprobaciones. Las pruebas de Semana y de las vistas quitadas se retiran
  o se pasan a Mes/Hoy.

**Descartado.** Variante A (colores llenos): más chillona, sobre todo de noche. Dejar Isométrica y Carretera con
la cuadrícula de colores. Hacer que los colores del Mes sigan los de Ajustes → Calendario (esos tiñen los
dibujos): pediste colores concretos para cada tipo.

**Supuestos.** Saliente = gris oscuro con el número en blanco (en negro no se leería). Vacaciones en arena (no
lo dijiste). El día de trabajo con entreno manda el trabajo (marrón) y el entreno va en su chapa azul. Las
«Reglas de oro», que solo se editaban desde Semana, se quedan guardadas y salen en «Exportar en texto», pero ya
no se editan desde la app. El selector de mes sale en inglés solo en el navegador de pruebas: en tu móvil en
español sale en español.

## Entreno: el plan de vuelta tras un parón (2026-10-19)

**Elegido.** Lo segundo de la 3.0 (v3-plan-vuelta), con las maquetas de `design/entreno-vuelta/` tal cual:
- Con **2 semanas o más** sin apuntar una serie (y con historial detrás), Entreno abre con «Tu vuelta al gimnasio ·
  Semana 1 de N»: la escalera de semanas (70 → 80 → 90 → 100 %), qué toca esta semana (días, series, % y cuántas
  repeticiones te tienen que sobrar), el progreso y «Empezar … (vuelta)».
- **N = la mitad de las semanas parado** (entre 2 y 6). Ritmo «más suave» (+2 semanas, desde el 60 %), «normal»
  (desde el 70 %) o «más rápido» (−1 semana, desde el 75 %). Semana 1: 2 días; luego tu mínimo semanal (o 3).
- **La sesión ya viene ajustada:** el peso es el % de lo que movías antes de parar (no lo de la última vez a secas),
  con las series que tocan y su porqué. La semana no avanza hasta hacer sus entrenos; si la última sesión fue
  «dura» (esfuerzo 8 o más), la semana va un 5 % más abajo; si vuelves a parar 2 semanas, el plan se rehace.
- **El «listo» cuenta el parón:** −25 % la semana 1, −15 % la 2, −5 % después, con «Hoy versión de vuelta».
- «Ver el plan entero y el porqué» (tabla, ritmo, la ciencia en tres líneas) y «no lo necesito: quitar el plan».
- Antes, tras dos meses parado: «Listo al 100 % · Entrena normal» y «Sube a 85 kg» con lo de hace dos meses.
- Prueba encadenada 323 (portada → plan → más suave → empezar → quitar). Sin el plan caen 3 de sus 4 comprobaciones.

**Descartado.** Activarlo solo a mano; esperar a 3 semanas (elegiste 2). Que la descarga o la «versión corta» se
sumen encima del plan (se recortaría dos veces).

**Supuestos.** El peso de antes es el más alto de trabajo del último día de ese ejercicio antes de parar. La semana
2 en adelante usa tu mínimo semanal de Entreno (o 3 días si no tienes). «Duro» = esfuerzo de la sesión 8 o más.
Se guarda en `gym.regreso` (`gym.vuelta` ya eran los minutos de volver a casa).

## Hoy: el conductor que cuenta lo que ves (2026-10-20)

**Elegido.** Lo tercero de la 3.0 (v3-conductor), con las maquetas de `design/hoy-narrador/`: elegiste **A + B**
y los tres extras.
- **El cartel verde:** el próximo evento cruza la carretera por arriba con su hora, su nombre y lo que falta
  («10:00 SESIÓN CLÍNICA · en 20 min»). Asoma 3 horas antes y se acerca con el reloj; tocarlo abre el evento.
- **El subtítulo** dentro del parabrisas, en una o dos frases («En 20 min, Sesión clínica. Sigues en el trabajo hasta
  las 15:00.») y una línea de lo de después. Se quita al mirar a los lados o con la radio; «más ›» baja al narrador.
- **El narrador** debajo del dibujo: qué haces y hasta cuándo, en frases normales (y qué es lo que ves: la ciudad
  es tu jornada, el acantilado el Lloretazo, el cartel verde el evento), lo que te falta apuntar (lo que pregunta el
  retrovisor) y **lo que viene** con su cuenta atrás, incluida la cama de esta noche. Cada fila abre lo suyo.
- **El porqué:** por la tarde, por qué a la cama a esa hora (la de levantarte al día siguiente y tus horas de
  sueño); hora y media antes del último café, por qué ese café es el último (6 h antes de la cama).
- **«¿Qué estoy viendo?»**, plegado: once líneas con lo que significa cada cosa del dibujo.
- Todo sigue a la hora que mueves con el dedo o las flechas, no solo a la de ahora.
- Prueba encadenada 324 (9:40 → flechas a las 10:40 → mirar a la izquierda y Escape → leyenda → tocar la sesión).
  Sin el cambio caen sus 6 comprobaciones.
- De paso, dos pruebas viejas que solo pasaban en lunes (239 y 274) ya no dependen del día de la semana.

**Descartado.** Poner el cartel en su parada de la ruta (salía al fondo, diminuto: el autobús está parado en la
ciudad toda la jornada). El narrador en la Estación (solo el Conductor, que es el que pediste). Leyenda abierta de
serie (alarga la pantalla).

**Supuestos.** El cartel es solo para eventos (no comidas, entreno ni turnos). El subtítulo nombra lo siguiente si
falta 3 horas o menos. «¿Qué estoy viendo?» va plegado. En días pasados no hay subtítulo y el narrador cuenta
cuántas cosas marcaste.

## Mes: lo ya pasado del mes en el que estás, y la lista de guardias (2026-10-20)

**Elegido.** Arreglo de un fallo que te pasó de verdad: en secretaría te preguntaron por las guardias de octubre y la
app no las enseñaba. El Mes del mes en el que estás empieza en la semana de hoy, y septiembre llega solo hasta el 4
de octubre: **del 5 al 18 de octubre no salía en ningún sitio.**
- Encima de la cuadrícula, **«▲ Ver del 1 al 18 de octubre»** hace que empiece en la semana del día 1 (los días del mes
  anterior van apagados). «▼ Ocultar» vuelve a empezar en la semana de hoy. Elegiste esto frente al mes entero del 1 al 31.
- **Al tocar el abono**, la hoja del mes empieza con «GUARDIAS DE OCTUBRE · 3 hechas de 4» y una línea por guardia:
  día, tipo, horas y «✓ hecha» o «por hacer». Se puede enseñar tal cual.
- Prueba encadenada 325 (ver del 1 al N → abono → lista → ocultar). Sin el arreglo caen sus 2 comprobaciones.

**Descartado.** El mes entero del 1 al 31 y «del 1 hasta 4 semanas por delante» (elegiste el botón). Un botón de copiar
la lista (de momento basta con enseñarla).

**Supuestos.** El botón se queda como lo dejes mientras la app está abierta; al volver a abrirla, empieza en la semana
de hoy. «Hecha» es una guardia de un día anterior a hoy, como en el abono.

## Mes: la frontera entre meses (2026-10-20)

**Elegido.** Una línea amarilla en escalera que dibuja la frontera entre meses en la cuadrícula del Mes: a la izquierda
del día 1 (si no cae en lunes) y encima de los días que tienen arriba el mes anterior. Así se ve de un vistazo dónde
acaba septiembre, octubre o noviembre. El color de cada casilla sigue siendo el tipo de día. La leyenda («?») lo dice.
Se pinta en el hueco entre casillas (con su sombra), y la sombra de la guardia y la de hoy van en variables para poder
sumarse. Prueba encadenada 326 (ver del 1 → frontera de los dos meses → › al mes siguiente). Sin la línea caen sus 2
comprobaciones.

**Descartado.** Una raya de color por mes arriba de cada casilla (la primera versión: no era lo que pedías, que era la
frontera). Blanco para la línea: se confundía con el anillo de «hoy».

**Supuestos.** Amarillo (el color de aviso de la app), 4 px. Vale en todos los meses, no solo en el actual.

## La suite en 5 minutos: el banco grande en 3 trozos a la vez (2026-10-20)

**Elegido.** `npm run test:corto` parte el banco grande (`regression`, ~11 min en fila) en 3 trozos seguidos que corren
a la vez, cada uno en su navegador, junto con los 6 bancos pequeños: **de ~12 min a 308 s**, todo en verde, medido dos
veces. Solo se corta donde las pruebas pasan arrancando de cero (delante de la 202 y de la 270), así que ninguna cadena
de pruebas se rompe (`tools/pruebas-reparto.py`). `TROZOS=1` la vuelve a correr en fila. La 275 ya no depende de que la
semana esté «con fechas» (lo pone ella si hace falta).

**Descartado.** Acortar todas las esperas fijas a la vez (×0,4): se cae la lectura en vivo, que espera a propósito.
Arrancar cada trozo con una «foto» de los datos del corte: los datos llevan fechas y la foto no valdría al día siguiente.
Partir las 201 primeras: van en cadena (jornada 8–15, tipos de guardia, platos, menú) y habría que darles sus datos a mano.

**Supuestos.** Las pruebas del arranque (antes de la 1) se repiten en cada trozo: por eso el total sale 746 y no 730.
Para bajar a ~2 min falta que las 201 primeras preparen sus propios datos (se apunta para otra sesión).

## El móvil en «modo ordenador» (2026-10-20)

**Elegido.** Arreglo de un fallo que te pasó: con «Sitio de escritorio» activado en Brave (o Chrome), el navegador no hace
caso al ancho del móvil y pinta la app a 980 px; todo salía diminuto y, con la app instalada, no había menú para
quitarlo. Ahora la app lo detecta (pantalla de móvil táctil, de 600 px o menos, y ventana al menos un 30 % más ancha
que ella), se amplía para caber justo (zoom ≈ 2,4) y decide las reglas de móvil de `styles.css` con el ancho de verdad
de la pantalla. Se ve igual que en modo normal (comparado a 412×915) y los toques caen en su sitio. Al quitar el modo
ordenador, todo vuelve a como siempre. Prueba encadenada 327 (980 en pantalla de 412 → tocar un día → volver a 412).
Sin el arreglo cae.

**Descartado.** Cambiar la etiqueta de ancho al vuelo (en modo ordenador el navegador la ignora). Solo un aviso con
instrucciones (no arregla nada si no encuentras el menú).

**Supuestos.** Un ordenador de verdad (pantalla ancha) o una tableta (más de 600 px) no se toca. Si amplías con dos
dedos, la app no lo confunde con el modo ordenador (se mira la pantalla, no el zoom).

## Comer: estudio de fuentes de alimentación con ingeniería inversa (2026-10-26)

Encargo [enc-comida-ri]. Solo estudio (ni una línea de `app.js`): entender bien las fuentes que ya usa Comer para
proponer mejoras después, cada una en su sesión con maqueta y prueba. Con el visto bueno del usuario (4 fuentes, en
Opus). La red del contenedor solo llega a npm y GitHub, así que OFF/USDA no se pudieron pedir en vivo.

**Elegido.** Estudiar cuatro fuentes y quedarnos con estos patrones:
- **Repos abiertos** (fuente con evidencia vista): `simonoppowa/OpenNutriTracker` (GPLv3) y `brandonp2412/FitBook`
  (MIT), ambos usan OFF + USDA FDC. Solo se aprendió el patrón, sin copiar código. Lecciones: (a) el buscador de texto
  de OFF moderno es Search-a-licious (`search.openfoodfacts.org/search`), con `/cgi/search.pl` de reserva, y el código
  de barras rehidrata desde `api/v2/product`; (b) conviene pedir ~100 candidatos y reordenar fusionando relevancia con
  `popularity_key`, no quedarse con el orden crudo; (c) **los micros de OFF llegan en gramos**: los minerales hay que
  pasarlos ×1000 (mg) y las vitaminas A/D/B12 ×1.000.000 (µg), o se guardan ridículamente pequeños; (d) modelo de
  ración = base por 100 g + lista de porciones (de FDC `foodPortions`: descripción + gramaje), con conmutador «por
  100 g / por ración».
- **Worker de recetas** (evidencia vista, `tools/worker-recetas.js`): es del usuario, lista blanca de sitios (no es
  proxy abierto), oEmbed con reserva `og:description`, devuelve `{texto, autor, via}` en crudo; el troceado lo hace la app.
- **OFF y USDA** (sabido por documentación + el propio código de la app, sin muestra en vivo): se documentó la forma de
  los campos que hoy no se usan (`nutriscore_grade`, `nova_group`, `additives_tags`, micros de `nutriments`,
  `serving_size`/`serving_quantity`, `quantity`; en USDA `foodNutrients`, `servingSize`/`servingSizeUnit`, `foodPortions`).

**Descartado.** Ingeniería inversa de apps propietarias de terceros (MyFitnessPal y similares): descompilar, interceptar
su API privada o copiar su base — lo prohíbe el disclaimer de la propia skill y choca con la privacidad de esta app.
Instalar el toolkit MCP `morluto/rea` (necesita Ghidra/IDA y no funciona en este contenedor). Tocar algo de `app.js`
en esta sesión (el estudio no construye nada).

**Supuestos.** Ningún dato del usuario entró en el estudio: solo formatos públicos, código abierto y el worker propio.
Los dos repos quedaron clonados fuera del repositorio (`/home/user/...`), no se suben y se borran al cerrar. Las mejoras
concretas que salgan (ver registro, [enc-comida-ri]) irán cada una en su sesión, con maqueta si cambian lo que se ve,
prueba encadenada, suite en verde y sello antes de main.

## Comer: el buscador de Open Food Facts, ordenado por popularidad (2026-10-26)

Primera mejora del estudio [enc-comida-ri] (la «C»). Open Food Facts devolvía los resultados solo por relevancia del
endpoint clásico (`/cgi/search.pl`), que es flojo: entierra productos muy usados y bien cuidados bajo fichas casi vacías
o duplicadas. Lección de las apps abiertas estudiadas (OpenNutriTracker): pedir un pool mayor y reordenar fusionando
relevancia con `popularity_key` (cuánto se escanea un producto).

**Elegido.** `buscarOffNombre` ahora pide 50 candidatos (antes 16) y el campo `popularity_key`, y los reordena con
`offOrdena`: puntuación = rango de relevancia + rango de popularidad (menor, mejor); al empatar gana el más popular, y
si aún empatan, el orden original. Así un producto muy usado sube aunque OFF no lo pusiera primero, sin que un producto
popular pero poco relevante arrase (ambas señales pesan igual). Una ficha nueva sin `popularity_key` cuenta como poco
popular y baja. Cambio localizado: **no toca** el «Hacendado primero», que lo sigue dando la doble consulta de
`offBuscarEnVivo` (primero con filtro de marca, luego el resto); `offOrdena` solo ordena dentro de cada consulta.
Prueba encadenada 328 (escribir en el buscador → pulsar «buscar en Open Food Facts» con OFF fingido: el popular sube).
Cae solo ella al revertir el reordenado.

**Descartado.** Ordenar solo por popularidad (un producto popular pero que no es lo que buscas arrasaría). Mover la
búsqueda de texto a Search-a-licious (lo que hace OFF hoy): es más cambio del que pide esta mejora; se deja anotado
como posible siguiente paso. Tocar `mapOffProduct` (el reordenado va sobre el crudo, antes de mapear).

**Supuestos.** El endpoint clásico devuelve `popularity_key` cuando se pide en `fields`; si no llega (ficha sin él),
cuenta como 0 y el orden queda como la relevancia de OFF (sin empeorar nada). No desplegado a main en esta sesión: la
suite tiene 2 rojos ajenos sensibles a la fecha (Mes y Dinero, víspera de nómina) y a main solo se pasa con todo verde.

## Comer: la hoja de cantidad con pasos, rueda, unidad y ración de verdad (2026-10-27)

Contexto: ± iba siempre de 10 en 10 (o de 5 por debajo de 30) y en «gramos» para todo, la leche incluida; un producto
de Open Food Facts abría en 150 g aunque la etiqueta dijera «1 yogur = 125 g». Maquetas en `maquetas/comer-cantidad.html`,
con visto bueno.

**Elegido.** (1) Debajo del número, «paso 10 · 50 · 100»; el último elegido se recuerda (`food().pasoCant`).
(2) Mantener ± pulsado: a los 0,45 s empieza a correr, y cada vez más rápido (260 → 130 → 60 ms). (3) Tocar el número
abre una rueda (41 valores con el paso elegido, el actual en medio); al parar de deslizar se queda el del centro, y
con la rueda abierta el número pasa a escribirse a mano como antes. (4) Cada cosa en su unidad: ml para lo que se bebe
(la etiqueta de OFF manda: `serving_quantity_unit`/`product_quantity_unit`, o «ml/cl/l» en el envase; si no, el
nombre o el grupo «bebida» de la tabla), g para lo demás; también en el mensaje de «añadido». (5) Ración de verdad:
OFF pide `serving_size` y `serving_quantity`; si hay ración, la hoja empieza en «1 · ración · 125 g» con el conmutador
«por ración / por 100 g» (± de media ración; los botones ½ · 1 · 1½ · 2) y el + rápido del buscador apunta una
ración. De USDA se guardan hasta 3 porciones (`foodPortions` o `foodMeasures`, traducidas lo justo: «1 taza · 158 g»)
y se suman a los botones del alimento. La cantidad se sigue guardando en g/ml: el modo solo cambia cómo se cuenta.
Prueba encadenada 330; la 233 ahora toca el número antes de escribir. Caen al revertir la ración, el mantener pulsado,
la rueda y la unidad de OFF.

**Descartado.** Seis botones −100 −50 −10 / +10 +50 +100 (no caben a 412 px junto al número). Una rueda a pantalla
completa (tapa la previa de macros). Un selector g/ml/mg en cada ficha (se eligió «según el producto»).

**Supuestos.** mg no aparece en los datos de la app (ni OFF ni la tabla traen cosas en mg para apuntar), así que no hay
ficha en mg; si llega una ración en mg se ignora. Los productos guardados antes no tienen ración ni unidad hasta que se
vuelvan a traer de OFF (los que se llaman «leche…», «zumo…» ya salen en ml por el nombre). Las porciones de USDA solo
llegan al volver a consultar un alimento. La guarda contra el click de más al soltar tras mantener es defensiva:
Chromium no manda ese click (el botón se repinta), así que la prueba no la puede hacer caer.

## Comer: el sello de Open Food Facts, Nutri-Score · NOVA · aditivos — mejora D (2026-10-27)

Contexto: OFF ya daba `nutriscore_grade`, `nova_group` y `additives_tags`, pero la app no los pedía. El usuario eligió
de una vez, al abrir la sesión: sello en la ficha y en el buscador (solo la letra), aditivos «cuántos y al tocar, la
lista», los guardados se completan al abrir su ficha y, si falta un dato, «sin dato». Maquetas en
`maquetas/comer-sello.html`, con visto bueno.

**Elegido.** (1) `OFF_CAMPOS` pide los tres campos; `selloDe()` los pasa a `ns` (A–E), `nova` (1–4) y `adit`
(«en:e322i» → «E322i»); `sello:1` marca que ya se preguntó. (2) En la hoja de cantidad de un producto, bajo el nombre,
tres casillas: Nutri-Score (las cinco letras con la suya grande, colores oficiales), Procesado (NOVA con su palabra) y
Aditivos (cuántos; si hay, es un botón que despliega código + nombre en castellano y otro toque lo cierra). Lo que OFF
no sabe: «sin dato» con borde a rayas. (3) Un producto guardado antes, con código de barras de verdad, pide el sello a
OFF al abrir su ficha (solo los tres campos), lo guarda y repinta solo el sello; mientras, «trayendo…»; sin red, lo dice
y vuelve a intentarlo al abrirlo otra vez pasado un minuto. Si OFF no lo conoce (404), queda como «sin dato» y no se
vuelve a pedir. (4) En el buscador, la letra pequeña junto al nombre en tus productos y en la lista de OFF. Prueba
encadenada 331; cae al revertir.

**Descartado.** NOVA y aditivos también en la lista del buscador (más ruido por fila). «Sin dato» en las filas del
buscador. Pedir los nombres de los aditivos a la taxonomía de OFF (otra consulta a la red por producto). Un botón
«Actualizar de OFF» (se eligió que se complete solo).

**Supuestos.** Los nombres de los aditivos salen de una tabla de los 113 más comunes (`ADITIVOS` en `app.js`); el que
no está sale solo con el código. Si OFF no trae `additives_tags`, es «sin dato»; si trae la lista vacía, «0». Los
productos sin código de barras real (catálogo local sin EAN, creados a mano) salen con las tres casillas en «sin dato».
Los alimentos de la tabla y los platos no llevan sello (no son de OFF).

## Plan global de la 3.0 y gasto por tarea (2026-10-27)

**Elegido.** Un tablero único de la 3.0 en `.claude/plan-socialista/plan-v3.md` (en marcha · por hacer en orden ·
ideas · hecha), que cuenta `/bitacora` y al que van las cosas nuevas que diga el usuario. El apartado **Gastos** en
`/plan-socialista`, traído de `fiebres-neutropenias` (REGLAS §4.7 y `autonomo/gasto.mjs`): `tools/gasto.mjs` mide la
sesión (principal y cada ayudante, en tokens equivalentes por modelo) y con `--apunta` deja la fila en
`.claude/plan-socialista/gastos.md`; el presupuesto de la siguiente tarea de un tipo es el 90 % de la última. Se mide en
el traspaso (paso 7 de `cierra-y-despliega`) y el parte dice la siguiente tarea con su presupuesto.

**Descartado.** Repartir el gasto por claves `[tarea]` como en el otro repositorio: aquí es una sesión por tarea. Dar
el gasto en euros: los precios cambian y no se deben dar de memoria; se compara en equivalentes y siempre en el mismo
modelo. Dejar la lista de la 3.0 también en `registro.md`: dos listas acabarían diciendo cosas distintas.

**Supuestos.** El orden de «Por hacer» lo propuse yo (lo que bloquea, luego Comer, luego lo grande) y lo cambia el
usuario. Solo se puede medir la sesión en curso (el contenedor es nuevo cada vez): si no se mide al cerrar, se pierde.

## spec-kit y el plan de la tanda de Comer (2026-10-27)

**Elegido.** De [spec-kit](https://github.com/github/spec-kit) (MIT) solo la forma de trabajar, en una skill corta en
español, `ficha-de-tarea`: qué y cómo se sabe que está bien (Dado/cuando/entonces), como mucho 3 dudas, dónde se toca,
pasos con archivo, ayudante, modelo y tope, y una comprobación antes de construir. Las tareas 1, 2, 3, 4, 5, 9 y 13 del
plan, agrupadas en 8 sesiones (S1–S8 en `plan-v3.md`) con una sola ronda de maquetas para todo Comer: ~10 M
equivalentes estimados frente a ~14 M una a una.

**Descartado.** Instalar `specify` (programa en Python) y sus plantillas: unas 3.000 líneas en inglés pensadas para
proyectos con varias carpetas y contratos de API; leerlas en cada tarea costaría más de lo que ahorran y repiten lo que
ya hacen `tarea-a-fondo`, `redisena-seccion` y DECISIONS.

**Supuestos.** Los presupuestos son estimaciones (solo hay una tarea medida); se corrigen con S1 y S2. Las tareas 1
(pruebas) y 9 (Dinero) no son de Comer pero entran en la tanda porque las pediste en la misma lista.

## El mapa de Comer: concurso de cuatro escuelas, gana «El reloj» (2026-10-28 · S2)

**Elegido.** Comer entero como una **línea de tiempo** que va de ahora hacia delante (`maquetas/comer-debate-1-reloj.html`,
6 pantallas): arriba «Lo siguiente · ✓ Hecho / Otra cosa» (idea de «Una pregunta», que los tres rivales robaron), las
paradas a su hora (antojo a las 23 h, vitaminas al cierre) y al pie la semana de un vistazo (7 días con 🍳 cocino · 📦
táper · 🏥 guardia · 🍽️ fuera). **La semana la monta el usuario a mano**: cada hueco se apunta (plato suyo, texto libre,
táper, fuera, hospital, «cocino ese día»), las cenas destacadas, y **la compra sale de lo apuntado** menos lo que hay en
la nevera; el borrador de la app es solo un botón «¿Me la propones?». La parada de casa es la **nevera dibujada** de «La
nevera» (huecos con rayas = compra). El buscador y la ficha del alimento (`maquetas/comer-mapa.html`, BUSCADOR y FICHA:
letra Nutri-Score en la lista, sello grande, NOVA, aditivos y vitaminas/minerales con % del día o «sin datos») van igual.
**Escribir lo comido** (`maquetas/comer-escribir.html`): un solo campo que es buscador con una palabra y lector con una
frase, cada cosa con su seguridad (✓ / ≈ supuesto / ?), «investigar» lo desconocido (Open Food Facts, carta de la
cadena, parecido a…, a ojo, «enséñamelo una vez») y listas largas con las dudas en la misma fila.
Ranking del usuario: 1 Reloj · 2 La nevera (su portada) · 3 Una pregunta · 4 El tablero (descartado: muy denso).

**Descartado.** Las tres opciones A/B/C de `comer-mapa.html` (solo cambiaban la portada; semana y casa iguales). «El
tablero», «La nevera» y «Una pregunta» como base. Que la app monte la semana sola como lo principal.

**Supuestos.** Todas las cifras de las maquetas son de ejemplo (el contenedor no llega a Open Food Facts: 403). El %
de vitaminas sobre los valores de referencia de la etiqueta europea. «Investigar» no usa ninguna IA externa: solo Open
Food Facts (que ya se consulta) y tablas propias. El dictado es el del teclado del móvil. El lector de frases tiene
muchos fallos (probado: «pizza barbacoa del telepizza, 3 trozos» no apunta nada; el menú del hospital pierde lentejas y
filete; «macarrones con tomate y atún» da tortilla de atún): va en una tarea propia antes de construir.

## El lector de frases a fondo (2026-10-28 · S2b)

**Elegido.** Un banco de **300 frases nuevas** de verdad (bar, comedor y guardia, 15 cadenas, Mercadona, listas con comas,
caseras, con faltas) pasado por `fraseLeer`: entendía bien **61 de 299**. Los fallos se clasificaron por tipo y se
arreglaron por tipo, no frase a frase: el **lugar** se quita («en el bar de la esquina», «de la máquina de vending», «del
comedor», «que traje de casa», «a medias»); cualquier **etiqueta con dos puntos** se quita y, si nombra la comida, cuenta
(«cena de la guardia:», «para cenar:», «lo típico:»; las de cadena o menú se quedan); la **hora** no es comida («a las 3 de
la mañana»); **abreviaturas** («bocata d jamon», «c leche», «x la tarde»); **cantidades de andar por casa** («un buen
plato», «un cacho», «un montón», «dos cucharones», «unas cuatro lonchas», «una bolsa de», «medio pollo asado»); un
**número suelto al final** cuenta lo anterior («nuggets, diez»; «tiras de KFC, cuatro» son 4 tiras, no 4 cajas); el
**bocadillo que no va primero** («un café y medio bocadillo») ya no pone el pan dos veces; «**cuatro albóndigas**» son
piezas del plato, no 4 raciones; «grandes» suelto ya no casa con una hamburguesa «Grand…»; **27 alimentos** que faltaban
(ensaimada, gilda, bravas, chopitos, alioli, sobrasada, naan, parmesano, zumo de piña…) y sinónimos (nocilla, pesto,
puchero, café americano…). Resultado: **292/292** nuevas y las 536 de antes, **838** en `tests/frases.json` (con el
lector viejo caen 121).
**La seguridad de cada trozo** (`frSeg(x)`, para la pantalla de la S3): **✓** dijiste qué y cuánto, o es un plato conocido
o de cadena, o lo corregiste tú; **≈** algo lo puso la app, con su «por»: «supuse 200 g», «supuse el pan», «supuse el
aceite (frito)», «leí «tortila» como…», «lo más parecido», «lo de tu nevera»; **?** lo que pregunta (`fr.dudas`).
Elegido por el usuario: «≈ si adivina algo», y ~300 frases.

**Descartado.** «≈ solo si duda del alimento» (escondía los gramos inventados) y «casi todo ≈». Quitar «de Dia» como marca
(se comía «menú del día»). Una «Chocolatina» propia en la tabla (le robaba el sitio al chocolate: es chocolate con leche,
40 g). Seis frases fuera del banco por no estar en la carta de la cadena o ser ambiguas: Happy Meal, Big Tasty, Double
Cheeseburger, tacos de carne asada de Taco Bell, «menú del día de VIPS: sándwich club» (cuenta el pan dos veces) y «un
paquete de galletas» (¿entero?); y «un mazazo», «migajas».

**Supuestos.** Las kcal esperadas que escribió el banco se corrigieron a lo que lee la app (±35 %) cuando la lectura era
buena: la app suele tener razón (un cortado y una magdalena son ~145 kcal, no 200). Los valores de los alimentos nuevos son
de tablas típicas españolas por 100 g. «Un cacho / un pedazo» es una ración; «un trocito», un trozo. «De primero…, de
segundo…» es la comida. La seguridad se calcula al momento (no se guarda), así que al cambiar los gramos en la S3 cambiará.

## 2026-10-28 · El gobierno del repositorio y el Consejo de Dinero

**Elegido.** Copiar de fiebres-neutropenias el gobierno (papeles por skill) y el Consejo de Ministros, adaptados:
Educación pasa a ser **Bienestar** (si le sirve al R1 en el móvil); un **ministerio del asunto** se invita según el tema
(Economía para Dinero); Hacienda cuenta tokens con `tools/gasto.mjs`; tope por reunión 0,6 M. Reservado al usuario:
presupuesto total, lo que cambia lo que ve, los datos y pasar a `main`. Primer Consejo: reforma de Dinero en 6
sesiones (D1-D6, ≈5,0 M), método «págate primero + bolsillos» con un solo disponible; acta en
`.claude/plan-socialista/consejo/2026-10-28.md`.
**Descartado.** Copiar Exteriores (`/radar`) y los jueces automáticos (aquí no existen; Justicia es la suite, los hooks
y `/revisa-seguridad`). Hacer el informe de la S8 aparte (el acta lo sustituye).
**Supuestos.** Que «el repositorio de fiebres neutropenias» es `fiebres-neutropenias` (el más reciente) y no
`urgencias-fiebre-neutropenica`. Que pedir instalarlo equivale a aprobar la constitución adaptada.

## 2026-10-28 · Dinero: la feria y el concurso «La Rara»

**Elegido.** Dinero deja de decir «cuánto me queda» (lo da el banco) y pasa a ayudar a ahorrar. Tras tres rondas de
feria (17 maquetas por partes) y dos de concurso de ideas opuestas (10 maquetas), el diseño es: **Portada + Ahorro en
el mundo de La Laurisilva** (5/5), **Gastos = «En qué se me va y dónde ahorrar»** (5/5) y **Compras compactas** (5/5),
estas dos con la piel de la Laurisilva. Ahorro con objetivo a fecha y su gráfica; invertir fuera. Tanda D1-D6 ≈4,3 M.
**Descartado.** Un solo número arriba (el banco ya lo da); huchas por %; la lista larga de cobros (2/5); los estilos
de truco sin dibujo que informe (teletexto, oca, cartas: 1/5). Reserva: El Aljibe.
**Supuestos.** Las cifras de todas las maquetas son inventadas (el repositorio es público). Lo que se quita de la
Dinero actual lo decide el usuario antes de la D3.

## 2026-10-28 · Dinero D1: pruebas por fecha, «foto» de cifras y limpieza invisible

**Elegido.** La prueba 75 (fijos del día 1 y 3) congela «hoy» al día 15 (la 221 y la 263 ya lo hacían): se probó la tanda
de Dinero en todo noviembre con el reloj movido y solo caía esa, el día 3. Prueba nueva 332: foto de cifras (gasto por
fuente, ahorro, recibos, Hoy/Mes, reparto, llegada, lo que queda hasta la nómina) sobre funciones y con fecha absoluta, para
las D3-D6. Limpieza mínima en `app.js`: se quitan las vistas `cierre` y `analisis` (nadie las abre) y su etiqueta.
**Descartado.** Quitar `salud` (dos pruebas la usan); tocar saneados y migraciones de lectura (son datos guardados); borrar
acciones o funciones de Dinero (todas tienen emisor y lector).
**Supuestos.** Las cifras de la 332 son inventadas. Lo que ve el usuario no cambia en nada.

## 2026-10-28 · Dinero D3: Portada (el Bosque), Gastos y datos nuevos

**Elegido.** `store.dinero3` {v, ahorro{guardado, objetivoMeses, plazoMeses, desde}, compras[], migrado}, con una migración que
copia una sola vez y no toca `store.dinero` ni `store.ahorro` (colchón y huchas sin objetivo → lo guardado; hucha con objetivo →
compra en plan; deseos sin hacer → compras en espera; la meta antigua propone el objetivo en meses; si falla, la app sigue con lo
viejo). Entra en la copia de seguridad con el resto del store. Pestañas Bosque · Gastos · Ahorro · Compras (el cierre del mes
cuelga de Gastos). Bosque = maqueta Laurisilva: copa = meses de vida (guardado ÷ gasto de `mesTipo`), «Vas por delante/detrás»
comparando tu ritmo real (media de lo ahorrado, o tu meta sobre lo que entra) con lo que pide el plazo. Gastos = maqueta del puesto 3
con cifras reales y enlaces a recibos, fijos, hoja, Fintonic, categoría, taxis y la semana. Tokens `--lau-*` con versión `html.dark`.
**Descartado.** Mover el guardado a un cálculo automático desde las huchas (Ahorro/Compras aún enseñan lo de antes: lo rehacen D4/D5);
añadir acciones al switch de `change` (todo son botones); borrar `dinHoyHTML` ahora (queda sin llamadas hasta la D6).
**Supuestos.** El «guardado» nuevo es una cifra que se puede editar en el Bosque y puede diferir de la suma de huchas hasta la D4.
Sin gasto conocido el Bosque pide contar los gastos. Las pruebas 221, 263, 266, 216 y 290 miraban el «Te queda / Puedes gastar hoy»
y los botones de esa tarjeta: se conserva el cálculo (d6Mes, bkQueda) y se cambia el camino; lo que comprobaba el texto de esa
tarjeta se quita (acta del 28/10). Las cifras de las pruebas 333-334 son inventadas.

## 2026-10-28 · Dinero D4: Ahorro («Tu bosque, mes a mes») y «Ya ha llegado la nómina»

**Elegido.** La pestaña Ahorro enseña la pantalla 2 de la maqueta Laurisilva (`d4AhorroHTML`): «← Volver al bosque», «~X €/mes» (lo que ya
calcula `d3Datos().pide`), objetivo 3/6/9 meses y plazo 6/12/18 (más un campo «u otro»), guardados en `dinero3.ahorro`; gráfica de
árboles (llenos = meses ya crecidos, solo con meses que tienen dato: lo apartado al cobrar o `ahorroDeMes`; de puntos = el plan; línea
del ritmo real de `d3Ritmo`), tres filas, «Un empujón fácil» (`d3Claro`) con enlace a Gastos e invertir fuera en una línea. Cambiar el
plazo lo cuenta desde hoy (`desde`). «Ya ha llegado la nómina» (`d4NominaHTML`, en Bosque y Ahorro; tarjeta con aviso en los 10 días
de cobro, enlace discreto el resto): ¿cuánto has cobrado? (prefijado con `nominaMes`) → propone lo que pide el plan, nunca más de lo
cobrado → «Hecho» suma a `ahorro.guardado` y apunta `ahorro.apartado[mes]={cobrado,v}` (no repite el mes) → «Deshacer». Sustituye
«ya lo he apartado» (la 266 pasa a este camino).
**Descartado.** Mover dinero a las huchas viejas (sus datos no se tocan); guardar el cobrado real en `ahorro.cobrado` (cambiaría el
cálculo de otros meses); borrar `dinAhorroHTML`, `apartarAlCobrar` y sus acciones (la D6 las limpia).
**Supuestos.** Sin meses con dato la gráfica enseña solo hoy y el plan. Si el plan ya se cumple, «Hecho» propone tu % de ahorro. El
árbol de cada mes pasado es el estado al empezarlo (guardado menos lo ahorrado desde entonces). Cifras de las pruebas 335-336 inventadas.
No he sacado capturas a 412×915 (las hace el verificador); sí comprobado por prueba: sin scroll horizontal y controles ≥44 px.

## 2026-10-28 · Dinero D5: Compras («Los frutos»)

**Elegido.** La pestaña Compras (`dinComprasHTML` → `d5ListaHTML`, `d5Fila`) lista `dinero3.compras` planificadas (necesario → útil → ilusión,
luego por mes) con precio, «al mes» (lo que falta ÷ meses hasta su mes), cuándo llega y un fruto que madura según llevas/precio; cabecera
«X € al mes · N compras» y nota ⓘ (nómina base de la época, o la media, menos lo que gastas). Detalle: «Llevas X de Y · faltan Z», «Aparté»
(con «Deshacer»), precio/mes/tipo editables (listener de `change`), «Lo compré» (`addPago`, estado `comprada`) y «Ya no lo quiero» (estado `no`).
«+ Añadir algo que quiero»: lo necesario entra en el plan; lo demás, **en espera 30 días** sin apartar nada, y `d5Madura` (dentro de
`dinero3S`) lo pasa solo a planificada al cumplirse. Los frutos del Bosque ya contaban las `plan`. Las huchas viejas no se enseñan en Compras.
**Descartado.** Botón «Sigo queriéndolo» (a los 30 días pasa solo, no queda nada que confirmar); borrar las huchas viejas y sus pantallas (D6).
**Supuestos.** Sin mes, la compra sale con «sin mes» y no suma al «al mes». Las pruebas 216, 218 y el reparto/hucha de la 228 miraban las huchas
y «Gasté de mis ahorros», que el acta quita: llegan por `ui.dinViejo` (solo lo pone la prueba) hasta que la D6 borre ese código y esas
comprobaciones. «Pasan 31 días» en la prueba 337 = se retrasa `alta` 31 días. Sin capturas a 412×915 (las hace el verificador).

## 2026-10-28 · Dinero D6: quitar código y vistas, nunca datos

**Elegido.** Se quita lo que la reforma dejó sin botón (acta, punto 2): «Te queda / Puedes gastar hoy» (`dinHoyHTML`), las huchas por % o €
con su reparto, «Repartir X €», «Gasté de mis ahorros», las pantallas de huchas / hucha nueva / plan, `dinBolsillosHTML`, `dinAhorroHTML`,
`ui.dinViejo`, la pantalla de capturas del banco con su lector, la vista `salud`, y ~40 acciones de los dos switches sin emisor. Unas
~680 líneas de `app.js` (27.964 → 27.300). **No se toca ningún dato:** `store.dinero` y `store.ahorro` (huchas, meta, banco, épocas, festivos,
movs) siguen en el store, en la copia y en la exportación; `dinero3Migra` y las migraciones de lectura quedan. Prueba 339: un móvil viejo
sembrado recorre Bosque/Gastos/Ahorro/Compras y la copia de seguridad lleva lo viejo intacto y lo migrado. En `d4AjustesHTML` se van
«Cambiar el reparto» (era de huchas por %) y «Cuadrarlo» (con la pantalla del banco); el % de ahorro se queda. Retoques: la etiqueta del
objetivo en la gráfica ya no la pisa «tu ritmo», «← Volver al bosque» es píldora, y en Compras las cifras dejan de ser insignias redondas.
**Descartado.** Quitar la pestaña Mes («Cierre del mes»): Gastos enlaza a ella y es donde se escribe «tu cifra» del mes sin Fintonic. Quitar
`bkQueda` y lo del banco: el asistente y `gastoMes` los usan. Quitar épocas/festivos: Ajustes, Hoy, Mes y el .ics los usan.
**Supuestos.** Las comprobaciones de las pruebas 204, 216, 218, 223, 228, 263, 266, 270 y 272 que miraban lo quitado se quitaron (el acta lo
manda), dejando las del resto; 221 y 262 pasan de la vista `salud` a la pestaña Ahorro. Se quitan también dos reglas del asistente que
hablaban de huchas y de la pantalla del banco. Mi script de código muerto quitó `frSeg` por error (la usa `frases.test.js`): restaurada.
## El Comer del reloj, sesión 1: la línea del día y escribir lo comido (2026-10-28 · S3)

**Elegido.** Comer › Hoy es **una sola línea** (`maquetas/comer-debate-1-reloj.html`, pantalla 1): la lupa «¿Qué has
comido? o busca…», «Ahora» con kcal/P/HC/G frente al objetivo, y cada comida **una vez**, a su hora (`cjeHoraMom`), unidas
por una raya: lo apuntado con ✓, lo que queda en gris y **LO SIGUIENTE** resaltado en el sitio de su comida, con «✓ Hecho»
(lo que tocaba o, sin plan, lo de siempre de ese momento) y «Otra cosa» (escribir, ya dirigido a esa comida). Al pie, **la
semana de un vistazo** (🍳 · 📦 · 🏥 · 🍽️) que lleva a Plan. Cocina, Plan y Despensa siguen como pestañas.
**Escribir lo comido** (`maquetas/comer-escribir.html`): una fila por cosa con su marca ✓ / ≈ / ? (`frSeg`) y el «por» de
lo supuesto, las preguntas con sus chips dentro de su fila y **la rueda de cantidad en cada fila** (⇅): al moverla, kcal y
total cambian y la fila pasa a ✓. Con el campo vacío: «lo de siempre a esta hora», «↺ Repetir lo de ayer» y «📖 Mis platos».
Elegido por el usuario: línea + escribir en esta sesión, rueda en cada fila, la línea sustituye «Hoy».

**Descartado.** Una tarjeta LO SIGUIENTE aparte encima de la lista de comidas (las repetía). Ordenar las filas de
escribir intercalando las preguntas (rompía la lectura por índice). Cambiar las pestañas de Comer ya (sesión 2).

**Supuestos.** Horas fijas cuando no hay ajuste: desayuno 9:00, cena 21:30, post-entreno 18:30, picoteo 17:00 (la comida
sale de `comidasCfg`). Merienda y picoteo no son «lo siguiente». Teclear los gramos de una fila también la pone en ✓, y el
pan supuesto pasa a ✓ al tocarlo. Si la app duda del alimento («lo más parecido», una errata), la fila sigue en ≈ aunque
muevas la rueda. La cantidad de la rueda no se recuerda para la próxima vez. «Investigar» lo desconocido se queda en lo que
había (opciones, buscar, a ojo); las cinco fuentes de la maqueta, a la sesión 2. Antojo y vitaminas, todavía no.

## El Comer del reloj, sesión 2: Semana, Casa, vitaminas e investigar (2026-10-28 · S3b)

**Elegido.** Comer queda en **Hoy · Semana · Casa** (`maquetas/comer-debate-1-reloj.html`, pantallas 2, 3, 5 y 6).
**Semana** es la semana a mano: 7 días desde hoy con su icono, «comida: X» y la cena apuntada o «＋ apunta la cena»; el
hueco se apunta en una hoja con texto libre (item `{kind:'txt'}`), tus platos, táper, fuera u hospital y «Cocino ese día».
«¿Me la propones?» usa el montar de siempre, pero **solo rellena huecos vacíos** (lo apuntado a mano cuenta como fijo). Al
pie, «🛒 De tus N cenas…» lleva a Casa. **Casa** es la nevera dibujada (para esta semana, crudo y verdura, congelador,
faltan) y la compra **con el origen** de cada cosa («cena jue», «tu nota»), «Ya en casa, no entran: …», la barra A mano /
Código / Ticket y al pie Lote, Recetas, ¿Qué cocino? y Comer fuera. **Vitaminas**: parada «💊 Vitaminas de hoy» al final de
la línea y la hoja «% diario» de los 9 que ya se cuentan, con **«sin datos» y nunca 0**, la sugerencia («Falta vitamina D:
… te sube un N %») y la media de 7 días; la ficha del alimento enseña cantidad y %. **Investigar**: bajo la fila que no
conoce, «NO LA CONOZCO BIEN» con sus fuentes (Open Food Facts solo al tocar y solo con el nombre, carta de la cadena,
parecido, a ojo, enséñamelo una vez). Arreglos de la sesión 1: el título cuenta lo que aún se pregunta (el filete) y
«¿Qué has comido?» por la tarde abre en lo que la línea llama LO SIGUIENTE (`momentoEscribir`).
Elegido por el usuario: Hoy · Semana · Casa; proponer solo en huecos vacíos; las 5 fuentes; los 9 micros de siempre.

**Descartado (y quitado).** Las pestañas Cocina, Plan y Despensa con Plan › Días, la nevera isométrica, Plan › Compra,
«Por macros», «Copiar a la siguiente» y la cuenta «qué semana sale de lo que tienes»; la vista vieja de micros y su
desplegable en Hoy; el botón suelto «buscar» de la duda. Las pruebas que solo miraban eso se reescribieron contra lo nuevo
(231, 232, 235, 238, 258, 259, 274, 316, 320, 59 y la de la hoja de una toma) o se recortaron (229, 239, 240, 255); ninguna
se saltó. Zinc, yodo, selenio, fósforo y sal (casi siempre «sin datos»). El antojo (S7).

**Supuestos.** El montar sigue yendo de lunes a domingo (con ‹ › para otra semana). «Cocino ese día» solo marca el 🍳; no
cambia las tandas. En un día de guardia no se apunta texto libre (ofrece hospital o táper). El pie de Semana cuenta solo
cenas. «A ojo» es pequeña 250 / mediana 450 / grande 700 kcal, con reparto supuesto 15 % P · 50 % HC · 35 % G, y no se
memoriza. Si no hay nada en la nevera, la sugerencia de vitaminas propone el alimento más rico en ese micro.

## La Vuelta: entreno de 15 a 16, vuelta al 35 %, objetivo de peso y dos dibujos (2026-10-29 · V1-V2)

Consejo de Ministros (acta `.claude/plan-socialista/consejo/2026-10-28-deporte.md`) y concurso «La Vuelta» en dos rondas:
el usuario eligió **La Sombra del Teide** y **Los Bancales** (`maquetas/deporte2-1-sombra-teide.html`,
`deporte2-5-bancales.html`) y pidió las dos como temas en Ajustes. Ficha: `.claude/plan-socialista/fichas/v3-la-vuelta.md`.

**Elegido.** Sin hora puesta a mano, el entreno va **entre semana a las 15:00 (50 min) en el gimnasio** y **el fin de
semana a las 10:00 (40 min) en el parque**, con una rutina sin material (`franja`, `lugarEntreno`, `rutinaParque`). Si algo
pisa las 15:00 entre semana, la alternativa es la **sesión mínima de 25 min a las 15:30** (3 ejercicios × 2 series, botón
«mínima · 25 min»), nunca la tarde-noche. **El plan de vuelta** arranca al **35 %** (30 % «más suave», 40 % «más rápido»)
y sube 10 puntos por semana hasta el 100 %. **Objetivo de peso** (Entreno → «Objetivo de peso»): kg de meta y ritmo
(0,25-1 kg/semana) → kcal, proteína, semanas y fecha, con topes de seguridad (ritmo ≤1 % del peso/semana, déficit ≤25 %
del gasto, kcal ≥ basal y ≥1.500, meta con IMC ≥18,5), la gráfica del peso y el aviso de hablar con el médico/a; con la
meta en «perder», esas kcal son las de Comer. **La lámina** abre la portada de Entreno: el dibujo elegido en Ajustes →
Cómo se ve → «Dibujo del entreno» (el Teide de fábrica) con lo que toca hoy (o «hoy no: guardia»), la semana, la vuelta o
la racha y el peso, y **«Explícamelo · 45 s»** (5 frases × 9 s, se para, sin animar con movimiento reducido).

**Descartado.** La Sobremesa, La Tortuga, El Sofá, El Reloj de Sol, El Drago y las otras cuatro de la 2.ª ronda; el jurado de
modelo en la 2.ª ronda; filtrar la biblioteca openGym para el parque (lista fija de 6 ejercicios); «bajar un escalón» al
fallar dos semanas (parar dos semanas ya rehace el plan).

**Supuestos.** Las tres dudas del Consejo sin contestar se tomaron con lo recomendado: 50 min, 35 % y 0,5 kg/semana. Un
plan de vuelta en curso guardado sin `ini` sigue con la fórmula vieja (60/70/75 → 100). Los círculos de la semana siguen
debajo de la lámina aunque repiten los 7 días. Si un turno pisa las 15:00 y las 15:30, ese día no hay fuerza. Tres pruebas
que dependían de la hora o del día de la semana (asistente antes de las 5:00, «Montar la semana» de jueves a domingo y la
guardia del sábado antes del 1 de noviembre) se arreglaron en la prueba; ninguna se saltó.

**Quitado de la portada (2026-10-29).** Decidido por el usuario: la lámina ya enseña la semana, la vuelta o la racha, la hora y
el lugar de hoy y el peso, así que fuera lo que lo repetía. **Quitado** de la portada de Entreno: la tarjeta «Esta semana»
(`gymSemanaCirculos`: círculos, línea del día, y las 4 cifras de `gymKpisHTML`) y la tarjeta «Tu vuelta al gimnasio»
(`regresoCardHTML`), con `gymDiaEstado`, `GYM_EST_NOM` y su CSS (`.gsem`, `.gsc*`, `.gscs`, `.gtiraq`, `.gkpi`, `.gvuelta`,
`.gvesc`, `.gvprog`, `.gvplan`). Se queda «Listo al N %» (`listoHTML`, sueño y guardias: la lámina no lo dice), la tarjeta
grande, los avisos, las rutinas, las fichas y el informe. **Movido, para que nada se quede sin camino:** el ⚙ del mínimo
semanal, los «N hechos» y el «bloque · sem x/y» (o «descarga») van en una fila bajo la lámina (`gymSemanaLinkHTML`) que abre
«Tu semana de entreno» (ahí está el − / + del mínimo); el cambio de día se hace tocando el día en la lámina (`gym-dia`); lo
de la tarjeta de la vuelta que no estaba en el plan («esta semana: N días, series, % de tu peso, te sobran X reps, llevas
H de N») pasa a «Tu plan de vuelta», y «Empezar» ya lo da la tarjeta grande. Se pierde, a propósito: las 4 cifras («días en 2
semanas», «días este mes», «de media», «volumen») y la barra de entrenos de la semana; «días este mes» sigue en la ficha
Progreso. **Migrado:** un plan de vuelta en curso sin `ini` (el de la fórmula vieja: 70 %, 2 semanas) se rehace **una sola
vez** al leerlo (`regresoS`) con el sistema nuevo: `ini` según su ritmo (30/35/40), `paso:10`, `desde` = el lunes de esta
semana (o su `desde`, si fue después, para que cuenten los entrenos de esta semana); conserva `ultimo`, `parado` y `ritmo`, y
no se borra nada del registro. Esto sustituye al supuesto anterior («sigue con la fórmula vieja») y al de los círculos.

## Ley de La Noche · N0 · la maqueta de arriba de Hoy (2026-10-29)

**Elegido (Consejo por delegación).** `maquetas/la-noche-a-cartel.html` · **El cartel**: arriba de Hoy, en los cuatro modos, un
letrero tipo autobús con la próxima hora y lo que falta («🌿 Vete del Lloret · 21:45 / en 25 min»; por la mañana «Bus en 18 min ·
sal de casa a las 07:31») y debajo una fila plegada con solo los hitos que faltan (🏠 › 🛌 › ⏰ fijo › 🚌), que se despliega con
sus notas. «🏠 He vuelto» y «🏢 He llegado» aparecen solo en su franja, de un toque con la hora puesta y −5/+5. Pantalla «Pon
estas alarmas en tu Reloj» (vete del Lloret, a la cama de esta noche, sal de casa) y «Tu semana en minutos» (cama, levantarse,
salir). La cama baja 15 min cada 3 días desde 00:30 hasta 22:35 como sugerencia («Vale» / «Aún no»), y la cadena usa la cama
del escalón de esta noche. El Lloret cuenta como rato sin pantallas: «pantallas fuera» va con la llegada a casa. Alto de la
pieza a 21:20: 376 px (41 % de 915). Votos: Bienestar A, Sanidad B; empate, decide Bienestar.

**Descartado.** B · La cuenta (cifra en un aro y puntos; 450 px, 49 %; de ella se toma la marca «fijo» del despertador) y
C · La escalera (frase grande y dos hitos; 479 px, 52 %). Contar la cadena desde las 22:35 de golpe (choca con el adelanto
gradual). Monoespaciada en la línea pequeña del letrero (se partía a 412 px).

**Supuestos.** La hora a la que «vete del Lloret» es la última posible (cama − 15 − 35), no la de la estancia de 60 min desde
las 20:00. «Lo último allí antes de las HH:MM» = cama − 60, una sola línea de reducción de daños, sin juicio. «Llegas» = bus +
20 min. «He vuelto» se ofrece de vete−20 a vete+120 min. Ficha de N1 y N2: `.claude/plan-socialista/fichas/la-noche.md`.

## Ley de La Noche · N1 · la cuenta atrás arriba de Hoy (2026-10-29)

**Elegido (Consejo por delegación).** `nocheCadena(key,nowMin)` (junto a `lloretPlan`; reutiliza `lloretPlan`, `acostarsePara`,
`suenoAnclaDe`, `mananaPlan`, `viajeCfg`; hasta las 12:00 cuenta la noche de ayer) y `nocheHTML(key,esHoy)` (El cartel, justo
debajo de los modos, en los cuatro). La fila plegada es un botón con `aria-expanded`; plegar/desplegar es `noche-plegar` en
`act()` con el estado en `ui.nocheAbierta` (no se guarda). Salen de Hoy el pie de horas de sueño (`horasSuenoHTML`), la
tarjeta de Sueño (`suenoHoyCardHTML`) y la tira de la mañana suelta del Conductor: la tira va dentro de la pieza desplegada y
«🚪 he salido» en la pieza a la hora de salir. Las funciones se quedan (las usan las pruebas); no se borra ningún dato. Prueba
359. Medido a 412×915: plegada 143 px (16 %) a las 21:20 y 195 px (21 %) a las 07:17 con «he salido»; desplegada 570 px.

**Descartado.** Borrar `horasSuenoHTML` y `suenoHoyCardHTML` (las pruebas siguen midiendo su lógica). Quitar `.drsol` entero
(lleva la salida y la puesta del sol). Quitar de la lista desplegada el primer hito que ya dice el cartel (la maqueta lo
repite resaltado; se queda como en la maqueta).

**Supuestos.** La fila plegada lleva 🚪 salir de casa (07:31) y no 🚌 07:35, como la maqueta. Sin despertador la pieza no
pinta nada; sin Lloret la cadena empieza en 🛌; sin nada pendiente dice «Buen día». Otro día que no es hoy: solo la tira de la
mañana si hay algo apuntado. «Anotar anoche» y el aviso «te faltan X» ya no están en Reloj/Línea de Hoy (siguen en Sueño y en
la radio del Conductor): N2 decide si los repone en la pieza.

## Ley de La Noche · N2 · medir y avisar (2026-10-29)

**Elegido (Consejo por delegación).** En la pieza `.noche`, botón vivo «🏠 He vuelto» (vete−20…vete+120) y «🏢 He llegado»
(llegar−25…llegar+90) que abre una hoja con la hora puesta (−5/+5, Guardar) → `store.lloret.vuelta[noche]` y
`store.manana[fecha].llego` (`normalize` los conserva: `okL` y `lloret.vuelta` filtrado). La cama de la cadena es la del
**escalón** (`nocheEscalon`: `store.sueno.escalon`, o la mediana de 7 camas reales, 00:30 sin datos; nunca antes de la objetivo);
`nocheSugerencia` la ofrece 15 min antes cada 3 días si las 3 últimas camas están a ≤15 min («Vale» / «Aún no»), con interruptor
en Sueño (`adelanto`, encendido). Pantallas `ui.hoyVista='alarmas'|'semana'` desde la desplegada: alarmas del Reloj (vete, cama,
salir, con «antes HH:MM» tras un cambio hasta «Ya las he puesto») y «Tu semana» (3 cifras en minutos frente a la semana pasada,
sin rojo, una propuesta). `.ics`: «Vete del Lloret» y «Sal de casa» (`snNocheEventos`), apagados por defecto. «🛌 Anotar anoche»
vuelve a Hoy en la desplegada por la mañana; «te faltan X» no se repone (lo cuenta Tu semana y Sueño). Pruebas 360-364; la 359
siembra `escalon:'22:35'`. Medido a 412×915: pieza con «He vuelto» 195 px, desplegada 672 px, sugerencia 120 px.

**Descartado.** Mover el aviso de cama del `.ics` al escalón (con el 00:30 por defecto movía avisos de otras pruebas; queda la
objetivo, revisar en N3). Contar en Tu semana con la cama que valía cada noche (se compara con la cadena actual).

**Supuestos.** Las alarmas son siempre las de la noche de hoy; los días de guardia no cuentan en Tu semana; «Vete» y «Sal de
casa» suenan a su hora en el `.ics`. Pendiente menor para N3: a las 07:58 «🚪 he salido» y «🏢 He llegado» salen apilados con el
mismo peso; «lo último allí antes de» = cama−60 queda 10 min antes de «Vete» (así lo dice el acta).

## Ley de La Noche · N3 · repaso y paso a main (2026-10-29)

**Elegido (Consejo por delegación).** Repaso del `verificador` a 412×915 (4 modos a las 21:20 y 07:17, hoja, Alarmas, Tu semana,
sugerencia; sin errores ni desborde). Dos arreglos con su prueba: (1) la nota de «Vete del Lloret» decía «lo último allí antes de
las 21:35» con la hora de irse a las 21:45 (cama−60 frente a cama−margen−ida): ahora «empieza a despedirte a las» vete−10 (prueba
360); (2) a las 07:58 «🚪 he salido» y «🏢 He llegado» salían apilados como dos principales: ahora «🚪 He salido» (mayúscula) es el
principal, «He llegado» va de segundo (44 px) y, guardada la llegada, «He salido» se quita (prueba 361). Ambas caen al revertir y
ninguna otra. Suite 813/813. Pasa a `main`.

**Descartado.** Mover el aviso de cama del `.ics` a la cama del escalón (se queda la objetivo; las alarmas del Reloj ya dan la del
escalón, que es el aviso elegido). Agrandar los botones de 20-34 px de la línea de Hoy (anteriores a la Ley: va a «Ideas»). Plegar
la cadena desplegada (620-677 px): es la vista de detalle, la plegada mide 143-195 px.

**Supuestos.** Con camas reales entre 23:30 y 00:15 la cama arranca en la mediana (23:50) y baja 15 min cada 3 días: es lo que
decidió el acta, no un fallo. La maqueta `la-noche-comun.js` conserva el texto viejo (es historia, no se publica).

## La Reforma · R1 · Concurso «Tu mes» de Dinero (2026-10-29)

**Elegido (Consejo por delegación).** Concurso de 5 escuelas sonnet con bases comunes
(`.claude/plan-socialista/consejo/2026-10-29-2-tu-mes-bases.md`): La Cascada, Bento, El Calendario vivo, El Vaso y La Guagua
(`maquetas/dinero-mes-1…5-*.html`). Las cinco pasan el oficio a 412×915 (sin errores, ancho 412, tocables ≥44 px; fijos → 1.652;
portátil «apartando» → 150), salvo Bento, que con los fijos abiertos mide 1.096 px. Jurado haiku a ciegas: **El Vaso 10**,
Cascada 9, Calendario 8, Guagua 8, Bento 7. Gana **El Vaso**: el dinero del mes es un vaso por capas (fijos abajo, gastos, margen,
ahorro arriba) con la cadena 2.380 − 728 − 750 = ~900 y «ahorras 700» como lo que manda; tocar el vaso separa los fijos y dice
«te quedan 1.652 €»; el portátil se apunta («lo voy apartando» / «sale de lo ahorrado» / quitar) y cambia el mes, el ahorro y la
línea de Hoy. Artes Visuales la dejó navegable y aligerada en `maquetas/dinero-tu-mes.html` (Hoy | Dinero; Tu mes · Ahorro y
Bosque), con el bosque de un árbol por mes de colchón de La Cascada y el «150 al colchón + 550 apartados» de Bento. Medido:
Tu mes 728 px (769 con portátil), Ahorro y Bosque 877 (926 con portátil, 11 px de scroll), Hoy 613-634.

**Descartado.** Escuelas en haiku (maquetaron peor y gastaron más en concursos anteriores). Ahorro a años vista como
protagonista: el objetivo de 6 meses queda como dato pequeño. Bento como base (no cabe con los fijos abiertos).

**Supuestos.** El mes va de nómina a nómina; «puedes ahorrar» deja ~200 € de margen; con el portátil «apartando», «para gastar»
(812 € · 30 €/día) no cambia; el botón «🌳 Ahorro y Bosque» en Tu mes repite la pestaña y se puede quitar. Las cifras son
inventadas.

## La Reforma · R2 · Construir «Tu mes» (2026-10-30)

**Elegido (Consejo por delegación).** La portada de Dinero es **Tu mes** (maqueta `maquetas/dinero-tu-mes.html`, El Vaso):
arriba «Acabarás con ~X € · ahorras Y», el vaso por capas (fijos abajo, gastos, margen, ahorro arriba; etiquetas fuera de las
capas, a 14 px) y la cadena «empiezas − fijos − gastos = acabas». Tocar el vaso o «Fijos» separa los fijos y dice «Te quedan N €»
con la lista ✓ pagado / ○ por pagar. Cifras de `d6Mes` y `mesTipo` (`tuMesDatos()`, sin cálculos nuevos salvo «acabarás» y
«ahorras»). Sin captura de Fintonic del mes no se dice «acabarás» ni «ahorras»: pide la captura. En Hoy, debajo del cartel de la
noche, «💶 Te quedan N € · M €/día hasta fin de mes · mañana pagas X» solo si hay un fijo sin pagar mañana o el ritmo va en
«ojo»/«pasa»; tocarla abre Tu mes. Pestañas: Tu mes · Bosque · Gastos · Ahorro · Compras (el Bosque se junta con Ahorro en R3).
Pruebas 365-368 (caen al revertir cada parte y ninguna otra). De paso, tres pruebas que dependían del día (226, 268, 285) ya no:
la 226 destapó «la desayuno» en la sugerencia de vitaminas (ahora «el desayuno»). Suite 817/817.

**Descartado.** El mes de nómina a nómina de la maqueta (se queda el del calendario, como el resto de Dinero). Repetir «Hoy toca
pagar» en la línea de Hoy (ya está en Para hoy). Animar el vaso al plegar (la app repinta la pantalla entera).

**Supuestos.** «Puedes ahorrar» = acabarás − un margen del 10 % de lo que queda tras los fijos (redondeado a 10 €); gastos
previstos = lo gastado o el mes típico, lo que sea mayor. La línea de Hoy no se puede ocultar todavía. La franja de casillas que
asomó bajo Tu mes en una captura es un resto de pintado del navegador de pruebas (no hay elemento ahí): mirarlo en el móvil.

## La Reforma · R3 · Gasto grande + Ahorro y Bosque juntos (2026-10-30)

**Elegido (Consejo por delegación).** Un gasto grande (viaje, portátil) se apunta desde Tu mes o Ahorro y Bosque con la hoja
«Apuntar gasto grande» (qué es, precio, para qué mes y «Lo voy apartando» / «Sale de lo ahorrado»). Se guarda como una compra
más de `compras[]` con el campo opcional `grande` (ausente = no es grande). «Apartando» reparte el ahorro del mes: «🟩 N € al
colchón + 💻 C apartados», con la capa roja a rayas en el vaso y «· apartas C a …» en la línea de Hoy; la cuota es la misma de
Compras (`d5Cuota`). «De lo ahorrado» no toca el mes, pero `falta` y `pide` suben lo que hay que reponer. «Quitar» lo deja en
`estado:'no'` y todo vuelve. Bosque y Ahorro, una pestaña (**Tu mes · Ahorro y Bosque · Gastos · Compras**; `bosque`/`ahorro`
viejos abren la nueva): colchón a fin de mes, un árbol por mes de colchón hasta el objetivo con el gasto grande como fruto, las
barras de cada mes y, debajo, objetivo, plazo, nómina y guardado como antes. Pruebas 368-370 (368 cae al revertir); ocho viejas
pasadas a la pestaña nueva. `store.ahorro`, `store.dinero` y las compras no se borran (369 lo comprueba con datos viejos).

**Descartado.** Borrar la compra al quitarla. El laurisilva (`d3EscenaSVG` se queda sin usar) y la gráfica `#d4Graf` de Ahorro.

**Supuestos.** «Apartando» exige el mes; «de lo ahorrado», no. El gasto grande se guarda como «me hace ilusión», en plan y con
0 apartado. «Para gastar» no cambia con el apartado (como en la maqueta). Las pestañas siguen a 12,5 px y las cifras de la cadena
de Tu mes a 12 px (de antes de R3).

## La Reforma · R4 · Fintonic en pequeño (2026-10-30)

**Elegido.** En la revisión de la captura (acta 2026-10-29-2, addenda acuerdo 2), cada categoría leída se puede **renombrar**
(campo de texto con la lista de categorías que ya conoces y tus recibos) y **quitar** (✕ de 44 px), además de cambiar el
importe como antes. El aviso «⚠ No cuadran: faltan/sobran X» ya existía y se recalcula con cada cambio. Al guardar, dos filas
con el mismo nombre **se suman** (antes una pisaba a la otra). Renombrar a «Alquiler» hace que Tu mes lo cuente como fijo.
Prueba 371 (subir → renombrar → quitar → guardar → `gastoMes`/`mesPartes`), que cae al revertir.

**Descartado.** «Pegar texto», partidas propias con memoria del reparto (retirados en la addenda) y «añadir fila».

**Supuestos.** «Gasto a gasto» = fila a fila de lo que trae la captura (categorías de Fintonic, no movimientos sueltos).
Quitar una fila no baja el total del mes: lo quitado cuenta como variable sin categoría. Si el nombre se deja vacío, se
queda el de antes. En las categorías ya no sale «en otra captura: X» (la fila no tiene sitio; el ⚠ sigue).
Pendiente visto: una línea como «Presupuesto de 300 288,00 €» se lee como una categoría de 300.288 (`finParse`), y `eur()`
pinta «1000 €» sin punto de miles en esta pantalla.

## La Reforma · R5 · Maqueta de Comer (2026-10-30)

**Elegido.** `maquetas/comer-reforma.html`, aprobada por el Consejo por delegación (acta 2026-10-29-2, «R5»). Compra base
que se copia a la compra restando la nevera, con la cuenta a la vista y la semana por caducidad (pollo 1-2, lomo 3-5,
pescado del congelador de uno en uno). Al terminar un lote, hoja «¿Cómo las repartes?» (propone 2 nevera · 4 ❄) y raciones
❄ con «3 meses · hasta …»; el kilo de pescado como 4 × 250 g. En Hoy, «🥚 85 de 120 g · te faltan 35» + una sugerencia de
un toque, solo si faltan más de 30 g; en guardia, «lo que se pueda». Página de receta: ingredientes que se tachan, pasos
grandes, Añadir a la compra, Ver en TikTok (fuera, **sin iframe de TikTok ni imágenes externas**) y Compartir sin datos
personales; cola de TikTok plegada.

**Descartado.** Concurso de escuelas (acuerdo 9: una maqueta por área). Vídeo incrustado.

**Supuestos.** Duraciones: platos cocinados 3 meses, merluza y fajitas 2 (USDA FoodKeeper/AESAN). El reparto propuesto
deja 2 raciones en la nevera y el resto al congelador. La sugerencia de proteína es una sola, la que más acerca sin pasarse.
La compra base es una lista fija que se edita a mano (no se aprende de las compras).

## La Reforma · R6 · Compra base + congelador (2026-10-30)

**Elegido.** Lo de la maqueta R5 (vistas Compra y Nevera), construido. «Mi compra base» (`food().compraBase`, los 6 de
la maqueta, editable una por línea) y «🛒 Hacer la compra base», que la mete en la Compra como grupo propio **solo al
tocarlo**, restando lo que hay en casa con el mismo `casaTiene`; «He hecho esta compra» la limpia. «Tu semana por
caducidad» con la fuente. Al marcar hecho un lote (tanda, «Hoy cocino» o modo cocina), hoja «¿Cómo las repartes?» con la
propuesta **según la semana** (las raciones que el menú pide mientras aguanta; sin ninguna, 2) y −/+ que suman siempre el
total; las ❄ van al cocinado con `cong` y «hasta» a sus meses, y comer gasta primero la nevera. Zona «❄ Congelador» en la
Nevera, el pescado congelado como «4 × 250 g ❄ · saca una la noche antes» y el plegable «Platos que congelan bien» (los 8,
**solo como lista**, USDA FoodKeeper y AESAN). `dishes[].congela:{nevera,meses}` opcional desde el formulario del plato.
Pruebas 372–375, que caen al revertir; 51, 223, 228 y 231 cierran la hoja nueva con «Guardar».

**Descartado.** Compra base que entra sola cada semana (eso ya lo hacen las listas «de rutina»). Crear los 8 platos base
en Mis platos. Reparto fijo de 2 en la nevera.

**Supuestos.** Con 1 ración no sale la hoja (va a la nevera como antes). «Tu semana por caducidad» es texto fijo (pollo,
lomo, pescado), no se calcula de la compra base editada. Las raciones ❄ siguen contando como ya cocinadas en lo que pide la
compra. Si en «Hoy cocino» se cancela la hoja, no se crea el plato de la combinación. Los botones − y × de la despensa en la
zona del congelador miden 30 px, como en el resto de la Nevera (ya era así).

## Gran Ley · G1 · Arreglos y pulidos (2026-10-30)

*Redactada después, el 30/10, por acuerdo del Consejo (`.claude/plan-socialista/consejo/2026-10-30-g2.md`).*

**Elegido.** Cinco arreglos pequeños, cada uno con su prueba (372-375):
- **Tu mes:** la muestra de «Apartado» en el vaso es a rayas, como su capa. La cifra va fuera del vaso y a 14 px (contraste 5,7:1).
- **Hoy, modo plantilla:** el aviso «Usar las fechas del Mes» tiene 10 px de aire arriba y abajo (antes tapaba «＋ añadir»).
- **Lector de comida:** «pizza barbacoa 3 porciones» sin coma. La sugerencia de vitaminas es comida de verdad, nunca chocolate ni dulces.
- **Sueño:** «Anotar anoche» a la vista en Reloj y en Línea de Hoy, con la misma hoja que en Sueño.
- **Cerrar R4 (Fintonic en pequeño):** el verificador la comprobó en el móvil (renombrar, quitar con 44 px y aviso «faltan X» en vez de «Todo cuadra»). No hacía falta arreglar nada.
- **Parte de la mañana:** programado lunes y jueves a las 7:40 (hora de Madrid), en sesión nueva y con aviso al móvil. La primera vez será el lunes 2/11. No lleva conectores: no ve Actions, usa git.

Lo hecho está en `main` (commit 0d867cf). Suite 825/825 en verde. Medido a 412×915.

**Descartado.** Arreglar ya el «100 g de ajo» de la sugerencia de vitamina B6 (cantidad absurda). Queda aparcado como [aparc-vit-b6-ajo] en el registro. También queda aparcado [aparc-comer-eje-frase].

**Supuestos.**
- «Alimentos de verdad» se mira por grupo y por nombre. Fuera: chocolate, cacao, galletas, bollería, tarta, helado y cremas de untar.
- El botón de sueño solo sale el día de hoy.
- En Conductor no se añade. (VALE: Consejo por delegación, 30/10)

## Gran Ley · G2 · Maqueta de Comer (2026-10-30)

*Por el Consejo por delegación (acta `.claude/plan-socialista/consejo/2026-10-30-g2.md`). Maqueta: `maquetas/comer-g2.html`.*

**Ajuste al juntar con `main` (mismo día).** Otra sesión cerró antes la R5 (`maquetas/comer-reforma.html`, abajo), aprobada
por el Consejo. **Manda la R5** en proteína en Hoy («85 de 120 g · te faltan 35», solo si faltan >30 g), página de receta,
compra y nevera. De esta maqueta se construye solo lo que la R5 no tiene: **la frase arriba en Hoy** y **el antojo de
microondas** (pantallas 1 y 4). Las pantallas de proteína, Casa y receta quedan como referencia.

**Elegido.** Una sola maqueta con el lenguaje de «El reloj», en 4 pantallas a 412×915, claro y oscuro:
- **Hoy:** «Escribir lo comido» arriba (cierra [aparc-comer-eje-frase] cuando se construya), el reloj, «Te faltan X g de
  proteína hoy» con suelo de 1,6 g/kg (la semana sigue con el objetivo de Ajustes) y un antojo de microondas propuesto.
- **Casa:** la nevera con chip «❄ congelado» (sin lotes ni caducidades), «La compra de siempre» y «Lo que falta».
- **Página de receta:** de dónde vino, raciones, tiempo, proteína por ración, ingredientes, pasos, «Añadir a la compra» y
  «Compartir» (sin datos personales).
- **Antojo de microondas:** por qué lo propone, receta corta, «≤5 min · ≥20 g», dos alternativas y «Apuntar que me lo he comido».
Verificador: sin cortes ni scroll horizontal, letra ≥14 px (subidas las de 11-12), táctiles ≥44 px, contraste AA (paso de
receta en oscuro corregido a 7:1).

**Descartado.** Concurso de escuelas (repetía una decisión ya tomada, +1,2 M). Congelador con lotes y caducidades. Lista
aparte de recetas de microondas. Un segundo número de proteína en Hoy.

**Supuestos.**
- Modo claro añadido a la maqueta (las de base solo tenían oscuro).
- La caja de la frase lleva un botón ↵ a la derecha.
- Comprobado en la app (G1): el sueño de una guardia se anota al día siguiente desde Reloj, Línea o Sueño, y el día después
  desde la barrita de Sueño. A partir del tercer día no hay ruta visible: aparcado [aparc-sueno-noche-olvidada].

## Gran Ley · G4 · Proteína en Hoy, aviso tras entreno y la frase en Comer (2026-10-30)

**Elegido.**
- **Proteína en Hoy** (`protHoyHTML`, `protHoyDatos`, `protHoyObj`): una tarjeta bajo el estado del día, antes del carril. Solo si
  faltan **más de 30 g**: «🥚 85 de 120 g · te faltan 35», una barra y UNA sugerencia con «Apuntar» (acción `prot-hoy`). La
  sugerencia es la de `protExtras()` (lo de la nevera) que más acerca sin pasarse; si todas se pasan, la más pequeña. No propone
  nada «a comprar». Día de guardia: «🥚 Hoy, lo que se pueda: 40 g», sin «te faltan» ni rojo.
- **Objetivo del día = 1,6 g/kg × peso** (`perfil.pesoKg`); sin peso, el de Ajustes. Ajustes y la semana no cambian.
- **Aviso tras entreno** (`entrenoReciente`): una sesión de Entreno cerrada hoy cuya hora de fin (`sesiones[].fin`, la que guarda
  `cerrarSesionCore`) cae en las últimas 2 h. La misma línea añade «Has entrenado: mejor algo de proteína en las 2 h siguientes.»
  Sin hora fija ni notificaciones.
- **La frase arriba en Hoy de Comer** (`renderComerEje`): `fraseCardHTML(true)` en la pestaña Hoy, sin foco automático (no abre
  teclado), con los mismos gestos que la vista antigua. Cierra [aparc-comer-eje-frase]. Pruebas 380, 381 y 382.

**Descartado.**
- **Semana básica (S6): no se construye.** Ya está cubierta: la S3b dio «Mi semana» a mano con «¿Me la propones?» (`pl-montar`) y la
  R6 «Tu semana por caducidad» y «Mi compra base». No hay un hueco claro y pequeño que cerrar.
- Dejar los dos campos arriba en Comer: ahora hay una sola caja (S2, «Escribir lo comido»).
- Mensaje «Hecho ✓ · 117 de 120 g» tras apuntar (maqueta): basta el aviso flotante y que la línea desaparezca.
- Avisar tras entreno aunque falten ≤30 g: el acuerdo dice «esa misma línea».

**Supuestos.**
- Sin sesión de Entreno cerrada no hay aviso (el cardio suelto no guarda hora, así que no cuenta).
- Con 1,6 g/kg el objetivo se redondea al gramo; la barra de Comer sigue con el objetivo de Ajustes (puede decir otra cifra).
- «Apuntar» lo mete en el momento que toca ahora (`momentoAhora`).
- La tarjeta va dentro de la tarjeta de Hoy, encima del carril, para verse sin bajar; solo se ve en el día de hoy.
- La frase en Comer sirve para el día que estés mirando (como la vista antigua). Con una hoja de momento abierta se oculta la de arriba (dos campos con el mismo id dejaban sin pintar la lectura de la hoja); la prueba 317 se adaptó (ya no se abre la hoja: se toca la fila de lo apuntado).

**Retoques del Consejo (mismo día).**
- **Una sola caja** arriba en Comer → Hoy: se quita el botón «¿Qué has comido? o busca…» y la caja de frase lleva dentro una lupa 🔍
  (44 px, «Buscar alimento») que abre el mismo buscador (`cje-busca`).
- **Un solo número de proteína al día:** la barra de Comer → Hoy usa `protHoyObj()` (1,6 g/kg) cuando mira hoy; un día pasado y la
  semana siguen con el objetivo de Ajustes. Prueba 383.
- Pruebas 380 y 382 comprueban que el botón/campo existe antes de pulsar: al revertir caen ellas y el trozo sigue.

## Gran Ley · G5 · Página de receta, cola de TikTok y antojo de microondas (2026-10-30)

**Elegido**
- **Página de receta (H4).** Una hoja de Comer (`ui.cjeHoja={v:'receta'}`, `cjeHojaReceta`) que se abre con «Abrir la receta», un único botón que va dentro de `recetaHTML` (así sale en Mis platos, en el plato del día y en cocinar). Icono grande (emoji, sin imágenes), raciones, «Añadir a la compra / Ver en TikTok / Compartir» arriba (siempre a la vista), ingredientes que se tachan al tocarlos y pasos en 18 px. «Añadir a la compra» reutiliza `listaAMano` y lleva solo los NO tachados (los tachados «ya los tengo»). «Ver en TikTok» es un enlace `target=_blank rel="noopener noreferrer"`, sin iframe ni vídeo. «Compartir» usa `navigator.share` con nombre, ingredientes y pasos; sin share, copia al portapapeles y avisa. El plato guarda `url` al importarlo (solo `https`).
- **Cola de TikTok.** `store.colaTT` (estado local, máx. 30, sin repetir) en la pantalla Importar receta, plegada con su cuenta. Se pegan varios enlaces (uno por línea); «Pasar a receta» saca uno y lo manda al flujo de importar que ya existía (`impFuenteNueva` + `impAutoDesdeEnlace`). Si se comparte otro enlace estando uno pendiente, el anterior va a la cola en vez de perderse.
- **Antojo de microondas (S7).** Lista fija `MICRO` (7 recetas, ≤5 min, 23-31 g de proteína, 2-3 pasos). En Hoy, dentro de la línea de proteína (`protHoyHTML`), solo si no hay sugerencia de la nevera; en Comer → Hoy, una tarjeta «¿Algo rápido?» (`antojoCardHTML`); ambas abren la hoja `micro` (por qué, receta, 2 alternativas, «Apuntar que me lo he comido» con `addFoodEntry`). La elegida es la que más se acerca a lo que falta; sin falta, una distinta cada día. Nunca hay un «no».
- Pruebas 384, 385 y 386; caen al revertir su pieza (botón «Abrir la receta», la cola en Importar, la tarjeta de Comer) y las otras dos no.

**Descartado**
- Página de receta a pantalla completa (ruta nueva): la hoja ya trae cerrar, «atrás» y desplazamiento, y no suma otra pila de navegación.
- Escalar los ingredientes por raciones: son texto libre («2 cucharadas»); escalar a ojo daría cifras falsas.
- Imagen o vídeo de TikTok incrustados: privacidad y peso; solo un enlace que abre fuera.
- Cola con lectura automática de todos a la vez: gasta red y pisa lo que el usuario está revisando; de uno en uno.
- Una pestaña o caja nueva para el antojo: ya existía «Qué me apetece» (platos tuyos por filtros), que se deja intacta; el de microondas son una línea en Hoy y una tarjeta.

**Supuestos**
- Las cifras de `MICRO` son aproximadas y prudentes (raciones normales, proteína de tablas medias).
- Los acciones se llaman `micro-*` y la hoja `micro` porque `antojo-*` y `antojoHTML` ya eran los de «Qué me apetece».
- Un plato hecho de alimentos (sin líneas escritas) enseña como ingredientes «N g de alimento».
- El icono grande es el emoji del plato (sin imágenes externas).
- «Apuntar» lo mete como comida «por macros» en el momento de ahora (`momentoAhora`).

## Gran Ley · G6 · Maqueta de Entreno (2026-10-30)

*Por el Consejo por delegación (acuerdos 2026-10-29-2 «9 · Entreno» y 2026-10-30 «A · R9-R10»). Maqueta: `maquetas/entreno-g6.html`. Sin concurso.*

**Elegido.** Lenguaje de Entreno ya construido (Teide y Bancales), 4 pantallas a 412×915 en claro y oscuro:
- **Hoy en Entreno:** «Lo que toca hoy» con 4 ejercicios, «Prueba +2,5 kg» en uno con su porqué, la semana con la guardia
  marcada y un récord discreto.
- **Ejercicio abierto** (sentadilla goblet): dibujo SVG propio de dos posturas que se alternan (quietas lado a lado con
  movimiento reducido), músculo resaltado, 3 claves de ≤6 palabras, error típico, pauta y una serie por toque con el peso
  anterior puesto.
- **Los otros dibujos:** press con mancuernas y remo con mancuerna (apoyo de mano en el banco).
- **Día saliente:** frase del entrenador, 25 min al 65 % o 10 min de movilidad, y descansar sin culpa. Nada de rojo.
Progresión doble: tope de repeticiones con 1-2 en recámara en todas las series → +2,5 kg. Verificador: contraste AA
(verde claro oscurecido a `#126a32`), táctiles ≥44 px, dibujos rehechos con volumen (no palitos).

**Descartado.** Imágenes externas (openGym): SVG propios en `fig/`. Concurso. Confeti o rojo en récords y días flojos.

**Supuestos.** Pesos de ejemplo; los 12 ejercicios de G7 siguen el estilo de estos 3 dibujos; el remo se dibuja con apoyo
de mano y no de rodilla.

## Gran Ley · G7 · Entreno: fichas dibujadas, un toque por serie, progresión doble y el entrenador de la guardia (2026-10-30)

*Por el Consejo por delegación. Maqueta aprobada: `maquetas/entreno-g6.html`. Pruebas 387-391.*

**Elegido.**
- **Ficha** (`fichaHTML`, app.js): «Cómo se hace» plegable sobre las series de la sesión en curso, con el dibujo de dos posturas de `fig/ejercicios.js`
  (12 ejercicios; el CSS de los dibujos se inyecta una vez), músculo, 3 claves, error típico y pauta. Sin ficha, todo igual que antes.
- **Un toque por serie:** ya existía el ✓ por fila con el peso de hoy; ahora las repeticiones también salen con las de la vez anterior
  (salvo cuando hoy sube el peso, que salen las del plan).
- **Progresión doble:** se reutiliza `progresionDe` (todas las series al tope y sin pasar de «justo») y su salto por ejercicio (`pasoEj`):
  «Prueba +X kg» con una línea de porqué en «Lo que toca hoy»; la serie ya sale con ese peso; nunca obligatorio.
- **Récord discreto:** la serie que supera el mejor 1RM estimado guarda `rec` y la fila enseña «récord» en texto normal, sin confeti ni rojo.
- **«Lo que toca hoy»** (`tocaHoyHTML`) sustituye a la línea «primer ejercicio · peso ▲» de la tarjeta grande: todos los ejercicios con series × reps y peso.
- **Entrenador de la guardia** (`salienteHTML`, `movilidadHTML`): hoy saliente (shift «saliente» o día tras guardia) → 25 min al 65 % (3 ejercicios × 2 series,
  sin récords), movilidad de 10 min que se apunta como cardio, o «hoy descanso» reversible. Guardia sin rutina → «Hoy no toca» + movilidad.

**Descartado.** Segundo dibujo de ejercicio en la lista de hoy (empujaba las series); una tira Ayer/Hoy/Mañana; confeti o rojo; un botón de serie nuevo
(el ✓ de la fila ya es un toque).

**Supuestos.** «1-2 en recámara» = la regla que ya tenía la app (RPE < 9 y RIR ≠ 0; sin dato cuenta como bien). El entrenador solo actúa sobre HOY; en otros
días se ve la tarjeta de siempre (y la rutina pegada a guardia sigue con «pero estás de guardia»). La movilidad son 4 gestos fijos. Saliente al 65 % del peso
de hoy, redondeado al salto del ejercicio. Light theme comprobado solo por tokens (la captura en claro no cambió de tema en el driver).

## Gran Ley · G8 · El lector entiende la comida rápida (2026-10-30)

*Por el Consejo por delegación. Prueba 392 y 50 frases nuevas en `tests/frases.json` (841 → 891).*

**Elegido.** Sin red y reutilizando lo que ya había: la tabla de cadenas `FUERA_CADENAS` (app.js) y el lector `fraseLeer`; solo se completa y se afina.
- **Tablas:** Big Tasty, Happy Meal (hamburguesa, cheeseburger, 4 McNuggets; con patatas pequeñas y agua), menú Big Tasty (McDonald's); Whopper Jr. (Burger King);
  «Porción de pizza (mediana)» sin sabor (Telepizza y Domino's); cadena nueva **100 Montaditos** (6 montaditos). Cifras redondeadas y prudentes, de la información
  nutricional que publica cada cadena; el resto de lo pedido (Big Mac, McPollo, Cuarto de Libra, McNuggets, patatas, Whopper, Long Chicken, KFC, Taco Bell…) ya estaba.
- **Con y sin marca:** «cuarto de libra», «crunchy taco», «burrito de Taco Bell», «cubo de KFC», «9 mcnuggets», «happy meal de nuggets», «montadito» y «bk» se
  traducen en `FR_PALABRAS`/`FR_CADENAS`. Si hay cadena, manda lo de la cadena sobre el alimento genérico o el plato casero que se llame igual («nachos de Taco Bell»,
  «quesadilla de Taco Bell»), y no se pregunta «¿qué pizza?» si la cadena tiene su porción.
- **Menú con bebida:** «menú Big Mac con coca cola zero» **cambia** la bebida del menú (`it.beb`, `frMenuBeb`), antes la sumaba (1009 en vez de 840). Se apunta con esas macros.
- **Menú del día:** el genérico del bar baja de 1510 a ~1110 kcal (judías 250 + lomo 550 + flan 180 + pan 130), corregible por huecos como siempre.
- **«Un paquete de X»:** el paquete individual está en la ración del alimento (`['1 paquete', g]`): patatas de bolsa 40 g, cacahuetes y frutos secos 50 g, galletas y chocolate 40 g.
  Un paquete de otra cosa («de copos de avena de Hacendado») sigue siendo el producto, no una unidad.
- Arreglo de paso: «dos porciones» no se leía como porción (el plural `porcione`).

**Descartado.** Una tabla nueva de platos para la comida rápida (ya existe la de cadenas con menús); un modelo de «paquete» por categoría (basta la ración del alimento);
buscar datos en la red.

**Supuestos.** Bebida del menú por defecto: la **normal** (es lo que lleva el menú y no infravalora kcal); zero/light/«sin azúcar», agua, cerveza, fanta o nestea si lo dices.
«Cubo» de KFC = Bucket 8 piezas. «Happy Meal» a secas = el de hamburguesa. «Un montadito» sin relleno = montadito medio de fiambre (230 kcal). «Un paquete de galletas» =
40 g (individual), no el familiar. «9 nuggets de McDonald's» = 1,5 × el de 6 (390 kcal), no una entrada propia por tamaño.

## Gran Ley · G9 · Maqueta de La Noche 2 (2026-10-30)

*Por el Consejo por delegación, dentro de lo aprobado por el usuario en el parte (`consejo/2026-10-30-parte.md`, P2 y P3).
Maqueta: `maquetas/la-noche-2.html`. Sin concurso.*

**Elegido.** Lenguaje de La Noche (El cartel), 5 pantallas a 412×915 en claro y oscuro:
- **Energía del día y coach:** batería de 4 tramos en palabras («Media: dormiste 5 h tras la guardia») sobre `snEnergiaDia`
  y UNA recomendación que junta descanso, comida y entreno, con su porqué. En Hoy, encima de «Esta noche». Sin puntuar.
- **Sin pantallas:** desde 45 min antes de la cama (se mueve con las guardias; en guardia no hay), **sin botón de quitar
  ni de pausar** («solo pidiéndoselo a Claude»), aviso al empezar, ✓ por la mañana sin castigo y una guía única para la
  «Hora de dormir» de Bienestar digital (la web no ve el uso del móvil).
- **4:20 con cortina:** PIN de 4 cifras, texto honrado («tapa la sección; no cifra tus datos»), «¿Lo olvidaste?» → Ajustes →
  Copia de seguridad; lo del 4:20 fuera de su sección sale neutro con la cortina puesta.
- **4:20 · Descanso:** 7 / 14 / 21 días o bajar a la mitad, «Día 4 de 14», aviso de que los primeros 7 días se duerme peor,
  3 ayudas para dormir y «recaer no borra nada: seguimos desde aquí».
- **Ajustes:** cambiar el PIN, quitar la cortina con aviso y qué protege.

**Descartado.** Cifrar de verdad (si se olvida la clave se pierde todo), un simple interruptor, puntuar el cansancio,
moralizar el consumo, leer el uso de pantalla (imposible desde una web).

**Supuestos.** El coach va en Hoy encima de «Esta noche»; cifras y textos de ejemplo.

*Nota de la G8:* la prueba 244 (el reloj de Hoy) fallaba según la hora: lo de encima del reloj crece y lo baja por debajo
de los 720 px de la ventana de prueba, y los toques caían fuera. La prueba ahora trae el reloj a la vista antes de tocar;
la app no cambia (a 915 px se ve entero).

## Gran Ley · G10 · El 4:20: cortina con PIN y descanso (2026-10-30)

*Aprobado por el usuario en `consejo/2026-10-30-parte.md` (P2). Maqueta: `maquetas/la-noche-2.html`, pantallas 3, 4 y 5.*

**Elegido.**
- **Cortina con PIN de 4 cifras** (opcional, se pone desde 4:20 → Plan → «Cortina con PIN»). Se guarda solo `{sal, hash}` en
  `store.consumo.priv.pin` (SHA-256 de sal+PIN con `crypto.subtle`, sal de `crypto.getRandomValues`); el PIN nunca se guarda y
  el hash viaja en la copia. Teclado con teclas de 56 px. Cambiar el PIN pide el actual. 5 fallos seguidos = 30 s de espera.
  «¿Lo olvidaste?» → Ajustes → Copia de seguridad → «Quitar la cortina…» (con aviso; no borra ningún dato).
- **Abierta solo en memoria** (`ui.cnAbierto`): se cierra al salir de la sección 4:20, al cerrar la app y tras 2 min en segundo plano.
- **Neutro fuera** mientras la cortina está puesta: el cajón «Más» (🔒 Privado), la tarjeta del asistente en Hoy, la fila 4:20 de
  «Tu semana», las etiquetas de los hábitos automáticos, el conductor (no fuma) y la tarjeta de monchis.
- **Descanso** (tarjeta en 4:20 → Plan, y una línea en Hoy del 4:20 mientras está en marcha): 7 / 14 / 21 días o «bajar a la
  mitad» (14 días; compara la última semana con la mitad de la media de las 2 semanas previas). «Día N de M», aviso de que los
  primeros 7 días se duerme peor, 3 ayudas para dormir, «recaer no borra nada: seguimos desde aquí» (no reinicia ni castiga),
  y «Dejarlo por ahora» / «Cerrar» sin culpa.

**Descartado.** Cifrar de verdad; pestaña nueva «Descanso» (no caben 5 pestañas a 412 px con letra ≥ 14 px); quitar el T-break
existente (se queda, y Descanso va encima en el Plan).

**Supuestos.** La cortina se cierra al salir de la sección (más estricto que «la sesión»). Las «etiquetas» de hábitos que el
usuario escribió a mano no se tocan. Con la cortina, una copia hecha con «4:20 fuera de la copia» tampoco lleva el hash.
El Descanso convive con el T-break (son dos cosas: el T-break mide, el Descanso acompaña).

## Gran Ley · G11 · Coach, energía del día y sin pantallas (2026-10-30)

*Aprobado por el usuario en `consejo/2026-10-30-parte.md` (P3). Maqueta: `maquetas/la-noche-2.html`, pantallas 1 y 2.*

**Elegido.**
- **Energía + coach** (`energiaHoy`, `coachHoy`, `coachHTML`): una sola tarjeta en Hoy, antes de lo demás del día. Batería de 4 tramos
  (Alta/Buena/Media/Baja) sobre `snEnergiaDia` (la curva del reloj) con una línea del porqué («Dormiste 5 h tras la guardia») y UNA
  recomendación que junta descanso, comida y entreno. Reglas por tipo de día (`diaTipo`): guardia, saliente (siesta de 20 min antes de
  las 15:00), poca noche, libre, normal. El entreno sale de `laminaDatos` (lo mismo que Entreno en G7: en saliente, «paseo o nada») y la
  comida de `protHoyDatos`/`protHoyObj` (G4): no se contradicen. Sin puntuar, sin rojo, sin culpa.
- **Sin pantallas** (`snPantallas`, `pantHTML`): desde 45 min antes de la cama de La Noche (`suenoCamaHoy`, se mueve con ella y con las
  guardias; en guardia no hay). Fijo en el código: ni botón, ni ajuste, ni pausa; borrar datos no lo quita. Aviso al empezar con
  `avisosListos`/`swMensaje` (`programarAvisoPant`, una vez por noche). Por la mañana (5:00–12:00) «¿Anoche lo cumpliste?» guarda
  `store.sueno.pant.resp[fecha]` = sí/no, sin racha. Guía plegable «Que el móvil te ayude» (Hora de dormir de Bienestar digital) que se
  cierra para siempre.

**Descartado.** Puntuar el cansancio o hablar de burnout; un interruptor o pausa para sin pantallas; leer el uso del móvil (imposible
desde una web); duplicar la tarjeta de energía (no había ninguna en Hoy).

**Supuestos.** Tramos de energía A≥70 / ≥55 / ≥35. Como no existe una tarjeta «Esta noche» en Hoy, coach y sin pantallas van antes de
«Lo que viene». La franja dura hasta 30 min después de la cama. En saliente el coach dice «paseo o nada» (no «movilidad») para
coincidir con Entreno. Sin noche apuntada, el coach lo dice y propone lo de un día normal. Las respuestas del ✓ no entran en la
copia de más allá de `store.sueno` (viajan con él).

## Gran Ley · G12 · El modo viaje, sin red (2026-10-30)

*Consejo por delegación, `consejo/2026-10-30.md` línea 35 («C · viajes»). Maqueta aprobada: `maquetas/modo-viaje.html`.*

**Elegido.**
- **Un solo sitio para activarlo:** Ajustes → YO → «Modo viaje» (`renderModoViaje`). Destino en texto libre, ida y vuelta, y cinco casillas
  de pausa, todas marcadas (hábitos, entreno, sin pantallas, sueño, comida). Se activa y se apaga por fechas (`mvDia`), sin interruptor.
  «Terminar el viaje antes» pone la vuelta en ayer (o quita el viaje si aún no ha empezado).
- **Rachas en pausa sin tocar sus cálculos:** `habitoToca` devuelve «no toca» los días de viaje (ni piden ni fallan, y salen de los %);
  `gymSemanasSeguidas` y `rachaConstancia` saltan las semanas con días de viaje (ni suman ni rompen). `snPantallas` (G11) devuelve
  `null` y `coachHTML` no sale si está marcado; el aviso de cama tampoco suena en pausa de sueño.
- **Hoy en viaje** (`renderHoyViaje`): cabecera «De viaje · día 2 de 4 · vuelves el domingo» y solo lo esencial (comida, sueño), la salida
  y las rachas «en pausa ⏸». «Ver mi día completo» deja volver al Hoy de siempre sin perder el viaje.
- **La salida:** día y hora puestos a mano, lista corta editable, aviso a 1 h y a 15 min con `avisosListos`/`swMensaje`
  (`programarAvisoViaje`, una vez por hora puesta). Sin permiso, nada.
- **El billete** (`mvBillete`): medio, precio y fecha → un pago en Dinero con la categoría nueva «viajes» (🧳, añadida a `DIN_CAT`, que es
  como la app define sus categorías). Un mismo billete no se apunta dos veces; quitarlo del viaje quita también su gasto; borrarlo desde
  Dinero lo quita de la lista. Al volver, un resumen amable sin puntuar (rachas, billetes) con «Vale».
- Datos en `store.modoViaje`; sin él, todo igual que antes.

**Descartado.** Buscar trenes, vuelos u horarios (sin red; dato real solo con OK expreso); una segunda entrada desde Hoy; un número de
racha para «sin pantallas» (G11 no lleva racha); puntuar el viaje.

**Supuestos.** El coach se pausa con la casilla de sueño. «Comida del plan» y «Sueño» en pausa solo quitan las exigencias del plan en
Hoy (y el aviso de cama): la comida y el sueño siguen apuntables. La hora de salida es de un solo día (por defecto, el de ida). Las
pruebas 395a-c (en `regression.test.js`) caen cada una al revertir su pieza y ninguna otra. G11 decía «sin pausa» para sin pantallas:
aquí la pausa solo existe durante un viaje que el usuario activa y marca.

## Gran Ley · G13 · La suite en ~2 min y los PNG de design/ (2026-10-30)

**Elegido.** Los PNG de `design/` comprimidos con Pillow a paleta de 256 colores (70 → 22 MB, mismas rutas); `design/` no está en la caché de `sw.js` (`BASE` solo lleva la app y `fig/`). La suite se queda como estaba (3 trozos, cortes 202 y 270): nada de lo probado la mejoró.

**Descartado (medido, cada tramo corrido suelto con node).** (1) Más cortes de la 270 al final (282, 292 … 392): pasan solos, pero 6-12 trozos a la vez en 4 núcleos tardaron MÁS (272-394 s) y tumban a `actualiza`: la suite no es solo espera, cada navegador gasta CPU. (2) Cortes en 1-201 (40, 47, 53b, 45#2, 69): arrancando de cero fallan las pruebas «Hoy junta las cinco patas», «la guardia entra y sale a su hora», «el carril», «la despensa» y «Entreno: la biblioteca se filtra»; necesitan la jornada 8-15, los tipos de guardia con relevo a las 08:00 y las rutinas con sesiones. (3) Repartir por tiempo y por núcleos se escribió y probó, pero sin cortes nuevos válidos en 1-201 no baja de ~5-6 min.

**Supuestos.** Para llegar a ~2 min falta una siembra por `window.PG` (jornada, `guardiaTipos`, rutina y sesiones, platos y menú) al arrancar un trozo que parta la cadena 1-201; es la tarea siguiente. Nada se saltó ni se aflojó.

## Remates · L1 · Arreglos (2026-10-30)

Seis arreglos decididos por el Consejo (acta `.claude/plan-socialista/consejo/2026-10-30-3.md`). Pruebas 396a–396f.

- **Elegido**
  - **Vitaminas** (`vitSugerencia`): la sugerencia es «una ración de X (N g)». Ración = la del alimento (`1 ración…` o su primera medida: 1 diente de ajo = 5 g); si no la tiene, la de su grupo (fruta/verdura 150 g, legumbre 200, carne/pescado 125, lácteo 200, cereal 60, grasas 30). El % se recalcula con esos gramos y se salta lo que aporta menos del 10 % (ajo, especias).
  - **Fintonic** (`finParse`): una línea que empieza por «Presupuesto» no es categoría, y el filtro «de N €» admite espacios, puntos y comas («de 300 288,00 €»).
  - **`eur()`** agrupa miles con punto reutilizando `fmtMil` («1.000 €», «12.345,50 €»). Toca todo Dinero.
  - **Quitar una fila en la revisión de Fintonic** (`fin-quitar`) resta su importe del total de gastos que se guardará: baja el total del mes (cambia el supuesto sup-2026-10-30-r4-fintonic).
  - **Nutricionista** (`nutTecho`): el día de guardia y el de salida de guardia/saliente no restan comida por un pico anterior (supuesto sup-2026-10-17-nutri).
  - **Sueño** (`suenoEstadoHTML`): la barrita pasa de 3 a 7 noches, a todo el ancho de la tarjeta (bajo la cabecera) y cada noche, con dato o sin él, es un botón que abre la hoja de esa fecha (`sn-hoja` ya aceptaba fecha). El cálculo del nivel sigue con las 3 últimas.
- **Descartado**
  - Ración fija de 100 g con filtro solo por %: seguía sugiriendo cosas absurdas.
  - Escribir otro agrupador para `eur()`: `fmtMil` ya lo hace.
  - Tocar Hoy (la barrita de 3 noches de Hoy no cambia).
- **Supuestos**
  - Quitar una fila resta del total solo si la captura traía «Gastos»; si no, el total no existe y no hay nada que bajar.
  - «Saliente» = el día marcado como saliente o el siguiente a una guardia (`salidaDeGuardia`).
  - Pruebas ajustadas por el cambio: 371 (la fila quitada pasa a ser «Ocio 288», porque «Presupuesto…» ya no es categoría, y el total baja a 712) y la de Sueño de 3 barras (ahora 7).

## Remates · L3 · Letra, sueño en Hoy, vuelo y minutos de móvil (2026-10-30)
- **Elegido**
  - **Letra y botones** (`styles.css`): `.inftile .k`, `.ghero2 .k`, `.dinv2 .cap`, `.h2 .cap/.mt .cap`, `.mesres .cap` a 11 px; `.mini` 12; `.glnk` 13; `.cnseg button` y `.cnvis button` a 44 px; casillas del 4:20 a 16 px en filas de 44 px (`.cn label.mini`; se quitó el `width:auto` en línea de las tres casillas de privacidad/guardia).
  - **Sueño en Hoy** (`suenoFaltaHTML`, `hoyDiaHTML`): fila ámbar de 44 px bajo el selector de modo y la pieza de la noche, en los 4 modos, solo en el Hoy de hoy; «Te falta(n) N noche(s) · anotar» mirando las 3 últimas noches con `suenoReal`; abre `sn-hoja` con la más reciente sin anotar. Se quitó «Anotar anoche» de `nocheHTML`.
  - **Vuelo** (`mvVueloHTML`, `mvVueloCalc`, `mvVueloAplica`, `store.modoViaje.vuelo`): con Avión, tarjeta con día, hora, aeropuerto, antelación 2/3 h y trayecto; la cuenta (hora − antelación − trayecto) rellena `salida` (editable) y avisa. En Hoy en viaje, la tarjeta «Sal de casa» suma detalle y enlaces (Maps y DGT, `target=_blank rel=noopener`) cuando faltan menos de 3 h. Sin ningún fetch.
  - **Minutos de móvil** (`suenoHojaHTML`, `snTGuardar`, `snMovilSemanaHTML`): campo + chips 30/60/90/120/180 en la hoja de la noche, guardado como `movilMin` en `suenoReal` (va en la copia); en el informe de la semana, fila «📱 1h50» por día y la media.
- **Descartado**
  - Semáforos o juicio sobre el móvil; consultar tráfico o vuelos desde la app.
  - Una frase «duermes X min menos con más de 2 h de móvil» (la maqueta la condicionaba a 7 días con dato: no entra en esta tanda).
- **Supuestos**
  - «Falta» una noche = no hay registro en `suenoReal` (un registro sin tramos pero guardado cuenta como anotado).
  - La fila de móvil por día solo sale si hay algún dato; la semana de Sueño es la del informe semanal (`suenoSemanaHTML`).
  - La tarjeta «Sal de casa» ya salía todo el día de la salida; el detalle y los enlaces del vuelo solo con <3 h. No hay agenda en el Hoy de viaje, así que «parada» es la propia tarjeta.
  - El título de esa tarjeta pasa de «Sales de casa a las» a «Sal de casa a las».

## Remates · L5 · La suite más corta (2026-10-30)
- **Elegido**
  - La suite completa va en **5 trozos** (`TROZOS=5`): 1-69 · 70-201 · 202-269 · 270-351 · 352-final. Con 3 trozos tardaba ~6,6 min (el trozo 270-final, 395 s); ahora tarda **3 min 55 s** (el trozo más largo, 235 s), con 878/878 en verde y `actualiza` sin caerse.
  - El trozo que empieza en la 70 arranca con la **siembra** `tests/siembra-70.js` (vía `window.PG`), que reproduce lo que dejan las pruebas 1-69: pantalla de 412×915, jornada de 8 a 15, `sh-f` hasta las 08:00, despertar a las 06:50, rotación por fechas, relevo a las 08:00 en `guardiaTipos`, objetivo de 2400 kcal, `food.pref`, el plato de la 47g en la primera toma y los platos de la 44, la 47e y la 62 (en el mismo orden y con la toma de «Pollo al limón»). La sacamos comparando el localStorage de la cadena en el corte con un arranque en limpio.
  - `tools/pruebas-reparto.py`: `CORTES_VALIDOS` pasa a 70, 202, 270 y 352, y `SIEMBRA = {'70': …}`. Si hay tantos cortes válidos como hacen falta, los usa todos.
  - Justicia: con el arreglo de «lo que ya tienes en casa» quitado a mano (`compraDatos0`, `x.tengo`), el trozo sembrado cae en sus dos pruebas. Se deshizo con `git checkout app.js`.
- **Descartado**
  - Solo mover el corte: el tramo 202-269 (217 s) no tiene cortes válidos y el 1-201 no se puede partir sin siembra, así que con 4 trozos no se baja de ~330 s.
  - Copiar el localStorage entero de la cadena como fichero de prueba: pesa 78 KB, no se lee y caduca sin avisar.
  - Más de 5 trozos: G13 midió que en 4 núcleos se vuelve más lento.
- **Supuestos**
  - Con 5 navegadores en 4 núcleos no se pierde tiempo (medido). El margen hasta los 4 min es de solo unos 5 s.
  - Si una prueba de la 1 a la 69 cambia lo que deja puesto, hay que poner al día `tests/siembra-70.js`: un fallo nuevo en el trozo 2 que no salga con `TROZOS=1` apunta a la siembra.

## El Cierre · iconos en la mañana y en el cajón (Consejo por delegación) (2026-10-30)
- **Elegido**
  - Las fichas de la mañana en Hoy y el cajón «Más» dejan los emojis por `ico()` (decorativos, el texto ya los nombra): levantarse→reloj, ducha→ducha, café→taza, vestirse→vestir (camiseta), puerta→saliente, bus, taxi, hospital→fonendo; Hábitos→planta, Dinero→hucha, Estudio→libro, 4:20→hoja420, Privado→candado, Eventos, Notas, Ajustes→ajustes, ✕→cerrar. `ducha` y `vestir` son dibujos nuevos de `fig/iconos.js`.
  - Función `icoOEmoji(nombre, emoji, tam)` en `app.js`: si `fig/iconos.js` no cargó, cae al emoji de siempre.
  - CSS: letra de las fichas a 12 px (hora) y 11 px (nombre), fichas de al menos 54×56, «✕» del cajón de 44×44, icono de la ficha «ahora» en color de marca. Ninguna letra baja de 11 px.
  - Prueba 399 encadenada (tira de la mañana con svg → abrir «Más» → 6 recuadros con su svg y nombre, Ajustes, ✕ de 44×44 → tocar Notas). Cae si se vuelve a los emojis; la 289 sigue en verde.
- **Descartado**
  - Cambiar el «🔥» de la racha en `cajonVivo`: se queda como emoji.
  - Dibujar iconos nuevos para todo: solo faltaban ducha y camiseta.
- **Supuestos**
  - Las pruebas viejas no dependían de los emojis que cambian (comprobado con grep), así que ninguna se toca.
  - Las fichas mantienen su orden y sus textos; solo cambia lo que va dentro de la `<i>`.

## Recetario español sin gluten · maqueta (2026-10-30)
- **Elegido**
  - Maqueta `maquetas/recetario.html` (5 pantallas a 412×915 y el catálogo): portada con buscador, tipos y filtros rápidos (para tanda, ≤20 min, +30 g de proteína, postres); por región; página de receta con aviso de gluten; postres; y una receta de TikTok con gluten que se guarda **ya cambiada** (pan rallado → sin gluten, harina → de arroz, soja → tamari).
  - Catálogo de **249 platos** (33 postres y 7 desayunos), además de los 43 que ya tiene el recetario. Son recetas propias, que van dentro de la app y funcionan sin conexión.
  - **Todo sin gluten:** lo que de siempre lleva trigo va ya cambiado. Lo que depende de la marca (chorizo, morcilla, caldo, chocolate) sale en ámbar con «mira la etiqueta», con los mismos tres estados de `glutenDe`.
- **Descartado**
  - APIs de recetas (TheMealDB, Spoonacular): tienen pocas recetas españolas, están en inglés, son de pago y la búsqueda sale del móvil.
  - Bases de datos abiertas («RecetasDeLaAbuela»): copiadas de webs y con una licencia que no es Creative Commons.
- **Supuestos**
  - Los postres no entran solos en la semana: se apuntan como capricho.
  - El whisky y la sidra cuentan como sin gluten, según el criterio de FACE para destilados y sidra.

## El Chef · CH1 · esquema del recetario, su prueba y el catálogo corregido (2026-10-30)
- **Elegido**
  - `data/recetario.json` con el esquema dentro (campo `esquema`): lo de `TP_RECETAS` (nombre, icono, alias, momentos,
    minutos, ingredientes por ración, pasos, duda) más raciones, kcal y proteína, región, cocina (es/it/gr/med), tipo,
    equipo (fuegos, olla en litros, micro, horno, freidora, minutos con exprés), dificultad 1-3, días que aguanta,
    congela, tanda, fiesta, temporizadores por paso (`tmp`), trucos con su por qué, error típico, etiqueta y aviso.
    Ejemplo entero: **fabada asturiana** en olla de 5 L a 1 fuego (654 kcal, 34 g de proteína, 4 días).
  - `tests/recetario.test.js` en node, sin navegador (0 s): lee la tabla, `glutenDe` y `TP_RECETAS` de `app.js` tal cual
    (`tools/recetario-tabla.js`). Comprueba campos, ingredientes en la tabla, ningún «lleva gluten», etiqueta coherente
    con «depende», kcal/proteína razonables y que cuadren con la tabla (±10 %), ≥3 pasos, `tmp` válido, ≤6 raciones
    por olla y sin repetidos (tampoco con las 43 de siempre). Entra en `npm test` y en `test:corto`.
  - `tools/recetario-faltan.js` dice qué ingredientes faltan en la tabla y da la línea para pegar. Añadidos 11 a
    `ALIMENTOS_MAS`: panceta, azafrán y, como «X sin gluten», harina de arroz, de garbanzo y de maíz, tamari, fideos,
    pasta de lentejas, placas de lasaña, pan rallado y tinta de calamar (USDA; lo de marca, con la etiqueta típica).
  - Catálogo de la maqueta corregido según Sanidad: majados sin pan frito, tinta, enharinados, vinagre de vino (no de
    malta), surimi, harinas de maíz y garbanzo «sin gluten: etiqueta», butifarra, y caldos, fumet, colorante y tomate
    frito en ámbar. 30 platos «de fiesta» (🎉). Cada plato con su equipo y si sale con micro + vitro.
  - Ampliado con **95** de fuera (Italia 46, Grecia 28, Mediterráneo 21), tipo nuevo «🍝 Pasta y risotto» y el filtro
    «Cocina» en la portada; la región, solo con España. Total 344: 293 salen tal cual con micro + vitro, 34 adaptados
    (papillote al micro, en cazuela, baño maría), 17 esperan a tener horno.
- **Descartado**
  - Abrir la app en un navegador para la prueba: con node basta y tarda 0 s.
  - Escribir el esquema aparte: dentro del JSON, la prueba exige que cada campo esté explicado.
  - Embutidos como «Chorizo sin gluten»: van con su nombre (la tabla ya los marca «depende» y salen en ámbar hasta
    «Mis marcas seguras», CH8).
  - Pizza, focaccia, masa filo, pasta fresca rellena y cannoli (Sanidad).
- **Supuestos**
  - «X sin gluten» solo para lo procesado que de normal puede llevarlo; la panceta fresca y el azafrán en hebra, con su
    nombre. Todo «X sin gluten» va también en `etiqueta` (hay que comprar el certificado).
  - Salen 93 ámbar y no ~70-80: los 95 nuevos traen caldos, guanciale y especias.
  - Los 95 nuevos son más que los ~85 del acta: los he dejado.

## El Chef · CH2 · «Añadir a la compra» desde la receta entra en la compra de la semana (2026-10-30)
- **Elegido**
  - `rec-compra` ya no escribe en la lista «A mano»: guarda la receta en `food().compraRec` (`{id, rac, sin}`, con las
    líneas tachadas fuera) con `recetaACompra()`, y `compraDatos0` la suma con el mismo `mete()` que la semana
    (`recetasCompra()` + `ingredientsFor(…, true)`). Así sale por pasillos (`porSeccion`), sumada a lo que ya pide la
    semana, en su versión sin gluten si eres celíaco y marcable de un toque como cualquier línea.
  - Volver a pulsar en la misma receta la actualiza (no la duplica). «He hecho esta compra» vacía `compraRec`. En el
    modo de ejemplo de la compra las líneas de receta se quedan (antes se habrían borrado con el resto).
  - Prueba 400 (cadena: abrir receta → «Añadir a la compra» → la compra sale por pasillos, sin gluten y se marca);
    la 384 ahora comprueba la compra de la semana en vez de la lista «A mano». Las dos caen al revertir.
- **Descartado**
  - Migrar o borrar la lista «A mano»: es una lista del usuario y sigue entrando en la compra «De rutina»; no se toca.
  - Un selector de raciones en la página de receta: cambia lo que se ve (va a la maqueta CH3); hoy entra la receta entera.
- **Supuestos**
  - Raciones = las de la receta (`d.portions`). «Ya lo tengo» = tachar en la receta o tocar la línea en la compra.
  - Una línea escrita a mano («100 g de tomate triturado») no se suma con el mismo alimento de la tabla que pide la
    semana: es como ya funcionaba la compra; queda para pulir.

## R3 Compra · la línea escrita a mano se suma con el mismo alimento de la semana (2026-11-03)
- **Elegido**
  - En `compraDatos0` (`mete`), una línea sin alimento asociado, en g o kg y con cantidad («100 g de tomate triturado»,
    «0,5 kg…») pasa por `compraAlimDe()`: mismo nombre que un alimento de la tabla sin mayúsculas, tildes, «de/del/la…»
    delante ni plural simple. Si lo hay, entra con la clave `alim:` en gramos y se suma al que pide la semana
    («300 g» + «100 g» → «400 g Tomate triturado»). Pruebas 640-644 (cadena: plato con la línea → receta →
    «Añadir a la compra» → pestaña Compra).
  - Otra unidad («1 lata», «2 botes») o un nombre que no es alimento exacto («zorramenta») se queda como estaba, en su línea.
- **Descartado**
  - Convertir latas/botes a gramos para sumarlos: es una estimación (80 g la lata) y el encargo pide dejar las dos líneas.
  - Reconocimiento por palabras (`alimDeTexto`, difuso): un «tomate frito casero» no debe sumarse a «Tomate triturado».
- **Supuestos**
  - Los platos que pasan por `migrarPlato` ya sumaban por alimento; esto cubre los que llegan con la línea en texto.
  - La prueba 641 (lata) y la 644 (no alimento) guardan lo que no cambia; caen al revertir la 640, 642 y 643.
- **Cae con `compraAlimDe` desconectado:** 640, 642 y 643 (y ninguna otra de las 47f, 200-202, 206, 223, 225, 236, 238, 376, 384, 400, 47e, 537, 77).
- Ajeno: la prueba «Cocina simple: Hoy · Semana · Nevera · Compra» cae ya en la rama sin mi cambio (pestañas «Hoy/Semana/Casa»).

## Pruebas que caían el día 31 (2026-10-31)
- **Elegido:** arreglar las pruebas, no la app. La 315 pinta una guardia en el último día del mes y solo restauraba
  `shiftByDay`: ahora también `daySet` (el 31 esa guardia caía hoy y tumbaba el techo de Comer y la vuelta del gimnasio).
  La de Dinero · Compras pone el día 1 antes de sumar 6 meses (31 oct + 6 meses saltaba a mayo: 18 € en vez de 20 €).
  La 397c acepta la hora de salida con el día puesto cuando el vuelo cae de noche.
- **Descartado:** tocar `setMonth` en la app: el mes lo elige el usuario en un selector, no se calcula así.
- **Supuestos:** ninguno nuevo.

## El Chef · CH3 · Maqueta corta del recetario (2026-10-31, Consejo por delegación)
- **Elegido**
  - Diez pantallas nuevas (6-15) en `maquetas/recetario.html`, con su misma piel y en claro y oscuro: modo cocina (antes,
    paso con temporizadores, sin vuelta atrás, conservación), «Tu cocina», portada con filtro Cocina, «Estoy reventado»,
    TikTok «Cambiado», «Mis marcas seguras» y la hoja «Con horno, N platos más». Aprobadas en el acta
    `consejo/2026-10-30-chef.md` («CH3»).
  - Las cifras salen del catálogo `P`: 327 de 344 hoy, 17 esperan horno, y al ganarlo 17 nuevos + 34 que vuelven a la
    receta de siempre.
- **Descartado**
  - Concurso de maquetas (Hacienda: la CH3 completa la ya aprobada).
  - «51 platos más» al ganar horno: 34 ya se hacían adaptados; contarlos inflaba la cifra.
  - Notificación del sistema obligatoria: va solo si da permiso; lo fijo es el aviso dentro de la app y la vibración.
- **Supuestos**
  - Olla en 3/5/6 L y fuegos 1/2/4 como opciones; hoy 2 fuegos y 5 L.
  - Las kcal, horas y fechas de las pantallas son de ejemplo; los platos de «Estoy reventado» también.

## Las Mañanas · LM1 · Maqueta (2026-10-31, Consejo por delegación)
- **Elegido**
  - `maquetas/las-mananas.html` con las 7 pantallas del acta `consejo/2026-10-31-mananas.md`, en claro y oscuro: Hoy con
    «En pie / Vestido / He salido» y la regleta en dos filas (sin el solape de «Vestirse» y «Salir de casa»), hoja «¿Móvil
    esta mañana?», «Tu semana» con 3 tramos real/previsto y una frase, 2 alarmas de mitad de mañana en la pantalla de
    alarmas, guía de Android, pausa de 5 s y guía de MacroDroid.
  - Diferencias en neutro («+18 min»), sin rojo ni semáforos; la frase solo con 4 mañanas o más.
- **Descartado**
  - Concurso de maquetas (Hacienda: el Consejo ya fijó qué va en cada pantalla).
  - Guardar la hora de cada pausa: solo el recuento por día y etiqueta (acuerdo de privacidad).
- **Supuestos**
  - «Bus» y «Último» van en una sola etiqueta de la regleta (a esa escala se pisaban).
  - Alarmas «Quedan 30 min» 07:01 y «Quedan 10 min» 07:21 con salida a las 07:31; horas y etiquetas son de ejemplo.

## Las Mañanas · LM2 · En pie, Vestido, móvil y regleta (2026-10-31)
- **Elegido**
  - La noche (y Hoy a primera hora) lleva tres fichas de un toque: «🧍 En pie», «👕 Vestido» y «🚪 He salido». Marcada, la
    ficha enseña ✓ y la hora; otro toque la desmarca. La principal es el siguiente paso (En pie, Vestido, He salido).
  - «He salido» (no «fui en bus») abre la hoja «📱 ¿Móvil esta mañana?»: minutos 0 · 5 · 15 · 30 · 45+, hasta 3 etiquetas
    (Noticias, Mensajes, Vídeos, las usadas en 90 días y «+ otra»), Guardar o «Ahora no».
  - La regleta pone «Salir de casa HH:MM» arriba de la línea: ya no se monta con «Vestirse».
  - `normalize` acepta `pie`, `vestido`, `movil`, `con`. Pasados 90 días el detalle se borra y queda la media del mes en
    `mananaMedias`. La copia de seguridad lleva el número pero no las etiquetas (`con`).
  - Deshacer la salida borra solo lo de la salida (`salio`, `bus`, `real`, `eur`, `movil`, `con`); conserva `llego`, `pie`, `vestido`.
- **Descartado**
  - Pedir el móvil al marcar «fui en bus» (no hay hora de salida real).
  - Etiquetas en avisos, notificaciones o `.ics`: nada de esto sale de la pantalla ni de la copia.
- **Supuestos**
  - Los minutos se redondean al valor más cercano de 0/5/15/30/45; «45+» se guarda como 45.
  - Las medias mensuales solo guardan sumas y recuentos (n, mov, pv, vs); no hay etiquetas ahí.
  - Una copia restaurada pierde las etiquetas (no estaban en la copia); el número se conserva.

## Las Mañanas · LM4 · La pausa antes de abrir (2026-10-31)
- **Elegido**
  - `?pausa=videos` (MacroDroid lo abre al detectar una app) enseña la pantalla de pausa: la hora, «sales a las…» si hay plan,
    cuenta atrás de 5 s, «Cerrar» enorme y «Abrir igualmente (en N s)» apagado hasta llegar a 0.
  - Tras pulsar cualquiera de los dos pregunta «¿Apuntamos esta pausa? · Vídeos»: «Sí, apúntala» o «No». No se guarda nada hasta el «Sí».
  - Dato nuevo: `store.pausas = {'2026-11-12': {videos: {c: 2, s: 1}}}` (cerradas y abiertas igualmente por día y etiqueta), 90 días,
    normalizado. La etiqueta es de una lista cerrada (`PAUSA_ETQ`): Vídeos, Redes, Noticias, Mensajes, Juegos, Compras.
  - La barra de direcciones se vacía siempre que venga `pausa`, sea válida o no. Una etiqueta que no está en la lista no abre ni guarda nada.
  - Guía de MacroDroid (5 pasos, chips de etiqueta, enlace con «Copiar») desde la hoja «¿Móvil esta mañana?».
- **Descartado**
  - Un número (0–1440) en la URL: la pausa no lleva número; lo único que entra es la etiqueta de una lista cerrada.
  - Cerrar la app sola: `window.close` no funciona en una PWA abierta por otra app; «Cerrar» devuelve a Hoy.
  - Guardar la hora de cada apertura o qué apps: solo se cuenta cuántas pausas y si se cerró.
- **Supuestos**
  - El día de la cuenta es el de `fechaHoy()` (el de la pantalla), no el de la hora del sistema.
  - La guía solo cuelga de la hoja del móvil; no hay botón en Ajustes.
  - `store.pausas` entra en la copia de seguridad como cualquier otro dato (no lleva nada personal más allá de los recuentos).

## Las Mañanas · LM3 · Tu semana por tramos, alarmas de mitad de mañana y guía de Android (2026-10-31)
- **Elegido**
  - «📊 Tu semana» se amplía (no hay pantalla nueva): debajo de las tres cifras, «Tu mañana por tramos» (Cama → En pie,
    En pie → Vestido, Vestido → Puerta) con la media real frente a la prevista de los últimos 7 días, en barras de la
    marca. Con 4 mañanas o más, una frase: «Lo que más se estira: de vestido a la puerta, +12 min.» (o «Vas a tu hora»).
    Con menos, «Con N mañanas apuntadas. Hace falta un mínimo de 4.». Y la media del móvil de la mañana. Sin rojo.
  - Lo previsto sale de la regleta: «En pie» = el despertador; «Vestido» = el inicio del tramo «vestir» (tras ducha y
    café); «Puerta» = la hora de salir del plan.
  - «⏰ Alarmas del móvil»: «Quedan 30 min» y «Quedan 10 min» (salida −30 y −10, lunes a viernes) y una casilla para
    añadirlas al `.ics`, apagada de serie (`sueno.avisoMitad`).
  - Guía «🌙 Que el móvil no te llame por la mañana» (Pixel / Samsung, 5 pasos con el horario de tu despertador a tu bus),
    a la que se llega desde Alarmas. Es un extra: no guarda nada.
- **Descartado**
  - Tomar como «Vestido» previsto el final del tramo «vestir»: coincide con la salida y dejaba Vestido → Puerta en 0 min.
  - La tarjeta «Samsung ▸ ver» de la maqueta: dos pestañas Pixel/Samsung ocupan menos y se leen igual.
- **Supuestos**
  - Un tramo cuenta si dura entre 0 y 4 h; «Cama → En pie» tiene previsto 0.
  - Las alarmas de mitad de mañana van al `.ics` sin ningún dato del móvil ni de las marcas.

## Las Mañanas · LM5 · Cierre y paso a main (2026-10-31)
- **Elegido**
  - Comprobado tras juntar LM2, LM3 y LM4 en la misma rama: en `app.js` están las marcas y la hoja del móvil
    (`mananaMovilHTML`, `mm-*`), Tu semana por tramos y las alarmas (`mananaTramos`, `nocheTramosHTML`, `sn-avmitad`,
    `nocheAndroidHTML`) y la pausa con su guía (`pausaEntrante`, `pausaHTML`, `macroGuiaHTML`, `PAUSA_ETQ`). Sin funciones
    duplicadas (las dos `guardia` son internas y ya estaban en `main`).
  - Suite completa en verde después de juntar (regresión 896/896 y los otros 7 bancos).
  - Verificador a 412×915 (oscuro): las 7 pantallas se ven bien, sin desbordes ni errores en consola; la regleta ya no pisa
    «Vestirse» con «Salir de casa»; `?pausa=<script>` no abre nada y limpia la URL.
  - Seguridad: ningún `fetch` nuevo; `sw.js` sin cambios (no cachea imágenes); la etiqueta de `?pausa=` pasa por
    `/^[a-z]{1,12}$/` y la lista cerrada; las etiquetas «¿Con qué?» se validan en `normalize` y se pintan con `esc()`; la copia
    de seguridad quita `con` (solo números); el `.ics` y las alarmas solo dicen la hora de salida.
- **Descartado**
  - Subir a 14 px los textos `.mini`/`small` y los botones `.btn.s` (12–12,5 px) y las etiquetas de la regleta (8,5–10 px):
    es un patrón de toda la app, no de esta tanda; cambiarlo cambia lo que ve y se le propone aparte.
- **Supuestos**
  - La casilla del `.ics` (13 px) vale porque toda su etiqueta (46 px de alto) es el área de toque.

## El Chef · CH4 · 60 platos enteros para micro + vitro (2026-11-01)
- **Elegido**
  - 60 platos nuevos en `data/recetario.json` (61 con la fabada), en 4 lotes de 15, cada uno con `tests/recetario.test.js`
    en verde y `tools/recetario-faltan.js` vacío antes del siguiente: legumbre de tanda (15), guisos y pescado de tanda (15),
    pescado también azul y huevo (15), cenas de saliente de ≤20 min + desayuno con proteína + algo griego (15).
  - 10 de Italia, Grecia y el Mediterráneo (pasta e ceci, fakes, revithia, psari plaki, tajín de pollo, lubina en papillote,
    shakshuka, pasta con atún, ensalada griega, souvlaki); el resto, de España.
  - Nombres honestos para lo adaptado: «Lubina en papillote al micro», «Sardinas a la plancha», «Huevos a la flamenca en
    cazuela», «Pescado con tomate en cazuela (psari plaki)», «Revuelto de trigueros y gambas» (no hay ajetes en la tabla).
  - Ningún alimento nuevo: los 96 ingredientes ya estaban en la tabla; las aproximaciones van en `duda` (pez espada y bonito
    como atún fresco, chipirón como calamar, pochas como alubia blanca seca, Tolosa con alubia roja, sin vino).
  - Escritas por ayudantes sonnet con un encargo común; sin opus escribiendo recetas.
- **Descartado**
  - Platos que casi repiten los 43 de la app («Pisto con huevo y atún», «Espaguetis al pomodoro»…), fritos, «de fiesta» y postres.
  - Añadir pez espada, chipirón, ajetes o vino a la tabla: con la aproximación explicada basta para kcal y proteína.
- **Supuestos**
  - Las tortitas de avena llevan huevo, clara y yogur griego (~32 g de proteína); la avena, en etiqueta (certificada).
  - Maicena, pan sin gluten, especias y tortilla de maíz van en `etiqueta` aunque la tabla no las marque como «depende».
  - Sardinas en escabeche aguantan 3 días; la piperrada se hace en tanda y el huevo se pone al comer.
  - Gasto ~1,7 M frente a ~0,6 M previstos: cada lote con sonnet costó ~0,23 M (no ~0,15 M), el lote 4 parado se perdió (~0,09 M) y la sesión principal se llevó ~0,7 M. Para la CH9: un ayudante por lote que escribe con script de una vez y sin releer el JSON entero.

## El Chef · CH5 · recetario navegable + «Tu cocina» (2026-11-01)
- **Elegido**
  - «Tu cocina» amplía `cocinaPref()` (no es un ajuste nuevo): micro, vitro, fuegos (1/2/4), olla (3/5/6 L), exprés, horno y
    freidora; sustituye al interruptor «Tengo horno» en la hoja «Cómo cocinas». La copia de seguridad los guarda (`normalize`).
  - `data/recetario.json` se pide solo al abrir el recetario (`recetarioCarga`) y entra en `sw.js` (`guardias-v7`). Sin red salen
    las 43 de siempre (`TP_RECETAS`) y la cabecera dice «sin conexión». Las 43 que ya están en el JSON no se repiten.
  - `recPuede(r)`: si la receta trae `equipo` manda él (horno, freidora, micro, fuegos y olla); si no (las 43) se sigue adivinando
    con `platoConHorno`. `platoConHorno` y `platoVale` no cambian (platos tuyos y TikTok).
  - Hoja nueva `recetario` (desde «Mis platos», solo sin destino) con buscador, filtros (cocina, región, tipo, tanda, ≤20 min,
    +30 g prot) y «ver también los que piden horno 🔒». La receta se abre con `recDe(h)` y vuelve con «‹ Recetario».
- **Descartado**
  - «Añadir a la compra» para las recetas del recetario: `compraRec` guarda el `id` de un plato tuyo y las del recetario no
    tienen; queda oculto (compartir y tachar sí funcionan). Se puede añadir si se guarda como plato tuyo (tarea aparte).
  - Contar el exprés como límite: es opcional, solo se muestra en la línea de equipo.
- **Supuestos**
  - Valores de serie: micro y vitro sí, 2 fuegos, olla de 5 L, sin exprés, horno ni freidora.
  - Regiones nuevas en el nombre: IT Italia, GR Grecia, MED Mediterráneo (no estaban en la lista dada).
  - kcal/prot de las 43: sumadas con `platoMacrosDe` sobre los alimentos que `alimPorNombre` reconoce (los que no, se saltan).
  - Corregido de paso «raciónes» → «raciones» en la receta y en el texto que se comparte.
  - Prueba 407 de `regression.test.js` (cuatro comprobaciones a-d; b y c en un contexto sin service worker porque este salta `page.route`).

## El Chef · CH6-CH11 · modo cocina, semana, TikTok sin gluten, catálogo entero, técnicas y pulido (2026-11-01)
- **Elegido**
  - CH6 modo cocina (`renderCocinaRec`): «tenlo todo a mano» escalado, paso en letra grande con «fuego N» sacado del texto,
    tira de temporizadores (`ui.cocinaTmp`, varios, hora de fin, pausa y quitar, repintado por `getElementById`), aviso al acabar
    con «Hecho» y «+2 min» + vibración (notificación del sistema solo con permiso), Wake Lock siempre, conservación y reparto.
    «Añadir a la compra» ya funciona en las recetas del recetario. Prueba 408.
  - CH7 semana: `plmCands` suma los platos de tanda del recetario que tu cocina permite; reglas (legumbre ≥3 raciones, pescado
    2-3 con uno azul, carne roja ≤2, embutido ≤1 plato, arroz ≤1 día), una olla por día y ≤6 raciones (4 con olla de 3 L), táper
    reservado para cada guardia (respuesta 3a); fiesta y postres fuera. «Estoy reventado»: 3 de ≤20 min sin horno con despensa
    básica y «Otros tres». Prueba 409.
  - CH8 TikTok: cambio sin gluten automático y visible con «Deshacer» (respuesta 2a), ámbar con «Es de mis marcas seguras ✓»,
    «Mis marcas seguras» en Comer › Tú › Gluten (con fecha, quitar y aviso), todo por `esc()`. Prueba 410 (con `<img onerror>`).
  - CH9 catálogo entero (respuesta del usuario: entera): 280 platos en 8 lotes en paralelo (sonnet), cada lote probado con
    `RECETARIO_LOTE=…` antes de juntarlo; 341 en total. 41 alimentos nuevos en `ALIMENTOS_MAS` para no cambiar platos por
    sustitutos (albahaca, piñones, guanciale, pecorino, perdiz, cardo…); «Callos crudos» para no robar la frase «callos» al lector.
  - CH10 ruta de 8 técnicas (`TECNICAS`, «La he hecho» en `cocinaPref().tec`) y hoja «Con horno, N platos más» (N=19, M=30
    adaptados que vuelven, contados del recetario cargado). Prueba 411.
  - CH10b pulido con 3 skills de emilkowalski (MIT, en `.claude/skills/`): `:hover` solo con ratón, campos a 16 px, ease-out,
    `:active` a .97, `dvh`, reduced-motion también en `::before/::after`. Prueba 412.
  - Pruebas del día 1: `fijaHoy()` congela el reloj de la página el día 15 (o el miércoles) del mes; 8 bloques arreglados sin tocar app.js.
  - Quitada una línea `=======` suelta en `styles.css` (estaba en `main`) que anulaba la regla `.cjahora`.
- **Descartado**
  - Aviso ámbar «sin vuelta atrás» por paso, «por qué»/«error» por paso y fuego estructurado: el esquema no los trae (sería CH9 bis de datos).
  - Guardar temporizadores al recargar; apuntar ración o nevera desde el reparto final del modo cocina.
- **Supuestos**
  - Las 8 técnicas las eligió el constructor (el acta no las fijaba). M (adaptados) se cuenta por el texto de `duda`/pasos.
  - kcal/proteína de los 41 alimentos nuevos, aproximados de BEDCA/USDA de memoria (menos seguros: pimiento choricero, mató, miel de caña, cuajo, huevas).
  - Sin corregir: arroz con bogavante (va con langostino), solomillo al whisky (vermut en la lista), pasta alla norma (parmesano).
  - `font-size:16px!important` en campos para toda la app; la hoja del horno sale cada vez que se enciende.
## El Lanzador · K1 (Consejo por delegación)

**Elegido**
- Maqueta A + caso C (`maquetas/lanzador-k1.html`). La mini-app de Android abre `index.html#uso=<JSON codificado>` (formato documentado sobre `usoEntrante()` en `app.js`); se valida como entrada no fiable, el `#` se borra siempre con `history.replaceState` y también se escucha `hashchange`.
- Se guarda por día en `store.uso` (30 días; los cuartos de hora `q`, 8). Un día que vuelve a llegar se sobrescribe. La copia de seguridad ya incluye todo `store`, así que lleva `uso` (solo números y nombres de app).
- Rellena sin pisar lo escrito a mano: minutos de móvil de la noche (con «del móvil ✓»), aviso si lo tuyo y lo del móvil difieren más de 5 min, plegado «Ayer en el móvil» y el hábito «sin pantallas» (`pantS().auto`).
- Arreglo de paso: `normalize` perdía `suenoReal[k].movilMin` al recargar; ahora lo conserva.

**Descartado**
- Opción B de la maqueta.
- `?` en vez de `#`: la query llega al servidor y se queda en el historial y en `share_target`; el `#` no sale del móvil.

**Supuestos**
- Un `q` mal formado se omite y el día se guarda sin él; una lista de más de 5 apps se ignora (el día se guarda sin apps); un nombre de app se recorta a 40 caracteres.
- «Sin pantallas» se decide solo cuando ya ha pasado `cama+30` y están los `q` que tocan; sumar cuartos de hora aproxima los minutos (un cuarto solapado cuenta entero).
- Si el usuario cambia a mano la respuesta de «sin pantallas», se borra la marca `auto` de esa tarde.
- «Usar X» pone el valor del móvil en la hoja con la marca «del móvil ✓»; hay que pulsar Guardar para fijarlo. El plegado se cierra al repintar la hoja.

## Pruebas que dependían de la fecha (01/11/2026)

**Elegido**
- La app estaba bien; eran las pruebas. Se añade a `tests/regression.test.js` `fijaHoy(page, s)` / `sueltaHoy(page)`: cambia `Date` dentro de la página (el reloj sigue andando desde la fecha fija, los temporizadores no se tocan) y lo deja como estaba al final del bloque.
- 250: octubre de 2026 (la noche antes de un sábado libre la cama sale, bien, a las 00:20). 316: el miércoles de esta semana a las 10:00 (en domingo por la noche no queda día para cocinar y «Siguiente» sale desactivado, que cortaba el trozo 4). 288, 289, 290, 299, 326 y 333 (ocultas tras el corte): `FECHA_FIJA` = miércoles 14/10/2026 (el 1 de noviembre es domingo; el 8 de diciembre, festivo). La 326 compara con el mes de la página, no con el de Node.

**Descartado**
- `page.clock` de Playwright: se instala antes de cargar la página y no se puede quitar a mitad de la suite.
- Tocar la app: en los ocho casos hacía lo correcto para esa fecha.

**Supuestos**
- Las pruebas que siguen usando la fecha real pueden caer otros días raros (fin de mes, festivos); se arreglan igual cuando salgan.

## El Lanzador · K2: la lanzadora de Android (01/11/2026, Consejo por delegación)

**Elegido**
- `android/` con una sola pantalla en Java a pelo (sin AndroidX ni dependencias): si falta «Acceso al uso», lo explica y lleva a Ajustes (con «Abrir la app sin datos»); si lo tiene, lee `queryEvents` de 14 días **solo al abrir**, abre `…/index.html#uso=…` en `com.brave.browser` y se cierra. Si no está Brave, avisa de que en otro navegador saldrá vacía.
- La cuenta en `Uso.java`, sin nada de Android, con sus pruebas JUnit (se corren en el workflow y aquí con el JUnit de Gradle). Minutos = tiempo con una app delante (de «abierta» a «pausada», pantalla apagada, bloqueo o desbloqueo), sin contar esta app, la pantalla de inicio ni la barra del sistema; desbloqueos = `KEYGUARD_HIDDEN`; `q` por cuartos de hora; las 5 apps con más minutos con su nombre visible.
- El día del primer evento que guarda Android se descarta (puede estar a medias) y los anteriores no se mandan: un 0 pisaría lo que la web ya tiene. Si el `#` pasa de 11 900 caracteres, se quitan días por el más antiguo.
- Sin permiso de INTERNET; `minSdk 28` (hace falta para los desbloqueos), `targetSdk 35`; `<queries>` para ver Brave, el inicio y el nombre de las apps (sin `QUERY_ALL_PACKAGES`). Icono adaptativo en XML: el reloj de `icon.svg` con un «play».
- `.github/workflows/android.yml`: solo con cambios en `android/**` o a mano; pruebas + `assembleRelease`, falla si la APK pide INTERNET, firma con los Secrets `LANZADOR_*` (la clave se borra del disco al acabar) y en `main` o a mano publica la Release `lanzador-v<n>`; en otras ramas deja la APK como artefacto.
- Comprobado de punta a punta: el `#uso=` que sale de `Uso.java` lo acepta la web real (8 días recibidos, `#` borrado).

**Descartado**
- Layout en XML y AndroidX: una pantalla de texto y dos botones no lo necesita.
- Contar el tiempo de pantalla encendida en vez del de apps: la pantalla de bloqueo y el inicio inflarían la cifra frente a «Horas de pantalla».
- El navegador predeterminado: abriría la app vacía (la decisión del usuario fue Brave).

**Supuestos**
- El nombre en el móvil es «Lanzador» (no «Guardias», para no confundirse con la app instalada desde Brave).
- Si a Android le falta la pausa de una app, el tramo se cierra en el siguiente apagado, bloqueo o desbloqueo.
- Lo que no se ha podido probar aquí (no hay SDK de Android en el contenedor): la pantalla en el móvil, el salto a «Acceso de uso» en HyperOS y que Brave reciba el `#`. Eso es la K3, con el usuario delante.

## Comer · pedido desde una captura de Glovo, Uber Eats o Just Eat (01/11/2026)

**Elegido**
- En «Comer fuera», una tarjeta «📷 Desde una captura del pedido» y, en la portada de Comer, un 📷 junto a la frase. Se eligen hasta 6 capturas.
- Se leen **en el móvil** con el Tesseract del ticket (`vendor/ocr`): la foto no sale del teléfono. Medido con tres capturas reales de Glovo: nombre, precio, descripción, «Añadir 2 por…» y las opciones de la cesta salen limpias; la foto del plato sale como basura, siempre antes del precio, y se descarta.
- `pedParse` distingue la **ficha** (nombre = línea antes del precio, descripción = lo de después hasta «Personalízalo») y la **cesta** («productos de X», «nombre … 1 +», opciones, precio). Varias capturas se juntan por nombre.
- Kcal y macros, como pidió («la 1 y la 2»): con descripción, **por ingredientes** (`PED_ING`, raciones de restaurante, también en inglés; los gramos del texto mandan); sin ella, **plato tipo** (`PED_TIPO`, se cambia con un desplegable). Los extras de la cesta (patatas, refresco, zero, salsa…) suman aparte; «Pan Gluten Free» o ser celíaco marca el pan sin gluten.
- Si el pedido trae más de uno, pregunta cuántos te has comido (1 por defecto). Tocar un ingrediente o un extra lo deja de contar. Momento: desayuno, comida, merienda o cena.
- Se apunta como «comer fuera» (`fuera:pedido:…` con `k1`), así sale en «Lo último que pediste fuera» y se repite de un toque. Lo apuntado se recuerda por restaurante y plato en `food.pedMemo` (normalize: máx. 200, solo números y un nombre corto); «calcular de nuevo» lo olvida.
- Prueba encadenada 449 con el texto real de las tres capturas (sin las imágenes); cae si no se guarda lo corregido.

**Descartado**
- Pasar la descripción por el lector de frases: con la carta de un restaurante fallaba (papas → pasas, 200 g de cebolla, «salsa hoisin» y el inglés sin leer).
- Una IA por internet (API de Anthropic): rompe «los datos no salen del móvil» y cuesta. El usuario propuso lo de DeepSeek de `fiebres-neutropenias`: es `dsh-superagent`, un bot para repositorios de GitHub que necesita un servidor; no lee fotos ni sirve para esto.
- Pasar la imagen a blanco y negro como el ticket: las capturas ya son nítidas.

**Supuestos**
- Las raciones de `PED_ING`/`PED_TIPO` son estimaciones de restaurante (p. ej. hamburguesa con bacon 850 kcal, patatas 320, batido grande 650); se afinan con lo que el usuario corrija.
- Solo se ha probado con capturas de Glovo; Uber Eats y Just Eat siguen el mismo patrón (nombre, cantidad, precio), pero no se han visto.

## 2026-11-02 · Consejo sobre el gobierno del repositorio (aplicado: puntos 1-3; el 4 al plan)

Acta `.claude/plan-socialista/consejo/2026-11-02.md`. El usuario: «sí a todo».

**Elegido.**
- **1 · Lista cerrada** en `gobierno.md`: lo que el Consejo aprueba solo (orden, reparto, modelos, arreglos sin cambio
  visible, completar un diseño ya elegido y pasar a `main` lo aprobado si se cumple «Terminado») y lo que le llega
  siempre al usuario (8 puntos: los 4 de antes + red/dependencias/privacidad, datos guardados, las propias reglas,
  excepciones a «Terminado»). Las 9 delegaciones por tanda, a `archivo/delegaciones-hasta-2026-11-02.md`.
- **2 · «Terminado»** (7 puntos) en `CLAUDE.md`, con 3 hooks: `main-al-dia` (no deja lanzar la suite completa con
  `main` por delante), `sella-antes-de-main` ahora exige una suite completa en verde sobre el mismo código (huella
  `.claude/.suite-verde` que escribe `tools/pruebas-corto.sh` con `tools/huella-codigo.sh`), `fecha-en-pruebas` (avisa
  de `new Date()`/`Date.now()` añadidos en `tests/` sin `fijaHoy`). La rama pasa a ser «la que asigna la sesión» en
  `CLAUDE.md`, `cierra-y-despliega` y `preferencias.md`; fuera el `Co-Authored-By` fijo de la skill.
- **3 · Poda:** cola de supuestos retirada (46 al archivo), notas `sesiones/` retiradas (a `archivo/sesiones/`),
  `registro.md` solo con lo abierto (46 KB → 8 KB), «Por hacer» de `plan-v3.md` sin tandas hechas, presupuestos de
  `gastos.md` en una cifra por tipo, el parte sin supuestos. El Consejo, solo para tandas de ~2 M o más o cuando
  cambia lo que ve. Se mantienen hooks, `gasto.mjs`, fichas y verificador.
- **4 · Sueño, opción B** → `plan-v3.md` «Sueño de un toque» [v3-sueno-un-toque], primera de «Por hacer»: S1 maqueta
  (la elige el usuario), S2 construir, S3 cierre (~1,7 M).

**Descartado.** Sueño A (no da nada a cambio de apuntar) y C (demasiado de golpe; se decide tras 2-3 semanas con B).
Mover filas viejas de «Tareas medidas» a otro archivo (rompería el marcador `gastosFila` del parte).

**Supuestos.** La huella de la suite cubre `app.js`, `sw.js`, `index.html`, `styles.css`, `fig/` y `tests/`; el sello
y los `.md` no la cambian. `main-al-dia` no bloquea sin red. En la limpieza se cerraron [enc-mananas] y [enc-chef]
(estaban hechas) y quedan en «Por hacer» La Gran Ley (G13 a medias), Tanda Comer (S6-S7) y La Reforma (R7-R10), que
quizá ya absorbió la Gran Ley: a revisar en la próxima bitácora.

## 2026-11-02 · La Competencia, fase 1 · paso 0: salud de `main`

**Elegido.**
- **397d** (minutos de móvil en la semana de Sueño): la prueba ponía la noche en «ayer» con el reloj real y en lunes esa
  noche cae en la semana anterior. Ahora corre con `fijaHoy(12, 0, true)` (miércoles). No era un fallo de la app.
- **Selector de mes del Mes**: el campo de 144 px enseñaba «November 20…» (y en el móvil, «noviembre de 20…») cortado.
  Pasa a ser un botón «otro mes» con el campo transparente encima: al tocarlo se abre el selector del móvil
  (`showPicker()` en el ordenador). Prueba **449g**: cae con el campo de antes (`boton: null`).
- **CH6-c 408** (botones del modo cocina): suelta pasa siempre; con la suite cargada cayó 2 veces («×» y «⏸» por debajo de 44). No se reproduce ni con su trozo: la prueba ahora espera 250 ms y mide la caja (`offsetWidth/Height`) y, si vuelve a caer, apunta las dos medidas. Ajeno a La Competencia (regla de los 0,2 M).

**Descartado.** Poner el campo de mes en su propia fila (una fila más en el Mes, que C4 va a rehacer en la fase 2).

**Supuestos.** El nombre del mes ya se ve en la barra de arriba y en el título de la tarjeta, así que el botón no lo repite.

## 2026-11-02 · La Competencia · C2 Apuntar en menos toques
**Elegido (opciones recomendadas):**
- Dinero: pastilla «＋ Gasto» de 56 px (`--toque-grande`) arriba a la derecha de Tu mes; abre la hoja de siempre con hoy y la última categoría (`dineroS().ultCat`, campo añadido, sin migrar) y la etiqueta «la última vez fue …». La cuenta Empiezas − Fijos − Gastos = Acabas y «€/día» siguen y no hace falta scroll.
- Entreno: con rutina, cinta L–D de 56 px en vez del dibujo grande (que sale sin rutina y con «Explícamelo», `ui.gymLam`); «Empezar» / «▶ Seguir» arriba; con la tarjeta vacía, plan recomendado con «Usar este plan» (reutiliza `plan-crear`).
- «＋ serie» (hoja con los 5 últimos ejercicios, ±2,5 kg / ±1 rep) guarda con `addSet`, el mismo guardado que «apuntar serie».
- Rótulo «Semana N de M · N entrenos»; toda la fila abre «Tu semana de entreno» (donde estaba el ⚙, sin emoji).
**Descartado:** otra hoja de gasto; copiar mi último entreno y guardar como rutina (tanda 7); tocar «Vienes de guardia» (solo queda por encima de «Empezar»).
**Supuestos:** la vuelta tras un parón (antes una parte del dibujo grande) pasa a un botón bajo la cinta «Tu vuelta · semana N de M · al X %»; «Explícamelo» es un enlace al final de la portada; «＋ serie» sale también en el día libre con rutinas; el día de la serie es el elegido en la portada.
**Pruebas:** 460-463. Cae con X revertido: 460 sin la pastilla `.tm-mas` o sin recordar la categoría; 462 con el dibujo grande otra vez arriba (la cinta no existe). Pruebas viejas cambiadas por decisión: 212 (ya no hay lámina que buscar), 353 (abre el dibujo con `gymLam`), 356/357/358 (cinta en vez de lámina; rótulo nuevo), 323/350 (la vuelta se busca sin `.glam`).

## 2026-11-02 · La Competencia · C5 Comer
**Elegido (opciones recomendadas):**
- Comer · Hoy: bajo «Ahora» sale «N kcal de margen hoy» y «N g de proteína por tomar» al mismo tamaño (`cjeMargenHTML`, techo de `nutTecho`, sin tocar su cálculo). Pasado el techo: «Has llegado a tu techo de hoy» (sin negativos, color de tinta, nunca rojo); proteína cumplida: «Proteína cubierta». Sin objetivo no sale.
- Se pliegan a un toque (`cmPlegHTML`, `ui.cmPl`, acción `cm-pleg`): «Hoy hay Lloret» (abierto desde las 14:00), vitaminas y «Tu semana» (cerrados). El cuerpo sigue en el DOM con `hidden`.
- «en vez de <s>X</s>» pasa a «Tocaban X · lo cambiaste» (gris, sin tachar).
- Letras L M X J V S D de la tira (`.cjs7 b`): en claro #4f6180 (5,3:1 sobre la casilla; antes 4,44:1); el oscuro no cambia.
**Descartado:** tocar texto libre, kit de vuelta, cena antes de salir, tandas, objetivo/techo, «¿Me la propones?».
**Supuestos:** el margen va como fila propia sobre los cuatro recuadros (llevas/objetivo se quedan); el resumen de «Tu semana» dice cuántas kcal quedan; el estado plegado no se guarda entre sesiones.
**Pruebas:** 500-503 (un bloque). Cae con X revertido: con app.js y styles.css de antes la 500 cae y la 501 revienta al no existir `.cmplh`. Viejas cambiadas por decisión: 239 (espera «Tocaban … lo cambiaste»); 319, 334, 338, 396 abren antes el plegable (`abrePleg`); 334 busca `.cjvit` dentro de `.cmplb`.

## 2026-11-02 · La Competencia · C3 Hoy en una pantalla
**Elegido (opciones recomendadas):**
- «Ahora» (`hoyAhoraHTML`, con el conductor y solo hoy): la frase de lo que toca (`hoyFraseAhora`, de `hoyItems`) + la energía (`energiaHoy`) + «Mejor no conduzcas» (`hoyConducirHTML`: con carné, guardia o saliente y energía ≤2), debajo del cartel y la cadena de siempre (`nocheHTML`, sin tocar).
- Tira de hábitos (`habTiraHTML`): los 3 primeros que tocan hoy, mantener pulsado abre el hábito (`data-lp="hab"`), oculta en guardia y saliente. «Para hoy» ya no lleva filas de hábitos (la cabina las sigue leyendo de `paraHoyItems`).
- El dibujo del conductor baja entero (`.hoybusfuera`), tras «Para hoy»; el coach (energía larga) va tras el dibujo. Otro día, el dibujo se queda en su tarjeta como antes.
- Añadido: el rótulo del turno (`.hoyest`) en tema claro pasa a texto en tinta con barra izquierda del color del turno (≥4,5:1); en oscuro sigue en el color del turno (variable `--tc`).
**Descartado:** una tarjeta «Comida de hoy» nueva (es de C5; la comida sigue en la cadena y la cabina); tocar `avisoCola()`; tira con desplazamiento lateral.
**Supuestos:** la tira es por orden de la lista (un hábito hecho no sale de la tira, para poder desmarcarlo); la frase omite «Luego» si lo siguiente cae dentro del turno actual; el aviso de no conducir sale solo en guardia/saliente con energía baja.
**Pruebas:** 480-485. Cae con X revertido: 480-484 sin `hoyAhoraHTML`/`habTiraHTML`/`.hoybusfuera`; 485 sin la regla `html:not(.dark) .hoyest`. Pruebas viejas cambiadas por decisión: 275 («Para hoy» ya no falta con el conductor: queda encima del dibujo). Las 79 y 83 caen también solas en el código sin tocar (dependen de pruebas anteriores): ajenas.

## 2026-11-02 · La Competencia · C4b Foto del cuadrante
**Elegido (opciones recomendadas):**
- Las celdas dudosas se quedan como estaban y se avisa («N días sin cambiar»); cada duda abre una hoja con el recorte y Guardia / Saliente / Trabajo / Libre / «Dejarlo como estaba».
- La foto solo vive en memoria (`ui.foto`, `window._fotoLienzo`) mientras corriges; se suelta al seguir, cancelar o salir de la pantalla (hook en `render()`). Nunca a store, localStorage ni red.
- La primera vez tocas tu nombre en la cabecera; se guarda solo cómo se escribe (`store.planFoto.nombre`, normalizado) y se busca por nombre aunque la columna cambie de sitio («No soy yo» lo olvida).
**Descartado:** PDF/Excel; una vista por persona; subir la foto a ningún servidor; tocar `sw.js`.
**Supuestos:** el cuadrante es una fila por día y una columna por persona (como la maqueta); Trabajo (T) se manda a la vista previa como día libre con la palabra «trabajo» (la app no tiene otro tipo); una letra doblada («Ss», fallo medido del lector) cuenta como esa letra; un día que no sube respecto al anterior (el lector se come cifras: «10» → «1») es una duda sin día; si no se ve el mes, se usa el actual y se dice; los días con duda no se mandan, así que no tocan lo que había. Probado con un cuadrante inventado limpio, no con fotos de papel reales: el lector pierde el guion de «R-A» y con rejilla dibujada lee peor (medido); con cuadrículas reales puede fallar y la salida es «Pegar el texto».
**Pruebas:** 520-529 (un bloque; 528 usa el lector real). Cae con X revertido: con `fotoSuelta` vacío la 525/523 no pasan (la suite del bloque se cuelga en la 524). Viejas: 54 y 491-495 sin cambios.

## 2026-11-02 · La Competencia · C6 «Privado», plantillas y «Esperan turno»
**Elegido (opciones recomendadas):**
- `cnPin()` (¿hay PIN que pedir?) separado de `cnTapado()` (¿tapar?: PIN **o** `priv.privado`). Campo nuevo `consumo.priv.privado` (solo `true` vale), saneado en `normalize` junto a `oculto`/`fueraCopia`; no es migración. Hueco cerrado: antes solo tapaba con PIN.
- «Privado» se pone con el interruptor de 4:20 → Plan (aviso con «Deshacer» unos segundos, reutiliza `_ultimoCambio`) y se quita por 3 sitios: «Deshacer», banda «Quitar privado» (`.cnbanda`, dentro de 4:20) e interruptor. Con PIN, banda e interruptor piden el PIN (modo `quita` de `cnPinSigue`); «Deshacer» no. Sin PIN, entrar en 4:20 no pide nada.
- Tapado (`cnOculta`, `cnEvOculto`, `habN`/`habI`): «Lloretazo» → «Plan privado», «4:20» → «privado», 🌿 → 🌙 en Hoy (botón del día, títulos, eventos, «antes del…», monchis), Mes, Eventos, hábitos (el de 4:20 se llama «Plan privado»: tira de C3, lista, hoja, avisos, `aria-label`, flashes), Experimentos y Tu semana (sin cruce con sesiones, sin propuestas de 4:20). La cuenta atrás «Sal al Lloret» y «Vete del Lloret» se quedan (es el sitio).
- Plantillas siempre a la vista (`habPlantillasHTML`, sin las que ya tienes); con 3 en marcha el aviso lo dice y la plantilla va a «Esperan turno» («Ya tienes 3 en marcha; «X» espera su turno»).
- Texto honesto: «Tapa 4:20 en Hoy, en Más y en los avisos. No cifra tus datos.»
**Descartado:** migración de `oculto` a tapado; cambiar «Sal al Lloret»; ocultar la edición del nombre del hábito (al editar se ve el nombre real).
**Supuestos:** quitar «Privado» con PIN pide el PIN aunque ya hayas entrado; exportar a .ics/Google Calendar sigue llevando el título real del Lloretazo (acto explícito del usuario, a decidir); fuera de esta tanda quedan de la maqueta C6 «Cómo me afecta» en una frase, Estudio plegado, obstáculos al final y la línea repetida del formulario.
**Revisión de seguridad (`/revisa-seguridad`):** grep de `Lloretazo|4:20` fuera de la sección sin pasar por `cnOculta`: solo quedan comentarios, constantes cuyo uso pasa por `cnOculta`/`habN`, tarjetas del asistente de 4:20 protegidas por `cnTapado()` (`cnTarjeta`, línea de 4:20 en Tu semana) y los tiempos de comida 14:20. Sin `fetch` nuevo ni telemetría; el campo no sale del móvil (sigue `fueraCopia` para la copia).
**Pruebas:** 510-519. Cae con X revertido: con `cnTapado()` solo por PIN caen 510, 514, 515, 518, 519; sin el interruptor/banda/`cnPrivadoQuita` caen 511-513; sin `habPlantillasHTML` caen 516-517. Viejas pasadas sin cambios: 47, 47b, 227, 242, 257, 269, 270, 272, 288, 393, 481, 483.

### C6 · arreglo de quien dirige: la 🌿 también se tapa (02/11/2026)
- **Elegido:** el verificador vio 🌿 con «Privado» puesto en el cartel de la noche de Hoy («Sal al Lloret», «Vete del Lloret») y en la tira de horas. Pasan por `cnOculta('🌿')` (sale 🌙) en `nocheCadena`, la fila del Lloret de Sueño, el plegable «Hoy hay Lloret» de Comer y los iconos del plan de comidas. El texto «Sal al Lloret» se queda (es el sitio).
- **Descartado:** cambiar el icono del Lloret para todos (la tapa es solo de «Privado»).
- **Prueba:** 519b (Hoy sin 🌿 con Privado y con 🌿 al quitarlo). **Cae con los `ico:'🌿'` de `nocheCadena` sin `cnOculta`** (comprobado).
- **Supuestos:** la 🌿 de «Día libre», de alimentos (perejil, albahaca…) y de la sección 4:20 por dentro no delata nada y se queda.

## 2026-11-03 · La Competencia · fase 3: pasada, maqueta C y lo que eligió el usuario
- **Elegido:** pasada del verificador por todas las pantallas en claro y oscuro (993 pruebas en verde; 2 fallos: vaso de Dinero en oscuro y «Ver del 1 al 1 de noviembre» en el Mes). Maqueta `maquetas/competencia-c.html` (C7·a-e y X1-X3); el usuario aprueba **todas las recomendadas**: Tu guardia en 3 pasos con «Lo pongo yo cada mes» por defecto; caja de frase plegada arriba de Hoy, solo eventos y notas; copiar el último entreno con pesos y «Guardar como rutina» en hoja al terminar; «Empieza» de Estudio sin contar guardias ni salientes; Casa por pasillos con lo cogido tachado en su sitio; flechas de día sin gesto; récords en gráfico pequeño. Con «Privado», lo exportado al calendario sale **tapado**. Tandas en `encargos/competencia-fase-3-constructores.md`.
- **Descartado:** deslizar con el dedo y el «+» flotante (choca con el scroll y con la barra; ya hay «+» en cada tarjeta).
- **Supuestos:** el cuadrante sigue leyéndose «un día por fila» hasta que el usuario lo pruebe con una foto real (no eligió); los costes de la maqueta son estimados.

## 2026-11-03 · La Competencia · fase 3 · T1a Arreglos (Dinero en oscuro, Mes, Casa)
**Elegido (todo lo recomendado en la maqueta):**
- Dinero → Tu mes en oscuro: era un fallo, no diseño. El fondo del vaso (`#e0ecff` al 60 %) y la capa «Te queda» (`#cbd5e1`) eran claros sobre tarjeta oscura. Ahora `html.dark .tm-vf` (fondo = `--bg`), `.tq` (capa gris medio con borde) y la muestra de la leyenda; «Subir Fintonic» (`html.dark .tm-bt.p`) pasa a tarjeta oscura con borde cian, como «Apuntar gasto grande», y la etiqueta ocupa el ancho (`label.tm-bt`). En claro no cambia nada.
- Mes: «▲ Ver del 1 al 1 de noviembre» pasa a «▲ Ver el 1 de noviembre» cuando solo hay un día oculto (`mes-atras`); con más, «del 1 al N».
- Comer → Casa: el título entra 4 px (`.cstop{padding:0 4px}`: 12 px como el resto) y los chips de «Crudo y verdura» (`.cs-bote`, base 104 px, `flex-flow:row wrap`) llevan el «falta» detrás del nombre: máximo 2 líneas.
**Descartado:** cambiar los colores del vaso en claro; tocar `tmVasoSVG` más allá de dos clases (`tm-vf`, `tq`).
**Supuestos:** el contraste del botón se mide ≥ 4,5:1 en los 5 temas; los chips «falta» de la 534 se inyectan en el DOM (con datos reales dependen de la despensa).
**Pruebas:** 530-534. Cae con X revertido: sin el CSS `html.dark .tm-vf/.tq/.tm-bt.p` caen 530 y 531; sin el texto de `mes-atras` cae 532; sin `.cstop{padding}` cae 533; sin `.cs-bote` nuevo cae 534 (comprobado revirtiendo `app.js` y `styles.css`: caen las cinco). Viejas pasadas: 231, 232, 238, 325, 326, 333, 365-372; sin cambios en lo que esperaban.

## 2026-11-03 · La Competencia · T1b Privado y pasillos
- **Elegido:** (1) con «Privado» (o PIN) el .ics (y su vista previa, que sale de `calEventos`) tapa el Lloretazo: título «🌙 Privado», descripción «Privado.», también el repetido semanal y el aviso «Vete del Lloret»; lo demás pasa por `cnOculta`. (2) Casa: la tarjeta de compra sale por pasillos con `porSeccion` (orden de `secsOrdenadas`), cabecera con cuenta, «N cosas · M cogidas», lo cogido tachado en su pasillo (opción A de la maqueta) y «Ya en casa, no entran» como `<details>` plegado al final. Pruebas 535-539. Cae con X revertido: 535 y 536 con el bloque `if(cnTapado())` de `calEventos` desactivado; 537 y 539 con `porSeccion` sustituido por un solo grupo (538 solo se distingue con varios pasillos; la cubre 537).
- **Descartado:** opción B (lo cogido baja a «Cogido»); tocar el título «Casa» y los chips «falta» (otro constructor).
- **Supuestos:** «nombre real» = el título que puso el usuario al evento del Lloretazo; la prueba 28 (hora 08:30 frente a 08:00) falla ya en `--solo` sin mis cambios (ajena); capturas 412×915 pendientes del verificador.

### T1 · remate de quien dirige (03/11/2026)
- **Elegido:** la columna «Faltan» de Casa es vertical (`.cs-der`), así que la base de 104 px que T1a dio a `.cs-bote` se volvía alto (6 cajas de 104 px). `.cs-der>.cs-bote{flex:0 0 auto}`. El vaso de Dinero en oscuro se queda como lo dejó T1a: sin Fintonic, «Te queda» llena casi todo el vaso en gris medio con borde (es su capa, no un hueco).
- **Prueba:** 534b (dentro del bloque 530; se pasa con `--solo 530 531 532 533 534`, porque la cabecera del bloque nombra cada número y `--solo 530` solo coge su comentario). **Cae con `.cs-der>.cs-bote` revertido** (comprobado: [104×6]); ninguna otra cae.
- **Ajeno:** la suite completa falla igual en `main` ab1be8d (03/11): «el sol no se pierde» (bloque 207) y el trozo 4 se corta en la 359 («Element is not attached»). Las dos pasan solas en la rama y en `main`: dependen del día o la hora real. Sin investigar (regla 6).

### Pruebas que dependían de la hora real (03/11/2026)
- **Elegido:** (1) «el sol no se pierde»: por la mañana la tira de la mañana va encima del reloj y el punto del mediodía caía bajo la barra de pestañas (el clic daba en `#tabs`); ahora el reloj se lleva al centro (`scrollIntoView`) antes de tocar. (2) La 285 tocaba «he salido» con la hora real: por la mañana abría la hoja «¿Móvil esta mañana?» y la dejaba abierta, y la 289 ya no podía pulsar (era el corte del trozo 4); ahora la 285 corre con `fijaHoy(7, 20)`, cierra la hoja al recoger y suelta la fecha. (3) La 333, que asomó al dejar de cortarse el trozo, perdía clics con los 5 trozos a la vez (el botón se repintaba al tocarlo): su `toca` usa `locator().click()`, que espera y reintenta.
- **Descartado:** subir los tiempos de espera fijos (sigue dependiendo de la carga); tocar `app.js` (el fallo era de las pruebas, no de la app).
- **Comprobado:** a las 07:54 la suite caía igual que en `main` ab1be8d; con los arreglos, suite completa 1004/1004 a las 08:2x. Sin prueba encadenada nueva: no hay arreglo de la app que revertir.
- **Supuestos:** el sol del reloj por la tarde ya pasaba (el reloj no baja), así que el `scrollIntoView` no cambia lo que mide.

## 2026-11-03 · La Competencia · T2b Estudio «Empieza» (C7·d)
- **Elegido (lo recomendado de la maqueta):** Estudio vacío (sin objetivos ni temario) abre con la tarjeta «Empieza»: 4 chips, horas al día (− / + de 0,5 h, de 0,5 a 6) y «págs hoy · h al día · acabas». «Empezar» crea el objetivo con 420 págs y 12 págs/h; el cálculo salta guardias y salientes (`estudioDiaLibre`: `isGuardia`, `esSaliente`, `salidaDeGuardia`) y el objetivo lleva `sg` para que `libroCalc` siga saltándolos. «Prefiero rellenarlo todo a mano» muestra lo de antes.
- **Descartado:** contar guardia/saliente como media hora (opción B); tocar `libroCalc` de los objetivos que ya existen (sin `sg` igual que antes).
- **Supuestos:** 420 págs y 12 págs/h para los 4 chips (el chip solo da el título); hoy en guardia/saliente sale «0 págs hoy»; tras empezar, la tarjeta no vuelve (hay objetivo). Las pruebas viejas del Estudio vacío (bloque del 74 y 204) pasan ahora por «a mano».
- **Pruebas:** 550-552. Cae con `estudioDiaLibre` devolviendo siempre true: 550; con `b.sg=true` quitado: 551.


### T2c · Flechas de día en Hoy (pruebas 560-564, 03/11/2026)
- **Elegido:** X1 variante A. Las flechas ya existían dentro de la tarjeta (botones pequeños, y no en «De viaje»). Ahora son una fila propia de 56 px encima de la tarjeta, `diaNavHTML()`: «‹ lun · Hoy · mié ›» (con otro día, el centro pasa a «volver a hoy»). Se usa en `renderHoy` (conductor, reloj y línea: la fila va antes de la tarjeta, no depende del modo) y en `renderHoyViaje`. Mueven `ui.diaHoy` por `moverDiaHoy`, las mismas acciones `dia-prev/dia-next/dia-hoy` (solo en `act()`). Las flechas ‹ › de la barra de arriba siguen. CSS: `#main .diasnav2 .btn` (con `#main`, porque `:is(#main,…) .btn{min-height:44px}` ganaba por especificidad).
- **Descartado:** gesto de deslizar y «+» flotante (aprobado por el usuario el 03/11); estado nuevo (se reutiliza `ui.diaHoy`).
- **Quita:** de la fila interior de la tarjeta, los botones ‹ día / volver a hoy / día ›; quedan «Lloretazo» y «＋ añadir».
- **Cae con X revertido:** 560, 561, 563 y 564 caen con `diaNavHTML` y su CSS revertidos (562, de ausencia, no cae: es un guardia). Ninguna otra.
- **Supuestos:** «Hoy · mié 11» en el centro cuando es hoy; en «De viaje» las flechas llevan a un día normal y «volver a hoy» devuelve a lo esencial.

### Arreglo · Letra mínima de 13 px en Conductor y «Línea de hoy» (pruebas 590-594, 03/11/2026)
- **Elegido:** terminar C1 en las dos vistas que se quedaron fuera. Todo texto HTML pasa a `var(--t-13)`: en la Línea (`styles.css`) las horas, el nombre, la hora y el subtítulo de cada bloque, las marcas finas y la etiqueta «ahora»; en el Conductor (`fig/conductor.js`) el subtítulo y «más ›» de la pizarra, «AHORA · hh:mm», las horas «en 6 h», «luego:», «sin apuntar · apúntala» y «¿QUÉ ESTOY VIENDO?». Textos, colores y orden, igual.
- **Descartado:** subir el texto de los SVG (carretera, autobús, estación: «LÍNEA DE HOY», «PRÓXIMA PARADA», «anoche: sin apuntar»…). Su tamaño es en unidades del dibujo (viewBox de 600) y en pantalla ya sale a 1–9 px; a 13 px de pantalla no cabrían en la tira, el cartel y el display sin romper el dibujo. Se mide en pantalla (tamaño × escala) y se deja constancia: la 592 fija que el dibujo no se toca.
- **Cae con X revertido:** 590, 591 y 593 caen con `styles.css` y `fig/conductor.js` revertidos; 592 y 594 (de ausencia) no. Ninguna otra; pasan 25, 54, 324 y 470-474.
- **Supuestos:** los bloques finos de la Línea aguantan la letra mayor porque recortan con elipsis; el test mide con la Línea y el Conductor en un día de trabajo (fecha fija 12:00).

## La Competencia · T3b Tu guardia (pruebas 580-588)
- **Elegido:** asistente de 3 pasos en Ajustes → Mi planning (botón «Tu guardia en 3 pasos» arriba): 1) servicio, tipo (24 h / 17 h / 12 h) y saliente sí/no; 2) tocar los días en un mini calendario del mes (G y S marcados, cuenta «N guardias · M en fin de semana»); 3) meses siguientes, por defecto «Lo pongo yo cada mes», y «una cada N días» / «estos mismos días» solo si se ven claros. Nada se escribe hasta «Guardar mi guardia»; escribe en lo de siempre (`setDayOverride`, `setMonthService`, `autoPos`, horas del turno de guardia). Al abrir marca las guardias que ya había y destocar una la quita (solo si la puso el usuario a mano). «Avanzado: repetir por fechas (ciclo)» lleva a «Mi semana», sin tocar el ciclo. Código: `tguS/tguVista/tguGuarda` en app.js, acciones `tgu-*` solo en `act()`.
- **Descartado:** cambiar la primera pantalla de quien empieza de cero (el asistente de 4 preguntas y sus pruebas del arranque quedan intactos); borrar o convertir el ciclo; proponer patrón con menos de 3 guardias.
- **Supuestos:** «servicio» = servicio del mes (`monthService`); el tipo cambia las horas de la guardia (15:00-08:00 para 17 h, 20:00-08:00 para 12 h); el patrón solo rellena el mes siguiente y no pisa días ya puestos; la pantalla vuelve a «Datos» con «‹».
- **Cae con X revertido:** 580 y 582 caen con las guardias tocadas sin `setDayOverride` en `tgGuarda`; las demás (581, 583-588) cubren calendario, patrón, previas, avanzado, teclear y medidas. Pruebas viejas pasadas sin cambio: 491-495, 520.


### T4 · Exportar: resumen del mes (PDF) y Excel (pruebas 600-604, 03/11/2026)
- **Elegido:** dos botones en Ajustes → Datos → Copias, del mes que estás viendo (`monthDate`). PDF sin librería: `resumenMesImprimir()` pinta `#resPrint` (fuera de `#main`), pone `html.imp-res` y llama a `window.print()` (mismo mecanismo que `imprimir()`); en pantalla no existe. Excel: se reutiliza `xlsxLibro`/`zipGuardado` (zip sin comprimir + CRC32 que ya hacía el Excel de Dinero) y `dlTxt` para bajarlo; las 4 hojas salen de `resumenMes(y,m)` (bloquesTrabajo, salidaDeGuardia, suenoReal, gymS().registro, mesDinero). Se añadió a `xlsxLibro` la celda `{u:true}` (número sin formato €) para las horas.
- **Descartado:** librería de PDF/Excel; hoja con los gastos fijos pendientes (solo los pagos hechos); copiar el horario hora a hora.
- **Privado:** nombres de día, gastos, categorías, sesiones y ejercicios pasan por `cnOculta`.
- **Cae con X revertido:** 600-604 caen con `app.js` revertido (no existen los botones). Las viejas 207 y 216 (Excel de Dinero) siguen en verde.
- **Supuestos:** «horas de guardia» = horas de calendario de cada día con bloque de guardia (el día de la guardia desde la hora de entrada y la mañana siguiente hasta el relevo); «horas de trabajo» = jornada; «Saliente» = día en que sales de una guardia. Sueño = noches apuntadas (con siesta). Series sin las de calentamiento «c».

### T3a · Caja de frase en Hoy (pruebas 570-577, 03/11/2026)
- **Elegido (lo recomendado de la maqueta, C7·b):** bajo las flechas de día, una línea plegada «Apuntar algo…» (44 px) que abre la caja: escribes la frase, «Ver cómo lo entiendo» y vista previa obligatoria (Qué / Día / Hora / Tipo, cada uno con «cambiar»/«poner»). Entiende hoy, mañana, pasado mañana, días de la semana («el jueves», siempre el próximo), «el 14», «20 dic», «a las 21», «10:30», «a las 9 y media»; «nota: …» crea nota. Guardar reutiliza lo que ya hay: `eventosS().push` (mismo formato que la hoja del día) y `addNota`. Código: `fraseApuntarLee` (puro), `fraseCajaHTML`, `fraseGuarda`, `fraseAct`; se pinta dentro de `diaNavHTML` (Hoy en los tres modos y De viaje). Estado en `ui.apunta` (no `ui.frase`, que es de la frase de Comer).
- **Nunca adivina:** sin día, con dos días, «el otro jueves» o un día que no existe, lo dice en amarillo y no deja guardar hasta elegirlo. Guardias, libranzas y salientes: no se apuntan aquí (aviso hacia Ajustes → Mi planning). Si ese día hay guardia: «Ese día tienes…», «Otro día» / «Guardar igual».
- **Descartado:** guardias en la caja (opción B); la caja dentro del Mes; librería de fechas; guardar sin vista previa.
- **Cambia en pruebas viejas:** la 480 pedía `ahoraBot < 915`; la línea nueva (44 + 13 px de hueco) baja el cartel «Ahora» y ahora se pide `< 915 + 40` (el «Ahora» sigue empezando en la primera pantalla; se le corta el pie).
- **Supuestos:** «el jueves» dicho en jueves = el de la semana siguiente; «el 14» = el próximo día 14 (este mes si no ha pasado); una nota con hora la guarda en el texto («Llamar · 09:00»); un título se corta a 70 caracteres.
- **Cae con X revertido:** quitando `+fraseCajaHTML()` de `diaNavHTML` caen 571-577 (571 revienta al no encontrar la línea); con `fraseGuarda` sin el `eventosS().push` caen 571, 573 y 574. Ninguna vieja.

### T5 · Entreno a horas tranquilas y comida al volver (pruebas 610-614, 03/11/2026)
- **Elegido:** (1) el fin de semana se entrena a las **15:00** (antes 10:00, hora punta del gimnasio según su ocupación por horas), `franja().fin`. (2) Un entreno propuesto solo cabe si empieza entre las 15:00 y las 18:00 (domingo desde las 14:00 y acabando antes de las 18:00) y **acaba ≥5 h antes de la cama** (`snCamaDe`): `entrenoCabe`. Si no cabe, `entrenoSemana` busca otra hora (`horaLibreEntreno`, con listas nuevas 15/16/14/17 el fin de semana y 15/15:30/16/17 entre semana) y, si no hay, ese día no se propone (`x.nocabe`; en «Entrenos de la semana» el día sale con 📌 y la frase «no se propone: dormirías a las HH:MM y el entreno acabaría a las HH:MM (hacen falta 5 h entre medias)», o «el gimnasio está lleno a esa hora»). (3) La comida del día de entreno va a **fin del entreno + vuelta** (`comidaPrincipalDe`), nunca antes; `finEntrenoDe` ya conoce la hora del plan, no solo la puesta a mano. La hora de fábrica «si entrenas 18:00–18:30» queda solo para cuando no se sabe cuándo acaba.
- **Descartado:** tocar la piscina del saliente (no es el gimnasio; sigue a las 18:00); cambiar la regla de la comida en guardia/saliente/entreno de mañana; una hora puesta a mano (`gymS().hora`), un día forzado a mano (✋) o un turno «de fuerza» con horas propias se respetan sin avisos.
- **Pruebas viejas cambiadas:** 252 (el dentista pasa de 10:00 a 15:00, la nueva hora fija del sábado); 348 (el sábado es parque a las 15:00, no 10:00); la prueba sin número del bloque «La semana y el día pedían tres pantallas» (entreno de 17:00 a 18:15: comida a las 18:30, fin + 15 min, antes 18:00).
- **Cae con X revertido:** 610 con `franja().fin` a '10:00' (y 614); 611 con la rama `finG!=null` de `comidaPrincipalDe` quitada; 612 con la regla `fin>cama-300` de `entrenoCabe` quitada; 613 con `dom&&fin>18*60` quitado; 614 con las listas de horas de antes. Ninguna otra de 540-549, 252, 348, 353, 77 cae.
- **Supuestos:** domingo 15:00 (de «14:00 o 15:00»); el sábado se admite desde las 15:00; la «hora de cama» es la que calcula Sueño para la noche de ese día; la piscina no se mira; la regla de 5 h no se aplica a lo puesto a mano. Las pruebas 17, 28, 39, 47d, 82 y 83 caen sueltas con `--solo` igual en el código sin tocar (dependen de las anteriores).

### Remate de quien dirige · la hora de comer puesta a mano gana a la de «al volver» (03/11/2026)
- **Elegido:** con T5 la comida de un día de entreno iba siempre a fin del entreno + vuelta, y la hora de «si entrenas» que pones en Ajustes → Horas y sueño dejaba de contar (la prueba «cambiar la hora de comer desde la pantalla… se guarda al recargar», bloque 77, daba 18:30 en vez de 19:15). Ahora: nunca antes de volver, pero si tu hora es más tarde, manda la tuya; la de fábrica (18:00) no cuenta como puesta.
- **Cae con X revertido:** esa prueba (bloque 77) cae sin el `Math.max(…, tuya)`; se vio en la suite completa.
- **Supuestos:** una hora tuya más temprana que la vuelta del entreno se ignora (el usuario no come antes de entrenar).

## Remate de La Competencia · R1 · la línea suelta `=======` de `styles.css` (03/11/2026)

- **Elegido:** quitar la línea `=======` (resto de una fusión antigua, antes de «/* K1: la lanzadora */»). El navegador se saltaba la
  regla `.snmovil .del` que iba detrás: la marca «del móvil ✓» de la hoja de la noche (Sueño) salía como texto suelto; ahora sale como
  chapita verde con borde de 1 px, como estaba diseñada. Prueba 620. **Cae con la línea `=======` de vuelta** (borde «0px none», en línea).
- **Descartado:** dejarla y copiar la regla más arriba (mismo resultado con una línea basura dentro).
- **Supuestos:** el usuario da el visto bueno a la captura de Sueño antes de subir (cierra [aparc-css-marca]).


## R2 · Primera pantalla (03/11/2026)
- **Elegido:** quien instala de cero ve «Tu guardia en 3 pasos» (el de T3b, mismas funciones `tgu*`) con una cabecera «Vamos a montarla a tu nombre»; sin barra. Guardar escribe las guardias y lleva al mes. Dos salidas: «Prefiero pegar mi planning» (Datos → Mi planning) y «Saltar: uso el ejemplo» (con confirmación). Se retira el asistente viejo de cuatro preguntas.
- **Descartado:** duplicar el asistente de T3b; mantener las cuatro preguntas antes de las guardias (jornada, horas y sitio: quedan con valores de fábrica y se cambian en Turno y rotación).
- **Supuestos:** el sitio queda en el primero de la lista; «Avanzado: ciclo» se oculta en la primera pantalla. Prueba del arranque rehecha (conduce tgu*). Cae con `rppSale()` quitado de `tguGuarda` revertido: caen 631 y el bloque del primer arranque, ninguna otra.
- **R2 · al juntar (quien dirige):** la prueba del primer arranque marca guardias los días 3, 11 y 19 del mes en curso y se quedaban
  puestas: con la suite pasada un día 3 (hoy), la guardia de «hoy» tumbaba 5 pruebas de abajo (ics, Hoy, cupo R1, Comer, Entreno) y
  colgaba el trozo 5. Ahora la prueba guarda una copia antes de conducir y la devuelve al acabar (con «montada»). Con eso, 1065/1065.
- **Prueba 564 (quien dirige, 03/11):** con el equipo cargado la flecha medía 55,99999 px y la prueba pedía ≥56 al decimal; ahora
  redondea al píxel (`Math.round`). No cambia la app.


## R4 · Letra de los dibujos (Hoy → Conductor, «Línea de hoy») · 03/11/2026
- **Elegido:** opción B de `maquetas/remate-letra-dibujos.html`. La «Línea de hoy» sale del dibujo de 600×900 y pasa a un `<svg class="cd-lin">` propio (viewBox = ancho real × 108, escala 1:1), encima del conductor (`order:-1`, queda detrás en el DOM para que `.cd svg` siga siendo el del conductor). «LÍNEA DE HOY» a 13 px; bolitas y autobús más grandes; solo llevan rótulo (13 px, sin `textLength`) la parada de ahora, la próxima y la guardia, en dos filas y, si no caben sin solaparse, se cae la menos importante. «PRÓXIMA PARADA» (`.cd-nxl`) pasa de 9,5 a 21 unidades (≈13 px a 0,63).
- **Descartado:** A (rótulos fuera, en lista HTML) y C (rótulos al tocar). El resto de textos pequeños de la cabina (retrovisor, radio, marcha…) no se toca: siguen en la lista de excepciones de la 592.
- **Pruebas:** 650-653 (encadenadas, 412×915). Viejas: 592 cambia (antes `.cd-stt` = 9,5 unidades; ahora ≥13 px en pantalla y «LÍNEA DE HOY»/«PRÓXIMA PARADA» fuera de la lista); 590, 591, 593, 594 sin cambios.
- **Cae con X revertido:** con `fig/conductor.js` de antes caen 650, 651, 652, 653 (y la 592 vieja ya adaptada).
- **Supuestos:** «ahora» = la parada en curso (el turno «Trabajo» cuando hay sesión dentro); `sw.js` ya lista `fig/conductor.js` (no se toca, no cambia la lista, solo el contenido: el `version.json` lo sella quien despliega).


## El lector del ticket con foto (03/11/2026)
- **Medido:** con una foto real de un ticket de Mercadona de 35 productos (sombra de la mano encima), el lector sacaba **0**.
  La causa principal: el blanco y negro con un gris fijo (180) volvía negra la parte en sombra. Ahora, **35 de 35** en la foto y en
  cuatro variantes (girada 2°, más oscura, más pequeña, más grande).
- **Elegido:** (1) `tkUmbral`: umbral local (Bradley, ventana = ancho/16, k = 0,15; medidos en la rejilla con las cinco fotos).
  (2) `ticketLimpia`: antes de leer la línea, «!», «|», «J», «T» delante → 1; «2C.»/«2.» → «2 C.»; se quitan los trocitos que mete
  la foto entre el nombre y el precio («ía», «Cn», «—», «L»…); un «7» con un solo importe es un 1. (3) `tkCorrige`: cada palabra
  desconocida de 5+ letras se cambia por la conocida más parecida (a 1 letra; a 2 si es larga; sin empate), con el vocabulario de la
  tabla de alimentos, los sinónimos del ticket y una lista de palabras de súper («BIGUETTE» → baguette, «VACUND» → vacuno).
  (4) `tkSinPrecio`: ya dentro de los productos, una línea con nombre y sin precio legible entra (sin precio). (5) El final se
  reconoce también por «COMERCIANTE MINORISTA» / «TARJ. BANCARIA» y por un «TOTAL» torcido; el total ya no se coge de la línea de
  la tarjeta (salía 5013). (6) Si no se lee el total y el 80 % de las líneas tienen precio: «No he leído el total; las líneas suman X».
- **Descartado:** dos pasadas del lector con umbrales distintos (el doble de tiempo en el móvil); poner el total sumado en el botón
  de Dinero (en esta foto los precios bajan una línea por la curva del papel: la suma da 91 € y el ticket 110,54 €).
- **Prueba 654** (encadenada: Compra → ticket → pegar lo leído de la foto → leerlo → a la despensa; y el umbral con una sombra
  sintética). **Cae con X revertido:** con el gris fijo cae la primera; sin `ticketLimpia`/`tkSinPrecio`, la segunda (29 de 35).
- **Supuestos:** la foto no se guarda en el repositorio (privacidad); en la prueba va solo el texto de los productos, sin teléfono
  ni tarjeta. Los precios de cada línea pueden ir desplazados si el papel está curvado: se muestran tal cual.
- **Al desplegar:** la 604 caía en la suite a trozos (el resumen aún no se había pintado a los 200 ms): ahora espera a que tenga
  texto. Y un error suelto «Cannot set properties of null (setting 'estado')»: la respuesta de «traer la descripción» del
  importador llegaba con la pantalla ya cerrada (`ui.imp` en null); ahora se descarta.

## Tras el veredicto · P2 (rlp, pruebas 655-664) · 05/11/2026

**Elegido**
- «Por qué:» del coach en Hoy, en claro: 4,44 → 5,74 con `color-mix(ink2 80%, ink)` solo en `html:not(.dark) .coach .coacht .mini`.
- La hora de la Cena (Comer) y «ahorras» (Dinero) **no se tocan**: medidas bien (fondo mezclado con su transparencia y leyendo `color(srgb …)`), dan 5,4 y 5,0 en claro. Los 3,97 y 4,16 del veredicto salían de leer mal los fondos `color-mix()` de las tarjetas (la prueba 473 lo repite: su 4,16 es ese mismo error). Quedan pruebas de guarda (655, 657) que no cambian de rojo a verde.
- Letra de 13 px: `.snord small` (víspera: «no hace falta siesta…», «antes, a las…» y el tercero, «alarma en tu parada y gafas de sol») y el dibujo del conductor (`.cd-rs2`, `.cd-rint`, `.cd-nxb` en `fig/conductor.js`).
- Comer: `cjeQuedanTxt()` bajo el margen de «Ahora»: «Te quedan 1.350 kcal · 110 g de proteína»; pasado el techo, «Hoy ya llevas lo del día» (neutra, sin rojo). Usa el mismo techo del día que `cjeMargenHTML` (`nutTecho`: trabajo, guardia, saliente). No reutiliza la cuenta de Monchis: esa va contra el tope de Monchis, no contra el techo del día.
- 4a: «Faltan 3 h en tus 2 últimas noches» **no es un fallo**: `suenoEstado` cuenta las noches apuntadas de las últimas 3 y el texto dice cuántas son; con dos apuntadas dice 2. Era la siembra.
- 4b: Ajustes → «Importar mi planning» ya muestra «‹ Ajustes» (y oculta el «‹ atrás» de la cabecera); prueba de guarda 663.

**Descartado**: oscurecer la hora de la Cena y el verde de «ahorras» (no fallaban); tocar `--ink2` global; cambiar los textos de 12,5 px dentro de los SVG (son unidades del dibujo, no píxeles de pantalla).

**Supuestos**: «el tercer texto de 12,5 px» es el `<small>` de «alarma en tu parada…»; la frase de Comer sale en cualquier día que se mire (techo de ese día).

**Cae con X revertido**: 656 sin la regla de `.coacht .mini` (4,44); 658 con `.snord small` a 12,5 px; 659 con `fig/conductor.js` a 12,5 px; 660-662 sin `cjeQuedanTxt`. Guardas que ya pasaban antes: 655, 657, 663, 664.

## Tras el veredicto · P1 Mes (prefijo `upm`, prueba 675-682 en un bloque)
**Elegido** (maqueta `maquetas/una-pantalla.html`, «Mes · después»): una sola fila `.upmfila` = título-selector «🗓️ noviembre ▾» (el `<input type=month data-a="mon-set">` transparente encima; si la rejilla cruza meses, abreviado «nov – dic» porque «noviembre – diciembre» no cabe junto a los cuatro botones), «hoy», «✏️» (aria «editar un día»), «?» y «⋯» (`upm-menu`: 🖨 Imprimir el mes y el aviso de modo plantilla, con un punto en el «⋯» si hay aviso). La línea «Guardias de <mes>: N hechas · N por hacer · N en total» queda a la vista (ahora un botón `.upmgl` con ▾ por CSS, mismo texto) y al tocarla (`upm-mas`, `ui.upmMas`) despliega abono, R1 y vacaciones. En plantilla, la línea sigue diciendo por qué marca 0 y el botón «Poner mis guardias». «Ver del 1 al N» (`mes-atras`) pasa bajo la cuadrícula (44 px). Medido a 412×915 (noviembre, 8 guardias): `.cal.ext` top 239, bottom 736 (antes 599 / 1096), casillas de 92 px.
Imprimir: el título de papel es un `h2.upmimp` oculto en pantalla; en `@media print` se ocultan fila, línea, pliegue y «Ver del 1…».
**Descartado:** `<details>` para el pliegue (el `render()` lo cerraría solo); encoger casillas; menú flotante absoluto (se come el toque de la cuadrícula).
**Viejas que cambian:** 449g (el botón ya no dice «otro mes» sino «🗓️ mes ▾»; el título se lee de `.upmtit`); 373 (en Mes el aviso está en el menú «⋯»: la prueba lo abre y mide contra el botón de imprimir). Las que leen `.carne`, `.r1g`, `.r1v` parten de `ui.upmMas = true` (puesto una vez antes de la prueba 1).
**Supuestos:** el servicio del mes sigue en el abono (plegado), ya no junto al título; «⋯» queda abierto hasta volver a tocarlo.
**Cae con X revertido:** con `app.js`/`styles.css` de antes la 675 (y 676-682) no encuentran `.upmgl` y fallan.

## Tras el veredicto · P1 Hoy (tanda `uph`, pruebas 665-668)

**Elegido** (la maqueta `maquetas/una-pantalla.html`, con el visto bueno del usuario): en Hoy con el Conductor, «Ahora» (frase, energía y lo de conducir, sin tocar sus textos) sube justo debajo de la línea de estado, por encima del cartel de la noche
(medido a 412×915, hoy a las 12:00 con guardia mañana: `.hoyahora` a 350-449 px, `.ncartel` a 457, selector a 806; antes «Ahora» empezaba a 1.111). El título y los botones 🌿 y ＋ van en una sola fila
(`.uph-h2`; ＋ con `aria-label="añadir"`, `data-a` `lloret` y `dia-add` intactos, 44 px de toque). El aviso de modo plantilla se queda en «ℹ️ plantilla» (`ui.uphPlant`, solo en Hoy; el Mes no se toca aquí). El plan de la víspera
(`.nvis`) se pliega en «🩺 Mañana guardia · a la cama HH:MM ▾» (`ui.uphVis`; el día de guardia, «🩺 Hoy guardia · …»); al tocarla sale el bloque entero, no se quita nada. El selector Conductor·Estación·Reloj·Línea baja al final de la tarjeta (`uphSegHTML`).
**Descartado:** ocultar con CSS (el bloque plegado no se pinta, así no queda texto invisible); tocar `renderMonth` (es del otro constructor); mover «Ahora» en Reloj y Línea (ahí no existe y no se inventa).
**Pruebas viejas cambiadas por la decisión:** 27 (Hoy avisa con «ℹ️ plantilla» y al tocarla sale el texto), 373 / 471 / 472 (abren el aviso o la víspera con `ui.uphPlant`/`ui.uphVis` antes de medir o contar), 359 y 397b (el selector ya no va justo encima de la noche: ahora la noche va antes que él),
397a (la primera `.mini` de Hoy ya no es la del aviso: pasa a «≥ 13 px»), 450-459 y 658 (`lee450` y la 658 abren la víspera plegada para leerla).
**Supuestos:** «Ahora» solo sube con el Conductor/Estación y en el día de hoy (como ya salía); el texto del día queda «☀️ Hoy · Domingo 15 de noviembre» + chip + los dos botones en una fila a 412 px.
**Cae con X revertido:** 665-668 caen con `app.js` revertido al de la rama base (la 665 no llega al final: no encuentra `.uph-vis`).

## La foto del plato · C1 (prefijo `fp`, pruebas 683-685 en un bloque)

**Elegido** (Consejo del 05/11 y respuesta del usuario; maqueta `maquetas/foto-plato.html`, pantallas 1-3): sin IA y sin salir del móvil.
En el buscador «¿Qué has comido?» (la hoja «Apuntar» de Comer, a la que vuelven los «‹ Apuntar»), un chip «📸 foto del plato» delante de
«📷 escanear» (un `<input type=file accept=image/* capture=environment>` dentro de la etiqueta) y la frase «La foto del plato se queda en tu
móvil: la app no la manda a ningún sitio.». La foto se encoge en un `canvas` a 360 px de lado (JPEG 0,7, ~15-25 KB; el re-codificado quita
también el EXIF/GPS) y abre la vista `foodVista='foto'` «¿Es esto?»: la foto con «🔒 solo en tu móvil», hasta 3 candidatos (`fpCandidatos`):
lo que tocaba hoy en el plan (`cjeHoyPlan`), lo último que apuntaste en esa comida otro día (30 días) y lo que más repites (2+ veces en 60
días, primero en esa comida); «Otra cosa: búscalo»; raciones ½ · 1 · 1 ½ · 2 con kcal/prot./carb./grasa; «Sí, apúntalo en <comida>».
Todo se apunta con `addFoodEntry` (plato del plan o tuyo por `dishId`; lo demás con sus macros por ración), así que «Deshacer» funciona.
La miniatura va a **otra base de IndexedDB** (`pg-fotos`, almacén `mini`), no a `store`: no entra en las copias locales ni en Google. Se
carga en memoria al abrir (`fpCarga`), que borra lo de más de 30 días. Se ve en la fila de la comida (`fpMiniHTML`, 44×44); al tocarla, la
hoja con la foto y «🗑️ Borrar la foto». Quitar la toma o deshacerla borra también su foto. Con «Otra cosa», la foto se queda pendiente
15 min y va a lo siguiente que apuntes (`fpAdjunta`, en `addFoodEntry`).
**Descartado:** C2 (IA con la clave del usuario): queda para más adelante, como pidió; guardar la foto original; ponerla en `store`
(engordaría las copias y saldría a Google); un apuntador nuevo (se reutiliza `addFoodEntry`).
**Supuestos:** «a esa hora» = la misma comida (desayuno, comida, cena…) otro día; los «más repetidos» se cuentan por nombre; la foto se
guarda a 360 px, que vale como miniatura y para verla «en grande» en la hoja.
**Cae con X revertido:** la 683 sin el chip; la 684 (y el bloque) sin `fpMiniHTML` en la fila; la 685 sin la caducidad de `fpCarga`.

## Salud · prueba 322 del aviso del Mes (18/11/2026)
- **Elegido:** arreglar la prueba, no la app. El aviso «Mantén pulsado un día…» solo vive 3 días desde `meta.pulsarDesde` (a propósito); la 322 no lo ponía a cero y en la suite entera otra prueba lo dejaba viejo, así que el aviso no salía. Ahora la 322 borra `pulsarDesde` al empezar y lo devuelve al acabar.
- **Comprobado:** con `pulsarDesde = 2020-01-01` la 322 cae con el mismo mensaje que en la revisión de salud; con el arreglo pasa sola y en la suite completa (1101/1101).
- **Descartado:** tocar `mhintVigente()` (los 3 días son lo pedido).
- **Supuestos:** las 324 y 205 se cierran: no han vuelto a caer desde el 30/10.

## K4 · widget del Lanzador (18/11/2026)
**Elegido** (aprobado por el usuario: 4 botones en 2×2): `Atajos.java`, un `AppWidgetProvider` 2×2 (`widget_atajos.xml`, `widget_atajos_info.xml`, minWidth/minHeight 110 dp, `targetCellWidth/Height` 2, sin redimensionar, fondo redondeado oscuro) con 4 botones: 😴 Anoche · 💶 + Gasto · 🏋️ Entreno · 🍽️ Comida (15 sp, un cuarto cada uno). Cada botón es un `PendingIntent` (`FLAG_IMMUTABLE`) a `MainActivity` con el extra `accion`; `MainActivity.abre()` lo añade al hash que ya construye, así que se abre la MISMA URL en el MISMO Brave fijado: `#accion=X` (sin uso) o `#uso=<datos>&accion=X` (el `&` de los datos va codificado, el sufijo es inequívoco). Solo acepta 4 valores exactos (si no, sin acción). `onNewIntent` para el caso singleTask. Sin permiso de internet, sin dependencias, sin tocar versionCode (lo pone el workflow).
Web (`app.js`, junto a `usoEntrante`): `accionLee()` al arrancar y en `hashchange` (solo valores exactos `anoche|gasto|entreno|comida`; el hash se borra siempre; `usoEntrante` ignora el sufijo `&accion=`) y `accionEjecuta()` tras el primer `render()` (con el asistente de primera vez, nada). Gestos que ya existían: anoche = `ui.snHoja` (el de `sn-hoja`, «Anotar anoche»); gasto = `act('dinero-apuntar')` (el «＋ Gasto» de Tu mes, con la última categoría); entreno = `empezarRutina` con la rutina de hoy (`rutinaDeFecha`; sin rutina o con sesión en curso, solo abre Entreno); comida = `foodVista='buscar'` en el momento que toca (`momentoEscribir`, el «¿Qué has comido?»).
**Descartado:** un esquema nuevo de enlaces; que el widget lea el uso él solo (lo hace MainActivity, como siempre); abrir la hoja con `data-a` simulado para anoche/comida (se reutilizan los estados que ya pone cada acción); widget redimensionable.
**Supuestos:** el widget no se ha podido compilar aquí (sin SDK): lo compila el CI al subir; «Anoche» abre la hoja del día de hoy (como el botón «Anotar anoche» de Hoy); un botón del widget con permiso de uso sin dar sigue pasando por la pantalla de permiso.
**Cae con X revertido:** las pruebas 690-694 caen sin `accionLee`/`accionEjecuta` (comprobado: las 5); la 694 también cae si se acepta un valor distinto de los 4 o no se vacía el hash.

## Lanzador · el widget sin pasar por el permiso (18/11/2026)
- **Elegido:** si falta «Acceso al uso», un botón del widget abre la app directa en su gesto (`#accion=X`, sin `#uso`); la pantalla del permiso sale solo desde el icono. En HyperOS el permiso queda bloqueado por «ajustes restringidos» (Android 13+) y Xiaomi esconde la opción para quitarlo.
- **Descartado:** quitar la pantalla del permiso también del icono (es la única forma de pedirlo).
- **Supuestos:** no se puede probar aquí (sin SDK de Android); lo compila el CI y lo comprueba el usuario en el móvil.

## 4:20 reinventado · para dejarlo (18/11/2026)
*Pedido por el usuario: «reinventa toda la parte del 4:20… muy minimalista… enfocada en dejarlo… en época de fumar, que me reconduzca… una semana o 2… si recaigo, “bueno, no pasa nada, pero no sigas”… y pon lo de la contraseña». Maqueta `maquetas/420-dejarlo.html`; eligió **B · El camino**, **4 de 7 días**, **plan de 7 días** y **contraseña obligatoria**.*
- **Elegido:** una sola pantalla (`renderConsumo`): una etiqueta, una fila de puntos, una frase grande, una frase pequeña, un botón y uno o dos enlaces. El estado sale solo de lo apuntado (`cnEstado`):
  - **Época de fumar:** 4 días o más con sesión en los últimos 7 → «Has fumado N de 7 días.» y te propone 7 días (2 bajando + 5 sin). «Ahora no» lo deja en «Cuando quieras» 3 días.
  - **Plan** (`consumo.plan.dejar.desde`): «Día N de 7», un paso por día (`CN_PASOS`), 7 puntos (bajando / sin / gris si fumaste). «He fumado» no lo reinicia («Seguimos desde aquí»).
  - **Dejado:** «N días sin.» de los últimos 30 (sin rachas: una vez no borra nada).
  - **Recaída puntual:** 1-3 días en 7 viniendo de dejarlo (como mucho 1 día con sesión en los 14 de antes) → «Bueno, no pasa nada… Pero no sigas: mañana, ninguna.», sin volver al plan; «Vale» lo cierra. Con 4 de 7 vuelve la propuesta.
  - **Con 1-3 días sin venir de dejarlo** («poco»): los puntos y «Cuando quieras: 7 días para dejarlo».
  - «He fumado» = dos toques (Hoy / Ayer), sin formulario; copia forma y cantidad de la última. «Tengo ganas» = 15 minutos que bajan y «Ya han pasado» (apunta unas ganas aguantadas).
  - **Contraseña obligatoria:** sin ella, entrar pide ponerla («Cancelar» vuelve a Hoy); la de siempre (sal + SHA-256, 5 fallos = 30 s, se cierra al salir). 🔒 arriba: «Cambiar la contraseña» y «4:20 fuera de la copia». Si se olvida: Ajustes → Copia de seguridad → «Quitar la contraseña…» (al volver pide una nueva).
- **Se quita (de la pantalla; los datos se quedan):** las 4 pestañas, el formulario de sesión, mg de THC, gasto, objetivo, hora tope, potencia, la gráfica de la semana, T-break, CUDIT-R, Descanso, «¿qué tal te sentó?», la banda y el interruptor «Privado» (la contraseña obligatoria ya tapa; `priv.privado` guardado sigue tapando). En el asistente: fuera la tarjeta del T-break y «Ver ciencia»; «Siete de siete» pasa a «Has fumado N de 7 días · Verlo».
- **No se toca:** lo neutro fuera de la sección (`cnTapado`, `cnOculta`, «Plan privado»), `consumo.ses`, ganas, CUDIT y T-break guardados, la copia y `normalize` (añade `plan.dejar`, `dejarNo`, `vale`).
- **Descartado:** opción A (sin puntos); umbral 3 de 7; plan de 14 días; contraseña opcional; un aviso neutro en Hoy (con la contraseña puesta Hoy no habla del 4:20).
- **Supuestos:** «recaída» = venías de dejarlo si en los 14 días anteriores a la última semana hubo como mucho un día con sesión; los días sin datos cuentan como «sin»; los puntos grises (nunca rojos) son los días con sesión.
- **Pruebas:** 695-698. **Cae con X revertido:** sin la rama «sin contraseña → ponla» de `cnPinPantalla` cae la 695; sin la rama de recaída de `cnEstado` cae la 697; sin la de época caen 696 y 697; con la portada vieja caen las cuatro (comprobado).
- **Aspecto (18/11, segunda ronda, `maquetas/420-zen.html`):** el usuario eligió **C · Terminal** («Me gusta, pero cambia lo de la plantita a algo más rollo nombre en clave, no tan evidente»).
  - **Elegido:** panel oscuro de paleta fija (no sigue el tema), letra de consola, sin colores (puntos blancos/grises, el de hoy con un anillo), la frase grande con «> » delante. **Nombre en clave: «norte»** (`CN_CLAVE`), igual en toda la pantalla; en Más y en Ajustes, «Norte» con el candado (antes la hoja). El plan es el **«modo zen»** («zen N/7»), «ninguna» es **«a cero»**, «bajando» es **«a medio gas»**, «He fumado» es **«registro»**, «Tengo ganas» es **«me apetece»**, «Has fumado N de 7 días» es **«norte: N/7»**, «N días sin» es **«N/30 a cero»**; el 🔒 de arriba es «···» y la contraseña, dentro, «código». Fuera de la sección: la señal de Hoy dice «🧭 Norte: N/7 · ¿Modo zen?…», «Tu semana» «🧭 Norte» y el hábito automático «🧭 Norte a cero» (con contraseña siguen tapados: «Plan privado» 🌙).
  - **Descartado:** D · Esfera; «la plantita», «barbecho» y «ha caído una» (demasiado evidentes con todo junto); «op. 4:20», «P-7» y «proyecto Z» (o evidentes o sin sentido para él).
  - **No se toca:** la lógica (`cnEstado`, umbrales, plan, contraseña), los `data-a`, los datos guardados ni el teclado de la contraseña (sus textos ya eran neutros; solo «4:20 va siempre…» pasa a «Norte va siempre…»).
  - **Supuestos:** «norte» = un rumbo, sobrio y solo suyo; la paleta oscura fija aunque la app esté en tema claro (así no llama la atención); letra ≥ 13 px (pasada por `suelo-letra`, 0 cambios en seco).
  - **Pruebas:** 696, 697 y la 399 (cajón: candado y «Norte») con los textos nuevos; **cae con X revertido:** con el `app.js` de antes caen 399, 696 y 697 (comprobado).
  - **Nombre en clave: «Schumacher» (18/11, el usuario en esta sesión: «no menciones a la planta… llamarlo Schumacher»).** Sustituye a «norte» en todo (`CN_CLAVE`, Más, Ajustes, contraseña, asistente, hábito «🏁 Schumacher a cero», Tu semana); 🧭 → 🏁. Pruebas 399, 696 y 697 con el nombre nuevo.

## Schumacher · mini menú del «···» (18/11/2026)
- **Elegido** (el usuario: «debería haber un mini menú en el apartado minimalista»; eligió historial, cómo me afecta y empezar/dejar el plan, en una lista que baja del «···»): el «···» (`cn-menu`) abre `cnMenuHTML` con 4 líneas de 48 px: **historial** (lo de 30 días, fecha y hora, con × para borrar uno), **cómo me afecta** (`cnAfecta(28)`: medianas con n, solo las filas con ≥ 5 días por lado, «con» frente a «a cero»), **empezar el zen / parar el zen** (`cn-dejar` / `cn-dejar-fin`, sin culpa) y **código** (el panel de antes). Cada pantalla, con «volver». Al salir de la sección se cierra todo.
- **Descartado:** pestañas fijas abajo; las filas «monchis» y «cómo te sentó» en «cómo me afecta» (sus nombres delatan).
- **Supuestos:** «código» va en el menú aunque no se eligió: es la única forma de cambiar la contraseña desde dentro. Borrar del historial no pide confirmación (es una línea y se ve al momento).
- **Pruebas:** 699 nueva; 397 y 698 abren el menú antes del código. **Cae con X revertido:** con el «···» abriendo solo el código cae la 699 y la 698 sigue pasando (comprobado).

## Hoy en tres bloques (18-19/11/2026)
*Pedido por el usuario el 18/11 ([v3-hoy-rediseno]). Objetivo confirmado: «Al abrir Hoy, sin bajar, ves: 1) qué toca ahora y hasta cuándo, 2) la noche (a qué hora irte, la cama y el despertador) y 3) Para hoy. Debajo, sin nada repetido: lo que comes hoy (kcal y proteína) y el entreno si toca, con un toque para empezar. Lo demás, más abajo o plegado.» Ficha: `.claude/plan-socialista/fichas/v3-hoy-rediseno.md`.*
- **Elegido:** maqueta **B · Tres bloques** (`maquetas/hoy-tres-bloques.dc.html`): tarjetas «Ahora» (con una carretera de ~90 px: autobús en la hora actual y las paradas del día), «La noche» (solo el cartel: vete / casa / cama / ⏰ y «🚪 sales de casa a las HH:MM») y «Para hoy»; debajo Comer («N de M kcal · N de M g proteína», próxima comida) y Entreno («Hoy toca · X ▶ Empezar») en dos columnas; abajo filas plegadas de una línea: «😴 La noche · anoche …» (anoche guardada, la cadena de la noche, «Alarmas del móvil», «Tu semana»), «⚡ Energía y coach», «🛣️ Lo que viene», «🙂 ¿Cómo amaneces?». Las filas vuelven plegadas al reentrar en Hoy.
- **Se quita (de la vista de hoy):** el selector Conductor/Estación/Reloj/Línea, el dibujo grande del conductor, la fila 🏠›🛌›⏰ (repetía el cartel), la tarjeta repetida «Mañana guardia» de la víspera (su consejo va dentro de la fila), «Cena 3-15 h» → «Cena 19:15».
- **No se toca:** los datos, `nocheHTML`/`anocheHTML` por dentro, `loQueVieneHTML`, `fig/carretera.js`, el código de los modos reloj/línea/estación (sin forma de llegar desde la app: la clave pasa a `guardias-hoymodo3`, que solo ponen las pruebas; se quita en [v3-hoy-limpia-modos]).
- **Descartado:** A · Una tarjeta (más apretada); dejar los 4 modos; dejar Reloj o Línea en vez del Conductor.
- **Cifras (412×915, 21:00, día de trabajo con anoche guardada, 3 hábitos, una comida, fuerza y compra):** alto de Hoy 2.495 → ~1.250 px; «Para hoy» 892 → 680 (víspera 966 → 731, saliente 678); Comer/Entreno 808 (víspera 860, 10 px bajo la barra).
- **Supuestos:** el usuario ya no elige modo (pidió «dejar solo el que uso»: Conductor); los otros días siguen con el dibujo del conductor; unas 50 pruebas viejas del dibujo usan `ui.hoyDibujo` (solo pruebas) hasta la limpieza; en la víspera Comer/Entreno pueden quedar justo bajo la barra.
- **Pendiente aparte:** la letra diminuta de las señales lejanas de «Lo que viene» (`fig/carretera.js`, ya era así); poco contraste de «cambiar» y «otras noches» en «Anoche guardada».
- **Pruebas:** 700-706. **Cae con X revertido:** sin `hoyViaHTML` cae la 700; con la clave vieja `hoymodo2` cae la 701; sin Comer/Entreno cae la 702; con las filas siempre abiertas caen 701 y 703; sin la tarjeta de La noche caen 700, 702 y 704; con la tarjeta repetida de «Mañana guardia» o sin la cama única cae la 705; con la fila 🏠›🛌›⏰, la cena con «3-15 h», sin reinicio de las filas o sin el CSS de la cadena en la fila plegada cae la 706.

## «Dónde estoy» T1: el Lanzador vigila los sitios (23/11/2026)
Consejo `consejo/2026-11-23-donde-estoy.md`; el usuario eligió: por tandas (primero el Lanzador), la asoci cifrada en el enlace (T2) y en Hoy solo un chip (T2).
- **Elegido:** servicio propio en primer plano (`Vigia`) con ubicación por RED cada 5 min + PASIVA, geovalla propia pura (`Geovalla.java`: radio 100/150/250, salida a radio×1,5, 2 lecturas seguidas, hora de la primera, descarta precisión >300 m, tope 300 visitas); sitios guardados «estando allí» en la pantalla «Sitios» (pulsación larga del icono, la notificación fija o el botón de la pantalla de permiso); nombres neutros «Sitio 1/2/3»; notificación «Lanzador activo», secreta en la pantalla de bloqueo; tras reiniciar (`Arranque`) y en cada apertura se revive si lo pediste. El workflow falla con cualquier permiso fuera de la lista cerrada y con nombres de sitios en `android/`.
- **Descartado:** `addProximityAlert` (obsoleto, se pierde al reiniciar, opaco en Xiaomi); GPS continuo (batería); enlace `intent://` desde la web (abriría otra puerta a cualquier página); Play Services y AndroidX.
- **Pruebas:** `GeovallaTest` (10) en `gradle test`; las de la web, en T2 (esta tanda no toca la web).
- **Supuestos:** ubicación por red disponible en su Xiaomi global; batería 1-3 %/día sin medir; quieto en «reposo profundo» puede no haber lecturas (no importa: no se mueve); «Permitir todo el tiempo» en HyperOS sin comprobar: lo comprueba él antes de T2.

## Máquinas de estado: todo lo que se abre se apaga por cualquier salida (01/12/2026)
*Pedido por el usuario: «encuentra todas las máquinas de estado implícitas… la mejor decisión para UX, DX y AX, sin romper nada»; los fallos, puntuados frecuencia × gravedad (1-10 cada una) y por debajo de 5 solo issue.*
- **Elegido:** el mapa en `docs/MAQUINAS.md` (≈35 máquinas, qué estados tienen y quién las apaga) y una regla única: un modo que solo vale en su pantalla se apaga en la tabla **`AL_SALIR`** (junto a `renderNow`), que mira dónde estás antes de cada pintado, no por dónde saliste. La tabla recoge lo que ya había suelto (aviso del Mes, escáner, cortina) y lo nuevo (modo del Mes, modo noche, la comida que pone la hoja, la hoja «¿cuándo?»). Sin cambio de diseño ni textos nuevos.
- **Arreglos (puntuación):**
  - Atrás del móvil con el cajón o una ventana abierta: los cierra (antes cambiaba la pantalla de detrás) — 5×5.
  - Atrás del móvil sin pulsaciones muertas y sin salirse con una hoja abierta en el Mes: **una sola entrada «centinela»** en el historial (`navCentinela`) en vez de una por pantalla — 6×3 y 5×4.
  - Modo noche: una sola salida (`nocheFuera`); el atrás vuelve a Sueño; «Vuelvo a la cama» conserva la luz de pantalla; se vuelve a pedir al regresar a la app; no se reabre solo al reabrir la app — 3×5.
  - Escáner: la cámara se re‑enchufa tras un repintado en Comida (`scanEngancha`), dos toques o «parar» con el permiso pendiente no dejan una cámara encendida (`_scanGen`), y un código que no existe no deja «buscando…» fijo — 3×4, 2×4, 4×2.
  - Modo del Mes (pincel, vacaciones, mover) no sigue vivo fuera del Mes: «Deshacer» ya no puede llevarse lo cambiado después en Ajustes — 2×6.
  - Sesión de entreno olvidada: se cierra sola antes de pintar cualquier pantalla, no solo Entreno — 3×3.
  - «Añadir al plato» con el plato elegido ya borrado: propone uno que existe — 2×4.
  - La comida de la hoja de «Cena» no se queda como destino de la siguiente frase — 2×3.
  - La hoja «¿cuándo?» del apartado privado se cierra al salir — 2×3.
- **Solo issue (por debajo de 5, o decisión del usuario):** #1-#12 de GitHub. Los #9 (temporizadores de cocina), #10 (subida del calendario) y #11 (copia «por si acaso») pasan el corte pero tocan el service worker, la red o los datos guardados: van al usuario.
- **Descartado:** XState (statecharts completos, ~13 kB y pide módulos o empaquetado), robot3 (~1 kB, pero se importa como módulo) y @xstate/fsm (tabla plana de ~1 kB, retirada en XState 5): una dependencia nueva es decisión del usuario y la app no tiene build; de las tres se toma la idea —acciones de salida declaradas como datos— y nada de código. Reescribir `ui` en máquinas explícitas (30.000 líneas, 1.100 pruebas: mucho riesgo para lo mismo). Validar la vista restaurada con lista cerrada (issue #3).
- **No se toca:** `sw.js`, los datos guardados, la sincronización con Google, textos y diseño.
- **Supuestos:** las frecuencias son estimadas (no hay medidas de uso); el centinela puesto al arrancar sin haber tocado la pantalla puede saltárselo Chrome (regla suya contra entradas sin gesto): tras el primer toque ya vale; `cnGanas` (la cuenta de 15 min) se deja viva al salir a propósito.
- **Pruebas:** 707-715. **Cae con X revertido:** con el `app.js` anterior caen las nueve (comprobado, y ninguna otra de las que pasaban).
- **Pruebas que caían por la fecha (01/12), arregladas en la prueba, no en la app:** la 299 (vacaciones L→V) elegía la primera semana de enero, con Reyes dentro: en diciembre usa febrero y cuenta los festivos después de pasar de mes; la 302 (bus/taxi) miraba «ayer», que el día 1 cae en el mes anterior: ahora con `fijaHoy(12,0,true)`.

## Issues #9, #10 y #11: cocina, calendario y copia «por si acaso» (01/12/2026)
*El usuario, tras el aviso de que tocaban el service worker, la red y sus datos: «Hazlo tú».*
- **Elegido:**
  - **#9 Temporizadores de cocina.** Se guardan aparte (`guardias-cocina-tmp` en `localStorage`, con su hora de fin; no van en la copia ni en `store`) y al abrir la app siguen por donde iban (`cocinaCarga`); el que acabó con la app cerrada sale como «listo HH:MM» (si acabó hace más de 3 h, se descarta). A los que les quedan menos de ~5 min se le pasan al service worker (`temporizadores` en `sw.js`), que avisa con el móvil bloqueado si hay permiso de notificaciones.
  - **#10 Calendario.** La subida «al arrancar» sale del `setTimeout` de «actualizar» (donde no corría nunca) y va al arranque, 4 s después de pintar. «Cambiar la dirección» con una subida a medias (`_syncSubiendo`, automática o a mano) avisa «Se está subiendo el calendario: espera unos segundos y vuelve a tocar».
  - **#11 Copia de antes.** Si no se puede guardar, importar o restaurar pregunta «No he podido guardar la copia de cómo está ahora. Si sigues, lo que tienes ahora no se podrá recuperar.» · «Seguir sin copia»; el aviso final ya no dice «tienes una copia de antes».
- **Descartado:** avisar de temporizadores largos con el móvil bloqueado (el navegador corta al service worker a los ~5 min y no hay forma de programar un aviso para más tarde sin un servidor); meter los temporizadores en `store` (irían a la copia y a Drive sin necesidad); parar del todo la restauración sin copia (a veces es justo lo que se quiere).
- **No se toca:** el cacheo ni la versión en `sw.js`, el token, los dominios a los que se sube, el texto «la notificación del móvil, si le das permiso».
- **Seguridad (`/revisa-seguridad`):** sin `fetch` ni dominios nuevos; lo leído de `localStorage` se valida (id, números, 12 como mucho) y se pinta con `esc()`; el service worker solo acepta 12 avisos de 290 s como mucho y recorta los textos; nada personal nuevo sale del móvil.
- **Supuestos:** dos textos nuevos (el aviso de la subida y la pregunta de la copia) decididos sin preguntar, dentro del «hazlo tú»; un temporizador de más de 5 min sigue sin avisar con el móvil bloqueado hasta que vuelvas a la app; el aviso del service worker no se ha podido probar en un móvil real.
- **Pruebas:** 716-719. **Cae con X revertido:** con el `app.js` anterior caen las cuatro (comprobado).

## La carretera de «Ahora»: etiquetas que no se pisan ni se cortan (01/12/2026)
*Lo vio la revisión de salud del parte («Cerr19:18», «Cama 22:4…»); el usuario: «Me parece perfecto» a arreglarlo.*
- **Elegido:** en `hoyViaHTML`, a cada etiqueta se le calcula el ancho y se mete dentro de los bordes de la franja (se desplaza respecto a su poste lo justo, con `cqw`); si aun así pisa a la anterior, se queda una (la cama manda, como ya pasaba con las paradas a menos de un 22 %). Cuando una etiqueta cae debajo del autobús, la hora de debajo del autobús no se pinta: ya está arriba, en «Ahora · HH:MM».
- **Descartado:** subir la hora del autobús encima (la cruzan los postes de las paradas cercanas); alejar la etiqueta de su poste para esquivar al autobús (ya no se sabe de qué poste es); medir en el navegador después de pintar (otro repintado).
- **No se toca:** qué paradas entran en la franja, el dibujo del conductor, la frase de «Ahora», el texto que lee el lector de pantalla.
- **Supuestos:** el ancho se estima por número de letras (2 % de la franja por letra, calculado para 412 px; la prueba mide el resultado real); un nombre muy largo se corta con «…» al 46 % de la franja.
- **Pruebas:** 720 (ocho horas del día, midiendo las etiquetas). **Cae con X revertido:** con `app.js` y `styles.css` anteriores cae solo la 720 («Cena 19:15 / 19:18» pisadas, «Cama 22:40» cortada); 704 y 705 siguen en verde.
