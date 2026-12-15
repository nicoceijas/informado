# Informado · Arquitectura

**Aprobado por Nico el 11/12/2026. Actualizado el 15/12** con lo que se hizo entre el 11 y el 15/12: los pasos 2 y 3 de la mudanza, el arreglo del riesgo país, la evaluación de los temas, las iteraciones del agrupador (hasta la 15) y lo que se midió del cupo de Workers AI, del editor y de los títulos con vueltas cada 10 minutos. Nico revisa los cambios.

Este documento describe **adónde va el sistema** y marca qué está hecho (✅) y qué falta (⏳). Para cada pieza dice qué hace, dónde corre y por qué. Hay otros documentos para lo demás:
- **Detalle técnico de lo que corre hoy** (workflows, relojes, claves, comandos): `MAPA.md`.
- **Qué se hizo y cuándo:** `BITACORA.md`.
- **Por qué se decidió algo:** `DECISIONES.md`.
- **Qué es Informado y cuándo cumple:** `PRODUCTO.md`.

## 1. El criterio central: cada cuánto se actualiza

Informarse con datos de hace 2 horas no convive con el principio de Informado. No se busca la inmediatez de una red social, pero sí actualizar tan rápido como lo permitan la tecnología y la gratuidad (Nico, 9/12). **Con este criterio se resuelve el resto de la arquitectura.**

- **Objetivo: una vuelta cada 10 minutos** (Nico, 10/12). Una nota nueva tendría que llegar a la app en unos 15 minutos.
- **La vuelta sigue siendo cada 2 horas (14/12), y casi todo ese tiempo es espera.** En 66 vueltas medidas el 9/12, la espera entre recolecciones fue de 120 minutos, la recolección de 1, el procesamiento de 1 y la publicación de medio minuto. Más del 95 % de la demora es espera, no trabajo.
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

- **El cálculo pesado sigue en GitHub:** el recolector, el clasificador, el agrupador y las pistas del titulador. El plan gratis de Cloudflare da 10 milisegundos de procesador por pedido, que no alcanzan. **La excepción es Workers AI**, que corre modelos en placas de video y redacta los títulos.
- **GitHub Actions es gratis mientras los repositorios sean públicos.** Con 144 vueltas por día, pasarlos a privados dejaría de serlo.
- **Para que siga siendo gratis se usan solo D1, KV y Workers**, que al pasar el límite diario cortan en lugar de cobrar. R2 no se usa, porque pide un medio de pago y podría facturar.
- **Cuenta de Cloudflare:** la creó Nico el 10/12.
- **El cupo de Cloudflare no se multiplica con más cuentas:** sus condiciones prohíben usar el servicio para esquivar los límites de uso. Sí se pueden repartir tareas entre servicios distintos, cada uno con su cupo.
- **Otros servicios de modelos gratis (relevados el 14/12):** **GitHub Models no es opción, porque GitHub lo retiró el 30/7/2026** (probado el 15/12: ya no responde). Groq da hoy 100 pedidos y 200.000 tokens por día y por modelo. Gemini (Google) tiene cupo gratis para sus modelos Flash, pero lo recortó mucho y pide una clave nueva. OpenRouter da 50 pedidos por día sin pagar. Cerebras ya no tiene cupo gratis. Todos cambian seguido, así que ninguna pieza puede depender de uno solo: si el modelo no responde, el agrupador sigue con las palabras.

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
| Cupo de Workers AI | 10.000 neuronas por día (día UTC: se reinicia a las 21 de Argentina). **Cada respuesta de Cloudflare informa las neuronas que gastó** (medido el 15/12 en 150 títulos): 9,09 por cada 1.000 tokens de entrada, 4,55 si esos tokens ya estaban en la caché de Cloudflare, y 27,27 por cada 1.000 de salida. Un título cuesta unas 15 neuronas, y una pregunta del editor, unas 9,6 | El titulador hizo entre 127 y 214 títulos por día del 11 al 13/12. Con vueltas cada 10 minutos y la regla de hoy serían 662 títulos por día. El editor, aun solo sobre lo visible, cada hora y en lotes, haría unas 1.700 decisiones por día: con el formato de hoy, unas 10.000 neuronas, todo el cupo | **Se titulan solo las 12 primeras historias de Hoy** y se busca una regla para rehacer los títulos que no dependa del tamaño de la historia (sección 7). **El editor no entra con el formato de hoy:** con un pedido más corto (sección 6) bajaría a unas 3.000 o 4.000. ⏳ El 14/12 la vuelta del titulador de las 10:57 falló con el error de cupo agotado, pero la de las 12 ya tituló con Gemma, y siguió titulando el resto del día. Eso no coincide con un cupo que se reinicia recién a las 21: hay que ver en el panel, con 7 días a la vista, cómo cuenta Cloudflare el día. Un día normal sin experimentos gasta unas 3.000 neuronas, casi todo en títulos (panel, 14 y 15/12) |

