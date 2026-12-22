# Vuelta 005 · Qué se habla ahora (orden de «Hoy»)

**Abierta el:** 22/12/2026 (pedido de Nico) · **Nivel:** C (`CLAUDE.md` §4) · **Estado:** abierta

## Al abrir

- **Riesgo que baja:** que el orden de Hoy de la vuelta 004 (D-080) todavía premie lo que se habló en los últimos días y no lo que se está hablando ahora y lo que afecta en un rato, mañana o pasado (`PRODUCTO.md`, «Horizonte de tiempo»). El 22/12 a las 13:18, la CGT (el paro fue el 21/12) estaba 4.ª con un solo diario en las últimas 6 horas, y el veredicto por la muerte de Maradona, 63.º.
- **Por qué ahora:** la vuelta 004 está en prueba y Nico la usa; esta medición le da números para decidir si D-080 queda o cambia. **Es solo medición: no cambia producción.** La vuelta 004 sigue abierta.
- **Apetito:** una sesión · cupo: cero neuronas de Cloudflare y cero pedidos a Groq. Todo corre sin IA, con los grupos rearmados desde el historial de `informado-recolector`. Si se pasa, se para y se decide.
- **Qué se prueba (propuesta de Nico, punto de partida):** cada historia suma hasta 100 puntos con sus notas de las últimas 24 horas: «se habla ahora» (50: cada diario una vez, por su nota más nueva, que pierde la mitad cada 6 horas; máximo con 6 diarios), «está en tapa ahora» (25: diarios con una nota entre los 10 primeros de su portada en esa recolección; máximo con 3) y «es inminente» (25: el hecho es hoy, mañana o pasado según el **título**, repetido en al menos 2 diarios y en un tercio de los que la cubren). La cantidad de notas no suma; `puesto` desempata.
- **Alternativas:**
  - V0: producción, la vigencia de D-080.
  - V1: la propuesta completa.
  - V2: la propuesta sin «es inminente» (sobre 75).
  - V3: D-080 con vida media de 6 horas (el cambio más chico).
  - V4: V1 con el descuento de D-080 (lo que ya aconteció pesa la mitad).
  - Si ninguna alcanza: otras vidas medias (12 horas) y otros pesos. Se elige con unos días y se confirma con otros.
- **Cómo se mide:** cada momento se reconstruye con el commit del recolector de esa hora (la posición en portada es la de esa hora). La tapa actual sale de comparar dos recolecciones seguidas (`home_top10_corridas` subió). Se agrupa una vez por momento, sin IA, y todas las variantes ordenan los mismos grupos. Momentos: 0:30, 7, 9, 13, 19 y 23, en al menos 5 días con un fin de semana, más los 5 de la vuelta 004.
  1. **Se sigue hablando (la principal):** de los 12 temas, cuántos reciben notas de al menos 3 diarios en las 6 horas siguientes (momentos de 7 a 19).
  2. **En tapa:** notas entre las 3 primeras de una portada en las 24 horas previas, sin Olé, que quedan en los 12 (medida de la vuelta 004, con la posición de esa hora).
  3. **Temas apagados:** de los 12, cuántos tienen 0 o 1 diario en las últimas 6 horas.
  4. **Estabilidad y costo:** cuántos de los 12 cambian entre vueltas seguidas y cuántos títulos por día pediría el titulador, con su regla, a 10,6 neuronas cada uno.
  5. **Casos:** 21/12 19:00 (la conciliación del paro de vuelos entra en los 12); 22/12 0:12 (12 temas y el acuerdo con Estados Unidos entre los 5 primeros); 22/12 10:54 (el robo del auto de Rosatti afuera); 22/12 13:18 (la CGT fuera de los 5 primeros; usuarios sin luz y veredicto por Maradona en los 12); ANSES y otras notas de servicio con fecha de hoy fuera de los 5 primeros.
- **Éxito si:** una variante le gana a V0 en la medida 1 por al menos 1 tema de promedio, no empeora la 2 en más de 2 puntos porcentuales y no pide más de 20 % de títulos extra. **Si ninguna cumple, se queda D-080,** y eso también es un resultado.
- **Diagnóstico, sin arreglar:** por qué Clarín, Olé y El Cronista no tienen notas entre los 10 primeros puestos de su portada (y La Nación entre los 3 primeros) del 19 al 22/12, y cuántos temas de 3 diarios o más se pierden o se achican porque sus notas quedan en «otros».
- **Quién la ve antes que otros usuarios:** nadie: no cambia nada visible. Si hay cambio, va en otra vuelta, con Nico antes (D-057).
- **Queda afuera:** `main` de todos los repositorios, la app, los parámetros de producción y los workflows; «Antes de salir» y sus avisos; cómo se arman los grupos, el juez, el titulador, las secciones y la ventana de 3 días.
- **Cuaderno:** `evaluacion/temas/ITERACIONES.md` de `informado-procesamiento` (rama `pruebas-nucleo`), decimotercera serie.

## Al cerrar

- **Resultado:** <números>
- **Decisión:** <seguir · cambiar · abandonar · pasar a producción> → la toma Nico; va a `DECISIONES.md` cuando la tome
- **Costo real:** <tiempo y cupo usados>
- **Errores:** <qué falló, quién lo cometió y qué control lo habría evitado (D-056)>
- **Registro:** <entradas de `BITACORA.md` y pull requests>
