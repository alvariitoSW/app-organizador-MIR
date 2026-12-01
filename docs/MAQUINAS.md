# Las máquinas de estado de la app

Mapa de los «modos» de `app.js`: cada uno es una máquina de estados pequeña que nadie había escrito como tal
(un campo de `ui`, o una variable suelta, que dice «estás a medias de X»). Sirve para no releer 30.000 líneas:
antes de tocar un modo, mira aquí qué estados tiene y **quién lo apaga**.

Auditoría del 01/12/2026. Los nombres son de funciones y campos (los números de línea se mueven).

## La regla

Casi todos los fallos de esta familia eran el mismo: **se salía por un camino que no apagaba el modo** (otra
pestaña, el atrás del móvil, un enlace, un repintado) y el modo seguía vivo sin verse.

- Un modo que solo vale en su pantalla se apaga en **`AL_SALIR`** (tabla junto a `renderNow`): una fila que mira
  *dónde estás*, no *por dónde saliste*. Se ejecuta antes de cada pintado.
- Una hoja que sube desde abajo va en **`HOJAS`** (`abierta`, `html`, `cerrar`).
- Algo con reloj, cámara o luz de pantalla tiene **una sola función que lo apaga** (`pararEscaner`, `nocheFuera`,
  `pararDescanso`, `pvtCorta`, `fotoSuelta`) y todas las salidas pasan por ella.
- Una petición a internet lleva **un número de vuelta** (`ui.foto.id`, `_impGen`, `_scanGen`): la respuesta que
  llega tarde comprueba que sigue siendo la suya.
- Sin librería: la tabla es la máquina. (Comparadas XState, robot3 y @xstate/fsm: ver `DECISIONS.md`.)

## Navegación y capas

| Máquina | Estado | Estados | Quién la apaga / notas |
|---|---|---|---|
| Pantalla actual | `ui.tab`, `ui.calMode`, `ui.cocinaTab`, todos los `ui.*Vista` | pestaña + sub‑pantalla | Cada `render*` corrige una sub‑pantalla huérfana. Se guarda en `guardias-vista` (12 h) y se restaura con `vistaRestaurar`. |
| Pila de «atrás» | `ui.navHist`, `ui._navJ`, `ui._navVolviendo` | pila de hasta 30 pantallas | `navTras` apila en cada pintado; `navAtras0` decide: cajón → ventana → modo noche → banco → hoja → «‹ volver» → sección anterior → Mes. |
| Centinela del historial | `ui._navPushes` (0 o 1), `ui._navIgnoraPop` | sin entrada / con una entrada | `navCentinela`: una entrada en el historial del navegador mientras haya a dónde volver, ninguna si no. |
| Hojas | registro `HOJAS` (17) | cerrada / abierta | `cerrarHojaDia` las cierra todas; `pintaHojaDia` pinta la primera abierta. |
| Ventana y cajón | `#overlay.on`, `modalSave`, `confirmResolve`, `mealCtx`, `draftMeal`, `mealSlot`; `ui.drawerOpen` | cerrado / abierto | `cancelModal` / `closeModal` / `closeDrawer`. Escape y el atrás del móvil hacen lo mismo. |
| Aviso y «Deshacer» | `#flash`, `_ultimoCambio` | oculto / visible / con deshacer (1,5 s) | Se quita solo; el del Mes, en `AL_SALIR`. |
| Asistente de primera vez | `ui.arranque`, `ui.tgu.paso` (1‑3) | fuera / paso 1‑3 | `rppSale`. Tapa toda la app (`renderNow` corta). Issue #1. |
| Enlaces de entrada | hash `#accion=`, `#uso`, pausa, compartido | — | Lista cerrada de valores; el hash se borra siempre. |
| Actualización | `_versionArranque`, `_versionNueva`, `_versionMirando` | al día / hay nueva | Solo recargando. `sw.js` no tiene estado «esperando» (`skipWaiting`). Issue #2. |

## Con reloj, cámara o luz de pantalla

| Máquina | Estado | Estados | Quién la apaga / notas |
|---|---|---|---|
| Escáner | `ui.scanStream`, `scanRaf`, `scanTimeout`, `scanMsg`, `scanPend`, `scanRes`, `_scanGen` | parado → pidiendo permiso → abierto → ficha pendiente | `pararEscaner` (sube `_scanGen`). `AL_SALIR` fuera de Comida; segundo plano; 30 s. `scanEngancha` la re‑enchufa tras cada pintado. |
| Modo noche | `_noche {fase, t0, iv, lock}` | inicio → espera ↔ levanta | `nocheFuera` (única salida). `AL_SALIR` fuera de su pantalla. No se restaura al reabrir la app. |
| Test de reacción | `_pvt {t, iv, raf, on, fin}` | nada → espera → número → fin | `pvtCorta`. Issue #4. |
| Cocina | `ui.cocinaTmp[]` (`fin/resta/pausa/hecho`), `_cocIv`, `_cocLock`, `ui.cocinaPaso` | en marcha ↔ pausa → hecho | `cocinaPulso` mantiene un solo intervalo; `cocinaLuz` re‑pide la luz. Solo en memoria: issue #9. |
| Sesión de entreno | `store.gym.activa` (vía `ui.gymSesionActiva`), `ui.gymPanel`, `ui.gymCerrada` | nada → activa → rpe → cerrada / descartada | `cerrarSesionCore`, `cierreAutomatico` (latido y antes de cada pintado fuera de Entreno). Sobrevive a recargar. |
| Descanso entre series | `ui.gymDesc {fin,total}`, `_gymReloj`, aviso en `sw.js` | parado / contando | `pararDescanso`. Issue #8. |
| Cuenta de 15 min (privado) | `ui.cnGanas {t0}`, `_cnReloj` | parado / contando | Se limpia solo al acabar. |
| Pausa | `ui.pausa {etq, fin}`, `pausaTimer` | — | Solo entra por enlace; con guardas. |
| Foto del cuadrante | `ui.foto {id, fase}` | lee → nombre / revisa / error | `fotoSuelta` en `render()` al salir de su pantalla. |

