# Informado · Pendientes

Lo que hay que hacer o decidir, en una sola lista y en orden. El orden se rehace al cerrar cada vuelta, según riesgo × valor. Lo decidido va a `DECISIONES.md`, lo hecho a `BITACORA.md`, y las ideas sin compromiso a `NUEVAS-FUNCIONES.md`.

- **Quién lo escribe:** Claude, con las decisiones de Nico. Si un pendiente se cierra, sale de acá y queda en la bitácora o en las decisiones.
- **Orden general (D-063, 21/12; D-080, 22/12):** primero, la vuelta 004 (Informado habla de ahora); después se cierra la vuelta de diseño. Las pruebas del núcleo se cierran con los resultados que haya. Después, Nico usa la app un tiempo para evaluar si cumple con `PRODUCTO.md`, y recién ahí viene la medición con usuarios.

## En curso

1. **Vuelta 004 · Informado habla de ahora** (D-080, `vueltas/004-informado-habla-de-ahora.md`): los temas se arman con los últimos 3 días y Hoy se ordena por vigencia, con lo que ya aconteció pesando menos. Va antes que el cierre de la vuelta de diseño. Un pull request en `informado` (el Póster y `cadena.py` respetan el orden de `hoy.historias`) y otro en `informado-procesamiento`. Nico los mergeó el 22/12 (12:35 y 12:36). **Lo que sigue:** Nico usa la app y decide si queda, si se cambia o si se vuelve atrás (`"vigencia": 0` y `"ventana_temas_dias": 7`).
   - **Para decidir usando la app:** con los casos de evaluación sin IA, la ventana de 3 días empeora más de 2 puntos la composición (Messi y el Balón de Oro, partido en 2) y la vigencia (la Carta Orgánica con Redrado). Notas bien no empeora. El detalle está en la duodécima serie de `ITERACIONES.md` (`pruebas-nucleo` de `informado-procesamiento`). Además, el 22/12 a las 00:12 el acuerdo con Estados Unidos queda 14.º y no entre los 5 primeros, porque no se junta con el Presupuesto.
   - **Falta la corrida «como producción»** (memoria del juez de `publicado`, sin claves): el modelo de significado se baja de huggingface.co, que la red de la sesión no permitía.
   - **Vuelta 005 · Qué se habla ahora** (`vueltas/005-que-se-habla-ahora.md`, solo medición, 22/12): ninguna variante del orden le gana a D-080 por un tema en «se sigue hablando». La propuesta completa empeora la tapa (−4,9 puntos) y pide +50 % de títulos. «Inminente» sube ANSES y los cobros a los 5 primeros. Lo único que mejora sin costo es un premio por estar en tapa ahora (V8: +2,6 puntos de tapa y +5 % de títulos), pero no llega al umbral. **Para decidir (Nico):** si D-080 queda como está, si se prueba en otra vuelta el premio por tapa (antes hay que arreglar las portadas, punto 11 bis) y si hay premio para lo inminente.
   - **Para revisar usando la app:** con el orden nuevo entran a los 12 temas historias que todavía no tienen título. El titulador las titula ese día, y llevan el sello «Hecho nuevo» (punto 17) aunque el hecho no sea nuevo.
