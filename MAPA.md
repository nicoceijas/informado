# Informado · Mapa técnico

**Aprobado por Nico el 11/12/2026. Actualizado el 17/12.** Describe lo que corre hoy, no el destino (eso está en `ARQUITECTURA.md`). Se actualiza con cada cambio. Leelo solo si la tarea toca el sistema.

El formato de los archivos que se pasan las piezas está en `docs/formato.md` de `informado-procesamiento`. Este mapa no lo copia.

## Repositorios

Todos son de `nicoceijas` y son públicos (por eso Actions es gratis).

| Repo | Contiene | Publica |
|---|---|---|
| `informado` | La app, «Publicar» (el único que publica Pages), `config/` (la usan el recolector y el clasificador), el reloj de la recolección, los respaldos de servicios, `CLAUDE.md`, `ESTADO.md` y `BITACORA.md` | `datos/cadena.jsonl`, una copia de `datos/ultima_recoleccion.json` del recolector y Pages. `datos/notas/` quedó congelado el 11/12 |
| `informado-procesamiento` | Clasificador (`clasificador/`) y agrupador (`agrupador/`), los dos en producción | Rama `publicado`: `actual.json`, `notas_semana.json`, `origen.json`, `ids_anterior.json`, `secciones.json` y `estado/` (memoria del juez `editor_cache.json` y fichas del hecho `fichas.json`, 17/12). Rama `clasificado`: la comparación con el clasificador del recolector. Rama `iteracion-temas`: las pruebas del agrupador (`evaluacion/temas/`) |
| `informado-recolector` | Recolector, en producción desde el 11/12 (paso 3). Usa `config/` de Informado | `datos/notas/AAAA-MM-DD.json` y `datos/ultima_recoleccion.json`. `verificacion/recolector.json` es la última comparación de la sombra |
| `informado-titulos` | Titulador (`titulador/`) y su evaluación (`evaluacion/`) | Rama `publicado`: `titulos.json`. En `main`: `registro/AAAA-MM-DD.jsonl` y `evaluacion/resultados/` |
| `informado-servicios` | Tiempo, alertas del SMN, dólar, riesgo país e inflación (`servicios/`), y el calendario del INDEC (`config/servicios.yaml`) | Rama `publicado`: `tiempo.json`, `alertas_smn.json`, `indicadores.json` y `estado.json` |

Las ramas `publicado` y `clasificado` se pisan con `push -f`, así que no crecen. Lo que crece es `main` de `informado-recolector`, porque ahí se guardan las notas.

## Cadena de temas (carril grande)

