# Vuelta 004 · Informado habla de ahora

**Abierta el:** 22/12/2026 (pedido de Nico) · **Nivel:** C (`CLAUDE.md` §4) · **Estado:** abierta

## Al abrir

- **Riesgo que baja:** que Hoy ordene por volumen y no por vigencia. El 21/12 a las 23:11, la despedida de Tevez, que ya había pasado, estaba 2.ª, y el Presupuesto, que se votaba al día siguiente, 20.ª. A medianoche la cuenta vuelve a cero: el 22/12 a las 00:12, Hoy tenía 4 temas.
- **Por qué ahora:** Informado habla de ahora, de lo que pasa en un rato y del futuro (`PRODUCTO.md`). Es un problema de lo que se muestra, no de cómo se ve, y por eso va antes que la vuelta de diseño (D-080, que cambia el orden de D-063).
- **Apetito:** una sesión · cupo: ninguna neurona de Cloudflare ni pedido a Groq. Las mediciones corren sin IA (`PARAMS_EXTRA` sin juez, editor, fichas ni significado), y la corrida «como producción» usa la memoria del juez de la rama `publicado` sin claves, así que no hace pedidos nuevos. Si se pasa, se para y se decide.
- **Dos cambios, cada uno en su commit de `informado-procesamiento`:**
  1. **Ventana de 3 días** (`PARAMS["ventana_temas_dias"]`, antes 7 fijos): los temas se arman con las notas de los últimos 3 días, igual que el límite de 72 horas entre notas (`ventana_horas`). La búsqueda (`notas_semana.json`) y los avisos de «Antes de salir» siguen mirando 7 días.
  2. **Vigencia** (`agrupador/vigencia.py`, interruptor `PARAMS["vigencia"]`): de cada diario cuenta una nota por día, la que más pesa (`0,25 + peso_jerarquia`); cada 24 horas una nota pesa la mitad; si al menos 3 diarios nombran una fecha que ya pasó y ninguna fecha de hoy o futura llega a 3, la historia pesa la mitad. Hoy se ordena por vigencia, con `puesto` de desempate, y entran las historias con alguna nota en las últimas 48 horas.
  - **En `informado` (corregido por Nico el 22/12: el único diseño en uso es el Póster con estilo B):** `agendaHoy()` del Póster y `cadena.py` toman las 12 primeras de `hoy.historias` sin reordenar; Buscar y Guardadas dicen «los temas actuales» en lugar de «la semana actual» y «tema de la semana»; sube la versión de la caché. No se tocan el estilo A ni el G3 (`vistaHoy()` sigue ordenando como antes). Quedan sin efecto las barras por día, «Cómo fue avanzando», «Desde el…» y «Viene desde…».
- **Éxito si:**
  - en los cinco momentos de prueba (11, 15, 17, 18 y 21/12), al menos 87 de las 193 notas de tapa de las últimas 24 horas (3 primeras de cada portada, sin Olé) quedan dentro de los 12 primeros temas de Hoy;
  - con `--ahora 2026-12-22T00:12:00-03:00`, Hoy tiene 12 temas o más, el acuerdo con Estados Unidos está entre los 5 primeros y el paro de la CGT, fuera de los 5 primeros;
  - los 50 casos de evaluación (`evaluacion/temas/` de la rama `pruebas-nucleo`, sin IA, 7 y 3 días, sin contar las notas de más de 3 días a la hora del caso) no empeoran más de 2 puntos;
  - pasan todas las pruebas de los dos repositorios;
  - con `"vigencia": 0` y `"ventana_temas_dias": 7`, `actual.json` sale igual que antes, salvo los campos y parámetros nuevos.
- **Alternativas:** las tres columnas de la medición: el orden de hoy, solo vigencia con 7 días y vigencia con 3 días. Nico probó 4 días y le dio casi igual que 3; si los casos empeoran más de 2 puntos, no se sube la ventana: se muestran los casos rotos.
- **Quién la ve antes que otros usuarios:** Nico (D-057). Nico mergea los dos pull requests; primero la app y enseguida procesamiento.
- **Queda afuera:** `ventana_horas` (72 horas) y los umbrales de agrupación; el juez, el titulador, las secciones, «Antes de salir», `hoy.temas` y el diseño de las pantallas, el estilo A y el G3; un premio para los hechos futuros; las demás reglas de vigencia del 11/12 (fecha futura sin notas nuevas, postergaciones, fusión por el hecho y memoria de 30 días).
- **Límites conocidos:** se pierde la historia larga de un tema (solo se ven sus últimos 3 días); el 22/12 a las 00:12 el acuerdo con Estados Unidos y el Presupuesto quedan en un mismo tema; un tema activo que nombra una fecha vieja puede bajar, y una fecha futura ajena al hecho puede evitar el descuento.
- **Cuaderno:** `evaluacion/temas/ITERACIONES.md` de `informado-procesamiento` (rama `pruebas-nucleo`), duodécima serie.

## Al cerrar

- **Resultado:** <números>
- **Decisión:** <seguir · cambiar · abandonar · pasar a producción> → D-080
- **Costo real:** <tiempo y cupo usados>
- **Errores:** <qué falló, quién lo cometió y qué control lo habría evitado (D-056)>
- **Registro:** <entradas de `BITACORA.md` y pull requests>