**Alertas de límites (Nico, 11/12):** Nico recibe una alerta cuando se usa el 80 % de un límite diario y otra si se pasa. Si se pasa, el servicio deja de responder hasta el día siguiente, pero no cobra nada.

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
| **Agrupador** | Arma los temas, las historias y los avisos de «Antes de salir» y «Lo que viene» | `informado-procesamiento` | ✅ Desde el 4/12 |
| **Titulador** | Le pone título a cada historia visible | `informado-titulos` | ✅ Desde el 4/12 |
| **Servicios** | El tiempo, las alertas del SMN, el dólar, el riesgo país y la inflación | `informado-servicios` | ✅ Desde el 4/12 |
| **Informado** | Solo la app: lo que se muestra, el diseño y la experiencia de uso | `informado` | ✅ La app. Desde el 11/12 ya no recolecta. ⏳ Todavía tiene el reloj de la recolección, la configuración, los respaldos de servicios y el código viejo del recolector (pasos 1 y 5) |

- **La app se queda en `informado`**, porque la dirección de Pages sale del nombre del repositorio. Las que se mudan son las otras piezas.
- **Dos carriles.** Las noticias van por el carril grande. Los servicios, por el chico, cada uno a su ritmo: el tiempo y las alertas cada 10 minutos, el dólar cada 30 minutos en horario de mercado, el riesgo país una vez por día y la inflación el día que publica el INDEC. Los dos carriles comparten una regla: lo que se publica se revisa antes, nunca vuelve atrás y, si algo falla, queda lo último bueno.
- **Trazabilidad.** Cada vuelta queda registrada: cuándo se recolectó, cuándo se procesó, cuánto tardó y qué parte de lo recolectado llega a verse. Las alarmas se abren y se cierran solas como *issues* de GitHub, y Nico ve el panel «Estado de Informado» en modo Nico.
- **Mapa técnico.** El detalle de lo que corre hoy está en `MAPA.md`, en el repositorio `informado` desde el 11/12. `CLAUDE.md` quedó solo con las reglas.

## 4. Cómo viaja la información

### Hoy

1. El reloj de `informado`, que es de GitHub, lanza «Recolectar» de `informado-recolector` cada 2 horas. Recolecta, guarda las notas en git y avisa a procesamiento.
2. «Procesar» corre el clasificador y después el agrupador, publica los temas y avisa a la app y al titulador.
3. El titulador titula lo que cambió y avisa a la app.
4. «Publicar» revisa lo que llega y publica la app en Pages.

Las piezas se avisan con la clave `INFORMADO_AVISOS`. Si un aviso falla, cada pieza revisa sola cada 30 minutos.

### Destino

1. **El reloj de Cloudflare** lanza «Recolectar» cada 10 minutos.
2. **El recolector** escribe en D1 solo las notas nuevas y lo que cambió de las anteriores, y avisa.
3. **El clasificador y el agrupador** toman de D1 solo lo nuevo, lo suman a su copia de trabajo y escriben en D1 lo que cambió: los temas, las historias, los avisos y a qué tema pertenece cada nota. El agrupador arma los temas por palabras en cada vuelta y aplica las decisiones guardadas del editor.
4. **El editor** (propuesto, sección 6) corre aparte, cada algunas horas: revisa en lotes los casos dudosos de las historias que se ven y deja sus decisiones guardadas. No frena la vuelta de 10 minutos: una nota nueva aparece enseguida, y la corrección del editor llega en su próxima corrida.
5. **El titulador** titula solo las historias que se ven y rehace un título cuando su historia cambió lo suficiente (sección 7).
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

