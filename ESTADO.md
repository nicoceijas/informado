# Estado del proyecto Informado

Última actualización: 29/11/2026

## Reglas de trabajo

**Ningún cambio sin consulta (25/11):** cualquier cambio que Nico no pidió explícitamente se propone y se espera su aprobación antes de hacerlo. Esto incluye la app, las funciones nuevas, los criterios y la infraestructura. Conversar una idea no es aprobarla. Detalle completo en [CLAUDE.md](CLAUDE.md).

## Dónde estamos

- **Fase actual:** 3 · Prueba de uso (2 semanas, del 24/11 al 8/12)
- **Fase 2 terminada (24/11):** agrupador (177 temas con 2+ diarios por semana, 4 s por corrida), señal de jerarquía por posición en la home, app instalable. Todo corre cada 2 h.
- **Fase 1 terminada (24/11):** el recolector corre cada 2 horas en GitHub Actions. Primera corrida: ~2.500 notas de 9 diarios en menos de un minuto, sin errores.
- **Fase 0 terminada (24/11):** 9 de 10 diarios con fuentes verificadas. Resumen en `docs/fase0-fuentes.md`.
- **Próximo hito:** primera versión instalable en el celular (Hoy, Semana, Tema comparado, Armá tu semana, Guardadas)

## Decisiones tomadas