## Peticiones a internet y lecturas

| Máquina | Estado | Estados | ¿Respuesta tardía controlada? |
|---|---|---|---|
| Importar receta | `ui.imp.estado`, `_impGen`, `_impTraeN` | '' → trayendo / pensando → '' / error | Sí con `impFuenteNueva`; a mano no: issue #6. |
| Buscador de productos | `ui.off {q, estado}`, `ui.offCache`, `_offAbort` | buscando → '' | Sí (`ui.off.q`), tope de 8 s. |
| Código de barras | `ui.scanMsg`, `ui.scanPend` | buscando → ficha / error | El error ya se guarda en `ui.scanMsg`. |
| Pedido por captura | `ui.ped {estado}` | leyendo → lista / error | No: issue #7. |
| Capturas de gastos | `ui.fin {estado}` | leyendo → listo / nada / error | No: issue #7. |
| Ticket | `ui.ticket {estado}` | leyendo / pensando → '' | A medias. |
| Temario, .ics | `ui.estPrev`, `ui.icsTxt`, `ui.icsPrev` | trayendo → vista previa | No: issue #5. |
| Copias | `ui.copias`, `ui.copiasCargando` | null → cargando → lista | Sí. Issue #11. |
| Calendario en Google | `_syncEnCurso`, `_syncTimer`, `c.firma/ultima/borrar` | reposo → en curso | Solo la automática: issue #10. |

## Modos de edición y borradores

| Máquina | Estado | Estados | Quién la apaga / notas |
|---|---|---|---|
| Modo del Mes | `ui.mesModo {tipo:'pincel'|'vac'|'mover'}` | ninguno / pincel / vacaciones (1.er día → último) / mover | «Listo», completar, y `AL_SALIR` fuera del Mes. |
| Selección del Mes | `ui.monSel`, `ui.hojaDia`, `ui.mesHoja` | — | Hojas en `HOJAS`. |
| Evento | `ui.evForm`, `ui.evVista` | lista / nuevo / editando | Se reinicia en todas las entradas. |
| Hábito | `ui.habEd`, `ui.habEdMas` | cerrado / editando | Guardar, cancelar, borrar. |
| Comida guardada y selector | `ui.mealEd`, `ui.elegir {modo:'sb'|'slot'|'meal'}` | — | Con guardas para editor huérfano. |
| Plato | `ui.plato`, `platoReemplaza`, `platoQ` | cerrado / borrador | Solo «volver» lo cierra (el borrador sobrevive a guardar). |
| Destino del buscador | `ui.foodDest`, `foodDestPlato`, `foodSel`, `foodCant` | hoy / plato / compra / nevera | `foodDestPlato` se valida al elegir «plato». |
| Frase rápida | `ui.frase`, `frTxt`, `frPos`, `frPosHoja`, `frInv` | vacía → leída → apuntada | La comida que pone la hoja se va con ella (`AL_SALIR`). |
| Bowl | `ui.bowl` (paso 0‑5) | pasos | El borrador se retoma; se borra al apuntarlo. Issue #12. |
| Cortina del apartado privado | `ui.cnPin {modo}`, `cnAbierto`, `cnFallos`, `cnBloq`, `cnMenu`, `cnFumo`, `cnAj`, `cnVer` | cerrada → pidiendo → abierta (5 fallos = 30 s) | `AL_SALIR` fuera de su pestaña; 2 min en segundo plano. No se encontró forma de saltársela. |

## Para añadir un modo nuevo

1. ¿Solo vale en una pantalla? → una fila en `AL_SALIR` (no un `ui.x=null` en cada salida).
2. ¿Es una hoja? → una entrada en `HOJAS`.
3. ¿Enciende algo (reloj, cámara, luz, aviso)? → una única función que lo apague, y que todas las salidas la llamen.
4. ¿Espera una respuesta? → un número de vuelta, y comprobarlo al llegar.
5. ¿Debe cerrarse con el atrás del móvil sin ser hoja ni tener «‹ volver»? → añádelo a `navCapaAbierta` y a `navAtras0`.
6. Una prueba encadenada que salga por **otro** camino (pestaña, atrás, repintado), como las 707‑715.
