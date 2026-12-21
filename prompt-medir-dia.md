# Prompt: medir un día hábil entero con la propuesta del núcleo

Copiá desde acá en una sesión nueva, con el proyecto «Informado» conectado.

---

Vas a medir un día hábil entero del agrupador y el titulador de Informado con la propuesta del núcleo. Escribime en castellano rioplatense.

**Antes de empezar, leé:**
- `CLAUDE.md` del repositorio `nicoceijas/informado`: son las reglas de trabajo y valen por encima de todo.
- En el proyecto de Claude: `claude/memoria-agrupador.md` (sobre todo las secciones 8b y 8c) y la sección «El núcleo» de `claude/PRODUCTO.md`.
- En la rama `pruebas-nucleo` de `nicoceijas/informado-procesamiento`: `evaluacion/temas/ITERACIONES.md`, décima y undécima serie.

Sumá cada repositorio a la sesión con `add_repo` (`access: "push"`) y clonalo con `--depth 1`.

**Dónde estamos (20/12).** El agrupamiento y la titulación son el núcleo del proyecto, con prioridad máxima. La propuesta funciona así: las palabras proponen los grupos, la sección y la ficha del hecho frenan, el significado filtra (mpnet), las notas sacadas se vuelven a juntar, el juez decide también las historias y su memoria se guarda por notas. En los 50 casos dio 95,9 % de notas bien, ningún asunto partido, los 39 casos de siempre bien y 7 de los 11 del 18/12. `main` daba 87,8 %. La propuesta está en el pull request #7 de `informado-procesamiento`. Informado estuvo en pausa desde el 18/12 a las 11:06. Primero fijate si el pull request #7 ya está mergeado y si los siete workflows de producción están prendidos. No los toques sin que yo lo pida.

**Qué medir.** Siempre un día hábil, no un fin de semana: un domingo tiene un tercio menos de notas (1.035 el 13/12 contra 1.551 el jueves 17/12), menos vueltas y otra mezcla de secciones, así que subestima el cupo y el trabajo del juez.

1. **Repetición de un día, sin esperar.** Con «Control general de temas» de la rama `pruebas-nucleo`, repetí el jueves 17/12 (las notas están congeladas en `evaluacion/temas/notas/`) con las vueltas por franja, memoria vacía y 6 horas de calentamiento. El juez solo cuenta, no pregunta. Compará dos variantes:
   - `main`, es decir la 24a;
   - la propuesta, con el código de la rama y `EDITOR_REUSO=0.5`.

   Si una variante usa el significado, `control_temas.yml` tiene que instalar torch para CPU y sentence-transformers, como `experimento_temas.yml`. Medí por día y como máximo por vuelta:
   - preguntas nuevas y pedidos al juez, contra los 100 diarios de Groq y el tope de 15 por vuelta;
   - pares de historias que se le preguntan al juez;
   - notas sacadas por el freno y por el significado;
   - títulos por día;
   - neuronas estimadas de fichas, titulador y respaldo, contra 10.000;
   - tiempo de cada vuelta.
2. **El día real, si Informado está prendido con la propuesta.** Medí el primer día hábil completo después de prenderlo:
   - por vuelta, los mensajes del paso «Qué hizo el juez» del workflow «Procesar»: pedidos, lotes al respaldo y neuronas;
   - los errores 429 de Groq y de Cloudflare;
   - la duración de cada corrida de «Procesar»;
   - qué parte de las notas del día tiene ficha;
   - los títulos nuevos y los descartados;
   - las neuronas por hora, con «Uso de Workers AI».
3. **La calidad la valido yo usando la app.** Mis reportes son los *issues* con la etiqueta `error` de `nicoceijas/informado`, abiertos desde que se prendió. Clasificá cada uno según cuál de los cuatro huecos de la memoria toca, o si es nuevo, y sumá los que sirvan como casos `rNN-…` en `evaluacion/temas/casos.json`.

**Reglas que no hay que olvidar:**
- Ningún cambio en `main` ni en la app sin mi aprobación. Las pruebas van en la rama `pruebas-nucleo`.
- El cupo de Cloudflare (10.000 neuronas) y el de Groq (100 pedidos) son ventanas de 24 horas: lo que se gasta a una hora se libera a la misma hora del día siguiente. Antes de una corrida con modelo, calculá lo que queda. Usá `EDITOR_SIN_RESPALDO=1` para no mezclar modelos: una medición con el juez vale solo si llegaron todas sus respuestas.
- Desde la sesión no se llega a Cloudflare, a Groq ni a Hugging Face: lo que usa un modelo corre en GitHub Actions. En la sesión, corré un agrupador a la vez, porque la máquina tiene 8 GB.
- Cada cambio va a `BITACORA.md` de `informado`.

**Qué entregarme:**
- Una tabla corta con `main` contra la propuesta en el día repetido y, si existe, el día real.
- Si el cupo alcanza o no, y qué ajustar si no alcanza (por ejemplo, el tope de pedidos por vuelta o la frecuencia), con números. Eso lo decido yo.
- Lo que mis reportes muestran que todavía falla.

Anotá los resultados en `ITERACIONES.md`, en la bitácora, en `claude/memoria-agrupador.md` y en la sección 5 de la pizarra «Informado · el núcleo hoy: recorrido y pruebas (18/12)» (https://claude.ai/artifact/JCzSnrfgcNtnpisJG55pPq). Contame cada resultado y preguntame solo lo que me toca decidir.
