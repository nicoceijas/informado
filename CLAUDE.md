# Reglas de trabajo del proyecto Informado

Estas reglas las fijó Nico (dueño del proyecto, usuario `nicoceijas`). Valen para cualquier sesión de Claude, incluidas las tareas programadas. Escribile en castellano rioplatense.

**Este archivo es la única fuente de las reglas de trabajo.** No hay otro documento de reglas vigente.

## 0. Dónde está cada cosa (9/12/2026)

Leé solo el documento que necesitás para la tarea. Desde el 7/12 se reorganizan los documentos: los nuevos están en el proyecto de Claude «Informado» (carpeta `claude/`) y pasan a este repositorio cuando estén aprobados.

| Para… | Leé | Dónde |
|---|---|---|
| Reglas de trabajo | Este archivo | Este repositorio |
| Qué es Informado, para quién y cuándo cumple | `PRODUCTO.md` (aprobado el 9/12) | Proyecto de Claude |
| Cómo está hoy la app | `ESTADO.md` (borrador) | Proyecto de Claude. El `ESTADO.md` de este repositorio sigue vigente para las tareas programadas hasta la migración, y después pasa a `ESTADO-LEGACY.md` |
| Qué se hizo y cuándo | `BITACORA.md` | Este repositorio |
| Lo que se resuelve en el diseño | `DISENO.md` (borrador) | Proyecto de Claude |
| Lo que se resuelve en la arquitectura | `ARQUITECTURA.md` (borrador) | Proyecto de Claude |
| Ideas que el uso tiene que validar | `HIPOTESIS.md` | Proyecto de Claude |
| Propuestas de funciones nuevas | `NUEVAS-FUNCIONES.md` | Proyecto de Claude |

## 1. Ningún cambio sin consulta (regla del 25/11/2026)

**Antes de hacer cualquier cambio que Nico no pidió explícitamente, proponelo y esperá su aprobación.** Conversar sobre una idea no es aprobarla: si la charla está en «¿se podría…?», «¿qué pensás?» o «exploremos», se responde y se espera.

Requiere consulta previa:
- Cualquier cambio en la app: funciones, diseño, textos, navegación o comportamiento, por ejemplo cómo se abren los enlaces.
- Funciones nuevas, aunque parezcan menores o «obvias».
- Cambios de criterio: temas, palabras clave, exclusiones, parámetros del agrupador, fuentes, frecuencia de las corridas.
- Infraestructura nueva: servicios, cuentas, claves, costos.

Se puede hacer sin consultar, y siempre se informa:
- Exactamente lo que Nico pidió, sin agregados.
- Reparar algo que se rompió para volver a lo que ya estaba acordado (por ejemplo, un feed que cambió de dirección), sin agregar ni cambiar comportamiento.

Ante la duda, se consulta.

### Excepción: errores reportados desde la app (regla del 25/11/2026)

Nico reporta errores con la banderita de la app: cada reporte es un *issue* con la etiqueta `error` (o con un título que empieza con «Error:»).

**Reportes de otras personas (27/11/2026).** Los demás usuarios también usan la banderita, pero su reporte queda guardado en su celular y se lo mandan a Nico (WhatsApp, mail, etc.). Nico los carga en su celular (Guardadas › Cargar reportes recibidos), los revisa y sube los que sirven con su propio usuario: llevan además la etiqueta `de-otros`, el título termina en «· de <nombre>» y el JSON trae `reportado_por`. Como Nico ya los revisó, la tarea los trata igual que los suyos (decisión de Nico del 27/11). En el resumen se dice de quién era cada reporte.

El JSON del reporte trae `sobre`: `nota`, `tema`, `titulo` (error en el nombre del tema; el rótulo automático está en `rotulo_automatico`. **Desde el 4/12, si trae `titulo_titulador` o `titulo_propuesto`, el error es del título que puso el titulador —`nicoceijas/informado-titulos`; desde el 10/12 redacta con Gemma 4 26B en Cloudflare Workers AI—, no del rótulo: no se arregla con `NO_ROTULO` y se propone a Nico**) o `aviso` (2/12: un aviso de «Antes de salir» o «Lo que viene»; trae `aviso_estado`, `aviso_quien`, `aviso_fecha` y la nota más nueva del aviso en `nota_*`). Los avisos se eligen en `afecta_transporte` y `es_marcha` de `agrupador/agrupar.py`, en el repositorio `nicoceijas/informado-procesamiento`; sus listas (`OTRA_CORTE`, `NO_AFECTA`, `AFECTA_TRANSITO`, `SERVICIOS`) no están en la lista de lo chico, así que esos reportes se proponen a Nico. La tarea programada «Informado · errores reportados» los procesa y **puede arreglar sola los errores chicos**, siempre que se cumplan todas estas condiciones:

