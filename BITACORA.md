# Informado · Bitácora de cambios

Registro de cada corrección o modificación hecha en Informado, con fecha y unas pocas líneas. Va lo más nuevo arriba.

- **Qué va acá:** qué se hizo, quién lo hizo, dónde y cómo se deshace.
- **Qué no va acá:** por qué se decidió. Eso está en `DECISIONES.md`, y cada entrada lo enlaza cuando hay una decisión detrás.
- **Quién la escribe:** Claude, en cada cambio que hace, también desde las tareas programadas. Si Nico cambia algo a mano, se lo cuenta a Claude, que lo anota.
- **Lo anterior al 9/12/2026** está en `ESTADO.md`, sección «Decisiones tomadas».

## Cómo leer cada entrada

`Fecha · Quién · Nivel` — qué se hizo. **Dónde:** repositorio y commit. **Respaldo:** decisión o reporte que lo justifica. **Deshacer:** cómo volver atrás.

**Quién**
- **Claude solo:** Claude lo hizo por su cuenta, dentro de lo que le permite su nivel.
- **Nico:** Nico lo hizo.
- **Nico → Claude:** Nico lo decidió y Claude lo ejecutó.

**Nivel de autonomía de Claude** (acordado con Nico el 9/12/2026; la regla completa va a quedar en `CLAUDE.md`)
- **A · Lo hace solo y lo anota acá.** Reparar algo roto para volver a lo acordado. Mantenimiento con datos oficiales (por ejemplo, el calendario del INDEC). Arreglos chicos de listas por un reporte, si la simulación muestra que cambian 3 temas o menos y ninguno de los slides de hoy ni de los 12 de la semana.
- **B · Lo hace, lo anota acá y avisa en la bandeja de la app.** Lo mismo que el nivel A cuando cambia algo visible, siempre que sea solo agregar o sacar palabras de listas y se deshaga con un solo paso.
- **C · Lo propone y espera a Nico.** Todo lo demás: criterios, parámetros del agrupador, el titulador, la app, las fuentes, la infraestructura y cualquier cosa con costo.

**Primera vez.** La primera vez que Claude vaya a hacer un tipo de corrección de nivel A o B, la propone como si fuera de nivel C y espera la revisión de Nico. Un tipo es un mismo cambio sobre una misma lista o pieza: por ejemplo, sumar una palabra a `NO_ROTULO`. Cuando Nico lo aprueba, la entrada lleva «primera vez · aprobada por Nico», y desde ahí las siguientes del mismo tipo siguen su nivel. Para saber si un tipo ya fue aprobado, se buscan esas entradas en esta bitácora.

## Entradas

### 11/12/2026

- **11/12 · Nico → Claude · C** — **Documentos de arquitectura.** Se suma `MAPA.md`, el mapa técnico de lo que corre hoy (repositorios, workflows, relojes, claves y comandos), armado leyendo los workflows de los cinco repositorios. La sección 3 de `CLAUDE.md` deja la tabla de repositorios y la descripción de la cadena, que pasan a `MAPA.md`, y conserva solo sus cuatro reglas: evaluación del titulador, inflación provisoria, alarmas y calendario del INDEC. `CLAUDE.md` baja de 15,9 a 13,2 KB, y se carga en cada sesión. En la sección 0 se suman `MAPA.md` y `ARQUITECTURA.md` (aprobado). En la sección 5, la alerta «Roto» suma los límites gratuitos de Cloudflare (al 80 % y al pasarse). En `ESTADO.md`, la propuesta 2 (umbral para nombres poco comunes, Santucho) queda dada de baja y la F (León XIV) queda resuelta, ambas remitidas a `ARQUITECTURA.md`, sección 6. Del proyecto de Claude se borraron `propuesta-estructura.md`, `prompt-estructura-general.md`, `fase0-fuentes.md` y `estado-informado.md`, absorbidos en `ARQUITECTURA.md`. **Dónde:** `informado`, pull request de la rama `docs/mapa-11-12`. **Respaldo:** `ARQUITECTURA.md` y `MAPA.md` aprobados por Nico el 11/12. **Deshacer:** revertir el pull request. Los documentos borrados del proyecto no se pueden recuperar desde Claude.

