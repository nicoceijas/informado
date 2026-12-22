# Informado · Arquitectura

**Aprobado por Nico el 11/12/2026. Actualizado el 22/12** con la vigencia y la ventana de 3 días de los temas (sección 6, vuelta 004, D-080, en prueba), **el 20/12** con el núcleo del agrupador (sección 6: freno por sección y por país, significado como filtro, juez de historias y memoria del juez por notas; `informado-procesamiento` #7), el 18/12 con la frecuencia por franjas horarias (sección 1) y, el 17/12, con lo que entró a producción entre el 15 y el 17/12: el juez LLM del agrupador (Qwen en Groq, con Gemma en Cloudflare de respaldo), las fichas del hecho, la memoria del juez en la rama `publicado`, la regla de títulos por hecho nuevo con el tope de 12 historias de Hoy, y los servicios de modelos con sus cupos. El detalle de las pruebas está en `evaluacion/temas/ITERACIONES.md` de `informado-procesamiento` (rama `iteracion-temas`). Nico revisa los cambios.

Este documento describe **adónde va el sistema** y marca qué está hecho (✅) y qué falta (⏳). Para cada pieza dice qué hace, dónde corre y por qué. Hay otros documentos para lo demás:
- **Detalle técnico de lo que corre hoy** (workflows, relojes, claves, comandos): `MAPA.md`.
- **Qué se hizo y cuándo:** `BITACORA.md`.
- **Por qué se decidió algo:** `DECISIONES.md`.
- **Qué es Informado y cuándo cumple:** `PRODUCTO.md`.

## 1. El criterio central: cada cuánto se actualiza

Informarse con datos de hace 2 horas no convive con el principio de Informado. No se busca la inmediatez de una red social, pero sí actualizar tan rápido como lo permitan la tecnología y la gratuidad (Nico, 9/12). **Con este criterio se resuelve el resto de la arquitectura.**

- **Objetivo: la frecuencia sigue a la cantidad de noticias de cada hora** (Nico, 17/12). Reemplaza al objetivo de una vuelta cada 10 minutos (10/12): de noche se publica muy poco, y de día alcanza con un punto intermedio entre 10 y 30 minutos.

  | Franja (hora argentina) | Día hábil | Fin de semana |
  |---|---|---|
  | 0:45 a 6 | cada 2 horas | cada 2 horas |
  | 6 a 9 | cada 30 minutos | cada 30 minutos |
  | 9 a 20 | **cada 20 minutos** | cada 30 minutos |
  | 20 a 0:45 | cada 30 minutos | cada 30 minutos |

  - **Por qué esas franjas** (notas con sección del 28/11 al 16/12): de 1 a 6 salen entre 9 y 17 notas por hora, un 8 % del día; de 9 a 20, en días hábiles, unas 48 por hora, dos tercios del día; el fin de semana el día rinde la mitad. Cerca de la medianoche hay un pico por las ediciones impresas del día siguiente (Página/12 y La Nación), y por eso la franja nocturna arranca a las 0:45.
  - **Por qué no 10 minutos:** hoy una vuelta de «Procesar» tarda entre 10 y 15 minutos (fichas y juez), así que vueltas cada 10 minutos se pisarían.
  - **Lo que cuesta** (control general, 18/12, notas congeladas, sin gastar cupo): las fichas cuestan lo mismo con cualquier frecuencia (dependen de las notas), y los títulos casi lo mismo (dependen de los hechos nuevos). Lo que crece con las vueltas son los pedidos del juez.

    | Esquema (jueves 11/12) | Vueltas | Títulos | Pedidos del juez | Neuronas por día (estimadas) |
    |---|---|---|---|---|
    | Cada 2 horas (hoy) | 12 | 76 | 130 | ~3.900 |
    | Cada 30 minutos | 48 | 135 | 275 | ~7.100 |
    | **Franjas** | **52** | **136** | **305** | **~7.600** |
    | Cada 20 minutos | 72 | 141 | 350 | ~8.200 |

    El sábado 6/12, con franjas: 41 vueltas, 114 títulos, 250 pedidos, ~6.400 neuronas. La cuenta: fichas ~2.000, títulos a 10,6 neuronas, y del juez Groq contesta unos 1.300 casos por día (lo limitan sus 100 pedidos y 200.000 tokens diarios); el resto va a Cloudflare a 1,6 neuronas por caso. Con franjas son unos 3.900 casos por día. El control no le pide respuestas al juez, así que los grupos quedan como los arman las palabras: es una estimación. **Entra en el cupo gratis, con poco margen:** queda por encima del 80 % de la alerta en un día hábil. ✅ En producción desde el 18/12 (`reloj/franjas.py` de `informado`), con un control del cupo en cada vuelta: primero los títulos, el respaldo del juez en Cloudflare hasta 7.000 neuronas en 24 horas y las fichas hasta 5.000 (`agrupador/cupo.py` de `informado-procesamiento`). Con la memoria del juez por notas (20/12), los pedidos estimados bajan de 305 a 195 por día. ⏳ Falta medir un día hábil entero con el núcleo.
  - **Segunda etapa:** adelantar la vuelta cuando pasa algo (propuesta 8 de `NUEVAS-FUNCIONES.md`, en el proyecto de Claude).
- **Hasta el 18/12 la vuelta era cada 2 horas, y casi todo ese tiempo era espera.** En 66 vueltas medidas el 9/12, la espera entre recolecciones fue de 120 minutos, la recolección de 1, el procesamiento de 1 y la publicación de medio minuto. Más del 95 % de la demora es espera, no trabajo.
- **Hay tres frenos:**
  1. **El reloj de GitHub no es confiable.** Las corridas programadas se atrasan o directamente no se hacen. El titulador, con un reloj de cada 30 minutos, corrió 6 veces en dos días y medio.
  2. **GitHub Pages manda todo con 10 minutos de caché fija**, y eso no se puede cambiar.
  3. **Git crece con cada vuelta.** El archivo del día se reescribe en cada recolección. Hoy el archivo de notas suma casi 1 MB por día, y el repositorio pesa 54 MB.

## 2. La regla de plataformas

**GitHub calcula y guarda el código. Cloudflare guarda los datos vivos, los entrega y lleva el reloj** (Nico, 10/12). Una pieza se muda solo si mejora la frecuencia o la confiabilidad, y sin costo.

| Información | La escribe | La lee | Dónde va | Por qué |
|---|---|---|---|---|
| Código y configuración (listas, fuentes) | Nico y Claude, cada tanto | Las piezas | GitHub | Historial, revisión y deshacer en un paso |
| Archivo de notas | El recolector, en cada vuelta | El agrupador y la búsqueda | Cloudflare (D1) | Frena el crecimiento de git, permite buscar en el servidor y deja de ser público |
| Lo que muestra la app (temas, títulos, servicios) | Las piezas, en cada vuelta | Los usuarios | Cloudflare (D1, lo entrega un Worker), con una copia en Pages de respaldo | Se saca de encima los 10 minutos de caché. Siempre gana el dato más nuevo |
| Lo que hacen los usuarios (feedback) | Los usuarios | Claude | Cloudflare (D1, en una base aparte) | GitHub no lo permite |
| El reloj | — | — | Cloudflare | El de GitHub no es confiable |

- **El cálculo pesado sigue en GitHub:** el recolector, el clasificador, el agrupador y las pistas del titulador. El plan gratis de Cloudflare da 10 milisegundos de procesador por pedido, que no alcanzan. **La excepción son los modelos de lenguaje**, que corren en servicios externos con cupo gratis (siguiente apartado).
- **GitHub Actions es gratis mientras los repositorios sean públicos.** Con 144 vueltas por día, pasarlos a privados dejaría de serlo. **Riesgo:** los términos de GitHub Actions piden no usarlo como parte de una aplicación sin servidor, y hoy toda la cadena corre ahí. La mudanza a Cloudflare (sección 4) lo reduce.
- **Para que siga siendo gratis se usan solo D1, KV y Workers**, que al pasar el límite diario cortan en lugar de cobrar. R2 no se usa, porque pide un medio de pago y podría facturar.
- **Cuenta de Cloudflare:** la creó Nico el 10/12.
- **El cupo de Cloudflare no se multiplica con más cuentas:** sus condiciones prohíben usar el servicio para esquivar los límites de uso. Sí se pueden repartir tareas entre servicios distintos, cada uno con su cupo.

### Servicios de modelos (verificados el 17/12)

**Criterio: todo en $0** (Nico, 17/12: «sostener el esquema de no pago»). Cada tarea usa el cupo gratis de un servicio, y ninguna pieza depende de uno solo: si el modelo no responde, la pieza sigue sin él.

| Servicio | Para qué | Cupo gratis | Si se agota o falla |
|---|---|---|---|
| **Cloudflare Workers AI** (Gemma 4 26B) | Titulador, fichas del hecho y respaldo del juez | 10.000 neuronas por día (se comportó como ventana de 24 horas, no como día UTC) | Corta, no cobra. El titulador deja el título anterior o el rótulo; las fichas quedan para la vuelta siguiente; el juez cae a las palabras |
| **Groq** (Qwen 3.8 27B) | Juez del agrupador | 100 pedidos y 200.000 tokens por día por modelo; 8.000 tokens por minuto | Ese lote va a Cloudflare |

- **Gasto estimado por día:** fichas unas 1.900 neuronas y títulos unas 1.400. El juez usa primero Groq (unas 1.400 decisiones por día). En el peor caso, con todo el juez en Cloudflare, el día queda en unas 8.700 neuronas.
- **Los primeros días cuestan más** (medido el 17/12): las fichas de la semana se escriben de a 600 neuronas por vuelta hasta cubrir unas 10.000 notas (unos 2 días, ~7.200 neuronas por día), y el juez llega a su tope en cada vuelta. El tope del juez admite hasta 180 pedidos por día y Groq da 100: lo que sobra va a Cloudflare. En esos días el total puede rozar las 10.000 neuronas. Si se pasa, Cloudflare corta hasta el día siguiente: el juez cae a las palabras y quedan los títulos anteriores.
- **Pasarse de Cloudflare** cuesta 0,011 dólares cada 1.000 neuronas con el plan Workers Paid (mínimo 5 dólares por mes). Es decisión de Nico.
- **Descartados:** **Google AI Studio** (Gemma 4 gratis): el 17/12 contestaba casi siempre «503, mucha demanda», el modelo grande tardó 71 segundos y los textos se usan para mejorar productos de Google; la clave `GEMINI_API_KEY` queda solo para pruebas. **GitHub Models:** GitHub lo retiró el 30/7/2026. **OpenRouter, Cerebras, Mistral, NVIDIA y Cohere:** pocos pedidos, pruebas que vencen o sin API gratis.
- **Groq rechaza el identificador por defecto de Python** (error 403, «1010»): los pedidos llevan un `User-Agent` propio.

### Límites gratis que se usan (verificados el 11/12)

Cada límite gratuito se estima con números antes de usarlo.

| Límite | Cuánto da | Cuánto se usaría | Qué se decidió |
|---|---|---|---|
| Relojes de Workers | 5 por cuenta | 3: recolección, alertas del feedback y servicios | Alcanza |
| Pedidos a Workers | 100.000 por día | Unas 10 por sesión, o sea 10.000 sesiones diarias | Sobra por ahora |
| Escrituras en KV | 1.000 por día | Unas 1.150 (144 vueltas por 8 archivos) | **KV no se usa para entregar: lo que ve la app va a D1** |
| Escrituras en D1 | 100.000 por día | Unas 5 millones, si en cada vuelta se reescribiera a qué tema va cada nota de 30 días | **Se escribe solo lo que cambió** |
| Lecturas en D1 | 5 millones por día | Casi 5 millones, si el agrupador leyera 30 días de notas en cada vuelta | **El agrupador guarda una copia de trabajo en la caché de GitHub y a D1 le pide solo lo nuevo.** D1 es la fuente: si la caché se pierde, se rearma una vez |
| Tamaño de una base de D1 | 500 MB (5 GB por cuenta, hasta 10 bases) | Entre 1 y 2,5 MB por día: una base se llena en algo más de 6 meses | Se confirma con datos reales. Cuando el recolector guarde todo (sección 4) hay que recalcularlo |
| Tamaño de una fila de D1 | 2 MB | Los archivos más grandes de la app pesan 1,5 MB | Se guardan comprimidos |
| Cupo de Workers AI | 10.000 neuronas. La documentación dice que se reinicia a las 00:00 UTC, pero el corte se comportó como **últimas 24 horas**. **Cada respuesta de Cloudflare informa las neuronas que gastó:** 9,09 por cada 1.000 tokens de entrada, 4,55 si ya estaban en caché, y 27,27 por cada 1.000 de salida | Con vueltas cada 2 horas: fichas ~1.900, títulos ~1.400 (131 por día a 10,6) y lo que el juez no resuelva en Groq. Peor caso: ~8.700 | **Pedidos cortos** (un título, 10,6 neuronas; una decisión del juez, 1,6), **topes por vuelta** (600 neuronas de fichas y 15 pedidos del juez), **el juez primero en Groq** y **se titulan solo las 12 primeras historias de Hoy**, rehaciendo el título solo con un hecho nuevo (sección 7). Antes de cada experimento se miran las neuronas de las últimas 24 horas («Uso de Workers AI») |
| Cupo de Groq | 100 pedidos y 200.000 tokens por día por modelo, 8.000 tokens por minuto | ~1.400 decisiones del juez por día (unos 140 tokens cada una, en lotes de 20) | Pausa de 20 segundos entre lotes. Lo que no entra va a Cloudflare |

**Alertas de límites (Nico, 11/12):** Nico recibe una alerta cuando se usa el 80 % de un límite diario y otra si se pasa. Si se pasa, el servicio deja de responder hasta el día siguiente, pero no cobra nada. ⏳ Sin implementar; tiene que incluir también a Groq.

## 3. Las piezas

El sistema es una cadena de piezas. **Cada una corre en sus propias máquinas y le pasa a la siguiente un archivo con un formato acordado** (`docs/formato.md` de `informado-procesamiento`). Ninguna ejecuta el código de otra. Si una pieza falla, no publica, y la app sigue con lo último bueno de esa pieza.

```
Diarios → recolector → clasificador → agrupador → titulador → app
SMN, dólar, INDEC → servicios ─────────────────────────────→ app
```

| Pieza | Qué hace | Repositorio | Estado |
|---|---|---|---|
| **Recolector** | Captura las notas de los diarios. Borra las más viejas, así que guarda unas 3 semanas | `informado-recolector` | ✅ Desde el 11/12 (paso 3). Lo lanza el reloj de `informado` y usa la configuración de `informado` hasta el paso 5 |
| **Clasificador** | Le asigna a cada nota una sección de Informado (en los datos va en el campo `tema`, aunque no es el tema) | `informado-procesamiento` | ✅ Desde el 11/12 (paso 2): «Procesar» lo corre antes del agrupador |
| **Agrupador** | Arma los temas, las historias y los avisos de «Antes de salir» y «Lo que viene». Las palabras proponen los grupos; la sección, la ficha del hecho y el significado frenan; un juez LLM decide los casos dudosos, también qué temas se unen en historias (sección 6) | `informado-procesamiento` | ✅ Desde el 4/12. Con fichas y juez desde el 17/12, y con el núcleo desde el 20/12 |
| **Titulador** | Le pone título a las historias visibles (las 12 primeras de Hoy y las de la Semana) y lo rehace solo con un hecho nuevo | `informado-titulos` | ✅ Desde el 4/12. Con la regla de hecho nuevo desde el 17/12 |
| **Servicios** | El tiempo, las alertas del SMN, el dólar, el riesgo país y la inflación | `informado-servicios` | ✅ Desde el 4/12 |
| **Informado** | Solo la app: lo que se muestra, el diseño y la experiencia de uso | `informado` | ✅ La app. Desde el 11/12 ya no recolecta. ⏳ Todavía tiene el reloj de la recolección, la configuración, los respaldos de servicios y el código viejo del recolector (pasos 1 y 5) |

- **La app se queda en `informado`**, porque la dirección de Pages sale del nombre del repositorio. Las que se mudan son las otras piezas.
- **Dos carriles.** Las noticias van por el carril grande. Los servicios, por el chico, cada uno a su ritmo: el tiempo y las alertas cada 10 minutos, el dólar cada 30 minutos en horario de mercado, el riesgo país una vez por día y la inflación el día que publica el INDEC. Los dos carriles comparten una regla: lo que se publica se revisa antes, nunca vuelve atrás y, si algo falla, queda lo último bueno.
- **Trazabilidad.** Cada vuelta queda registrada: cuándo se recolectó, cuándo se procesó, cuánto tardó y qué parte de lo recolectado llega a verse. Las alarmas se abren y se cierran solas como *issues* de GitHub, y Nico ve el panel «Estado de Informado» en modo Nico.
- **Mapa técnico.** El detalle de lo que corre hoy está en `MAPA.md`, en el repositorio `informado` desde el 11/12. `CLAUDE.md` quedó solo con las reglas.

## 4. Cómo viaja la información

### Hoy

1. El reloj de `informado`, que es de GitHub, lanza «Recolectar» de `informado-recolector` según la franja horaria (sección 1). Recolecta, guarda las notas en git y avisa a procesamiento.
2. «Procesar» escribe las fichas del hecho de las notas nuevas, corre el clasificador y después el agrupador con su juez, publica los temas y avisa a la app y al titulador.
3. El titulador titula las historias visibles que tienen un hecho nuevo y avisa a la app.
4. «Publicar» revisa lo que llega y publica la app en Pages.

Las piezas se avisan con la clave `INFORMADO_AVISOS`. Si un aviso falla, cada pieza revisa sola cada 30 minutos.

**Memoria entre vueltas (17/12).** El agrupador recuerda las respuestas del juez (`editor_cache.json`, las 20.000 más nuevas) y las fichas del hecho (`fichas.json`, las de los últimos 8 días). Las dos viajan en la carpeta `estado/` de la rama `publicado` de `informado-procesamiento`: cada vuelta las lee de la publicación anterior y las vuelve a publicar. Es una solución de transición: por la regla de plataformas, los datos vivos van a Cloudflare (D1) cuando se mude el archivo de notas (paso 7). Si se pierden, el juez vuelve a preguntar y se rearman en unas vueltas.

### Destino

1. **El reloj de Cloudflare** lanza «Recolectar» cada 10 minutos.
2. **El recolector** escribe en D1 solo las notas nuevas y lo que cambió de las anteriores, y avisa.
3. **El clasificador y el agrupador** toman de D1 solo lo nuevo, lo suman a su copia de trabajo y escriben en D1 lo que cambió: los temas, las historias, los avisos y a qué tema pertenece cada nota. El agrupador arma los temas por palabras en cada vuelta y aplica las decisiones guardadas del juez. La memoria del juez y las fichas pasan de la rama `publicado` a D1.
4. **El juez** (hoy dentro de cada vuelta, con un tope de pedidos) pregunta solo por lo que cambió en las historias que se ven. Con vueltas cada 10 minutos puede pasar a correr aparte: una nota nueva aparece enseguida, y la corrección del juez llega en su próxima corrida. ⏳ Con la cantidad de preguntas de hoy, vueltas cada 10 minutos no entran en el cupo gratis (sección 6).
5. **El titulador** titula solo las historias que se ven y rehace un título cuando llega un hecho nuevo (sección 7).
6. **Un Worker** entrega a la app lo más nuevo desde D1. Pages sigue publicando una copia de respaldo, y la app se queda siempre con el dato más nuevo.

El recorrido está dibujado en el Whiteboard «Informado: recorrido de la información» (claude.ai, 14/12).

### Cómo se llega (Nico, 11/12)

| Paso | Qué cambia | Estado |
|---|---|---|
| 1. Apagar los respaldos de servicios | Se sacan `tiempo.yml` y el «Respaldo de servicios» de `informado`. La app deja de leer la rama `tiempo` | ⏳ Al compararlos, el 11/12, apareció un error: el riesgo país de servicios llegaba con un día de atraso. Se arregló ese día (`informado-servicios` #11). Falta confirmar un día completo sin diferencias |
| 2. Clasificador a procesamiento | «Procesar» toma la sección de cada nota de su propio clasificador | ✅ 11/12. Los temas salieron idénticos byte a byte. La configuración del clasificador pasa en el paso 5 |
| 3. Recolector a su repositorio | Procesamiento, la verificación y la inflación provisoria leen lo que guarda el recolector. `informado` deja de recolectar | ✅ 11/12. Los 12 temas de la semana salieron iguales. El reloj sigue en `informado` y lanza al recolector, hasta el paso 6 |
| 4. Exclusiones al clasificador | El recolector guarda todo lo que traen los feeds y el clasificador marca como «descartada» cada nota que no va, con su motivo | ⏳ Necesita su propia sombra |
| 5. Limpieza de `informado` | Se borran el código y los workflows del recolector, y la configuración pasa a procesamiento y al recolector | ⏳ |
| 6. Reloj en Cloudflare, cada 30 minutos | El archivo sigue en git. Mientras tanto, git crece 4 veces más rápido | ⏳ |
| 7. Archivo y entrega en Cloudflare, cada 10 minutos | Las notas van a D1, la app lee del Worker y git deja de crecer | ⏳ |

- **Primero se termina la mudanza** (pasos 1 a 5), así el recolector se toca una sola vez, ya en su repositorio. **Después se baja a 10 minutos en dos pasos** (6 y 7): el reloj confiable es lo que más rinde, y el resto se hace cuando el archivo sale de git.
- **Cada paso se prueba primero en sombra**, comparando con lo que corre hoy. Después se hace el cambio, siempre con una forma de volver atrás en un paso.
- **El historial de git no se reescribe:** las notas que ya están en el repositorio quedan ahí.

### Dónde queda la configuración (al terminar la mudanza)

- `config/fuentes.yaml` de `informado-recolector`: solo lo de captura (diarios, feeds, portadas, pausas y recorte de la bajada).
- `config/clasificador.yaml` de `informado-procesamiento`: las palabras de cada sección, la sección por defecto de cada diario y todas las exclusiones.
- `config/agrupador.yaml` de `informado-procesamiento`: las notas de servicio que no forman tema, las listas de clima y los equipos de fútbol. Más adelante también pueden ir ahí las listas que hoy están en el código, como `NO_ROTULO` y `OTRA_CORTE`, siempre con una sombra que dé idéntico.
- La tarea de errores reportados pasa a editar casi siempre en procesamiento, y lee las notas del recolector.

## 5. Fuentes y datos

Estas definiciones no son estructurales: responden a lo que hacía falta para un primer producto y se pueden revisar (Nico, 8/12).

- **Fuentes.** Hoy son 9 diarios nacionales con feeds públicos: La Nación, Infobae, Ámbito, Clarín, Perfil, El Cronista, Diario Popular, Olé y Página/12. Se eligieron porque ofrecían lo necesario para empezar. Se pueden sumar o sacar. Crónica quedó afuera porque no tiene feeds públicos.
- **Lo que se aprendió de las fuentes** (relevamiento del 24/11):
  - Ningún diario tiene sección «Sindicales», y solo Clarín y Perfil tienen «Ciudad». Esas dos secciones se asignan por palabras clave, que tienen prioridad sobre la sección del diario: un paro publicado en Economía va a Sindicales.
  - Varios diarios mezclan ediciones de otros países, que se excluyen por la dirección de la nota.
  - Página/12 no indica la sección en la dirección, pero su sitemap marca las notas de la edición impresa, una señal de jerarquía.
  - Los sitemaps de La Nación y Página/12 traen palabras clave editoriales que ayudan a agrupar.
- **Qué se guarda de cada nota.** Hoy se guardan el título, la bajada breve, la fecha, la sección y el enlace. Si el espacio no fuera un límite, se guardaría todo para procesarlo más adelante. Pero los repositorios son públicos, y guardar ahí el texto completo sería republicar las notas. Si algún día se guarda más, va en un lugar privado: Cloudflare. **Hasta que se cambie, rige la regla de `CLAUDE.md`:** nunca el cuerpo de la nota y nada que saltee muros de pago.

## 6. Los temas: qué es un tema y cuándo está vigente

### Qué es un tema (Nico, 11/12)

**Un tema es un asunto, no un protagonista.** Un asunto es aquello de lo que se habla, como la reforma de la carta orgánica del Banco Central, y va cambiando con sus hechos. Un protagonista, como el Papa, puede estar en varios asuntos a la vez, y cada uno es un tema distinto. Lo que pasa dentro de un asunto, como la declaración de Redrado sobre la reforma, va en la evolución del tema.

**Cómo se arma un tema** ✅ Desde el 17/12 (variante 24a de `ITERACIONES.md`). Antes el agrupador unía las notas en cadena (si A se parece a B y B a C, las tres van juntas) y partía los grupos de más de 35 notas: unía de más (cuatro asuntos del Papa en un tema) y partía de menos (Santucho). **El principio desde el 20/12 (Nico, 18/12): las palabras proponen, algo con sentido confirma o frena, y el juez decide las dudas.** Son estos pasos:
1. **Palabras.** Una nota entra a un grupo si se parece al grupo en conjunto (unión por promedio), no a una sola nota. La similitud pesa también el texto sin nombres propios, para que un protagonista no junte asuntos distintos. Las notas que el clasificador manda a «otros» pueden sumarse a un tema, aunque no lo forman solas.
2. **Fichas del hecho.** Un modelo (Gemma 4 en Cloudflare) escribe una ficha corta de cada nota nueva: qué pasó, quiénes y, en deportes, qué partido. Los partidos de los mismos dos equipos van juntos. Se escriben hasta 600 neuronas de fichas por vuelta (unas 350 notas); lo demás queda para la vuelta siguiente.
3. **El juez.** Un modelo de lenguaje decide los casos dudosos con el criterio de Nico («¿son la misma historia?»): si se unen dos grupos parecidos, adónde va cada nota de un grupo de hasta 3, si una nota está fuera de lugar y si una nota con un nombre exclusivo de otra historia («Santucho», «Carta Orgánica») va con ella. Pregunta en lotes de 20 pares, con una letra por par, y solo por las notas de las historias visibles de la vuelta anterior. Cada respuesta se guarda (sección 4), así una pregunta se hace una sola vez, y hay un tope de 15 pedidos por vuelta.
   - **Proveedor:** Qwen 3.8 27B en Groq. Si Groq falla o se agota su cupo, ese lote va a Gemma 4 26B en Cloudflare. **Si fallan los dos, el grupo queda como lo armaron las palabras.**
   - **Por qué Qwen:** en los pares de los casos acertó 31 de 32, contra 26 de Gemma, y une las repercusiones que Gemma rechazaba (las críticas a la Carta Orgánica con el BCRA).
   - **Cómo se vuelve atrás:** `EDITOR_PROVEEDOR: cloudflare` en `procesar.yml` (todo el juez en Gemma) o `"editor": 0` en `PARAMS` (solo palabras).
   - **Memoria por notas** (20/12): una respuesta guardada sirve para dos grupos que comparten al menos la mitad de sus notas (`EDITOR_REUSO=0.5`). Antes, la pregunta guardada incluía los títulos más nuevos del grupo, así que cada nota nueva obligaba a volver a preguntar: el 44 % de las respuestas de producción repetía un par. La respuesta reusada coincide con la real en el 87 % de las preguntas y deja los casos igual.
4. **El freno: sección y país** (20/12). Después del juez, un grupo que mezcla fútbol con otra sección, o hechos de países distintos según la ficha de cada nota, se parte (`partir_seccion`, `partir_pais`). Internacionales no se separa de las secciones nacionales: la repercusión argentina de un hecho de afuera es la misma historia. No usa cupo.
5. **El significado como filtro** (20/12). Una nota que no se parece en sentido al resto de su grupo sale (mpnet, que corre en la máquina de GitHub, umbral 0,55), y las notas que salen de un mismo grupo y se parecen entre sí forman su propio grupo (0,6). No une nada: para unir, el significado de un modelo chico junta por tema general.
6. **Las historias** (20/12). Dos temas que las palabras unirían en una historia solo se unen si no los frena la sección, el país ni el significado (0,8) y si el juez dice que son la misma historia (`historias_juez`). Son 1 o 2 pares por hora. Sin respuesta del juez, vale la regla de palabras.

**Lo que se probó y se descartó:**
- **Ajustar parámetros de la cadena:** no alcanza. Sacar el tope hace que la cadena junte de más.
- **El significado con un modelo chico (*embeddings*) para unir:** agrupa por tema general («economía», «el Papa»), no por historia. Como filtro, en cambio, sí sirve (paso 5).
- **Separar internacionales de las secciones nacionales** (18/12): rompía repercusiones como la condena del Gobierno a Irán.
- **Volver a juntar por protagonistas compartidos** (18/12): «Estados Unidos» o «Milei» unen historias distintas.
- **Un juez para las notas dudosas según el significado** (19/12): saca de más (43 de 81 en una hora) y rompe casos que estaban bien.
- **Similitud aprendida** (entrenar cómo pesar cada señal): no mejora la mezcla de hoy, y los *embeddings* dependían de ella.
- **Identidad fija** (asignar cada nota a un tema una sola vez, al llegar): sin juez empeora, porque las primeras notas de una historia se pegan a otra que ya existía.
- **Que el juez reordene los grupos mezclados, o ofrecerle candidatos solo por nombre:** corta por hecho o une por protagonista.
- **Google como proveedor del juez:** el 17/12 contestaba casi siempre «503» (sección 2).

**Se da de baja la propuesta 2** (umbral más bajo para nombres poco comunes, el caso Santucho), que se había aprobado el 27/11 y nunca se aplicó. «Poco común» no se puede medir: un nombre se vuelve frecuente justo cuando es noticia. La reemplazan el juez y los nombres exclusivos.

**Cómo se mide** ✅ desde el 11/12: `evaluacion/temas/` de `informado-procesamiento` (rama `iteracion-temas`). El evaluador corre el clasificador y el agrupador a la hora de cada caso, igual que en producción, y compara con las fichas.
- **39 casos:** los errores conocidos (los asuntos del Papa, Santucho, Francia, Caballito, Redrado, el ICE como dos historias y otros) y controles elegidos al azar, para que lo que mejora un caso no rompa otro. Las notas están congeladas del 20/11 al 12/12. ⏳ Falta llegar a unos 100 casos.
- **Objetivo (Nico, 11/12):** 95 % de notas bien ubicadas, ningún asunto partido, 95 % de vigencia bien y ningún vigente oculto.
- **Una medición con modelo vale solo si llegaron todas las respuestas**, y de un solo modelo (`EDITOR_SIN_RESPALDO=1`).

| Medición (39 casos) | Notas bien | Casos bien | Partidos | Vigencia | Ocultos |
|---|---|---|---|---|---|
| Lo que corría hasta el 16/12 (cadena) | 70,6 % | 27 | 5 | 80 % | 2 |
| Solo palabras (iteración 9) | 91,1 % | 32 | 4 | 100 % | 0 |
| Juez Gemma en Cloudflare (21b) | 97,8 % | 38 | 1 | 100 % | 0 |
| Juez Qwen en Groq (24a), en producción del 17 al 18/12 | 98,5 % | 39 | 0 | 100 % | 0 |

**50 casos desde el 18/12:** los 39 de antes y 11 armados con los reportes de Nico del 18/12, dos de ellos de historias. Las notas congeladas llegan al 18/12.

| Medición (50 casos) | Notas bien | Partidos | Vigencia | Ocultos | Los 39 | Los 11 del 18/12 |
|---|---|---|---|---|---|---|
| 24a, con las fichas completas | 87,8 % | 0 | 100 % | 0 | 39 | 1 |
| **Núcleo, en producción desde el 20/12** | **95,9 %** | **0** | **100 %** | **0** | **39** | **7** |

**Control general** ✅ desde el 14/12 (`evaluacion/temas/control_general.py`). Repite un día entero de producción con las notas congeladas, sin gastar cupo, y mide cuántos temas y títulos salen y cuántas preguntas haría el juez. Ningún cambio del agrupador entra sin esta medición, además de los casos.

**El riesgo que los casos no medían** (11/12): el agrupador nuevo arma casi el doble de temas, y «Hoy» pasa de unas 49 historias a unas 156. Por eso entró junto con el tope de 12 historias de Hoy y la regla de hecho nuevo del titulador (sección 7). ✅ 17/12.

### Cuándo un tema está vigente

`PRODUCTO.md` pide que un tema valga por si sigue vigente, no por cuánto se habló de él. Es lo más difícil que se le pidió al agrupador. ✅ La ventana de 24 horas está en producción desde el 17/12, con 100 % de vigencia bien en la evaluación. ⏳ **En prueba desde el 22/12 (vuelta 004, D-080):** los temas se arman con 3 días y Hoy se ordena por vigencia, con lo que ya aconteció pesando menos; entra a producción cuando Nico mergee los dos pull requests. ⏳ Falta lo demás de esta sección: la fecha futura sin notas nuevas, las postergaciones, la fusión por el hecho y la memoria de 30 días. La fecha que sale de las fichas es inconsistente y todavía no se usa. Desde el 11/12, el titulador titula el hecho vigente de cada tema.

**Informado habla de ahora (Nico, 22/12, D-080):** de ahora mismo, de lo que pasa en un rato y del futuro. Lo que ya pasó, si importa, vuelve en forma de otra cosa. Por eso la herramienta le resta peso a los temas que ya acontecieron, en el cálculo del orden y no en la pantalla.

**Semana de calendario o 7 días móviles:** la pregunta quedó cerrada (Nico, 11/12), porque la vista de la semana sale. Desde el 22/12 (D-080), **los temas se arman con las notas de los últimos 3 días** (`ventana_temas_dias`), igual que el límite de 72 horas entre dos notas de un tema: los 7 días venían de la vista de la semana. La búsqueda y los avisos de «Antes de salir» siguen mirando 7 días. La memoria es de 30 días.

```mermaid
flowchart TD
  A[Recolector: notas y lugar en tapa] --> B[Clasificador: sección]
  B --> C[Agrupador: temas de los últimos 3 días]
  C --> D[Vigencia de cada historia]
  D --> E[hoy.historias, ordenado por vigencia]
  E --> F[Titulador: titula las 12 primeras]
  E --> G[App: muestra 5, 8 o 12]
  F --> G
  E -. las 12 visibles de la vuelta anterior .-> C
```

- **Regla de base: la vigencia (Nico, 22/12, D-080; reemplaza la de las últimas 24 horas del 11/12).** Cada historia tiene una vigencia que se calcula sin IA (`agrupador/vigencia.py` de `informado-procesamiento`):
  1. **Presencia.** De cada diario cuenta una sola nota por día, la que más pesa: 0,25 más su jerarquía (lugar en la portada o edición impresa). Publicar mucho no suma.
  2. **Antigüedad.** Cada 24 horas, la nota pesa la mitad. El peso baja de a poco: no hay corte a las 24 horas ni a la medianoche.
  3. **Acontecido.** Si al menos 3 diarios nombran una fecha que ya pasó, y ninguna fecha de hoy o futura llega a 3 diarios, la vigencia de toda la historia se multiplica por 0,5.

  Hoy se ordena por vigencia, de mayor a menor, con el puesto de desempate. **Entran las historias con alguna nota en las últimas 48 horas.** No hay premio para los hechos futuros.
- **Un hecho que ya pasó pesa la mitad** (D-080; reemplaza la regla del 11/12 «las notas de un hecho que ya pasó no cuentan en esas 24 horas»). Es el tema entero el que pesa la mitad, no sus notas: el descuento no saca a nadie de la lista, porque un tema activo puede nombrar una fecha vieja.
- **Un hecho con fecha futura sigue vigente hasta esa fecha**, aunque no tenga notas en las últimas 24 horas. Vigente no quiere decir mostrado: la vigencia lo mantiene como candidato, y entra entre los 12 temas mientras tenga relevancia en la agenda. Puede salir y volver a entrar.
- **Un tema sin hecho con fecha** (la inflación, el debate de una reforma) **vence a las 24 horas sin notas nuevas.** Desde el 22/12 (D-080), el límite de entrada a Hoy es de 48 horas sin notas nuevas.
- **Postergaciones:** la fecha del hecho la da la nota más nueva que lo menciona. Si el hecho se cae, esa nota pasa a ser el nuevo hecho del tema.
- **Fusión por el hecho:** dos temas con los mismos protagonistas y la misma fecha del hecho son uno solo. Es la regla que hoy une los temas de un mismo partido de fútbol, aplicada a todos. Cuando el hecho pasó, las notas que lo anticipaban quedan en la evolución del tema.
- **La fecha del hecho se averigua primero con reglas:** se leen las fechas como ya hacen los avisos («mañana», «el jueves», «2 de diciembre») y se aplican reglas por tipo de hecho (sesión, partido, paro). Se suma un modelo solo si la medición muestra que las reglas no alcanzan.
- **Memoria de 30 días:** un tema que deja de mostrarse se guarda con el archivo de notas, en Cloudflare. Revive cuando aparece una nota que el agrupador uniría con él, y vuelve con toda su historia. Para eso, una nota nueva se compara también contra los temas guardados. Hoy el agrupador no une dos notas publicadas con más de 72 horas de diferencia.
- **Se mide con un conjunto de prueba**, como el titulador: unos 100 temas reales con una ficha cada uno («vigente o vencido el día X»). Claude arma las fichas y Nico revisa una muestra. **Objetivo: 95 % de temas bien clasificados y ningún tema vigente oculto.** Oculto quiere decir dado por vencido, no fuera de los 12. Primer caso (Nico, 11/12): la nota de Redrado sobre la reforma de la carta orgánica del Banco Central apareció como tema nuevo, cuando tendría que haber revivido el tema de la reforma con un título nuevo y toda su evolución.

## 7. Titulador

Puede fallar de dos maneras, y las dos importan (Nico, 9/12): no llegar a tiempo o decir algo mal.

- **Tres pasos por historia:** las pistas (spaCy, en GitHub), la redacción (el modelo) y el control (en GitHub). ✅
- **La redacción** se hace en Cloudflare Workers AI con Gemma 4 26B, en unos 5 segundos por título. ✅ Desde el 15/12 con instrucciones cortas y una respuesta con solo el hecho central y el título: cada título cuesta 10,6 neuronas en lugar de 15,2, con 98 % de fichas contra 97,3 % (`informado-titulos` #7).
- **Corre en cada vuelta:** lo lanza el aviso de procesamiento. ✅ Desde el 10/12.
- **Titula el hecho vigente**, no el que originó el tema. ✅ Desde el 11/12.
- **Rehace un título solo cuando llega un hecho nuevo** (Nico, 11/12). ✅ Desde el 17/12 (`titulador/novedad.py`). Un hecho nuevo son 2 notas de 2 diarios que traen algo que no estaba en las notas con que se tituló (poco parecido, un nombre propio nuevo o un verbo de desenlace) y que cuentan lo mismo entre sí. No depende del tamaño de la historia. Hay un freno de 45 minutos por historia.
  - **Medido sobre un día (11/12):** 131 títulos por día y 4 % de títulos vencidos en pantalla, contra 647 y 0 % de la regla anterior (rehacer con cualquier cambio de notas). Se descartaron las reglas que cuentan notas (5 notas, 30 % de notas nuevas): no dicen si cambió el hecho.
  - ⏳ La regla se ajustó con la misma muestra con que se midió: falta confirmarla con otro día. La validación de fondo es el uso de Nico.
- **Tope de lo que se titula** ✅ Desde el 17/12: las 12 primeras historias de Hoy, que es lo máximo que muestra la app, además de las de la Semana (`TITULADOR_TOPE_HOY`). Cuánto muestra «Hoy» es una decisión de diseño (`DISENO.md`).
- **Evaluación:** 150 historias congeladas con una ficha cada una. Ningún cambio del titulador entra a `main` sin una evaluación que no empeore (`CLAUDE.md`). Medición vigente: **98 %** de títulos que cumplen su ficha, ningún dato inventado y 0 % de descartes. Objetivo: 90 %, ninguno y menos de 5 %.
- **El control revisa la forma, no el sentido**, y tiene tres agujeros: no revisa la primera palabra del título, compara pedazos de palabra y no palabras enteras («Ana» pasa si las notas dicen «mañana») y no distingue los nombres de las palabras comunes. ⏳ Taparlos es de nivel C, y se puede medir antes de pasarlo.
- **Si no hay título del titulador, la app muestra el titular real** que elige el agrupador, no el rótulo automático (Nico, 9/12). ⏳ Es un cambio en la app.

## 8. Búsqueda en todas las notas

⏳ Hoy la app descarga un índice de unas 5.100 notas por semana y busca solo en sus títulos. Las notas que van a «otros» (unas 3.500 por semana) no se pueden buscar.

- **El Worker busca en D1**, que tiene búsqueda de texto, en todas las notas recolectadas, incluidas las de «otros».
- **Busca en los últimos 30 días**, igual que la memoria: todo lo que encuentra puede llevar a un tema, vigente o guardado. El archivo guarda todo, sin ese límite.
- **Busca en el título y en la bajada.**
- **Una nota de un tema vigente** lleva a ese tema. **Una nota de un tema guardado** lleva al tema con su evolución y la marca «ya no está en agenda», y se le puede dar seguimiento. **Si la nota no pertenece a ningún tema**, la app le propone al usuario armar uno.
- **Los temas que arma el usuario se guardan en su celular.** La app guarda la búsqueda y las notas que el usuario sacó, y cada vez que se abre le pregunta al servicio qué notas nuevas hay. El servidor no guarda temas de usuarios y no hacen falta cuentas.
- **Si el servicio falla,** la app sigue buscando entre los temas que ya tiene descargados.

## 9. Servicio de feedback

⏳ El feedback que se acordó el 9/12 (`ESTADO.md`) necesita un servicio que lo reciba. Las alertas que se calculan con él están en la sección 5 de `CLAUDE.md`.

- **Plataforma:** Cloudflare Workers con D1, en una base aparte de la del archivo de notas. Se descartaron Supabase, que pausa los proyectos gratuitos con poca actividad, y Firebase, que obliga a sumar una librería pesada.
- **La app manda lo que juntó una vez por sesión.** Si el servicio falla, la app sigue andando.
- **Qué guarda:** una fila por sesión con todos sus eventos, así cada sesión gasta una sola escritura. Cada instalación lleva un identificador anónimo al azar, que no está atado a ninguna persona. Se guarda lo que hace el usuario (incluido lo que hace con sus temas), las banderitas y las respuestas a las preguntas de la app. Al principio también se guarda el texto de las búsquedas, y al terminar el período de base se revisa si hace falta seguir guardándolo. La app le avisa al usuario qué se guarda.
- **Abusos:** solo se aceptan envíos con formato válido y de tamaño acotado, y pocos envíos por hora por identificador y por conexión. No se guarda la IP.
- **Cómo llega a Claude, por dos caminos:**
  - Un **Worker con reloj** calcula las alertas automáticas («Roto» y las de límites) y las publica como *issues* en GitHub, igual que las alarmas de hoy. Como los repositorios son públicos, solo lleva números agregados.
  - Para analizar, la tarea programada consulta D1 con una clave de solo lectura. **Antes, Nico tiene que habilitar `api.cloudflare.com`** en claude.ai (Configuración › Capacidades): hoy la red de las sesiones de Claude bloquea esa dirección.
- **Retención:** los datos crudos se guardan 90 días y después quedan solo los resúmenes semanales. Es por ahora (Nico, 11/12).

## 10. Problemas para más adelante

No frenan nada: con lo que hay y con la definición del producto alcanza para trabajar (Nico, 9/12).

### Cómo informar cuando la nota está detrás de un muro de pago

Para Nico, el muro de pago es un límite tecnológico a superar cuando se pueda: Informado no ofrece noticias gratis, pero tiene que poder informar con lo que tenga a mano. Hay cuatro caminos para evaluar:
- **Cruzar fuentes:** si un diario cierra la nota, buscar el mismo hecho en otro que lo publique abierto.
- **Sumar fuentes abiertas:** agencias, portales oficiales y medios sin muro.
- **Acuerdos con los diarios:** acceso por API o por licencia.
- **La cuenta del propio usuario:** cuando abre una nota desde Informado, la lee en su navegador, con sus notas gratis del mes o con su suscripción. Así funciona hoy.

**Nico y Claude no están de acuerdo en un punto (8/12).** Para Nico, reiniciar la sesión, tomar el contenido antes de que el muro lo cierre o usar la versión en caché no saltan el muro: son posibilidades que deja abiertas el propio sistema de los diarios, y Informado tiene que poder aprovecharlas. Para Claude, esos métodos sirven para obtener contenido que el diario reserva a sus suscriptores, y por eso no los implementa. Mientras tanto rige la regla de `CLAUDE.md`: nada que saltee muros de pago.

## 11. Qué necesita Nico

- **Probar los temas del núcleo en la app** (desde el 20/12). Nico valida usando la app, no leyendo muestras.
- **Definir si el paro de la CGT y el de ATE del 21/12 son una historia o dos** (reportes #41 a #47).
- **Configurar la espera de los entornos del reloj** (Settings → Environments de `informado`): `reloj-60`, `reloj-30`, `reloj-20` y `reloj-10`, con «Wait timer» de 60, 30, 20 y 10 minutos. Mientras no la tengan, el reloj anda igual, pero espera ocupando una máquina de GitHub.
- **Definir la jerarquía de los temas** (prioridad 3; criterio del 15/12: lo internacional pesa menos salvo que involucre a un argentino o importe para la Argentina).
- **Hacer los merges a `main`.** Nico dio permiso el 16 y el 17/12 para que Claude mergee los cambios medidos y la documentación, pero el control de las sesiones de Claude lo bloquea, así que los hace Nico. La documentación del 17/12 entró con `informado` #30, que Nico mergeó ese día.
- **Definir cuántos temas muestra «Hoy»** en la app (sección 7).
- **Habilitar `api.cloudflare.com`** en claude.ai, cuando exista el servicio de feedback.
- **Renovar la clave `INFORMADO_AVISOS` antes del 9/3/2027.** No se renueva sola. Hay que cambiar en la revisión diaria, hoy pausada, la fecha del aviso: del 17/2 al 23/2.
- **Borrar lo que ya no se usa:** el repositorio vacío `informado-evaluacion`. `GEMINI_API_KEY` queda solo para pruebas (Google está descartado como proveedor).
- **Decidir si `informado-titulos` pasa a llamarse `informado-titulador`.**