| Workflow (repo) | Lo lanza | Lee | Escribe o publica | Avisa a | Si falla |
|---|---|---|---|---|---|
| «Reloj (por franja horaria)» `reloj.yml` (`informado`) | Se relanza solo. La espera sale de `reloj/franjas.py` (18/12): de 0:45 a 6, 2 h; de 6 a 9, 30 min; de 9 a 20, 20 min hábiles y 30 el fin de semana; de 20 a 0:45, 30 min. La hacen los entornos `reloj` (120 min), `reloj-60`, `reloj-30`, `reloj-20` y `reloj-10` (Wait timer en Settings → Environments); lo que falta, la corrida esperando. Reloj de respaldo: cada 6 h (`37 */6`) | — | — | «Recolectar» de `informado-recolector`, con la clave | Si no se relanza o el aviso falla, actúan los relojes de respaldo de «Recolectar» |
| «Recolectar» `recolectar.yml` (`informado-recolector`) | El reloj de Informado. Respaldo: `17 */2` y `47 */2`, solo si la última recolección tiene más de 90 min | Los feeds y `config/` de Informado | `datos/notas/` (la sección del recolector va en el campo `tema`, pero procesamiento usa la suya). Corre las pruebas (`tests/`) | «Procesar» | No guarda, y procesamiento sigue con lo anterior |
| «Procesar y publicar el JSON» `procesar.yml` (`informado-procesamiento`) | El aviso. Respaldo: `11,41` | `datos/` de `informado-recolector` y `config/` de `informado` | Escribe las fichas del hecho de las notas nuevas (Gemma en Cloudflare, tope de 600 neuronas), corre el clasificador (`secciones.json`) y después el agrupador con el juez (Qwen en Groq, respaldo Gemma en Cloudflare, tope de 15 pedidos), el freno por sección y país, el significado (mpnet, instalado en cada vuelta, con el modelo y los vectores en la caché de GitHub) y el juez de historias (20/12). Publica en la rama `publicado`, con `estado/` | «Publicar» y «Titular» | No publica, y la app sigue con lo último bueno |
| «Clasificar (sombra)» `clasificar.yml` (`informado-procesamiento`) | El fin de «Procesar» | Las notas del recolector | Rama `clasificado` y `verificacion/clasificador.json`: compara con la sección que guardó el recolector | — | No afecta a la app |
| «Verificación» `sombra.yml` (`informado-procesamiento`) | `23 */2`, o un push en `agrupador/` | Lo publicado en Informado, las notas del recolector, `ids_anterior.json` y `secciones.json` (de la rama `publicado`, si es de la misma recolección) | `verificacion/ultima.json`: vuelve a correr el agrupador y compara byte por byte | — | **Apagada desde el 16/12:** con el juez da distinto. Hay que rediseñarla |
| «Titular (producción)» `titular.yml` (`informado-titulos`) | El aviso de «Procesar». Respaldo: `17,47` | `actual.json` | Rama `publicado` (`titulos.json`) y `registro/` | «Publicar» | No publica, y la app usa el rótulo automático |
| «Publicar» `publicar.yml` (`informado`) | Los avisos. Respaldo: `26,56`. También un push en `app/` o en los consumidores | Las ramas `publicado` de procesamiento, titulador y servicios, y `ultima_recoleccion.json` del recolector | Pages (`deploy-pages`) y una línea en `datos/cadena.jsonl` | — | Pages queda con lo último publicado |

- **Revisión de lo que llega:** `informado/consumir.py` revisa los temas y `informado/consumir_titulos.py`, los títulos. Si algo no sirve, queda lo último bueno.
- **Ids estables entre corridas:** `agrupador/continuidad.py`, con `ids_anterior.json`.
- **Registro de cada vuelta:** `datos/cadena.jsonl` (`informado/cadena.py`). Guarda 30 días de recolección, procesamiento, avisos, demora, Pages y visibilidad por diario.

## Carril chico (servicios)

| Workflow | Lo lanza | Qué hace |
|---|---|---|
| «Servicios (cada 10 minutos)» `servicios.yml` (`informado-servicios`) | Se relanza solo cada 10 min, con hasta 3 reintentos. Respaldo: `7 * * * *`, o un push | Tiempo y alertas del SMN cada 10 min. Dólar cada 30 min, de lunes a viernes de 10 a 15:30. Riesgo país una vez por día, desde las 6. Inflación el día del INDEC desde las 16, con la provisoria de los diarios si coinciden 3 |
| «El tiempo (cada 10 minutos)» `tiempo.yml` (`informado`) | Se relanza solo. Respaldo: `3 * * * *` | **Es el respaldo** (rama `tiempo`). Se apaga en el paso 1 |
| «Respaldo de servicios» `recolectar.yml` (`informado`) | Por horario: `17 */2` y `47 */2` | **Es el respaldo** de indicadores y alertas del SMN, en `datos/`. Ya no recolecta notas (11/12). Se apaga en el paso 1 |

La app lee servicios directo de la rama `publicado` y usa la copia de Pages como respaldo. Siempre gana el dato más nuevo.

## Agrupador: juez y fichas (17/12)

