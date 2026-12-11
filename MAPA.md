# Informado · Mapa técnico

**Aprobado por Nico el 11/12/2026.** Describe lo que corre hoy, no el destino (eso está en `ARQUITECTURA.md`). Se actualiza con cada cambio. Leelo solo si la tarea toca el sistema.

El formato de los archivos que se pasan las piezas está en `docs/formato.md` de `informado-procesamiento`. Este mapa no lo copia.

## Repositorios

Todos son de `nicoceijas` y son públicos (por eso Actions es gratis).

| Repo | Contiene | Publica |
|---|---|---|
| `informado` | La app, «Publicar» (el único que publica Pages), `config/`, el recolector que manda hoy (todavía clasifica, pero su sección ya no se usa), los respaldos de servicios, `CLAUDE.md`, `ESTADO.md` y `BITACORA.md` | `datos/notas/AAAA-MM-DD.json`, `datos/cadena.jsonl` y Pages |
| `informado-procesamiento` | Clasificador (`clasificador/`) y agrupador (`agrupador/`), los dos en producción | Rama `publicado`: `actual.json`, `notas_semana.json`, `origen.json`, `ids_anterior.json` y `secciones.json`. Rama `clasificado`: la comparación con el clasificador del recolector |
| `informado-recolector` | Recolector en sombra | `datos/notas/` propias y `verificacion/recolector.json` |
| `informado-titulos` | Titulador (`titulador/`) y su evaluación (`evaluacion/`) | Rama `publicado`: `titulos.json`. En `main`: `registro/AAAA-MM-DD.jsonl` y `evaluacion/resultados/` |
| `informado-servicios` | Tiempo, alertas del SMN, dólar, riesgo país e inflación (`servicios/`), y el calendario del INDEC (`config/servicios.yaml`) | Rama `publicado`: `tiempo.json`, `alertas_smn.json`, `indicadores.json` y `estado.json` |

Las ramas `publicado` y `clasificado` se pisan con `push -f`, así que no crecen. Lo que crece es `main` de `informado`, porque ahí se guardan las notas.

## Cadena de temas (carril grande)

| Workflow (repo) | Lo lanza | Lee | Escribe o publica | Avisa a | Si falla |
|---|---|---|---|---|---|
| «Reloj (cada 2 horas)» `reloj.yml` (`informado`) | Se relanza solo, con el entorno `reloj`, que espera 120 min. Reloj de respaldo: cada 6 h (`37 */6`) | — | — | «Recolectar» | Si no se relanza, actúan los relojes de respaldo de «Recolectar» |
| «Recolectar» `recolectar.yml` (`informado`) | El reloj. Respaldo: `17 */2` y `47 */2`. También un push en el código del recolector o en `config/` | Los feeds, `config/fuentes.yaml` y `config/temas.yaml` | `datos/notas/` (la sección va en el campo `tema`). Corre las pruebas (`tests/`) | «Recolectar (sombra)» al empezar y «Procesar» al terminar | No guarda, y procesamiento sigue con lo anterior |
| «Recolectar (sombra)» (`informado-recolector`) | El aviso de «Recolectar» | Los feeds | Sus propias notas y la comparación nota por nota | — | No afecta a la app |
| «Procesar y publicar el JSON» `procesar.yml` (`informado-procesamiento`) | El aviso. Respaldo: `11,41` | `datos/notas/` y `config/` de `informado` | Corre el clasificador (`secciones.json`) y después el agrupador con esas secciones (`--secciones`). Publica en la rama `publicado` | «Publicar» y «Titular» | No publica, y la app sigue con lo último bueno |
| «Clasificar (sombra)» `clasificar.yml` (`informado-procesamiento`) | El fin de «Procesar» | Las mismas notas | Rama `clasificado` y `verificacion/clasificador.json`: compara con la sección que guardó el recolector | — | No afecta a la app |
| «Verificación» `sombra.yml` (`informado-procesamiento`) | `23 */2`, o un push en `agrupador/` | Lo publicado, `ids_anterior.json` y `secciones.json` | `verificacion/ultima.json`: vuelve a correr el agrupador y compara byte por byte | — | El archivo queda en «distinto» |
| «Titular (producción)» `titular.yml` (`informado-titulos`) | El aviso de «Procesar». Respaldo: `17,47` | `actual.json` | Rama `publicado` (`titulos.json`) y `registro/` | «Publicar» | No publica, y la app usa el rótulo automático |
| «Publicar» `publicar.yml` (`informado`) | Los avisos. Respaldo: `26,56`. También un push en `app/` o en los consumidores | Las ramas `publicado` de procesamiento, titulador y servicios | Pages (`deploy-pages`) y una línea en `datos/cadena.jsonl` | — | Pages queda con lo último publicado |

- **Revisión de lo que llega:** `informado/consumir.py` revisa los temas y `informado/consumir_titulos.py`, los títulos. Si algo no sirve, queda lo último bueno.
- **Ids estables entre corridas:** `agrupador/continuidad.py`, con `ids_anterior.json`.
- **Registro de cada vuelta:** `datos/cadena.jsonl` (`informado/cadena.py`). Guarda 30 días de recolección, procesamiento, avisos, demora, Pages y visibilidad por diario.

## Carril chico (servicios)