- **11/12 · Nico → Claude · C** — **El titulador titula el hecho vigente.** Sus instrucciones dejan de pedir el hecho que originó el tema («lo que contaron las primeras notas») y piden el más nuevo que sigue vigente, como define `PRODUCTO.md`. Evaluación con las 150 historias en Cloudflare: 98 % de títulos que cumplen su ficha (147 de 150), frente a 95 % de las instrucciones anteriores; 0 inventados y 0 % de descartes en las dos. Empeora un caso (c116, pierde «Mercosur»). Es la primera aplicación de la regla de evaluar antes de cambiar. **Dónde:** `informado-titulos`, pull request #6 (`SISTEMA` en `titulador/redactar.py`). **Respaldo:** las dos mediciones en `evaluacion/resultados/` de `informado-titulos`. **Deshacer:** revertir el pull request #6.
- **10-11/12 · Claude** — Primera medición del titulador de producción (Gemma 4 en Cloudflare, instrucciones de entonces): 94 %, corregido a 95 % al arreglar tres fichas que rechazaban sinónimos válidos. Google AI Studio quedó descartado por ahora como banco de pruebas: ahí Gemma 4 razona antes de responder y devuelve errores de sobrecarga. **Dónde:** `informado-titulos`, pull request #5. **Deshacer:** no aplica (no cambia producción).

### 10/12/2026