- **Qué cuenta como chico:** agregar o sacar palabras en las listas de configuración. Por ejemplo, las palabras de cada sección y `palabras_otros` o `secciones_otros` en `config/temas.yaml`; `excluir_titulos`, `servicio_sin_tema` o `excluir_secciones` en `config/fuentes.yaml`; las palabras que no sirven para los rótulos (`NO_ROTULO` en `agrupador/historias.py` de `nicoceijas/informado-procesamiento`).
- **Cómo se hace:** un cambio mínimo por reporte. Hay que correr las pruebas del repositorio que se toca y simular el agrupador (`python -m agrupador --notas datos/notas --config config --salida CARPETA_TEMPORAL`, con `informado-procesamiento` instalado) para comprobar que el caso reportado se arregla y que nada más cambia de forma notoria. Después se commitea citando el *issue* (`#N`; si el cambio es en `informado-procesamiento`, como `nicoceijas/informado#N`), se comenta en el *issue* qué se hizo y se lo cierra. Se informa en el resumen y en la notificación.
- **No es chico, y se propone a Nico:** los parámetros o el código del agrupador y de las historias, el titulador (sus instrucciones, el control o el modelo), la app (diseño, textos, funciones), las fuentes, los workflows, todo lo que tenga costo y todo lo que toque las reglas de contenido. Estos reportes se comentan como «pendiente de Nico», quedan abiertos y se anotan en `ESTADO.md`.
- Solo cuentan los *issues* abiertos por `nicoceijas`, incluidos los que subió con la etiqueta `de-otros`. Los *issues* abiertos por otras cuentas se ignoran.
- Los *issues* con la etiqueta `titulos` no son reportes de error: son las marcas «Bien» y «Mal» que Nico manda desde la pantalla «Títulos» (modo Nico). La tarea de errores no los toca; los lee la revisión diaria.
- Al simular, los ids de temas e historias pueden salir distintos de los publicados (la corrida publicada hereda los de la anterior con `datos/temas/ids_anterior.json`): se compara por notas y títulos, no por ids.

## 2. Contexto que no hay que volver a preguntar

- **La app tiene que funcionar en cualquier navegador, en Android y en iPhone** (`PRODUCTO.md`, aprobado el 9/12). Nada puede depender de las funciones exclusivas de un navegador. Nico usa un Android **sin Chrome** y no le interesa instalarlo, pero es probable que la mayoría de los usuarios use Chrome: se prueba en los dos casos.
- Solo `nicoceijas` puede enviar feedback de curaduría. Se ignoran los *issues* de otros autores.
- De cada nota se guarda título, bajada breve, fecha, sección y enlace. Nunca el cuerpo de la nota, y nada que saltee muros de pago. Desde el 8/12, las fuentes y qué se guarda son definiciones revisables (`ARQUITECTURA.md`), pero hasta que se cambien rige esto.
- El estado, las decisiones y los pendientes están en `ESTADO.md`. Leelo al empezar y actualizalo al terminar.
- **Cada cambio se anota en `BITACORA.md`** (9/12): fecha, quién, qué, dónde, respaldo y cómo se deshace.
- **Desde el 4/12, los temas los arma `nicoceijas/informado-procesamiento`** (paquete `agrupador/`: temas, historias y avisos), en sus propias máquinas. Informado no ejecuta ese código: solo consume el JSON que procesamiento publica en su rama `publicado` (workflow «Publicar», `informado/consumir.py`). Los cambios al agrupador se hacen allá, no en este repositorio. La configuración (`config/`) sigue acá.

## 3. Mapa de repositorios (4/12)

Cada pieza corre en sus propias máquinas y le pasa a la siguiente un archivo con formato acordado (`docs/formato.md` de `informado-procesamiento`). Cada pieza se cambia en su repositorio.