- **Juez:** `agrupador/editor.py`. Proveedor en la variable `EDITOR_PROVEEDOR` de `procesar.yml` (`groq`; también `cloudflare` y `google`). Modelo en `GROQ_MODELO` (`qwen/qwen3.8-27b`). Si un lote falla en Groq, va a Gemma en Cloudflare (salvo con `EDITOR_SIN_RESPALDO=1`, que se usa solo en las mediciones). Pausa de 20 s entre lotes (`EDITOR_PAUSA`) y tope de 15 pedidos por vuelta (`EDITOR_TOPE_PEDIDOS`). Pregunta solo por las notas de las historias visibles de la vuelta anterior (`EDITOR_SOLO_IDS`). Reusa una respuesta guardada para dos grupos que comparten al menos la mitad de sus notas (`EDITOR_REUSO=0.5`, 20/12).
- **Fichas del hecho:** `agrupador/fichas.py`, con Gemma en Cloudflare: las notas de los últimos 8 días, hasta 600 neuronas por vuelta.
- **Memoria:** `estado/editor_cache.json` (hasta 20.000 respuestas) y `estado/fichas.json`, en la rama `publicado`. «Procesar» las lee de la publicación anterior y las vuelve a publicar.
- **Parámetros:** `PARAMS` de `agrupador/agrupar.py` (variante 24a). Desde el 22/12 (vuelta 004, D-080, en prueba): `ventana_temas_dias` (3: los temas se arman con los últimos 3 días; la búsqueda y los avisos siguen con 7) y `vigencia` (1: Hoy se ordena por la vigencia de `agrupador/vigencia.py`; 0, por las notas del día de calendario, como antes). La app, `cadena.py`, el titulador y el paso «Notas de las historias visibles» de `procesar.yml` toman las 12 primeras de `hoy.historias` sin reordenar.
- **Volver atrás:** `EDITOR_PROVEEDOR: cloudflare` (juez en Gemma) o `"editor": 0` en `PARAMS` (solo palabras).

## Titulador

- **Modelo:** Gemma 4 26B en Cloudflare Workers AI, con los secretos `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN`.
- **Respaldo:** si la variable de Actions `TITULADOR_PROVEEDOR` vale `local`, el título lo redacta Qwen 3.5 4B en la máquina de GitHub. Para volver al modelo principal se cambia esa variable.
- **Tope por vuelta:** 100 minutos. Lo que no entra queda para la vuelta siguiente.
- **Qué titula:** las 12 primeras historias de Hoy (`TITULADOR_TOPE_HOY`) y las de la Semana (17/12).
- **Cuándo rehace un título:** solo con un hecho nuevo (`titulador/novedad.py`, 17/12): 2 notas de 2 diarios con algo que no estaba al titular y que cuentan lo mismo entre sí. Freno de 45 minutos por historia.
- **Evaluación:** «Evaluar el titulador» `evaluar.yml`, que se lanza a mano. Las variantes de instrucciones van en `evaluacion/variantes/`. La regla está en `CLAUDE.md`, sección 3.
- **Prueba:** «Prueba de títulos» `prueba.yml`, que se lanza a mano. Usa el secreto `GEMINI_API_KEY`.

## Claves y secretos

| Nombre | Dónde | Para qué | Vence |
|---|---|---|---|
| `INFORMADO_AVISOS` | Los repos que avisan | Lanzar workflows de otro repo. Solo tiene permiso de Actions | 9/3/2027 |
| `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN` | `informado-titulos` e `informado-procesamiento` | Workers AI (titulador, fichas y respaldo del juez). La clave también lee las estadísticas de uso | — |
| `GROQ_API_KEY` | `informado-procesamiento` (17/12) | El juez del agrupador. Cuenta de Groq de Nico | — |
| `GEMINI_API_KEY` | `informado-titulos` e `informado-procesamiento` | Solo pruebas (Google AI Studio quedó descartado el 17/12) | — |

- **Cuenta de Cloudflare:** es de Nico y la creó el 10/12. El Account ID está en el secreto `CLOUDFLARE_ACCOUNT_ID`. Hoy solo se usa Workers AI.
- **Red de las sesiones de Claude:** `api.cloudflare.com`, Groq y Google están bloqueados. Claude llega a GitHub; lo que usa un modelo corre en GitHub Actions.

## Workflows de prueba (`informado-procesamiento`, rama `iteracion-temas`)

Se lanzan a mano o con un push, y no cambian la app. Gastan cupo de Cloudflare o de Groq, salvo el control general.