**Por qué hoy falla** ⏳. El agrupador une las notas en cadena: si A se parece a B y B a C, las tres van juntas (umbral de 0,30 de palabras compartidas). Para que las cadenas no crezcan sin fin, parte cualquier grupo de más de 35 notas. Por eso falla para los dos lados:
- **Une de más.** Un tema de León XIV juntó cuatro asuntos del Papa, más dos notas del Nobel de la Paz que entraron por una nota sin bajada que nombraba a los dos (propuesta F del `ESTADO.md` del repositorio).
- **Parte de menos.** La historia de Santucho pasó de 35 notas y se partió.

**Un asunto es la historia con su desarrollo** (Nico, 11 y 13/12): la previa y el resultado (los árbitros de la final van con el partido), el hecho y sus repercusiones (la declaración de Redrado va con la reforma del BCRA) y los episodios de un mismo conflicto. No son la misma historia un mismo protagonista en hechos distintos ni el mismo hecho en otro país (la recesión de Francia y la argentina).

**Cómo se arma un tema** ⏳ Está en iteración en la rama `iteracion-temas` de `informado-procesamiento`. El detalle de cada iteración está en `evaluacion/temas/ITERACIONES.md`.
1. **Con palabras.** Una nota entra a un grupo si se parece al grupo en conjunto (unión por promedio), y ya no por parecerse a una sola nota en cadena. No hay tope de notas. La similitud se calcula también con el texto sin nombres propios, para que un protagonista no junte asuntos distintos. Una segunda pasada une los pedazos de un mismo asunto si comparten nombres **y** de qué hablan. Las notas que el clasificador manda a «otros» (columnas, notas de contexto) pueden sumarse a un tema, aunque no lo forman solas.
2. **El editor, en los casos dudosos.** Un modelo de lenguaje, el mismo Gemma 4 del titulador, responde «¿estas notas son parte de la misma historia?» antes de unir dos grupos parecidos. También saca una nota internacional que haya quedado dentro de un grupo nacional. Las instrucciones (versión 4) le avisan que un grupo puede traer una nota suelta que no corresponde y le muestran las notas más representativas de cada grupo. Cada respuesta se guarda, así una pregunta se hace una sola vez, y hay un tope de preguntas. **Es un cambio de tecnología y todavía no está decidido.** Lo que se midió del costo (14 y 15/12):
   - En cada vuelta, sobre todos los temas: entre 4.000 y 6.000 preguntas por día, entre 7 y 11 veces el cupo.
   - Solo sobre lo que se ve, cada hora y en lotes de 10 pares por pedido: unas 1.700 decisiones y 192 pedidos por día. Con el formato de hoy serían unas 10.000 neuronas, todo el cupo.
   - **Lo que más pesa en cada pregunta** (medido el 15/12, unos 900 tokens de entrada y 52 de salida): de las 9,6 neuronas, las instrucciones con los ejemplos se llevan el 39 %, las bajadas de las notas el 26 %, los títulos el 18 % y la respuesta con su motivo el 15 %. Un pedido más corto, con solo dos o tres títulos por grupo, sin bajadas, con las instrucciones una vez por lote y una respuesta de una letra, costaría unas 2 neuronas por decisión en lugar de 9,6. ⏳ Hay que medir en los casos si decide igual de bien.
   - ⏳ También se puede bajar la cantidad: correrlo cada 3 o 4 horas, guardar las respuestas por la nota más vieja de cada grupo («ancla») y consultar menos vecinos. Se mide con el control general, que no gasta cupo.

