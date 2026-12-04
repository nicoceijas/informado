# Reglas de trabajo del proyecto Informado

Estas reglas las fijó Nico (dueño del proyecto, usuario `nicoceijas`). Valen para cualquier sesión de Claude, incluidas las tareas programadas. Escribile en castellano rioplatense.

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

El JSON del reporte trae `sobre`: `nota`, `tema`, `titulo` (error en el nombre del tema; el rótulo automático está en `rotulo_automatico`. **Desde el 4/12, si trae `titulo_titulador` o `titulo_propuesto`, el error es del título que puso el titulador —`nicoceijas/informado-titulos`, modelo Qwen 3.5—, no del rótulo: no se arregla con `NO_ROTULO` y se propone a Nico**) o `aviso` (2/12: un aviso de «Antes de salir» o «Lo que viene»; trae `aviso_estado`, `aviso_quien`, `aviso_fecha` y la nota más nueva del aviso en `nota_*`). Los avisos se eligen en `afecta_transporte` y `es_marcha` de `agrupador/agrupar.py`, en el repositorio `nicoceijas/informado-procesamiento`; sus listas (`OTRA_CORTE`, `NO_AFECTA`, `AFECTA_TRANSITO`, `SERVICIOS`) no están en la lista de lo chico, así que esos reportes se proponen a Nico. La tarea programada «Informado · errores reportados» los procesa y **puede arreglar sola los errores chicos**, siempre que se cumplan todas estas condiciones:

- **Qué cuenta como chico:** agregar o sacar palabras en las listas de configuración. Por ejemplo, las palabras de cada sección y `palabras_otros` o `secciones_otros` en `config/temas.yaml`; `excluir_titulos`, `servicio_sin_tema` o `excluir_secciones` en `config/fuentes.yaml`; las palabras que no sirven para los rótulos (`NO_ROTULO` en `agrupador/historias.py` de `nicoceijas/informado-procesamiento`).
- **Cómo se hace:** un cambio mínimo por reporte. Hay que correr las pruebas del repositorio que se toca y simular el agrupador (`python -m agrupador --notas datos/notas --config config --salida CARPETA_TEMPORAL`, con `informado-procesamiento` instalado) para comprobar que el caso reportado se arregla y que nada más cambia de forma notoria. Después se commitea citando el *issue* (`#N`; si el cambio es en `informado-procesamiento`, como `nicoceijas/informado#N`), se comenta en el *issue* qué se hizo y se lo cierra. Se informa en el resumen y en la notificación.
- **No es chico, y se propone a Nico:** los parámetros o el código del agrupador y de las historias, el titulador (sus instrucciones, el control o el modelo), la app (diseño, textos, funciones), las fuentes, los workflows, todo lo que tenga costo y todo lo que toque las reglas de contenido. Estos reportes se comentan como «pendiente de Nico», quedan abiertos y se anotan en `ESTADO.md`.
- Solo cuentan los *issues* abiertos por `nicoceijas`, incluidos los que subió con la etiqueta `de-otros`. Los *issues* abiertos por otras cuentas se ignoran.
- Los *issues* con la etiqueta `titulos` no son reportes de error: son las marcas «Bien» y «Mal» que Nico manda desde la pantalla «Títulos» (modo Nico). La tarea de errores no los toca; los lee la revisión diaria.
- Al simular, los ids de temas e historias pueden salir distintos de los publicados (la corrida publicada hereda los de la anterior con `datos/temas/ids_anterior.json`): se compara por notas y títulos, no por ids.

## 2. Contexto que no hay que volver a preguntar

- Nico usa la app instalada en un Android **sin Chrome**, y no le interesa instalarlo. No propongas soluciones que dependan de Chrome.
- Solo `nicoceijas` puede enviar feedback de curaduría. Se ignoran los *issues* de otros autores.
- De cada nota se guarda título, bajada breve, fecha, sección y enlace. Nunca el cuerpo de la nota, y nada que saltee muros de pago.
- El estado, las decisiones y los pendientes están en `ESTADO.md`. Leelo al empezar y actualizalo al terminar.
- **Desde el 4/12, los temas los arma `nicoceijas/informado-procesamiento`** (paquete `agrupador/`: temas, historias y avisos), en sus propias máquinas. Informado no ejecuta ese código: solo consume el JSON que procesamiento publica en su rama `publicado` (workflow «Publicar», `informado/consumir.py`). Los cambios al agrupador se hacen allá, no en este repositorio. La configuración (`config/`) sigue acá.