| Workflow | Lo lanza | Qué hace |
|---|---|---|
| «Servicios (cada 10 minutos)» `servicios.yml` (`informado-servicios`) | Se relanza solo cada 10 min, con hasta 3 reintentos. Respaldo: `7 * * * *`, o un push | Tiempo y alertas del SMN cada 10 min. Dólar cada 30 min, de lunes a viernes de 10 a 15:30. Riesgo país una vez por día, desde las 6. Inflación el día del INDEC desde las 16, con la provisoria de los diarios si coinciden 3 |
| «El tiempo (cada 10 minutos)» `tiempo.yml` (`informado`) | Se relanza solo. Respaldo: `3 * * * *` | **Es el respaldo** (rama `tiempo`). Se apaga cuando servicios dé lo mismo durante un día |

La app lee servicios directo de la rama `publicado` y usa la copia de Pages como respaldo. Siempre gana el dato más nuevo.

## Titulador

- **Modelo:** Gemma 4 26B en Cloudflare Workers AI, con los secretos `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN`.
- **Respaldo:** si la variable de Actions `TITULADOR_PROVEEDOR` vale `local`, el título lo redacta Qwen 3.5 4B en la máquina de GitHub. Para volver al modelo principal se cambia esa variable.
- **Tope por vuelta:** 100 minutos. Lo que no entra queda para la vuelta siguiente.
- **Cuándo rehace un título:** cuando cambian las notas de la historia (lo detecta por la huella de los ids).
- **Evaluación:** «Evaluar el titulador» `evaluar.yml`, que se lanza a mano. Las variantes de instrucciones van en `evaluacion/variantes/`. La regla está en `CLAUDE.md`, sección 3.
- **Prueba:** «Prueba de títulos» `prueba.yml`, que se lanza a mano. Todavía nombra el secreto `GEMINI_API_KEY`.

## Claves y secretos

| Nombre | Dónde | Para qué | Vence |
|---|---|---|---|
| `INFORMADO_AVISOS` | Los repos que avisan | Lanzar workflows de otro repo. Solo tiene permiso de Actions | 9/3/2027 |
| `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN` | `informado-titulos` | Workers AI | — |
| `GEMINI_API_KEY` | `informado-titulos` | Ya no se usa en producción | — |

- **Cuenta de Cloudflare:** es de Nico y la creó el 10/12. El Account ID está en el secreto `CLOUDFLARE_ACCOUNT_ID`. Hoy solo se usa Workers AI.
- **Red de las sesiones de Claude:** `api.cloudflare.com` está bloqueada (11/12). Claude llega a GitHub, pero no a Cloudflare.

## Configuración (hoy)

| Archivo | Qué tiene | Lo usa |
|---|---|---|
| `informado/config/fuentes.yaml` | Diarios, feeds, portadas, `excluir_titulos`, `excluir_secciones`, `servicio_sin_tema`, `clima_argentina` y `clima_exterior` | Recolector y agrupador |
| `informado/config/temas.yaml` | Palabras de cada sección, `palabras_otros` y `secciones_otros` | Clasificador (el de procesamiento la lee de acá hasta el paso 5) |
| `agrupador/agrupar.py` (procesamiento) | `PARAMS` (por ejemplo, `ventana_horas: 72`), `OTRA_CORTE`, `NO_AFECTA`, `AFECTA_TRANSITO` y `SERVICIOS` | Agrupador y avisos |
| `agrupador/historias.py` (procesamiento) | `NO_ROTULO` | Rótulos |
| `informado-servicios/config/servicios.yaml` | Calendario del INDEC | Inflación |

## Alarmas

- **«Alarma: cadena de temas»** (`informado`) y **«Alarma: servicios»** (`informado-servicios`): llevan la etiqueta `alarma`, y las abre y las cierra el propio workflow. No son reportes de errores.
- **Si un aviso falla,** cada pieza revisa sola cada 30 minutos con sus relojes de respaldo y deja una advertencia en la corrida.

## Comandos

| Para | Comando | Dónde |
|---|---|---|
| Simular el procesamiento (clasificador y agrupador, como en producción) | `python procesar.py RUTA_DE_INFORMADO CARPETA_TEMPORAL --forzar` | En un clon de `informado-procesamiento`. Lee `datos/notas/` y `config/` de RUTA_DE_INFORMADO |
| Pruebas | `python -m pytest -q tests` | En cada repo |
| Lanzar un workflow | `gh workflow run ARCHIVO.yml --repo nicoceijas/REPO --ref main` | Hace falta la clave |

Al simular, los ids pueden salir distintos de los publicados, así que se compara por notas y títulos, no por ids.

## Sombras en curso (11/12)

| Sombra | Archivo | Último resultado |
|---|---|---|
| Clasificador | `informado-procesamiento/verificacion/clasificador.json` | En producción desde el pull request #1 de procesamiento. La comparación sigue y dio idéntico |
| Recolector | `informado-recolector/verificacion/recolector.json` | 24.706 notas contra 24.705, con un 0,9 % de diferencias en la posición en portada. Nico la dio por buena el 11/12 |
| Servicios contra los respaldos | La revisión diaria | Idéntico en la primera comparación (4/12). Falta confirmar un día completo |

## Tareas programadas de Claude (según el 7/12; falta confirmarlo)

| Tarea | Cuándo | Estado |
|---|---|---|
| Revisión diaria | 6:43 | Pausada desde el 4/12 |
| Errores reportados | 8:12 | Pausada desde el 4/12 |
| Calibración semanal | Lunes 7:52 | — |