**Lo que se probó y se descartó:**
- **Ajustar parámetros:** no alcanza. Sacar el tope hace que la cadena junte de más.
- **El significado con un modelo chico (*embeddings*):** empeora. Agrupa por tema general («economía», «el Papa»), no por historia.
- **Que el editor reordene los grupos mezclados:** empeora. Corta por hecho, no por historia.
- **Preguntarle al editor por «el mismo asunto»:** el modelo lo entiende como «el mismo hecho» y separa de más. Con «la misma historia» y los ejemplos de `PRODUCTO.md`, decide como Nico.

**Se da de baja la propuesta 2** (umbral más bajo para nombres poco comunes, el caso Santucho), que se había aprobado el 27/11 y nunca se aplicó. «Poco común» no se puede medir: contra el castellano en general, «Milei» sale tan raro como «Santucho» (2,11 contra 2,03 en `wordfreq`, una lista anterior a Milei), y contra nuestras notas, un nombre se vuelve frecuente justo cuando es noticia. La reemplazan los dos pasos de arriba.

**Cómo se mide** ✅ desde el 11/12: `evaluacion/temas/` de `informado-procesamiento`. El evaluador corre el clasificador y el agrupador a la hora de cada caso, igual que en producción, y compara con las fichas.
- **38 casos:** 11 errores conocidos (los asuntos del Papa, Santucho, Francia, Caballito, Redrado y otros), 26 controles elegidos al azar que hoy salen bien, para que lo que mejora un caso no rompa otro, y el caso de las jubilaciones. Las fichas las arma Claude. ⏳ Falta que Nico revise una muestra, y llegar a unos 100 casos.
- **Las notas de la evaluación están congeladas** (del 20/11 al 12/12), porque el recolector borra las viejas.
- **Objetivo (Nico, 11/12):** 95 % de notas bien ubicadas, ningún asunto partido, 95 % de vigencia bien y ningún vigente oculto.

| Medición (38 casos) | Notas bien | Casos bien | Partidos | Vigencia | Ocultos |
|---|---|---|---|---|---|
| Lo que corre hoy | 70,6 % | 27 | 5 | 80 % | 2 |
| Mejor solo con palabras (iteración 9) | 92,5 % | 33 | 4 | 100 % | 0 |
| Editor v3 con todas las respuestas (14a, 14/12) | 92,8 % | 34 | 4 | 100 % | 0 |
| **Editor v4 con todas las respuestas (14b, 15/12)** | **94,7 %** | 34 | 4 | 100 % | 0 |

La iteración 13 había dado 35 casos bien, pero en parte por suerte: el editor no había llegado a preguntar por el ICE. Quedan Santucho (3 pedazos), Central-Gimnasia (2), Redrado (3) y el ICE (2). El ICE depende de una ficha que Nico tiene que confirmar (sección 11). **La causa principal de lo que falta:** las palabras arman grupos mezclados («dura crítica», «conducción», «dictadura»), y el modelo rechaza la unión por la nota ajena.

**Control general** ✅ desde el 14/12 (`evaluacion/temas/control_general.py`). Repite un día entero de producción con las notas congeladas, sin gastar cupo, y mide cuántos temas y títulos salen y cuántas preguntas haría el editor. Ningún cambio del agrupador entra sin esta medición, además de los casos.

**El riesgo que los casos no medían, medido** (11/12). El agrupador nuevo arma casi el doble de temas (798 contra 423). Eso es bueno, porque entran notas que antes quedaban afuera. Pero «Hoy» pasa de unas 49 historias a unas 156, y como el titulador titula todo lo visible, haría 1.167 títulos por día contra 258 de `main`. Con el tope de 12 historias de Hoy y una regla que no rehaga el título con cada nota nueva bajan a entre 150 y 300 (sección 7). **El agrupador nuevo no pasa a producción sin ese cambio del titulador.**

### Cuándo un tema está vigente

`PRODUCTO.md` pide que un tema valga por si sigue vigente, no por cuánto se habló de él. Es lo más difícil que se le pidió al agrupador. ⏳ En producción no hay nada de esto todavía. En la rama de iteración ya funciona la ventana de 24 horas, con 100 % de vigencia bien en la evaluación. Desde el 11/12, el titulador titula el hecho vigente de cada tema.

