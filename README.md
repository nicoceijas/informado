# Informado

Los temas de la semana y de hoy, comparados entre diarios nacionales argentinos. Es un prototipo personal.

- **App:** https://nicoceijas.github.io/informado/ (se instala en el celular con «Agregar a pantalla de inicio»)
- **Estado del proyecto:** [ESTADO.md](ESTADO.md)

## Cómo funciona

Cada 2 horas (marcado por `.github/workflows/reloj.yml`, una cadena que espera 120 min en el entorno «reloj» y se relanza sola), GitHub Actions:

1. **Recolecta** (`informado/recolectar.py`) los RSS y sitemaps de 9 diarios (`config/fuentes.yaml`). De cada nota guarda solo título, bajada breve, fecha, sección y enlace. También registra la posición de cada nota en la home del diario.
2. **Clasifica** cada nota en Política, Economía, Internacionales, Sindicales, Ciudad o Fútbol (`informado/clasificar.py`, con `config/temas.yaml`). La sección queda en el campo `tema` de cada nota.
3. **Agrupa** las notas de distintos diarios que hablan de lo mismo, con TF-IDF y similitud, sin IA externa. Puntúa cada tema: 60% convergencia + 40% jerarquía. Después une los temas de la semana que siguen un mismo asunto en **historias de 7 días** y arma los avisos de «Antes de salir» y «Lo que viene». Esto lo hace [`informado-procesamiento`](https://github.com/nicoceijas/informado-procesamiento) en sus propias máquinas: Informado le avisa que hay notas nuevas y recibe un JSON ya armado. Informado no ejecuta ese código.
4. **Publica** la app en GitHub Pages. Lo hace solo el workflow «Publicar», cuando llegan temas nuevos de `informado-procesamiento` (`informado/consumir.py` los revisa y, si no sirven, la app sigue con los últimos buenos) o cuando cambia la app. Cada vuelta queda registrada en `datos/cadena.jsonl` y, si algo se atrasa o falla, se abre solo el issue «Alarma: cadena de temas».

**El tiempo, las alertas del SMN y los indicadores** van por otro carril: los mide [`informado-servicios`](https://github.com/nicoceijas/informado-servicios), cada uno a su ritmo (el tiempo y las alertas cada 10 minutos, el dólar cada 30 en horario bancario, el riesgo país una vez por día y la inflación según el calendario del INDEC), y la app los lee directo de su rama `publicado`. Mientras se comprueba, este repositorio los sigue midiendo como respaldo (`tiempo.yml` y «Recolectar»).

La app tiene tres pantallas: Hoy, Semana y Guardadas, y la vista de cada tema. En modo Nico, Guardadas empieza con el panel «Estado de Informado». Lo que hace el usuario (sacar o sumar temas a su semana, unir, renombrar, fijar y guardar) queda en el celular. «Enviar mi semana» abre un *issue* con la curaduría para calibrar el algoritmo, y la banderita, un *issue* para reportar un error.

## Carpetas

| Carpeta | Contenido |
|---|---|
| `config/` | Fuentes y reglas de secciones, editables (también las usa `informado-procesamiento`) |
| `informado/` | Recolector y clasificador; `consumir.py` (revisa el JSON de temas), `cadena.py` (registro y alarma), `servicios.py` (copia de respaldo de los servicios para la página); tiempo, alertas e indicadores como respaldo (Python) |
| `app/` | App web instalable (HTML, CSS, JS sin dependencias) |
| `datos/notas/` | Notas por día (21 días) |
| `datos/temas/` | Copia revisada de los temas que publica `informado-procesamiento` (la que lee la app) |
| `datos/` | Además: `cadena.jsonl` (registro de cada vuelta, 30 días), `ultima_recoleccion.json` y, como respaldo, `tiempo.json`, `alertas_smn.json` e `indicadores.json` |
| `tests/` | Pruebas del recolector, el clasificador, la cadena, el tiempo, las alertas y los indicadores |
| `sondeo/` | Verificación de fuentes |
| `docs/` | Documentación de fases |
