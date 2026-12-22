# Vuelta 003 · Diseño: afuera «Lo que casi nadie contó»

**Abierta el:** 22/12/2026 (pedido de Nico) · **Nivel:** C (`CLAUDE.md` §4) · **Estado:** cerrada el 22/12/2026

## Al abrir

- **Riesgo que baja:** que «Todos los temas de hoy» gaste el tiempo del usuario en temas que no están en la agenda. Informado promete saber de qué se está hablando (`PRODUCTO.md`, «Qué es»), y ese bloque mostraba lo contrario.
- **Por qué ahora:** Nico quiere cerrar el diseño con esta vuelta antes de volver a arquitectura y a otros segmentos.
- **Apetito:** una sesión corta · cupo: ninguna neurona de Cloudflare ni pedido a Groq.
- **Éxito si:** el bloque no aparece en ningún estilo ni tamaño, no queda código ni CSS que solo usara ese bloque, y el resto del panel funciona igual, sin errores.
- **Alternativas:** ninguna. Nico pidió eliminarlo, no rediseñarlo.
- **Quién la ve antes que otros usuarios:** Nico (D-057).
- **Queda afuera:** «Lo que quedó afuera», del G3, que es otra lista (los temas que siguen a los 12 de la semana) y sale con el G3. También los puntos de diseño que siguen en `PENDIENTES.md` (H, O, antetítulo y «Fusionar temas»).

## Al cerrar

- **Resultado:** el bloque no aparece en ninguno de los 6 casos probados (estilos A y B, en 360×640, 390×844 y 412×915). Los 12 temas, el filtro y los 4 accesos siguen igual, sin errores de JavaScript. Las 24 pruebas de `tests/` pasan.
- **Decisión:** D-075. Pasó a producción el 22/12, cuando Nico mergeó el pull request #94.
- **Costo real:** una sesión, sin cupo de modelos.
- **Errores:** ninguno hasta ahora.
- **Registro:** `BITACORA.md` del 22/12 y pull request #94.