| Fecha | Decisión |
|---|---|
| 24/11 | Criterio de tema: propuesta C (híbrido convergencia 60% + jerarquía 40%, con curaduría del usuario los domingos). |
| 24/11 | Algoritmo programado y reproducible, sin consultar una IA en cada uso. Base: TF-IDF + agrupamiento; modelo de significado liviano a evaluar. |
| 24/11 | Infraestructura de la etapa de prueba: GitHub Actions (proceso cada 2 h) + GitHub Pages (app). Repositorio público. |
| 24/11 | Fuentes: solo diarios nacionales. Se guarda título, bajada breve y enlace; nunca la nota completa. |
| 24/11 | Agenda de la semana próxima e imágenes de tapa quedan para la versión 1.1. |
| 24/11 | Sindicales y Ciudad se asignan por palabras clave con prioridad sobre la sección, porque casi ningún diario tiene esas secciones. |
| 24/11 | Se excluyen las ediciones de otros países (Infobae, La Nación, Clarín, El Cronista) por la URL. |
| 24/11 | Crónica queda afuera de la versión 1: no tiene RSS ni sitemap públicos. |
| 24/11 | Jerarquía (40% del puntaje): posición de la nota en la home de cada diario (top 3, top 10, top 25) y marca de edición impresa de Página/12. |
| 24/11 | Un tema necesita notas de al menos 2 diarios. Propuesta semanal: hasta 2 por sección, completando 12 con los de mayor puntaje. |
| 24/11 | «Semana» usa los últimos 7 días móviles hasta que haya una semana calendario completa (1/12). |
| 25/11 | Regla: ningún cambio sin consulta previa (ver CLAUDE.md). Se revirtió la apertura de notas en Chrome, que se había hecho sin pedirla; Nico no usa Chrome. |
| 25/11 | Por ahora solo nicoceijas puede enviar feedback: la calibración semanal ignora los issues de otros autores. |
| 25/11 | El modo lectura muestra título y bajada; el texto completo se lee en el sitio del diario (no se copia ni se guarda el cuerpo de las notas). |
| 25/11 | Aprobado por Nico: deduplicar notas para temas y búsqueda (URL sin «www» ni barra final, id propio de Perfil, entre días distintos; queda la versión vista por última vez; los archivos de datos no se tocan). |
| 25/11 | Aprobado por Nico: las notas de servicio («dólar hoy», «dólar blue hoy», «cómo estará el clima/el tiempo») no forman temas; siguen en la búsqueda y en «Afecta tu día». Lista en `servicio_sin_tema` de `config/fuentes.yaml`. |
| 25/11 | Aprobado por Nico: «miss universo», «reality» y «farándula» mandan la nota a «otros» aunque la sección tenga tema (`palabras_otros` en `config/temas.yaml`). |
| 25/11 | Aprobado por Nico (opción A, aplicada): horario de respaldo en el minuto 47 de cada hora par; corre solo si la última recolección tiene más de 90 min. Así el ritmo sigue siendo de 2 h aunque GitHub saltee una corrida programada. |
| 25/11 | Aprobado por Nico: la publicación en Pages se reintenta hasta 3 veces (esperas de 15 s y 45 s) cuando GitHub todavía no lista el paquete recién subido. |
| 25/11 | Aprobado por Nico: títulos de tema (a) el título de cada nota se actualiza si el diario lo cambia; (b) el tema toma su nombre de la última nota de cada diario, eligiendo la que más se parece a las demás. |
| 25/11 | Aprobado por Nico: pantalla «Temas» como pestaña nueva (sin sacar Hoy ni Semana), con el bloque «Tu día» (clima, dólar, paros y transporte) y la regla de notas de servicio ampliada. |
| 25/11 | Aprobado por Nico (opción A): las corridas cada 2 h las marca una cadena en GitHub (`reloj.yml`): lanza la recolección, espera 120 min en el entorno «reloj» (wait timer, sin ocupar máquinas) y se relanza. Los horarios de `recolectar.yml` quedan de respaldo (solo corren si la última recolección tiene más de 90 min). Nada depende de intervenciones a mano. |
| 25/11 | Indicador de puesto: se mantiene el número y se explica («¿Qué significa el número?», «8 de 9 diarios · En la tapa de 3», «Por qué está Nº 1»). Maqueta v6 en revisión de Nico antes de programarla. |
| 25/11 | Aprobado por Nico: botón «Reportar un error» (banderita en cada nota y al pie de cada tema), que abre un *issue* con la etiqueta `error`. La tarea programada «Informado · errores reportados» arregla sola los errores chicos (listas de configuración) y le propone a Nico lo estructural. Excepción agregada a la regla 1 de CLAUDE.md. |
| 25/11 | Aprobado por Nico: indicadores arriba de Hoy (dólar BNA compra y venta, riesgo país, inflación mensual), cada uno con fuente y fecha (`informado/indicadores.py` → `datos/indicadores.json`). |
| 25/11 | Aprobado por Nico: poda de notas encadenadas en el agrupador (en grupos de 3 a 6, sale la nota que no comparte nada con algún integrante y cuyo único lazo es débil). |
| 25/11 | Rótulos con «e» delante de palabras con sonido i («e informe», «e INDEC»), pedido de Nico. |
| 27/11 | Aprobado por Nico: reportes de otras personas. En los celulares que no son el de Nico, la banderita guarda el reporte en el celular (con el nombre de quien reporta) y «Enviar reportes» (píldora flotante, Guardadas y «Cerrar la semana»; recordatorio los domingos) lo comparte como archivo .txt por el menú de Android, o como texto para copiar. En el celular de Nico («modo Nico»: enlace `?soy=nico` o 5 toques en el título «Guardadas»), la banderita sigue abriendo GitHub al momento, y «Cargar reportes recibidos» (#reportes) importa el archivo o el texto, muestra cada reporte y lo sube como issue con las etiquetas `error` y `de-otros`. La tarea de errores los trata igual que los de Nico (opción a). Banderitas nuevas en el nombre de cada tema: al lado del título y en las filas de Hoy, Temas y Guardadas (`sobre: "titulo"`). |
| 27/11 | Aprobado por Nico: la inflación se toma del mes más reciente entre datos.gob.ar, el BCRA y ArgentinaDatos, con la fuente que lo trajo. Motivo: datos.gob.ar seguía en septiembre con octubre ya publicado, y como no daba error, el respaldo nunca se consultaba. |
| 27/11 | Aprobado por Nico: la app pasa al diseño G3 (maqueta del 27/11). Paleta propia (morado, violeta, colorado, amarillo; azul solo para enlaces), líneas negras y esquinas rectas, letra Montserrat, solo tema claro (Nico descartó el oscuro el 27/11). Pantallas Hoy, Semana (antes «Temas») y Guardadas. Hoy: clima afuera, caja «Antes de salir» con contador (avisos de hoy y mañana) e indicadores, y la agenda de las 24 horas con filtro por sección. La Semana suma la caja «Lo que viene» (avisos para más adelante). Sale «¿Qué significa el número?» y «Por qué está Nº». Botón de compartir en temas y notas, con un texto que presenta Informado. |
| 27/11 (noche) | Decisiones de Nico sobre las propuestas pendientes, aplicadas el 28/11: (A) se excluyen las 8 ediciones centroamericanas de Infobae; (B) se descartan las notas automáticas de partidos de La Nación («cómo seguir online» y los resultados «X venció por… / empató… por la Liga 2026»); fútbol del exterior: solo campeones o lo que excede lo futbolístico, y la Selección en todas sus edades y los clubes argentinos como fútbol local (`futbol_exterior` en `config/temas.yaml`); (C) básquet a «otros» salvo que la nota esté en una sección no deportiva; (E) «Antes de salir» deja de mostrar paros en general: solo lo que afecta el tránsito o el transporte de pasajeros (cortes y cierres en el AMBA, paros de colectivos, trenes, subte o vuelos, marchas con destino); alertas de clima desde el SMN (feed CAP oficial, `informado/alertas.py`), con los diarios como respaldo; nombres de tema: pesan las notas de tapa y los títulos clickbait no nombran temas; rótulos: prueba de preferir nombres propios (evaluar en unos días); Semana: por defecto los 12 de mayor impacto, con la opción «Variedad de secciones» (hasta 2 por sección). |
| 27/11 (noche) | Error #1, opción (a), aprobada por Nico: «levantar» y «recaudar» (solo las formas del verbo) no cuentan para comparar notas (`informado/stopwords.py`). La nota de Lemon de La Nación deja de estar en el tema de Kaszek y queda sola; en la simulación es el único tema que cambia. |
| 27/11 (noche) | Propuesta D, opción 1, elegida por Nico entre cuatro: se eliminan las coberturas «EN VIVO» (`excluir_titulos_vivo` en `config/fuentes.yaml`, expresiones sobre el título original: «EN VIVO:», «minuto a minuto», «En directo»). En la semana son 58 notas, todas coberturas en vivo; «programas en vivo» o «cómo ver en vivo» no se tocan. Mezclaban asuntos y aparecían como «Lo último». |
| 27/11 (noche) | Fechas de «Antes de salir» (Nico: «solo sirven si el evento es hoy o próximamente»): se lee la fecha en título y bajada contando desde el día de publicación (`informado/fechas.py`: hoy, mañana, días de la semana, «30/11», «2 de diciembre», fin de semana, semana que viene, «para 2027»). Hoy y mañana van a «Antes de salir»; hasta 14 días, a «Lo que viene» con la fecha («Lun 30/11»); lo que ya pasó o queda más lejos sale. Sin fecha: solo si la nota es de las últimas 36 h («Sin fecha»). Los avisos miran 7 días de notas. También se sacan las notas de La Nación «TV y streaming para ver el partido». |
| 28/11 | Error marcado por Nico en el chat: «Llega la Noche de los Templos: cómo estará el clima…» salía en la caja de Clima. Una nota cuenta como clima solo si lo que está antes de los dos puntos nombra el tiempo (`clima_tema_principal` en `config/fuentes.yaml`). En la semana es la única nota que deja de contar como clima. |
| 28/11 | Arreglo de las alertas del SMN (no detectaban nada): el índice trae más de 60 archivos (87 el 28/11) y se leían solo 60. Ahora se leen hasta 300; se usan los nombres de zona del SMN cuando los trae («Caba y alrededores») y la app muestra «Alerta amarilla por calor extremo en el AMBA». `control.eventos` en `datos/alertas_smn.json` resume cada alerta vigente para revisar. Caché de la app: `informado-v11`. |
| 29/11 | Propuesta M aprobada por Nico (en el chat, con la captura de Rosario Central–Barracas): en fútbol, los temas que comparten un día y tratan el mismo partido se unen en una historia. El partido de un tema son los dos equipos que más notas nombran juntos (al menos 2 notas y un tercio del tema; si hay empate, no se une). Lista de equipos y sus formas en `futbol_equipos` de `config/temas.yaml` (clubes de Primera y rivales brasileños y uruguayos de las copas). Simulado el 29/11 a las 22:40: se unen 7 partidos (25 historias menos), todo en fútbol; Rosario Central–Barracas y River–Instituto quedan como una sola fila en Hoy; la final de la Libertadores junta 11 temas (52 notas). La propuesta por impacto no cambia; en «Variedad de secciones» entra la Libertadores y sale «Cementerio, Malvinas e Islandia». La previa de días anteriores queda aparte (no comparte día). |
| 24/11 | Calibración 1: Sindicales gana sobre cualquier sección; Ciudad solo sobre secciones genéricas; se descartan notas automáticas (clima, quiniela, horóscopo). Cada corrida reaplica las reglas a toda la semana. |

## Pendientes del usuario

- [x] Activar GitHub Pages (24/11). App publicada en https://nicoceijas.github.io/informado/
- [ ] Prender el «modo Nico» en tu celular (abrir https://nicoceijas.github.io/informado/?soy=nico o tocar 5 veces el título «Guardadas»). Sin eso, tus banderitas se guardan en el celular en vez de ir a GitHub.
- [ ] Instalar la app en el celular y usarla 2 semanas. Domingo: «Armá tu semana» y «Enviar feedback».

## Pendientes técnicos

- [x] Relevar feeds RSS y sitemaps de cada diario.
- [x] Tabla de secciones de cada diario → Política, Economía, Internacionales, Sindicales, Ciudad, Fútbol.
- [ ] Crónica: leer la home directamente (versión 1.1).
- [x] Recolector (cada 2 h, minuto 17 UTC) y clasificador de temas, con 16 pruebas.
- [x] Agrupador y puntaje (umbral 0,30, ventana 72 h, grupos de más de 35 notas se parten).
- [x] App web instalable: Hoy, Semana, Tema comparado, Armá tu semana, Guardadas, búsqueda de temas propios, feedback como issue.
- [ ] Fusionar temas desde la app (versión 1.1).
- [x] Reportes de errores de otras personas y banderitas en los nombres de los temas (27/11). Probado en un navegador simulado: guardar, compartir archivo, plan B de texto, cargar en el celular de Nico sin duplicar, issue con `de-otros` y modo Nico.
- [x] Decisiones del 27/11 a la noche aplicadas el 28/11 (22 pruebas). Alertas del SMN verificadas en GitHub el 28/11: el feed CAP responde (60 avisos, 40 vigentes) y manda las zonas como polígonos sin nombre, así que se prueba si contienen 9 puntos de referencia del AMBA. Esa noche ninguna alerta vigente tocaba el AMBA. *Para la revisión diaria:* mirar `control` en `datos/alertas_smn.json` y comparar con smn.gob.ar/alertas el primer día que haya alerta en el AMBA.
- [ ] «Enviar mi semana» (curaduría) de otras personas todavía abre GitHub, y la calibración lo ignora. Si hace falta, se puede llevar por el mismo camino que los reportes (sin decidir).
- [x] «Tu día» (25/11): reemplaza «Afecta tu día» en Hoy y está arriba de Temas › Hoy. Clima (con «Alerta en el AMBA» solo si el título lo dice), dólar y paros/transporte por asunto, con estado (Hoy, Mañana, Anunciado, Sin paro).
- [x] Títulos (25/11): el recolector sigue el título que el diario le cambia a una nota; el tema toma su nombre de la última nota de cada diario.
- [x] Publicación con reintentos (25/11).
- [x] **Historias de la semana (25/11, maqueta final aprobada por Nico, sin modo lectura).** La barra queda en Hoy, Temas y Guardadas.
  - **Hoy:** «Tu día» y «En la agenda de hoy» (12 temas), con número de puesto, cápsula de sección, notas de hoy y «X de 9 diarios · En la tapa de N».
  - **Temas:** historias de 7 días (`informado/historias.py`): temas de la misma sección unidos por parecido (umbral 0,17; fútbol no se une solo), rótulo automático, «Agregar un tema…», «¿Qué significa el número?», tu semana por sección, «Temas que quedaron afuera» con «Sumar» y «Cerrar la semana / Enviar mi semana». Armá dejó de ser pestaña.
  - **Dentro de un tema:** renombrar (lápiz), «Por qué está Nº N» (repercusión y jerarquía), notas por día, Guardar, «Unir con otro tema» (y deshacer), «Sacar de mi semana», notas fijadas con alfiler y el feed por día de lo más nuevo a lo más viejo.
  - **Lo que guarda el celular:** uniones, nombres, fijadas y curaduría. El feedback semanal ahora incluye las uniones y los nombres.
- [ ] Modo lectura: se sacó el 25/11 porque así no servía. Volver a pensarlo más adelante.
- [ ] Modo lectura con texto completo: propuesto el 25/11 (servidor personal en Vercel, con clave, sin guardar texto y respetando los muros de pago). **En conversación, no aprobado.**
- [x] Tareas programadas: revisión diaria (6:43), calibración semanal (lunes 7:52) y errores reportados (todos los días a las 8:12, creada el 25/11). Las tres corren en la nube, sin pedir aprobación, y avisan al celular.

## Propuestas pendientes de aprobación

*Actualizado el 28/11, después de las decisiones de Nico del 27/11 a la noche.* Aplicadas: A, B, C, E (reformulada), alertas de clima, nombres de tema, rótulos (en prueba), cuota por sección, el error #1, D, las fechas de los avisos y las notas «TV y streaming para ver el partido» (ver «Decisiones tomadas»). Quedan:

- **Umbral más bajo con nombre propio poco común (propuesta 2, Santucho):** Nico la aprobó el 27/11, pero **no se aplicó** porque la simulación del 28/11 mostró que empeora: «poco común» no se puede medir todavía (con 11 días de datos, «Santucho» aparece en 74 títulos y «Caputo» en 83), Santucho no se une más (el grupo grande ya tiene 34 notas y se vuelve a partir al pasar de 35) y la nota de Lemon termina junto a Kaszek y a dos notas sobre China y las Fuerzas Armadas. Se le explicó a Nico; queda para cuando haya 3 semanas de datos.
- **F. Tema del papa León XIV** (*esperando a Nico*): le gustó la idea; los números del 28/11 muestran que «León XIV» aparece en menos títulos (30) que «Santucho» (74), así que «que pese menos un nombre muy repetido» no lo resuelve. La simulación del 28/11 mostró que las notas «EN VIVO» tampoco lo explican (el tema queda en 11 notas con cualquier opción).
- **«La agenda de la TV y streaming del viernes»** (La Nación, 2 notas en la semana): parecida a las «TV y streaming para ver el partido» que Nico mandó sacar el 27/11. Sin decidir.
- **G. Temas grandes que juntan asuntos distintos** (revisión del 28/11, *esperando a Nico*). Son temas únicos del agrupador, no uniones de historias, y tienen más de 6 notas, así que la poda de encadenadas (grupos de 3 a 6) no los toca:
  - «AGN, oro y Banco Central» (24 notas): además del oro en Londres trae la causa reabierta contra los hermanos Caputo por Revolución Federal, el atentado contra Cristina y cuatro editoriales de Víctor Hugo Morales en Página/12 (una es el homenaje a Maradona). El puente probable es el nombre «Víctor Hugo», que se repite en esas notas.
  - «Santilli, Senado e informe» (33 notas): suma «Encuesta: la aceptación del plan económico de Milei es del 26%», «AMIA: en las redes denuncian una flagrante mentira de Milei», Lewandowski y Redrado sobre el «rumbo económico».
  - «Universitario, presupuesto y Congreso» (Sindicales, 10 notas): tres son el paro de La Bancaria en el Santander.
  - *Cambio sugerido (a elegir):* (1) que los nombres de columnistas y conductores que aparecen en el título de sus propios editoriales («Víctor Hugo») no cuenten para comparar notas; (2) extender la poda de encadenadas a grupos más grandes; (3) esperar a la calibración del lunes con más ejemplos. Antes de aplicar se simula.
- **H. Nombre del tema Nº 1 de Hoy** (28/11, *esperando a Nico*): el tema de la final de la Libertadores se llama «Estudiantes contra Palmeiras, Argentina contra Brasil» (título de una nota resumen de Página/12, que nombra otro partido), y adentro está «Los partidos de hoy» (Página/12), una agenda genérica. *Cambio sugerido:* sumar «los partidos de hoy» a `servicio_sin_tema` (sigue en la búsqueda) y que el nombre no salga de notas con dos partidos en el título.
- **I. Rótulo con pedazo de cita** (28/11): «Peter Lamelas, Trump y verlos juntos» toma «verlos juntos» de la frase «Me gustaría volver a verlos juntos». *Cambio sugerido:* sumar «verlos» y «juntos» a `NO_ROTULO` (o evaluarlo junto con la prueba de nombres propios en los rótulos). *29/11:* más rótulos con verbos o pedazos de frase en las historias de Hoy: «Torneo Clausura, Independiente chocarán y River Plate», «Fronteras, Gaza y empleados suyos», «Autoridad Palestina, celebrar elecciones y Francia Reino». Conviene decidir la I con estos ejemplos (por ejemplo, que los rótulos no tomen verbos conjugados ni posesivos).
- **J. Un mismo asunto partido en dos historias** (28/11): el operativo del deck en Caballito está en «Caballito, operativo y deck» (10 notas) y en «Policía, Caballito y bar desalojado» (2); el TramBus, en «Caballito, TramBus y tránsito» (6) y «Acoyte, Honorio Pueyrredón y Caballito» (4). Todo es Ciudad y no se unió con el umbral de historias (0,17). *Sugerencia:* esperar la calibración del lunes para ver si se repite antes de tocar el umbral.
- **K. Error #3 · Francia en el tema de la recesión argentina** (28/11, reporte de Nico, *esperando a Nico*). La nota de Infobae «Francia entró en recesión técnica…» está bien clasificada (Internacionales, sección «america»), pero el agrupador compara notas sin mirar la sección, y «recesión técnica», «trimestres consecutivos» y «caída del PBI» la pegan al tema argentino (22 notas). El tema toma la sección de la mayoría (Economía). No se arregla con las listas. *Opciones:* (1) que el agrupador no una notas de Internacionales con notas de Política, Economía, Sindicales o Ciudad. Simulado el 28/11: la nota de Francia sale, pero es un cambio notorio, porque cambian 42 temas, aparecen 15 nuevos y se mueven 9 de los 12 propuestos. Además se parten temas mixtos que están bien, como «Milei viajó a Paraguay» (34 → 19 notas) o Lula y Milei. (2) Una variante más acotada, a diseñar y simular: que una nota de Internacionales entre a un tema nacional solo si nombra algo argentino. (3) Verlo junto con la G en la calibración del lunes. *Sugerencia:* (3), y después la (2). *29/11:* empeoró a la vista: la nota de Francia es ahora la última del tema Nº 2 de la Semana («Recesión técnica, INDEC publica y actividad económica»), así que es el título que se muestra debajo del nombre.
- **L. Error #4 · «Riesgo país» en los rótulos** (28/11, reporte de Nico, *esperando a Nico*). El tema se llamaba «Riesgo, puntos y dólar» (hoy «Banco Nación, puntos y riesgo»). Causa: «país» está en la lista general de palabras vacías (`informado/stopwords.py`), la misma que usa el agrupador para comparar notas. Por eso «riesgo país» nunca forma un par y «riesgo» queda solo. Sumar palabras a `NO_ROTULO` no lo arregla. *Cambio sugerido:* solo en los rótulos (`informado/historias.py`), que «riesgo país» cuente como una expresión, sin tocar el agrupador. Simulado el 28/11: ningún tema cambia de notas y los 12 propuestos son los mismos. 7 rótulos pasan a decir «riesgo país» (el reportado queda «Banco Nación, riesgo país y puntos»; también «Wall Street, riesgo país y acciones» y «Riesgo país, nivel y puntos»). Otros 7 cambian en detalle (el orden o la tercera palabra, porque se mueven los conteos de la semana). Por ejemplo, «Mercado Libre, América latina y startups» pasa a «… y Kaszek».

- **M:** aprobada y aplicada el 29/11 (ver «Decisiones tomadas»).

## Para retomar

La revisión diaria trae estos temas el día indicado. No se implementan sin una conversación con Nico.

- **Domingo 29/11 · Notas de opinión y periodistas.** Lo que se habló el 25/11:
  - **Opinión:** a Nico le gusta la idea de «Lecturas del fin de semana», sobre todo los domingos: columnas de opinión que recorren los temas de la semana, de varios diarios, con la opción de apagarla. Falta decidir si se hace, después de probar la app un fin de semana.
  - **Periodistas:** una ficha por periodista con enlaces adonde seguirlo (página de autor en cada diario, X, streaming, entrevistas). Solo enlaces: no se trae contenido de las redes. Queda para más adelante, si leer opinión desde la app resulta útil.
  - **Dato técnico:** hay que verificar qué diarios publican la firma de las notas en sus RSS.
- **Sin fecha · Cómo se organiza la Semana con el correr de los días.** Lo planteó Nico el 27/11, mientras se revisaban las maquetas. Se resuelve en una conversación aparte sobre organización de la información, no de diseño.
  - **Problema:** la Semana suma 7 días y Hoy mira 24 horas. A medida que la semana avanza y hay más notas, las dos páginas se separan: la Semana muestra temas que tuvieron su pico hace 2 o 3 días y Hoy, los del día. Los temas que siguen vivos aparecen en las dos, el usuario tiene que ir descartando entre una y otra, y lo de «Tu semana» se pierde.
  - **Idea de Nico:** que la Semana tenga dos maneras de ordenarse: por repercusión (ranking de incidencia en los medios) o por cronología. Y poder filtrar los temas que son solo de hoy.
  - **Propuesta de Claude (sin aprobar):**
    - Selector arriba con dos vistas.
    - **Por repercusión:** el ranking actual, con el momento de cada tema en la fila («Sigue hoy (+12 hoy)» o «Último movimiento: lunes») y un filtro «Solo los que siguen hoy».
    - **Día por día:** la semana leída como un diario (Miércoles 25, Martes 24…), con 3 a 5 temas por día. Cada tema aparece una sola vez, en el día de su pico, con una línea tipo «siguió hasta hoy».
    - **«Tu semana» como filtro fijo** al principio de la barra de secciones (como el chip «Tu semana · 12» de la app actual), visible en las dos vistas.
    - En la Semana, los temas que también están en Hoy no se sacan: llevan la marca «Sigue hoy».
    - Se arma con los datos que ya existen (cada tema trae sus notas por día). No toca el recolector.
  - **Preguntas abiertas:** (1) qué vista abre por defecto; (2) en «día por día», si el tema va en el día de su pico o en el día en que apareció; (3) si «Tu semana» es un filtro fijo o una vista propia.
  - **Relacionado:** en la maqueta G3 los avisos anunciados para más adelante (paros, cambios de servicio) van a una caja «Lo que viene» en la Semana. Nico sugirió que quizás haga falta una caja así para ordenar lo que viene.

## Revisiones diarias

- **25/11:** 9 diarios, 0 errores, 3.391 notas en 7 días. La corrida programada de las 03:34 falló al publicar en Pages (error transitorio de GitHub; las siguientes publicaron bien). Como no hubo corridas programadas después de las 05:15, se disparó una corrida manual a las 09:45 (sin cambios de código): recolectó 154 notas nuevas y publicó bien. Cinco propuestas. El 25/11 Nico aprobó deduplicar, excluir las notas de servicio y mandar Miss Universo a «otros» (aplicadas), y también el respaldo de corridas (falta elegir variante). El título de los temas sigue en conversación.

- **25/11 (mediodía):** desde las 11:35 UTC la publicación en Pages falla en todas las corridas («No artifacts named github-pages were found», justo después de subirlo bien). Ya había pasado a las 03:34 con el workflow original. Para descartar el cambio del respaldo, el control volvió a un solo trabajo, y sigue fallando igual. Todo indica un problema de GitHub. La recolección y los datos se guardan bien; la app muestra los datos de las 11:20 hasta que Pages vuelva a publicar.

- **25/11 (tarde):** la publicación en Pages volvió a andar desde las 12:08 UTC gracias al reintento (el primer intento sigue fallando y el segundo publica). En cambio, las corridas programadas siguen sin dispararse: después de las 12:16 no hubo ni la de las 13:17 ni el respaldo de las 13:47. A las 14:21 se lanzó una corrida a mano. *Propuesta:* si sigue así, que una tarea programada de Claude dispare el workflow cada 2 horas, en lugar de depender del `schedule` de GitHub. No tiene costo, pero es infraestructura nueva y necesita la aprobación de Nico.

- **25/11 (18:27 UTC):** Nico configuró la espera de 120 min en el entorno «reloj» y la cadena arrancó: lanzó la recolección, y su paso «esperar» quedó en espera («waiting»), como corresponde. Entre las 15:24 y las 18:27 el horario de GitHub no disparó ninguna corrida, lo que confirma que hacía falta la cadena. Para verificar en la revisión diaria: que haya una corrida de «Reloj (cada 2 horas)» cada ~2 h y una recolección lanzada por cada una.

- **25/11 (noche):** se encontró y reparó una falla previa: si dos corridas quedaban seguidas, la segunda no guardaba sus datos (chocaba con lo que había guardado la anterior) y aun así se marcaba como correcta. Ahora cada corrida parte de lo último de main, ante un choque ganan los datos más nuevos, y si no puede guardar, la corrida falla a la vista. Primer error cargado en la cola: #1 (nota de Lemon de La Nación mezclada con la de Kaszek).
- **26/11:** todo anduvo bien. 9 diarios, 0 errores, 5.065 notas en 7 días; los 9 aportaron en las últimas 24 h (de 52 en Popular a 339 en La Nación). La cadena «Reloj» disparó a horario (00:28, 02:28, 04:29, 06:29, 08:29 UTC) y todas las recolecciones publicaron bien. Sin reparaciones. Cinco propuestas nuevas (A a E). La inflación sigue en septiembre (1,9%).
- **27/11:** todo anduvo bien. 9 diarios, 0 errores, 6.603 notas en 7 días; los 9 aportaron en las últimas 24 h (de 58 en Popular a 325 en La Nación). La cadena «Reloj» disparó a horario (00:31, 02:31, 04:32, 06:32, 08:32 UTC) y todas las recolecciones publicaron bien; los respaldos programados también terminaron bien. Sin reparaciones. Una propuesta nueva (F, tema del papa León XIV) y la B empeoró. Nada en «Para retomar» para hoy (el próximo es el domingo 29/11).
- **27/11 (mañana, con Nico):** la corrida de las 12:33 UTC salió a horario (la cadena espera 120 min desde la anterior, a las 10:33). La inflación seguía en septiembre porque datos.gob.ar no había cargado octubre; Nico aprobó tomar el mes más reciente entre datos.gob.ar, el BCRA y ArgentinaDatos (`obtener_mas_nuevo` en `informado/indicadores.py`, con prueba). El lector del BCRA entiende la v4.0 y la v3.0 de su API. *Para verificar en la próxima revisión:* que `datos/indicadores.json` diga octubre y qué fuente lo trajo.
- **28/11:** todo anduvo bien. 9 diarios, 0 errores, 7.416 notas en 7 días; los 9 aportaron en las últimas 24 h (de 50 en Popular a 236 en La Nación). La cadena «Reloj» disparó a horario (22:34, 00:34, 02:35, 04:35, 06:35, 08:35 UTC) y todas las recolecciones publicaron bien; los dos respaldos por horario de «Reloj» quedaron cancelados porque la cadena ya estaba en curso (esperado). Inflación: octubre 2026 (2,2%), traída por el BCRA. Alertas del SMN: 32 vigentes, ninguna en el AMBA. Sin reparaciones. Cuatro propuestas nuevas (G a J). Nada en «Para retomar» para hoy (el próximo es el domingo 29/11).
- **28/11 (errores reportados):** tres reportes de Nico. #2 (nota de Bukele en el tema de Acción de Gracias) se cerró porque ya quedó resuelto: era de la edición de El Salvador de Infobae, que se excluye desde la decisión A (aplicada el 28/11), y la nota ya no está en los datos. #3 y #4 no se arreglan con las listas: quedan como propuestas K y L, pendientes de Nico.
- **29/11:** todo anduvo bien. 9 diarios, 0 errores, 8.132 notas en 7 días; los 9 aportaron en las últimas 24 h (de 40 en Popular a 201 en La Nación). La cadena «Reloj» disparó a horario (cada ~2 h hasta las 08:38 UTC, con su espera en curso) y las 22 recolecciones de las últimas 24 h terminaron bien; los tres respaldos por horario de «Reloj» quedaron cancelados porque la cadena ya estaba en curso (esperado). Indicadores: dólar BNA 1.575/1.625, riesgo país 960, inflación octubre 2,2% (BCRA). Alertas del SMN: primera alerta en el AMBA detectada (amarilla por calor extremo, del 28/11 20:53 al 29/11 20:53, CABA, conurbano norte y oeste y La Plata); coincide con las notas de Infobae, La Nación y Clarín. No se pudo abrir smn.gob.ar/alertas desde la consola para compararla. Sin reparaciones. Una propuesta nueva (M) y agregados a la I y a la K. «Para retomar» de hoy: notas de opinión y periodistas.

## Datos

- Notas: `datos/notas/AAAA-MM-DD.json` (por fecha de publicación, hora argentina). Se conservan 21 días.
- Última corrida: `datos/ultima_recoleccion.json` (notas por fuente, errores y totales de 7 días).
- La «semana pasada» se completa con el tiempo: los feeds traen sobre todo las últimas 48 h, así que la primera semana completa queda disponible el 1/12.

## Métricas de calidad

Se completan cuando haya curaduría real. Metas iniciales: 9 o más de 12 temas confirmados por semana, 2 o menos agregados a mano.