**Semana de calendario o 7 días móviles:** la pregunta quedó cerrada (Nico, 11/12), porque la vista de la semana sale. Los temas se miden con la ventana de 24 horas que avanza, y la memoria es de 30 días.

- **Regla de base (idea de Nico, 11/12):** un tema se mide con sus notas de las **últimas 24 horas**, como si fuera nuevo. La ventana se va corriendo y no se reinicia a la medianoche. El agrupador ya hace algo parecido con el día de calendario (`puntaje_hoy`).
- **Las notas de un hecho que ya pasó no cuentan** en esas 24 horas. La previa de un partido que ya se jugó no sostiene el tema.
- **Un hecho con fecha futura sigue vigente hasta esa fecha**, aunque no tenga notas en las últimas 24 horas. Vigente no quiere decir mostrado: la vigencia lo mantiene como candidato, y entra entre los 12 temas mientras tenga relevancia en la agenda. Puede salir y volver a entrar.
- **Un tema sin hecho con fecha** (la inflación, el debate de una reforma) **vence a las 24 horas sin notas nuevas.**
- **Postergaciones:** la fecha del hecho la da la nota más nueva que lo menciona. Si el hecho se cae, esa nota pasa a ser el nuevo hecho del tema.
- **Fusión por el hecho:** dos temas con los mismos protagonistas y la misma fecha del hecho son uno solo. Es la regla que hoy une los temas de un mismo partido de fútbol, aplicada a todos. Cuando el hecho pasó, las notas que lo anticipaban quedan en la evolución del tema.
- **La fecha del hecho se averigua primero con reglas:** se leen las fechas como ya hacen los avisos («mañana», «el jueves», «2 de diciembre») y se aplican reglas por tipo de hecho (sesión, partido, paro). Se suma un modelo solo si la medición muestra que las reglas no alcanzan.
- **Memoria de 30 días:** un tema que deja de mostrarse se guarda con el archivo de notas, en Cloudflare. Revive cuando aparece una nota que el agrupador uniría con él, y vuelve con toda su historia. Para eso, una nota nueva se compara también contra los temas guardados. Hoy el agrupador no une dos notas publicadas con más de 72 horas de diferencia.
- **Se mide con un conjunto de prueba**, como el titulador: unos 100 temas reales con una ficha cada uno («vigente o vencido el día X»). Claude arma las fichas y Nico revisa una muestra. **Objetivo: 95 % de temas bien clasificados y ningún tema vigente oculto.** Oculto quiere decir dado por vencido, no fuera de los 12. Primer caso (Nico, 11/12): la nota de Redrado sobre la reforma de la carta orgánica del Banco Central apareció como tema nuevo, cuando tendría que haber revivido el tema de la reforma con un título nuevo y toda su evolución.

## 7. Titulador

Puede fallar de dos maneras, y las dos importan (Nico, 9/12): no llegar a tiempo o decir algo mal.

- **Tres pasos por historia:** las pistas (spaCy, en GitHub), la redacción (el modelo) y el control (en GitHub). ✅
- **La redacción** se hace en Cloudflare Workers AI con Gemma 4 26B, en unos 5 segundos por título. Si hace falta, Qwen 3.5 4B corre de respaldo en la máquina de GitHub. ✅ Desde el 10/12.
- **Corre en cada vuelta:** lo lanza el aviso de procesamiento. ✅ Desde el 10/12.
- **Titula el hecho vigente**, no el que originó el tema. ✅ Desde el 11/12.
- **Rehace un título solo cuando cambia el hecho vigente** (Nico, 11/12). ⏳ Hoy lo rehace con cada nota nueva de la historia. Medido el 15/12 con vueltas cada 10 minutos (12 historias de Hoy, el agrupador nuevo, un día entero):

  | Cuándo se rehace un título | Títulos por día |
  |---|---|
  | Con cualquier cambio de notas (la regla de hoy) | 662 |
  | Si cambia la nota representativa del tema | 284 |
  | Con 5 notas nuevas | 173 |
  | Con un 30 % de notas nuevas | 149 |

  **Ninguna sirve todavía** (Nico, 15/12). Contar notas no dice si cambió el hecho: «5 notas» es poco para una historia grande y mucho para una chica, y el 30 % hace que las historias grandes, que son las que más evolucionan, casi nunca cambien de título. ⏳ Falta una medida de cuántos títulos vencidos quedan en pantalla, con fichas («a esta hora, este título ya estaba vencido»), para comparar reglas que no dependan del tamaño: por ejemplo, mirar si las notas de las últimas horas cuentan algo distinto del título. La investigación está en `claude/investigacion-agrupador-resultados.md` del proyecto.