2. **Cerrar la vuelta de diseño** (D-063): todo lo decidido en las vueltas 001 a 003 está hecho, salvo las fotos (punto 5), y los cuatro puntos que quedaban tienen decisión (D-073 y D-075 a D-079). Los dos criterios del punto 17 se revisan con el uso. Para Nico es la última antes de volver a arquitectura. Falta la **prueba del vistazo** (`vueltas/001-diseno.md`): la hace Nico en los próximos días, usando la app. Mira unos segundos cada uno de los 12 temas y anota los que no entendió. Éxito: entender al menos 11.
3. **Cerrar las pruebas del núcleo con lo que hay** (D-063, otra sesión de Nico): la medición del día hábil (`prompt-medir-dia.md`), la regla de títulos con otro día y los reportes del 18/12, entre ellos si el paro de la CGT y el de ATE del 21/12 son una historia o dos (#41 a #47).
4. **Método de trabajo** (D-050 a D-063): esta reorganización de documentos y el repo privado del método (D-059, hecho: `nicoceijas/metodo`). Después: las skills `/vuelta` y `/cierre` (D-060) y pasar a GitHub los documentos que hoy viven solo en el Proyecto de claude.ai: el borrador de `ESTADO.md`, `DISENO.md`, `HIPOTESIS.md`, `NUEVAS-FUNCIONES.md` y `memoria-agrupador.md` (D-058).

## Próximo

5. **Vuelta: banco de imágenes** (D-068 y D-069, pedido de Nico del 21/12). Un banco propio de fotos para el campo de imagen del slide del tema, con las condiciones de la prueba de la vuelta 001 (`vueltas/001-diseno-casos.md`, «Banco de imágenes»):
   - **Las fotos:** de alta calidad («buenas fotos o ninguna»). Cosas y lugares, sin personas reconocibles ni marcas visibles.
   - **Las licencias:** dominio público o CC0. Si una foto es CC BY, lleva el crédito.
   - **Cómo se guardan:** el original en grises y la versión teñida con el mapa de dos tintas (azul profundo, azul, rosa y papel), con el color en el archivo. Se recortan al campo, unos 390 × 320, y se guardan al doble de tamaño.
   - **Cuántas:** unas 30 a 40, con 2 o 3 por tipo de hecho que se repite (paro o marcha, clima, dólar y precios, Congreso, Casa Rosada, tribunales, policía, salud, escuelas, fútbol, aeropuertos, trenes y colectivos).
   - **El pie:** «Imagen ilustrativa · autor», dentro de la foto.
   - **Qué imagen le toca a cada tema:** es un criterio de contenido y lo decide Nico. Si ninguna encaja, va la cifra (D-067) o el pictograma.
6. **Cuenta de Cloudflare para pruebas** (D-055). La crea Nico. Después, Claude carga la clave de pruebas solo en los workflows de experimentos y suma el reuso de las respuestas grabadas del juez.
7. **Memoria del juez a largo plazo:** hoy está en `estado/` de la rama `publicado` y pasa a Cloudflare con el archivo de notas. Se hace cuando terminen las pruebas en curso.
8. **Borrar los respaldos de servicios** (aprobado el 4/12; Nico confirmó el 21/12): `tiempo.yml`, los pasos de indicadores, alertas y tiempo de `recolectar.yml`, y la lectura de la rama `tiempo` en la app. Hoy esos respaldos están prendidos y corren.
9. **Alertas de cupo que incluyan a Groq**, además de Cloudflare.
10. **Errores de gramática del titulador** («reelecto» en lugar de «reeligió»): sumarlos a la evaluación del titulador.
11. **Pasar el clasificador a `informado-procesamiento`** cuando la sombra lleve al menos un día idéntica, con su configuración en `config/clasificador.yaml`. Después, el recolector deja de clasificar.
11 bis. **Diagnósticos de la vuelta 005, sin arreglar** (`ITERACIONES.md` de `informado-procesamiento`, decimotercera serie). Los dos son de nivel C:
    - **Portadas:** El Cronista se lee en la edición de Estados Unidos (desde la máquina de GitHub, `cronista.com` redirige a `/usa/`), y La Nación cuenta primero 6 enlaces de menú, secciones y etiquetas. Por eso, desde el 1/12, Clarín nunca tuvo una nota mejor que el puesto 11, Olé que el 19 y La Nación que el 7. Clarín y Olé no se pudieron confirmar: sus sitios no se pueden habilitar en la red de las sesiones. Mientras siga así, la jerarquía y la tapa casi solo cuentan a Página/12, Perfil, Diario Popular y Ámbito.
    - **Notas en «otros»:** entre 77 y 109 grupos con 3 diarios o más por recolección no llegan a tema porque menos de 2 diarios tienen sección de Informado. Por ejemplo, el veredicto por Maradona (16 notas de 7 diarios, el 22/12 a las 10:54) o choques y crímenes con 6 a 8 diarios. Casi todas esas notas caen en `sin_coincidencias`.
12. **Revisión general de estructura** de los cinco repositorios: modularidad, cohesión y acoplamiento (pedido de Nico, 21/12). Va después del punto 9.
13. **Nico usa la app un tiempo** (D-063) para evaluar si cumple con `PRODUCTO.md`. Después viene la **medición con usuarios** (hito IOC): el servicio de *feedback* y las preguntas «¿te sentiste al día?» y «¿algo de esto te afecta?».

## Para decidir (Nico)

14. **Avisos de «Antes de salir»** (2/12): tres cambios de criterio separados.
    - (1) Que la tarea de errores pueda arreglar sola las listas de avisos (`OTRA_CORTE`, `NO_AFECTA`, `AFECTA_TRANSITO`).
    - (2) Que «Aerolíneas» deje de contar como vuelos cuando la nota habla de la empresa.
    - (3) Que `informado/fechas.py` entienda «hasta fin de mes» y «durante todo diciembre».

    El detalle está en `ESTADO-LEGACY.md`, «Propuestas pendientes».
15. **Temas sin hecho:** cerca del 20 % de las notas no cuentan un hecho (explicadores, preguntas, servicio, listas, opinión, epígrafes). Las opciones son mostrarlas aparte, sacarlas de los temas o dejarlas como están. Se decide después de la vuelta de diseño. Incluye los temas armados con epígrafes de fotos, como los de Olé (D-078; el caso y dos arreglos posibles están en la propuesta O de `ESTADO-LEGACY.md`).
16. **La mínima del SMN** en la caja «El tiempo» se veía baja el 3 y el 4/12. Se cierra si Nico no vio temperaturas raras.
17. **Dos criterios que tomó Claude al implementar la vuelta 001** (D-073), para revisar usando la app:
    - El sello «Hecho nuevo» sale si el título que se ve se puso hoy. El 21/12 lo habrían llevado los 12 temas de la agenda, porque el titulador los cambió a todos ese día.
    - La cifra a sangre sale con la primera cifra del título que tiene unidad: %, $, millones, grados, km/h o mm.

## Con fecha

18. **Renovar la clave `INFORMADO_AVISOS` antes del 9/3/2027.** Avisar desde el 23/2. Cómo se hace: GitHub, Settings › Developer settings › Personal access tokens › la clave › «Regenerate token», y cargar el valor nuevo como secreto en `informado`, `informado-procesamiento`, `informado-titulos` e `informado-recolector`. Si vence, la cadena no se corta: cada salto espera hasta 30 minutos más.
19. **Calendario del INDEC del segundo semestre de 2027:** cargarlo cuando el INDEC publique `calendario_2sem2027.pdf`. Es mantenimiento de nivel A.

## Más adelante

20. **Crónica:** leer la home directamente (versión 1.1).
21. **«Lecturas del fin de semana» y fichas de periodistas:** pasan a `NUEVAS-FUNCIONES.md`, que hoy vive en el Proyecto de claude.ai.
22. **Limpiar las ramas viejas** de `informado` (`docs-*`, `bitacora-*` y otras ya mergeadas).
23. **Lo que queda raro con la ventana de 3 días** (vuelta 004), sin tocar: el panel «La semana» del Póster dice «La semana · <primer día de la ventana> al <hoy>» (4 días) y propone los 12 temas de esos días; la hoja de un tema guardado que ya no está sigue diciendo «la semana actual».