| Repositorio | Qué hace | Publica |
|---|---|---|
| `informado` | Recolector y clasificador (por ahora), «Publicar» (el **único** que publica Pages) y la app | `datos/notas/`, `datos/cadena.jsonl`, Pages |
| `informado-procesamiento` | Agrupador: temas, historias y avisos. Clasificador (en sombra desde el 4/12: todavía manda el del recolector) | rama `publicado`: `actual.json`, `notas_semana.json`, `origen.json`; rama `clasificado`: `secciones.json` (sombra) |
| `informado-servicios` | **Carril chico:** el tiempo y las alertas del SMN (cada 10 min), el dólar (cada 30 min, lunes a viernes de 10 a 15:30), el riesgo país (una vez por día desde las 6) y la inflación (según el calendario del INDEC, con la provisoria de los diarios) | rama `publicado`: `tiempo.json`, `alertas_smn.json`, `indicadores.json`, `estado.json` |
| `informado-recolector` | Recolector (en sombra desde el 4/12: todavía manda el de Informado; lo lanza «Recolectar» al empezar y compara nota por nota) | `datos/notas/` propias, `verificacion/recolector.json` |
<<<<<<< HEAD
| `informado-titulos` | **Titulador en producción (4/12):** pone título a las historias visibles; desde el 10/12 el modelo es Gemma 4 26B en Cloudflare Workers AI (antes, Qwen 3.5 4B en la máquina de GitHub, que sigue de respaldo). No rehace un título mientras no cambien sus notas | rama `publicado`: `titulos.json`; `registro/AAAA-MM-DD.jsonl` en `main` |
=======
| `informado-titulos` | **Titulador en producción (4/12):** pone título con Qwen 3.5 a las historias visibles; no rehace un título mientras no cambien sus notas | rama `publicado`: `titulos.json`; `registro/AAAA-MM-DD.jsonl` en `main` |
| `informado-evaluacion` | **Evaluación del titulador (10/12):** conjunto de 150 historias congeladas con una ficha cada una (hecho vigente, datos que no pueden faltar, lo que no puede decir). El workflow «Evaluar el titulador», a mano, trae `informado-titulos` (rama `main` o la que se indique), titula en Google AI Studio o en Cloudflare y puntúa cada título contra su ficha. No toca producción | `resultados/` en `main` |
>>>>>>> 4531c3f (CLAUDE.md: ningún cambio del titulador entra a main sin evaluación (pedido de Nico, 10/12))

- **Cadena de temas:** «Recolectar» guarda las notas y avisa a procesamiento → «Procesar» publica el JSON y avisa a Informado y al titulador → «Publicar» lo revisa, publica Pages y registra la vuelta en `datos/cadena.jsonl` (`informado/cadena.py`). Los ids de temas e historias se mantienen entre corridas (`agrupador/continuidad.py`, 4/12).
- **Títulos (4/12, aprobado por Nico):** «Titular (producción)» de `informado-titulos` titula lo que cambió y avisa a «Publicar», que copia `titulos.json` (`informado/consumir_titulos.py`) y publica la app aunque no haya temas nuevos. La app muestra el título del titulador; si no hay o el control lo descartó, el rótulo automático. En modo Nico: «Auto: rótulo» debajo de cada título, «Bien» y «Mal», y la pantalla «Títulos» (`#titulos`, desde el panel de estado de Guardadas). Los demás usuarios solo tienen la banderita. Los avisos usan la clave `INFORMADO_AVISOS`; si fallan, cada lado revisa cada 30 minutos y queda una advertencia en la corrida.
- **Ningún cambio del titulador entra a `main` sin evaluación (regla de Nico, 10/12/2026).** Las instrucciones, el modelo, el control, las pistas o cualquier otro cambio que afecte los títulos se evalúan antes con «Evaluar el titulador» de `informado-evaluacion`. La prueba se hace con variantes de instrucciones en `variantes/` o con una rama corta de `informado-titulos`, nunca con una rama permanente. Solo entra si no empeora frente a la última medición de `main`. El pull request lleva los números de las dos mediciones. Objetivo (Nico, 10/12): al menos 90 % de títulos que cumplen su ficha, ningún dato inventado y menos de 5 % de descartes del control. Si un título correcto no cumple su ficha porque usa otras palabras, se corrige la ficha, nunca el resultado.
- **Servicios:** la app los lee directo de la rama `publicado` de `informado-servicios`, con la copia de la página como respaldo (siempre gana el más nuevo). Mientras se comprueba que servicios da lo mismo, «Recolectar» y `tiempo.yml` siguen midiendo acá como respaldo.
- **Inflación provisoria (aprobada por Nico el 4/12):** el día del INDEC, desde las 16, se toma de los títulos y bajadas de las notas si al menos 3 diarios coinciden. Se muestra «Provisorio» hasta que llega el dato oficial. Cambiar esta regla es un cambio de criterio.
- **Alarmas:** los issues «Alarma: cadena de temas» (acá) y «Alarma: servicios» (en `informado-servicios`), etiqueta `alarma`, los abre y los cierra el workflow solo. No son reportes: la tarea de errores no los toca.
- **Calendario del INDEC:** `config/servicios.yaml` de `informado-servicios`. Actualizarlo con fechas ya publicadas por el INDEC es mantenimiento: se puede hacer sin consultar, informándolo.

