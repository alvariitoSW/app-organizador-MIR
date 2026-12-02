# Dinero · notas del usuario para la maqueta final (2-dic-2026)

Salen de sus comentarios sobre las maquetas de `maquetas/dinero-rediseno-dic.html`.
**Cifras de las maquetas: todas inventadas.**

## Decisión de alcance
Reorganizar con lo que ya hay (sin pestañas, gráficas ni sobres nuevos). Lo pedido de más
(plan de ahorro, plan de contingencia, análisis de gastos) queda para fases siguientes.

## Qué quiere ver (base: B1, con ideas de B3)
1. **Un solo número**, «cuánto puedo gastar». Arriba.
2. **El mes esquematizado**: cobrado, adónde va, gastado, te queda (idea de B3).
3. **Lo cobrado editable a mano**, partiendo de un sueldo base (guardias, pagas extra).
4. **Dinero real ahorrado** en total (no «meses de colchón») y lo ahorrado este mes.
5. **Recibos y fijos a la vista**: los que faltan, con fecha e importe, y acceso a todos.
6. **Quiero comprar**: lo que quiere gastar/comprar, tarjeta pequeña (una línea por cosa, sin barra).
7. **Contador «perdido el mes pasado»**: no es tiempo real; se calcula con las capturas de Fintonic
   que ya sube. Pendiente de definir qué cuenta como perdido (supuesto: ocio y «otros»).
8. **«Mis gastos: ver y estudiar»**: un botón que abre sus gastos medidos en varios formatos visuales
   (categoría, días, mes a mes, tabla). El Excel pasa a ser una opción dentro. El cierre del mes vive ahí.

## Qué NO quiere
- Porcentaje de la categoría que más pesa («41 % Casa»: no tiene sentido).
- Botón «Cierre del mes» en la portada.
- Botón «Excel del año» como acceso principal.
- Tarjeta de compras grande.

## Regla de diseño
La maqueta final debe ser **un diseño único**, con la piel de la app (Laurisilva y El Vaso, ver
`docs/DECISIONS.md` del 28-29/10), no cuatro modelos sueltos. Dianas ≥ 44 px, contraste ≥ 4,5:1,
sin scroll para lo principal (portada en una pantalla de 412×915).

## Pendiente de elegir
- Apuntar un gasto: A1 (hoja con teclado y categorías) o A2 (campo en la portada + «Deshacer»).
- Las vistas de «Mis gastos» (fase siguiente).