## 3. Mapa de repositorios (4/12)

Cada pieza corre en sus propias máquinas y le pasa a la siguiente un archivo con formato acordado (`docs/formato.md` de `informado-procesamiento`). Cada pieza se cambia en su repositorio.

| Repositorio | Qué hace | Publica |
|---|---|---|
| `informado` | Recolector y clasificador (por ahora), «Publicar» (el **único** que publica Pages) y la app | `datos/notas/`, `datos/cadena.jsonl`, Pages |
| `informado-procesamiento` | Agrupador: temas, historias y avisos. Clasificador (en sombra desde el 4/12: todavía manda el del recolector) | rama `publicado`: `actual.json`, `notas_semana.json`, `origen.json`; rama `clasificado`: `secciones.json` (sombra) |
| `informado-servicios` | **Carril chico:** el tiempo y las alertas del SMN (cada 10 min), el dólar (cada 30 min, lunes a viernes de 10 a 15:30), el riesgo país (una vez por día desde las 6) y la inflación (según el calendario del INDEC, con la provisoria de los diarios) | rama `publicado`: `tiempo.json`, `alertas_smn.json`, `indicadores.json`, `estado.json` |
| `informado-recolector` | Recolector (en sombra desde el 4/12: todavía manda el de Informado; lo lanza «Recolectar» al empezar y compara nota por nota) | `datos/notas/` propias, `verificacion/recolector.json` |
| `informado-titulos` | **Titulador en producción (4/12):** pone título con Qwen 3.5 a las historias visibles; no rehace un título mientras no cambien sus notas | rama `publicado`: `titulos.json`; `registro/AAAA-MM-DD.jsonl` en `main` |

- **Cadena de temas:** «Recolectar» guarda las notas y avisa a procesamiento → «Procesar» publica el JSON y avisa a Informado y al titulador → «Publicar» lo revisa, publica Pages y registra la vuelta en `datos/cadena.jsonl` (`informado/cadena.py`). Los ids de temas e historias se mantienen entre corridas (`agrupador/continuidad.py`, 4/12).
- **Títulos (4/12, aprobado por Nico):** «Titular (producción)» de `informado-titulos` titula lo que cambió y avisa a «Publicar», que copia `titulos.json` (`informado/consumir_titulos.py`) y publica la app aunque no haya temas nuevos. La app muestra el título del titulador; si no hay o el control lo descartó, el rótulo automático. En modo Nico: «Auto: rótulo» debajo de cada título, «Bien» y «Mal», y la pantalla «Títulos» (`#titulos`, desde el panel de estado de Guardadas). Los demás usuarios solo tienen la banderita. Los avisos usan la clave `INFORMADO_AVISOS`; si fallan, cada lado revisa cada 30 minutos y queda una advertencia en la corrida.
- **Servicios:** la app los lee directo de la rama `publicado` de `informado-servicios`, con la copia de la página como respaldo (siempre gana el más nuevo). Mientras se comprueba que servicios da lo mismo, «Recolectar» y `tiempo.yml` siguen midiendo acá como respaldo.
- **Inflación provisoria (aprobada por Nico el 4/12):** el día del INDEC, desde las 16, se toma de los títulos y bajadas de las notas si al menos 3 diarios coinciden. Se muestra «Provisorio» hasta que llega el dato oficial. Cambiar esta regla es un cambio de criterio.
- **Alarmas:** los issues «Alarma: cadena de temas» (acá) y «Alarma: servicios» (en `informado-servicios`), etiqueta `alarma`, los abre y los cierra el workflow solo. No son reportes: la tarea de errores no los toca.
- **Calendario del INDEC:** `config/servicios.yaml` de `informado-servicios`. Actualizarlo con fechas ya publicadas por el INDEC es mantenimiento: se puede hacer sin consultar, informándolo.