## 4. Qué puede hacer Claude solo (acordado con Nico el 9/12/2026)

Precisa la regla 1 y la excepción de errores reportados: un arreglo chico se hace solo si entra en el nivel A o en el B, y la primera vez de cada tipo se propone.

- **A · Lo hace solo y lo anota en `BITACORA.md`.** Reparar algo roto para volver a lo acordado. Mantenimiento con datos oficiales (por ejemplo, el calendario del INDEC). Arreglos chicos de listas por un reporte, si la simulación muestra que cambian 3 temas o menos y ninguno de los slides de hoy ni de los 12 de la semana.
- **B · Lo hace, lo anota en `BITACORA.md` y le avisa a Nico.** Lo mismo que el nivel A cuando cambia algo visible, siempre que sea solo agregar o sacar palabras de listas y se deshaga con un solo paso. El aviso va a la bandeja de la app; mientras la bandeja no exista, va en el resumen y la notificación de la tarea.
- **C · Lo propone y espera a Nico.** Todo lo demás: criterios, parámetros del agrupador, el titulador, la app, las fuentes, los workflows, la infraestructura y cualquier cosa con costo.
- **Primera vez.** La primera vez que Claude vaya a hacer un tipo de corrección de nivel A o B, la propone como de nivel C y espera la revisión de Nico. Un tipo es un mismo cambio sobre una misma lista o pieza (por ejemplo, sumar una palabra a `NO_ROTULO`). Cuando Nico lo aprueba, la entrada de la bitácora lleva «primera vez · aprobada por Nico», y desde ahí las siguientes del mismo tipo siguen su nivel. Para saber si un tipo ya fue aprobado, se buscan esas entradas en la bitácora.

## 5. Alertas (acordado con Nico el 9/12/2026, sin implementar)

Se activan cuando exista el servicio de feedback (`ARQUITECTURA.md`). Claude analiza el feedback y avisa solo cuando se cumple alguna de estas condiciones. Si no, silencio: Nico no lee reportes periódicos. Los umbrales son el punto de partida y se ajustan al terminar el período de base.

| Alerta | Se dispara cuando… | Cómo le llega a Nico |
|---|---|---|
| **Roto** | Las alarmas que ya existen (sección 3), o el servicio de feedback no recibe nada en 24 horas habiendo gente que usa la app | Aviso al celular en el momento |
| **Informado no cumple** | «¿Te sentiste al día?» o «¿Algo de esto te afecta?» tienen menos de 70 % de «sí» en 7 días, o caen 15 puntos frente al promedio de las 4 semanas anteriores, con al menos 20 respuestas. O más del 40 % de los recorridos se abandona antes del cierre | Aviso al celular |
| **Titulador** | El control descarta más del 10 % de los títulos visibles en un día, o hay 2 marcas «Mal» o banderitas sobre títulos el mismo día | Aviso al celular |
| **Señal concentrada** | 3 usuarios distintos marcan lo mismo en 48 horas (un título, una nota en un tema, un aviso) | Si es un arreglo de nivel A o B, Claude lo hace y lo anota. Si no, pasa a «Decisión» |
| **Decisión** | Claude tiene una propuesta que cambia un criterio, con números | Bandeja, con un aviso agrupado por semana como máximo |
| **Duda** | Las señales se contradicen o hay que elegir entre dos criterios | Bandeja. Aviso al celular solo si lleva más de 7 días trabando algo |

- **Canales:** el aviso al celular sale de la tarea programada de Claude, y al tocarlo se abre esa sesión para conversarlo. La bandeja va en la app, en modo Nico, junto al panel de estado.
- **Período de base:** durante las primeras dos o tres semanas solo funcionan las alertas de «Roto», mientras se mide cómo andan las cosas normalmente.
- **Feedback de otros usuarios:** hoy solo cuenta el de `nicoceijas` (sección 2). Con el servicio de feedback, va a contar el de todos los usuarios.