- **10/12 · Nico → Claude · C** — **La evaluación del titulador pasa a `informado-titulos`** (carpeta `evaluacion/` y workflow «Evaluar el titulador», pull request #4), en lugar del repositorio `informado-evaluacion`: esta sesión no pudo subir al repositorio nuevo por un problema de permisos, y Nico decidió no esperar. `informado-evaluacion` queda vacío y se puede borrar. `CLAUDE.md` se corrige en el mismo sentido. **Dónde:** `informado-titulos` #4 y este pull request. **Respaldo:** pedido de Nico del 10/12. **Deshacer:** revertir los dos pull requests.
- **10/12 · Nico → Claude · C** — `CLAUDE.md`: **ningún cambio del titulador entra a `main` sin una evaluación** que muestre que no empeora frente a la última medición de `main`. Se suma `informado-evaluacion` al mapa de repositorios. **Dónde:** `informado`, este pull request. **Respaldo:** pedido de Nico del 10/12. **Deshacer:** revertir el commit.
- **10/12 · Nico → Claude · C** — **Evaluación del titulador.** Nico creó el repositorio público `informado-evaluacion` y cargó los secretos `GEMINI_API_KEY`, `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN` (clave propia de la evaluación). Claude armó 150 historias de 14 días con una ficha cada una, el evaluador y el workflow «Evaluar el titulador». En `informado-titulos`, la redacción suma el proveedor `google` (Gemma 4 en Google AI Studio), que solo usa la evaluación (pull request #3, `13db2fa`). Producción no cambia. **Respaldo:** pedido de Nico del 10/12: probar el titulador sin depender de mirar títulos a mano. **Deshacer:** revertir el pull request #3 de `informado-titulos`; el repositorio de evaluación no afecta a producción.
- **10/12 · Nico → Claude · C** — `CLAUDE.md`: donde decía que el titulador usa Qwen 3.5, ahora dice Gemma 4 26B en Cloudflare Workers AI (secciones 1 y 3). **Dónde:** `informado`, este pull request. **Respaldo:** pedido de Nico del 10/12. **Deshacer:** revertir el commit.
- **10/12 · Nico → Claude · C** — **El titulador redacta en Cloudflare Workers AI**, con Gemma 4 26B (`@cf/google/gemma-4-26b-a4b-it`), en lugar de Qwen 3.5 4B en la máquina de GitHub. Las pistas (spaCy) y el control siguen igual. Nico creó la cuenta de Cloudflare y la clave `informado-titulador` (solo Workers AI, sin vencimiento) y cargó los secretos `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN` en `informado-titulos`. Primera vuelta (19:20 UTC): las 29 respuestas llegaron vacías porque el modelo razonaba antes de responder; se corrigió en el pull request #2. Segunda vuelta (19:55 UTC): 29 títulos de 29, en 142 segundos, ninguno descartado por el control. **Dónde:** `informado-titulos`, pull requests #1 (`6da04ab`) y #2 (`7ceba5b`). **Respaldo:** pedido de Nico del 10/12, en la conversación de `ARQUITECTURA.md`. **Deshacer:** crear la variable `TITULADOR_PROVEEDOR` con el valor `local` en `informado-titulos` (vuelve a Qwen 3.5 local), o revertir los dos pull requests.
- **10/12 · Nico** — Regeneró la clave `INFORMADO_AVISOS`, que ahora **vence el 9/3/2027**. La cargó en `informado`, `informado-procesamiento`, `informado-titulos` e `informado-recolector`, y sumó esos dos últimos al acceso de la clave. A las 13:19 UTC, «Procesar» lanzó al titulador por aviso por primera vez desde que está en producción. **Dónde:** configuración de GitHub de Nico y secretos de los cuatro repositorios. **Respaldo:** pendientes de Nico del `ESTADO.md` (4/12). **Deshacer:** no aplica.

### 9/12/2026

- **9/12 · Nico → Claude · C** — Se borra del proyecto de Claude `reglas-de-trabajo.md`: sus reglas vigentes ya están en `CLAUDE.md`, la única fuente de las reglas de trabajo. Había quedado pendiente de anotar. **Dónde:** proyecto «Informado» en Claude. **Respaldo:** `CLAUDE.md` como única fuente (entrada siguiente). **Deshacer:** no aplica; lo vigente está en `CLAUDE.md`.
- **9/12 · Nico → Claude · C** — `CLAUDE.md` pasa a ser la única fuente de las reglas de trabajo: suma el índice de documentos (sección 0), los niveles de autonomía y la regla de «primera vez» (sección 4) y las alertas acordadas (sección 5, sin implementar), y cambia la regla de Chrome por «cualquier navegador». Se borra del proyecto de Claude el borrador `CLAUDE-nuevo.md`. **Dónde:** `informado`, `CLAUDE.md`. **Respaldo:** pedido de Nico (9/12): un solo documento de reglas. **Deshacer:** revertir el commit.
- **9/12 · Nico → Claude · C** — En el proyecto de Claude: Nico aprueba `PRODUCTO.md` (la misión). Se crean `ESTADO.md` (borrador, estado de la app), `ARQUITECTURA.md` y `DISENO.md` (borradores con lo ya conversado), `HIPOTESIS.md` y `NUEVAS-FUNCIONES.md`. **Dónde:** proyecto «Informado» en Claude. **Deshacer:** no aplica.
- **9/12 · Nico → Claude · C** — Se une el pull request #13 con esta bitácora. **Dónde:** `informado`, commit `a642d53`. **Deshacer:** borrar el archivo.
- **9/12 · Nico → Claude · C** — Se crea esta bitácora. **Dónde:** `informado`, `BITACORA.md`. **Respaldo:** pedido de Nico en la reorganización del espacio de trabajo (9/12). **Deshacer:** borrar el archivo.
- **7/12 al 9/12 · Nico → Claude · C** — Reorganización del espacio de trabajo: borrador de `PRODUCTO.md`, en el proyecto de Claude (todavía no en este repositorio). Se acordaron los niveles de autonomía, los umbrales de alerta y las reglas de las preguntas al usuario. No se tocó el código. **Dónde:** proyecto «Informado» en Claude. **Deshacer:** no aplica.