- **Evaluación:** 150 historias congeladas con una ficha cada una. Ningún cambio del titulador entra a `main` sin una evaluación que no empeore (`CLAUDE.md`). Medición vigente: **98 %** de títulos que cumplen su ficha, ningún dato inventado y 0 % de descartes. Objetivo: 90 %, ninguno y menos de 5 %.
- **El control revisa la forma, no el sentido**, y tiene tres agujeros: no revisa la primera palabra del título, compara pedazos de palabra y no palabras enteras («Ana» pasa si las notas dicen «mañana») y no distingue los nombres de las palabras comunes. ⏳ Taparlos es de nivel C, y se puede medir antes de pasarlo.
- **Si no hay título del titulador, la app muestra el titular real** que elige el agrupador, no el rótulo automático (Nico, 9/12). ⏳ Es un cambio en la app.
- **Tope de lo que se titula** ⏳ Con el agrupador nuevo, «Hoy» puede pasar de unas 49 historias a unas 156 (sección 6). Se propone que el titulador titule solo las 12 primeras historias de Hoy, que es lo máximo que muestra la app (20 minutos equivalen a 12 temas), además de las de la semana. Cuánto muestra «Hoy» es una decisión de diseño (`DISENO.md`).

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

- **Hacer los merges de los pasos que faltan de la mudanza** (sección 4) a medida que Claude los proponga. Los pull requests de los pasos 2 y 3, `MAPA.md` y la evaluación de los temas ya entraron (11 y 12/12).
- **Decidir si el editor del agrupador pasa a producción** (sección 6). Ya están los números: tal como está, no entra en el cupo gratis. Hay que elegir entre bajar su demanda (correrlo cada 3 o 4 horas) o sumar otro servicio gratis para él.
- **Aprobar el tope de lo que se titula** (las 12 primeras historias de Hoy, sección 7) y **revisar una muestra de las fichas de títulos vencidos** cuando estén, para elegir la regla que rehace los títulos.
- **Mirar en el panel de Cloudflare qué gastó el cupo del 14/12:** los experimentos y los títulos explican unas 4.900 de las 10.000 neuronas.
- **Revisar una muestra de las fichas de la evaluación de los temas** (`evaluacion/temas/casos.json`), y decir si la granularidad es la correcta. Por ejemplo: ¿la demanda contra el ICE en Nueva York y las huelgas de hambre en sus centros son la misma historia?
- **Definir cuántos temas muestra «Hoy»** en la app, para ponerle un tope al titulador (sección 7).
- **Habilitar `api.cloudflare.com`** en claude.ai, cuando exista el servicio de feedback.
- **Renovar la clave `INFORMADO_AVISOS` antes del 9/3/2027.** No se renueva sola. Hay que cambiar en la revisión diaria, hoy pausada, la fecha del aviso: del 17/2 al 23/2.
- **Borrar lo que ya no se usa:** el repositorio vacío `informado-evaluacion` y el secreto `GEMINI_API_KEY` de `informado-titulos`. Antes, Claude confirma que ningún workflow lo usa: el de prueba todavía lo nombra.
- **Decidir si `informado-titulos` pasa a llamarse `informado-titulador`.**
- **Hacer los merges a `main`.** El control de seguridad de las sesiones de Claude no se los deja hacer a Claude.
- **Hecho el 13/12:** cargar en `informado-procesamiento` los secretos de Cloudflare, para los experimentos del editor.