| Workflow | Para qué |
|---|---|
| «Experimento de temas» `experimento_temas.yml` | Corre las variantes de `evaluacion/temas/experimento.json` contra los 39 casos |
| «Control general de temas» `control_temas.yml` | Repite un día entero de producción con las notas congeladas |
| «Uso de Workers AI» `uso_workers_ai.yml` | Neuronas por hora de los últimos días, en `resultados/uso_workers_ai.json` |
| «Fichas del hecho», «Acuerdo del juez (Groq)», «Latencia de Google», «Probar GitHub Models» | Pruebas del 15 al 17/12. Se pueden apagar |

## Configuración (hoy)

| Archivo | Qué tiene | Lo usa |
|---|---|---|
| `informado/config/fuentes.yaml` | Diarios, feeds, portadas, `excluir_titulos`, `excluir_secciones`, `servicio_sin_tema`, `clima_argentina` y `clima_exterior` | Recolector (el de `informado-recolector` la lee de acá hasta el paso 5) y agrupador |
| `informado/config/temas.yaml` | Palabras de cada sección, `palabras_otros` y `secciones_otros` | Clasificador (el de procesamiento la lee de acá hasta el paso 5) |
| `agrupador/agrupar.py` (procesamiento) | `PARAMS` (variante 24a: unión por promedio, fichas y juez; desde el 22/12, `ventana_temas_dias` y `vigencia`), `OTRA_CORTE`, `NO_AFECTA`, `AFECTA_TRANSITO` y `SERVICIOS` | Agrupador y avisos |
| `agrupador/historias.py` (procesamiento) | `NO_ROTULO` | Rótulos |
| `agrupador/vigencia.py` (procesamiento, 22/12) | `VIDA_MEDIA_H` (24), `FACTOR_ACONTECIDO` (0,5), `MIN_DIARIOS_FECHA` (3) y `ENTRA_H` (48) | Orden de Hoy |
| `informado-servicios/config/servicios.yaml` | Calendario del INDEC | Inflación |

## Alarmas

- **«Alarma: cadena de temas»** (`informado`) y **«Alarma: servicios»** (`informado-servicios`): llevan la etiqueta `alarma`, y las abre y las cierra el propio workflow. No son reportes de errores.
- **Si un aviso falla,** cada pieza revisa sola cada 30 minutos con sus relojes de respaldo y deja una advertencia en la corrida.

## Comandos

| Para | Comando | Dónde |
|---|---|---|
| Simular el procesamiento (clasificador y agrupador, como en producción) | `python procesar.py RUTA_DE_INFORMADO CARPETA_TEMPORAL --datos RUTA_DEL_RECOLECTOR/datos --forzar` | En un clon de `informado-procesamiento`. Las notas salen del clon del recolector y `config/`, del de Informado |
| Pruebas | `python -m pytest -q tests` | En cada repo |
| Lanzar un workflow | `gh workflow run ARCHIVO.yml --repo nicoceijas/REPO --ref main` | Hace falta la clave |

Al simular, los ids pueden salir distintos de los publicados, así que se compara por notas y títulos, no por ids.

## Sombras en curso (17/12)

| Sombra | Archivo | Último resultado |
|---|---|---|
| Clasificador | `informado-procesamiento/verificacion/clasificador.json` | En producción desde el pull request #1 de procesamiento. La comparación sigue y dio idéntico |
| Recolector | `informado-recolector/verificacion/recolector.json` | Terminada: en producción desde el paso 3 (11/12). Última comparación: 24.706 notas contra 24.705, con un 0,9 % de diferencias en la posición en portada |
| Agrupador («Verificación») | `informado-procesamiento/verificacion/ultima.json` | Apagada desde el 16/12: compara byte por byte, y con el juez da distinto. Falta rediseñarla |
| Servicios contra los respaldos | La revisión diaria | Idéntico en la primera comparación (4/12). Falta confirmar un día completo |

## Tareas programadas de Claude (según el 7/12; falta confirmarlo)

| Tarea | Cuándo | Estado |
|---|---|---|
| Revisión diaria | 6:43 | Pausada desde el 4/12 |
| Errores reportados | 8:12 | Pausada desde el 4/12 |
| Calibración semanal | Lunes 7:52 | — |
