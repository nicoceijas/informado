# Informado · Producto

**Aprobado por Nico el 9/12/2026.**
Este documento es la misión de Informado: qué es, para quién y cuándo cumple. Cambia poco. Cuando cambia, el cambio queda anotado en `DECISIONES.md`.

**Documentos relacionados:**
- `ESTADO.md`: cómo está hoy la app (funciones, qué anda, qué falta).
- `HIPOTESIS.md`: ideas que el uso tiene que validar.
- `NUEVAS-FUNCIONES.md`: propuestas de funciones para más adelante.
- `DISENO.md`: lo que se resuelve en el diseño.
- `CLAUDE.md` del repositorio `informado`: reglas de trabajo, autonomía de Claude y alertas.

## El núcleo: agrupar y titular (Nico, 18/12)

**Lo más valioso del proyecto no es la app, sino la tecnología que tiene detrás.** Consume notas de muchos medios distintos, las agrupa con sentido (cada grupo es una historia) y les pone un título. Informado es una forma de mostrar ese trabajo al usuario de manera útil y entretenida: una especie de clipping para informarse más rápido.

- **La misma tecnología puede servir para otra cosa.** Por ejemplo, otros medios, otras prioridades o un feed diario sobre los intereses de cada usuario. Por eso el agrupamiento y la titulación se diseñan sin atarlos a Informado.
- **Es lo que hoy anda mal, y resolverlo tiene prioridad máxima.** Va antes que cualquier función de la app.
- **Cómo se construye:** sin un sistema de inteligencia artificial que haga todo por su cuenta como primer reflejo, y con alternativas gratuitas hasta encontrar un modelo que tenga sentido. El modelo de negocio se define mucho más adelante.

## Qué es

**Informado es un resumen diario para quien quiere informarse y tiene poco tiempo.** El usuario elige cuánto tiempo tiene, recorre una serie de slides y sale sabiendo lo que pasa ahora y lo que va a pasar pronto.

**Estar informado, para Informado, es saber de qué se está hablando:** estar en la conversación diaria de la agenda publicada. El camino para lograrlo es un agregador de notas de diarios con un criterio más o menos editorial. Lo que queda arriba (la jerarquía y todo lo que se hace para definirla) depende del espacio que los medios le dan a cada tema. Qué diarios se usan y qué se guarda de cada nota son definiciones revisables (`ARQUITECTURA.md`).

## Principios

1. **Informar en poco tiempo, a como dé lugar.** Es la misión de Informado. Todo lo demás se mide contra esto.
2. **Las definiciones de experiencia de usuario pesan muchísimo.** Muchas cuestiones se terminan de resolver en el diseño: si cabe toda la información, si algo tiene sentido en el uso real de la app, cómo se ofrece cada función. Una definición de producto que no funciona en la experiencia de uso se revisa (`DISENO.md`).

## Para quién

- **Público general del AMBA.** Los diarios son nacionales, pero lo que afecta al usuario (el tiempo, el tránsito, los paros, los servicios) se mide en el AMBA.
- **Cómo se usa:** es una app web que se instala en el celular, **Android o iPhone**. **Tiene que funcionar en cualquier navegador.** Nada puede depender de las funciones exclusivas de uno solo.

## Las dos necesidades que resuelve

Las dos pesan casi lo mismo.

1. **Sentirme informado en el tiempo que tengo.** Llegar a un lugar y entender de qué habla la gente, sin que se me haya pasado ningún tema importante.
2. **Adelantarme a lo que me va a afectar.** Enterarme antes de lo que cambia mi día o los próximos días. Entran cuatro tipos de hechos:
   - **tránsito y transporte:** cortes, marchas, paros de colectivos, trenes, subte y vuelos;
   - **medidas de fuerza en general:** paros bancarios, docentes, de salud y de la administración pública;
   - **feriados y días no laborables:** puentes y cambios de horario de los servicios;
   - **servicios y bolsillo:** cortes de luz o agua, aumentos y tarifas, vencimientos y trámites.

## Horizonte de tiempo

Lo primero que entrega la app es lo que pasa **ahora**. Después, lo que va a pasar, en este orden:

1. en un rato,
2. mañana,
3. durante la semana.

*Esto reemplaza la idea original de los tres tiempos (semana pasada, hoy y semana que viene), que fue cambiando con el uso.*

## Vigencia: qué se muestra y qué no

Un tema no vale por cuánto se habló de él, sino por si **sigue vigente**.

- **El recorrido de slides habla siempre del presente o del futuro.** Lo que ya pasó entra solo si es parte de algo que tiene valor para el presente o el futuro del usuario.
- **Las notas que anticipan un hecho vencen cuando el hecho ocurre.** Por ejemplo, quiénes van a arbitrar las semifinales o el poroteo antes de una sesión en Diputados. Una nota vencida **se funde en el tema del resultado**: la de los árbitros pasa al tema del partido, la del poroteo al de la votación. Si no hay tema del resultado, **deja de mostrarse**.
- **Que un hecho se caiga también es un hecho.** Si la sesión se levanta o el partido se posterga, la nota que lo cuenta sigue el desarrollo natural del tema.
- **No hay una vista del pasado.** En lugar de la vista de la semana, se muestra **la evolución de cada tema vigente**. Lo pasado de un tema que ya no está vigente deja de verse.
- **Memoria: 30 días.** Un tema que deja de mostrarse queda guardado, sin verse, durante 30 días desde su última nota. Si en ese tiempo aparece una nota nueva conectada con él, el tema revive con toda su historia. El plazo se puede cambiar más adelante.

## Dos niveles

- **La entrada.** Es lo que la app ofrece primero y es igual para todos los usuarios: el resumen según el tiempo que eligió cada uno.
- **A fondo.** El usuario que quiere informarse más lo elige. Es una decisión personal y nunca la primera opción que muestra la app.

## Cuándo «Informado cumple»

1. **Me siento informado.** Abro la app, elijo el tiempo que tengo, recorro los slides y, al llegar a un lugar, entiendo de qué habla la gente. No se me pasó ningún tema importante.
2. **Me adelanto.** Antes de salir sé qué cortes, paros, feriados o problemas de servicios me van a afectar en un rato, mañana o en la semana. Lo más cercano y lo que más afecta aparece primero.

**Cómo se sabe.** Los dos criterios se miden preguntándoles a los usuarios, desde la app, si se sintieron al día y si algo de lo que vieron los afecta. Claude analiza las respuestas y el resto del feedback, y Nico se entera solo cuando hay algo para decidir. Cómo funciona eso está en `ESTADO.md` y en `CLAUDE.md`.
