# Vuelta 001 · Diseño: el slide de cada tema

**Abierta el:** 21/12/2026 (Nico aprobó la ficha el 21/12) · **Nivel:** C (`CLAUDE.md` §4) · **Estado:** abierta

## Al abrir (se escribe antes de empezar)

- **Riesgo que baja:** que el slide de un tema no deje entender de un vistazo de qué se trata y qué hay de nuevo. Si pasa eso, el período de uso de Nico (D-063, punto 13 de `PENDIENTES.md`) mide un diseño con huecos conocidos y no si Informado cumple con `PRODUCTO.md` («me siento informado»). Los cuatro puntos que D-053 pasó a esta vuelta son de ese slide:
  - **H:** la nota que se muestra debajo del título («Lo último»). Hoy es el hecho más nuevo, aunque sea una pregunta o un *clickbait* («¿Y si sale bien?»).
  - **Antetítulo:** el hecho central, fijo arriba del título, que puede ir cambiando (pedido de Nico del 2/12).
  - **Fusionar temas:** el botón «Unir con otro tema» existe solo en el G3; el Póster no lo tiene. Hay que decidir si queda, dónde, o si alcanza con el motivo «Debería unirse con otro tema» de la banderita.
  - **O:** temas armados con epígrafes de fotos o títulos cortos sin bajada. El arreglo de fondo es del agrupador y va con «Temas sin hecho» (punto 15). En esta vuelta solo entra cómo se ven en el recorrido.
- **Por qué ahora:** D-063 pone el diseño primero, y el uso de Nico viene después. Es lo que más se ve y lo más barato: no gasta cupo de modelos.
- **Apetito:** hasta el 26/12, unas dos sesiones de trabajo · cupo: ninguna neurona de Cloudflare ni pedido a Groq (maquetas y app con los datos ya publicados), solo los tokens de las sesiones de Claude Code · si se pasa, se para y se decide.
  - **Límite:** lo que necesite un dato que hoy no se publica se diseña y se decide en esta vuelta, pero no se implementa. Traer ese dato toca `informado-procesamiento` o el titulador, que lleva su evaluación (`CLAUDE.md` §3), y es otra vuelta. *Corrección del 21/12:* el hecho central sí se publica, en `titulos.json` (`hecho_central`), y la app ya lo descarga.
- **Éxito si:**
  1. **Prueba del vistazo.** Con los 12 temas de Hoy de un día real, Nico mira cada slide unos segundos y dice si entiende de qué se trata. Se hace con el Póster de hoy (línea de base) y con la versión elegida. Éxito: al menos 11 de 12 con la elegida, y mejor que la línea de base.
  2. **Control de H, antes de la prueba.** En 3 días reales (36 slides), Claude cuenta cuántas veces la nota de abajo no cuenta el hecho del tema (pregunta, epígrafe, opinión u otro asunto). Se anota la cuenta de hoy y la de cada alternativa, con la lista de casos para que Nico la revise.
  3. **Una decisión por punto** (H, antetítulo, fusionar, O), anotada en `DECISIONES.md`.
  4. **Lo que se implementa cumple lo de siempre:** anda en Firefox para Android y en Chrome, en 360×640, 390×844 y 412×915, en los estilos A y B, sin errores; contraste de al menos 4,5:1 y la escala tipográfica del estilo (`criterios-informado.md`).
- **Alternativas** (maquetas en el lienzo de diseño, con los datos del día, en 390×844):
  - **H:** (a) la nota en la que se basó el titulador; (b) la nota más nueva que cuenta un hecho, sin preguntas ni epígrafes sin bajada; (c) nada debajo del título, solo la bajada.
  - **Antetítulo:** (a) el hecho central (necesita el dato nuevo, ver «Límite»); (b) el rótulo automático del tema, que ya se publica; (c) sin antetítulo.
  - **Fusionar:** (a) sacarlo y dejar solo la banderita; (b) dejarlo solo en modo Nico; (c) llevarlo al Póster para todos.
  - **O:** (a) el slide los muestra como hoy; (b) el recorrido los saltea y quedan en el panel «Todos los temas de hoy». La (b) cambia qué se muestra, así que es un cambio de criterio.
- **Lo que mostró el control 2 (21/12, detalle en `001-diseno-casos.md`):**
  - **H:** la línea de base tiene 3 slides mal y 4 flojos de 36. Saltear el servicio sin dato los deja en 0 mal. Los filtros sobre todas las notas son peores, porque traen notas que mezcló el agrupador.
  - **Antetítulo:** el hecho central repite el título en los 36 slides.
  - **O:** no aparece en ninguno de los 36 slides.
- **Reorientación de Nico (21/12):** la vuelta trabaja diseño, maquetado, UX y UI, y no contenido, salvo que haya un fundamento de diseño. De los casos contados quedan solo dos fundamentos: el hecho central repite el título, y la segunda línea a veces llega floja o falta. Los fundamentos tienen que estar alineados con `recursos/libros-ux` o con material nuevo que se suma. Nico decidió sacar la semana del tema y «Cómo siguió» (D-064). Maquetas: lienzo «Informado · Vuelta 001 · El slide del tema».
- **Avance (22/12):** lo decidido (D-064 a D-068) está en la app para todos, a pedido de Nico (D-073). Las fotos en duotono (D-069) esperan el banco de imágenes. Falta la prueba del vistazo (criterio 1), que se hace con Nico usando la app.
- **Fusionar temas (22/12):** se va, también del G3 (D-076). Queda la banderita.
- **H y O (22/12):** «Lo último» saltea las notas de servicio del tiempo (D-077), y los temas armados con epígrafes pasan a «Temas sin hecho» (D-078).
- **Antetítulo (22/12):** se descarta (D-079). Los cuatro puntos ya tienen decisión (criterio 3). Falta la prueba del vistazo, que Nico hace en los próximos días.
- **Quién la ve antes que otros usuarios:** Nico (D-057). Lo elegido entra primero como opción a prueba (como `?diseno=poster` en su momento) y pasa a ser lo de todos cuando Nico lo usó y lo aprueba.
- **Queda afuera:** elegir entre A y B (Nico los sigue probando), qué es «A fondo», qué queda en «Leer más», sacar el G3, el sello «Hecho nuevo», las palabras clave en negrita y las preguntas del cierre (necesitan el servicio de *feedback*). Si alguno pesa más que el slide del tema, es otra vuelta.

## Al cerrar

- **Resultado:** <números>
- **Decisión:** seguir · cambiar · abandonar · pasar a producción → entrada en `DECISIONES.md`, si hubo decisión
- **Costo real:** <tiempo y cupo usados>
- **Errores** (qué falló, quién lo cometió y qué control lo habría evitado, D-056):
  - 21/12 · la IA · Le dijo a Nico que había anotado una decisión (la cifra) sin haberla escrito. Control: anotar y commitear antes de decir que algo está anotado.
  - 21/12 · la IA · Puso a ojo alturas distintas al campo de imagen según el contenido (300 y 320 px). Control: revisar cada maqueta contra las medidas del sistema antes de mostrarla.
  - 21/12 · la IA · Mostró el duotono hecho con capas de mezcla en el navegador (I3 e I5) sin simular cómo quedaba con una foto real. Se veía bordó y opaco. Control: simular el resultado con una foto real antes de mostrar un tratamiento de imagen.
  - 22/12 · la IA · Propuso saltear las notas del tiempo sin decirle a Nico que esos slides quedan sin «Lo último». Control: al proponer un cambio visible, decir también qué se pierde.
- **Registro:** <entradas de `BITACORA.md` y pull requests>
