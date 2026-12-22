# Informado · Decisiones

Qué se decidió y **por qué**. La bitácora (`BITACORA.md`) dice qué se hizo, dónde y cómo se deshace. Este documento guarda la pregunta, las alternativas, incluso las descartadas, y el criterio, para poder revisar una decisión cuando cambia algo.

- **Quién la escribe:** Claude, cuando Nico decide algo, en Claude Code, en un chat del proyecto o en una tarea programada. Una decisión tomada en un chat se trae en una línea para anotarla acá.
- **Cuándo se lee:** al decidir algo nuevo o al revisar un criterio. Se busca por número o con `grep`; no hace falta leerlo entero.
- **Una decisión no se borra:** si cambia, la vieja pasa a «reemplazada por D-NNN» y se escribe una nueva.
- **Lo más nuevo, arriba.** D-001 a D-049 vienen de la tabla «Decisiones tomadas» de `ESTADO.md` (24/11 al 7/12), con su texto original. Las decisiones del 9 al 18/12 están en las entradas de `BITACORA.md`.

## Formato de una entrada nueva

```
### D-NNN · fecha · título corto
**Pregunta:** qué había que decidir.
**Opciones:** las que se consideraron, incluidas las descartadas.
**Criterio:** por qué ganó la elegida.
**Decisión:** qué se decidió, con las palabras de Nico cuando las hay.
**Estado:** vigente · reemplazada por D-NNN · en prueba.
**Relacionado:** vuelta, entrada de la bitácora o pull request.
```

## Decisiones

### D-080 · 22/12/2026 · Informado habla de ahora: temas de 3 días y lo que ya aconteció pesa menos
**Pregunta:** cómo se ordena Hoy. Hasta ahora, por cantidad de notas del día de calendario: mide volumen, no vigencia. El 21/12 a las 23:11 la despedida de Tevez, que ya había pasado, estaba 2.ª, y el Presupuesto, que se votaba al día siguiente, 20.ª; a medianoche la cuenta vuelve a cero (el 22/12 a las 00:12, Hoy tenía 4 temas).
**Opciones:** dejar el orden por volumen; ordenar por vigencia con la ventana de 7 días; ordenar por vigencia y armar los temas con 3 días; lo mismo con 4 días (Nico, en el chat: casi igual que 3).
**Criterio:** Informado habla de ahora mismo, de lo que pasa en un rato y del futuro; lo que ya pasó, si importa, vuelve en forma de otra cosa. Por eso la herramienta le resta peso a lo que ya aconteció, en el cálculo del orden y no en la pantalla. Los 7 días venían de la vista de la semana, que ya se decidió sacar (11/12), y chocaban con otra regla: el agrupador no une notas con más de 72 horas de diferencia. Con 3 días, los dos números son el mismo. En las pruebas de Nico (sin IA, cinco momentos), las notas de tapa que quedan entre los 12 primeros temas pasan de 60 a 92 de 193.
**Decisión:** (chat del Proyecto, 22/12, Nico)
- **Los temas se arman con los últimos 3 días**, no con 7. La búsqueda y los avisos de «Antes de salir» siguen mirando 7 días.
- **Lo que ya aconteció pesa menos (la vigencia):** de cada diario cuenta una nota por día, la que más pesa (0,25 + jerarquía); cada 24 horas una nota pesa la mitad; si al menos 3 diarios nombran una fecha que ya pasó y ninguna fecha de hoy o futura llega a 3, la historia pesa la mitad. Hoy se ordena por vigencia y entran las historias con alguna nota en las últimas 48 horas. Sin premio para los hechos futuros.
- **Esta vuelta va antes que la de diseño.** Cambia el orden de D-063: primero la vuelta 004, después se cierra la de diseño.
- Reemplaza dos reglas de vigencia del 11/12 (`ARQUITECTURA.md`, sección 6): medir con las últimas 24 horas (ahora el peso baja de a poco) y no contar las notas de un hecho que ya pasó (ahora el tema entero pesa la mitad). Las demás siguen pendientes.
**Estado:** en prueba.
**Relacionado:** vuelta 004 (`vueltas/004-informado-habla-de-ahora.md`), D-063.

### D-079 · 22/12/2026 · Sin antetítulo
**Pregunta:** si el slide del tema lleva arriba del título una línea fija con el hecho central (pedido de Nico del 2/12).
**Opciones:** el hecho central, el rótulo automático del tema o ninguna línea.
**Criterio:** en los 36 slides revisados, el hecho central decía lo mismo que el título (`vueltas/001-diseno-casos.md`).
**Decisión:** «Sí. Descartalo» (Nico). El slide queda como está: arriba del título van la sección y, si corresponde, el sello «Hecho nuevo» (D-065). El titulador sigue publicando el hecho central.
**Estado:** vigente. Con esta quedan decididos los cuatro puntos de la vuelta 001: H (D-077), antetítulo, «Fusionar temas» (D-076) y O (D-078).
**Relacionado:** vuelta 001, D-053, D-065.

### D-078 · 22/12/2026 · Los temas armados con epígrafes de fotos pasan a «Temas sin hecho»
**Pregunta:** si los temas armados con epígrafes de fotos, como los de Olé (punto O), se resuelven en la vuelta de diseño.
**Opciones:** mostrarlos como hoy, saltearlos en el recorrido o tratarlos en el agrupador.
**Criterio:** el problema es del agrupador, y en los 36 slides revisados no apareció ninguno.
**Decisión:** «Lo de temas sin hechos por Olé me parece bien» (Nico). Salen de diseño y se deciden con «Temas sin hecho» (`PENDIENTES.md`).
**Estado:** vigente.
**Relacionado:** vuelta 001, propuesta O de `ESTADO-LEGACY.md`.

### D-077 · 22/12/2026 · «Lo último» saltea las notas de servicio del tiempo
**Pregunta:** qué va debajo del título del slide cuando lo más nuevo es una nota como «El tiempo en el AMBA para este martes 22 de diciembre» (punto H).
**Opciones:** las cuatro medidas en `vueltas/001-diseno-casos.md`.
**Criterio:** es la única que dejó en 0 los slides mal (de 3 en 36). Buscar otra nota del tema trae notas del clima de otro lugar o que el agrupador mezcló.
**Decisión:** «Hagamos lo del tiempo. Sí» (Nico). Se saltean los hechos cuyo título empieza con «El tiempo en…» o «Clima en…». Si ese día no queda otro, el slide va sin «Lo último». Vale para los estilos A y B, que comparten la regla.
- **Costo conocido:** la app mira el título del hecho, que puede agrupar varias notas. El 22/12, el tema del temporal queda sin «Lo último», aunque ese hecho también tenía «Temporal con granizo y destrozos en el centro del país: evacuados, cortes de luz y daños». Mostrar otra nota del mismo hecho arregla ese caso, pero en 2 de los 5 casos revisados trae una de otro lugar o de otro asunto.
- **Sin resolver:** las 4 notas flojas de los 36 slides (crónicas de color y un adelanto sin dato) siguen igual.
**Estado:** vigente. Nico la revisa usando la app.
**Relacionado:** vuelta 001, D-065.

### D-076 · 22/12/2026 · Afuera «Fusionar temas»
**Pregunta:** qué queda de «Unir con otro tema», el botón del G3 que juntaba dos temas en el celular del usuario (punto de la vuelta 001).
**Opciones:** sacarlo y dejar solo la banderita, dejarlo solo en modo Nico o llevarlo al Póster para todos.
**Decisión:** «Fusionar temas se va» (Nico). No pasa al Póster y sale también del G3. Queda el motivo «Debería unirse con otro tema» de la banderita, que avisa del error en lugar de taparlo en un solo celular.
- **Efecto:** las fusiones que alguien haya guardado dejan de aplicarse, y esos temas se ven separados. En el Póster se aplicaban sin que se pudieran deshacer desde ahí.
**Estado:** vigente.
**Relacionado:** vuelta 001, D-053.

### D-075 · 22/12/2026 · Afuera «Lo que casi nadie contó»
**Pregunta:** qué hacer con el bloque de «Todos los temas de hoy» que listaba hasta 6 temas publicados por solo 2 diarios.
**Opciones:** solo eliminarlo. Nico no pidió alternativas.
**Criterio:** es la inversa de los 12 temas de hoy, y eso no informa. Informado muestra de qué se está hablando (`PRODUCTO.md`, «Qué es»).
**Decisión:** «Quiero eliminar por completo, no tiene sentido, no se usa, no sirve, no informa todo el segmento que habla de lo que nadie habló» (Nico). Sale en los estilos A y B, con el código y el CSS que solo usaba ese bloque. Los temas con pocos diarios se siguen encontrando con «Buscar».
- **No entra:** «Lo que quedó afuera», del G3. Es otra lista (los temas que siguen a los 12 de la semana) y ya estaba decidido que sale con el G3.
- **Lo que sigue:** Nico quiere que esta sea la última vuelta de diseño antes de volver a arquitectura y a otros segmentos.
**Estado:** vigente.
**Relacionado:** vuelta 003. Cambia lo decidido el 18/12, cuando el bloque pasó de los slides al panel (`BITACORA.md`).

### D-074 · 22/12/2026 · `PRODUCTO.md` ya no pide mostrar la evolución de cada tema
**Pregunta:** qué hacer con el choque entre D-064 (afuera la semana del tema y «Cómo siguió») y `PRODUCTO.md`, «Vigencia», que decía «en lugar de la vista de la semana, se muestra la evolución de cada tema vigente».
**Opciones:** cambiar `PRODUCTO.md` o traer de vuelta la evolución del tema de otra forma.
**Decisión:** «sacar» (Nico). Se borró de «Vigencia» la frase de la evolución. Lo demás de la sección sigue igual: «No hay una vista del pasado. Lo pasado de un tema que ya no está vigente deja de verse».
**Estado:** vigente.
**Relacionado:** D-064, D-073, `PRODUCTO.md`.

### D-073 · 22/12/2026 · Lo diseñado en las vueltas 001 y 002 pasa a la app de todos, sin la etapa de prueba
**Pregunta:** cómo entra a la app lo decidido en las vueltas 001 (D-064 a D-068) y 002 (D-070 a D-072).
**Opciones:** como opción a prueba solo para Nico, hasta que lo use y lo apruebe (D-057), o directo para todos.
**Criterio:** Nico quiere evaluar el diseño usándolo como lo va a ver cualquiera, desde la próxima vez que abra la app.
**Decisión:** «Quiero que todo lo que se trabajó con diseño hasta ahora sea subido a la aplicación pública. Así tiene que verse por ahora y quiero poder, desde la próxima vez que la use, usar este diseño para saber cómo me siento y qué le mejoraría. Nada de prueba solo para mí» (Nico, 22/12). Aprobó también cambiar el manifiesto y los íconos para todos. Es una excepción a D-057 para estas dos vueltas: la regla sigue para lo que venga.
- **Entra:** el slide del tema E1 con el sello «Hecho nuevo» (D-065), la cifra a sangre cuando el título tiene una cifra con unidad (D-067 y D-068), «Leer más» L2 sin la semana ni «Cómo siguió», con la barra de abajo y «Reportar» en dos pasos (D-064 y D-066), el símbolo en la barra de los slides y en los íconos (D-070), «informado» en minúsculas en la apertura y los paneles (D-071) y la entrada en la que la «i» viaja a la palabra (D-072).
- **No entra:** las fotos en duotono (D-069), porque el banco de imágenes es otra vuelta. Sin cifra, el slide lleva el pictograma de la sección, chico, como en E1. El estilo A queda como estaba, con «Pulso» («El estilo A no se trabaja», Nico, 21/12).
- **Criterios que tomó Claude al implementar,** para que Nico los revise usando la app:
  - **Cuándo sale el sello.** Si el título que se ve se puso hoy. La hora es la del primer título igual, contando hacia atrás en el historial del titulador. Un cambio solo de mayúsculas, tildes o signos no cuenta como título nuevo.
  - **Qué cuenta como cifra.** La primera del título que tiene unidad: %, $, US$, millones, grados, km/h o mm. Sin unidad no cuenta, así quedan afuera años, fechas, horas y edades. Se muestra tal como la escribió el título: «cayó 1,6 %» se muestra «1,6 %», sin signo. La referencia de abajo son los términos del rótulo automático y, si no hay rótulo, la sección.
- **Choque con `PRODUCTO.md`:** D-064 chocaba con «Vigencia». Se resolvió sacando la frase de la evolución (D-074).
**Estado:** vigente.
**Relacionado:** vueltas 001 y 002, `BITACORA.md` del 22/12. Reemplaza, para estas dos vueltas, la etapa de prueba de D-057.

### D-072 · 22/12/2026 · La entrada: la «i» viaja a la palabra
**Pregunta:** cómo es la animación de entrada que reemplaza a «Pulso» (D-048), con el símbolo de D-070.
**Opciones:** B1, la «i» se arma en el centro y la cabecera ya está en su lugar (0,52 s hasta poder tocar, con datos rápidos), y B6, la «i» se arma en el centro y viaja a ser la primera letra de «informado» mientras se imprime la cabecera (0,64 s). Las dos se comparan con «Pulso», que tarda 1,10 s.
**Criterio:** B6 presenta la marca entera en un solo gesto y deja claro que el ícono es la «i» de la palabra. Sigue por debajo de 1 s (Nielsen). La cabecera termina donde la deja la apertura, sin persiana ni salto (Apple, «Launching»).
**Decisión:** «Definitivamente es la última versión» (Nico). La regla tiene cuatro casos:
- la primera vez del día, el gesto completo (0,46 s);
- otra vez en el mismo día, o con «reducir movimiento», sin gesto;
- si los datos tardan, pasado 1 s aparece «Juntando los diarios de hoy», con el mismo tope de 8 s de hoy;
- un enlace compartido a un tema no lleva entrada.
**Estado:** vigente. Iba a entrar primero como opción a prueba solo para Nico (D-057). Por D-073 entró para todos el 22/12.
**Relacionado:** vuelta 002, lámina B6 del lienzo «Informado · Vuelta 002 · Logo y entrada». Reemplaza a D-048 y D-049 en el estilo B. El estilo A sigue con «Pulso».

### D-071 · 22/12/2026 · La marca en palabra: «informado» en minúsculas, con el símbolo como primera letra
**Pregunta:** cómo se relaciona la palabra «Informado» (gótica en tinta) con el símbolo en dos tintas (D-070).
**Opciones:** con mayúscula: en tinta, como hoy (W0), en azul profundo (W1), toda en dos tintas (W2) o solo la inicial en dos tintas (W3). En minúsculas (pedido de Nico: «la diferencia entre la i y la I no me cierra»): toda en azul profundo (M1), la «i» en dos tintas y el resto en azul profundo (M2), la «i» en dos tintas y el resto en tinta (M3), o toda en dos tintas (M4).
**Criterio:** en minúsculas, la primera letra de la palabra es el símbolo mismo, así que hay un solo signo. Además, la mayúscula de la fraktur es la que se lee mal: suelta, se confunde con una «J». Las dos tintas quedan en una sola letra y no bordean toda la palabra, porque el rosa y el azul juntos vibran (`criterios-informado.md` §4). A 32 px o menos, toda la palabra va en una sola tinta.
**Decisión:** M2 (Nico eligió B6, que la usa). Solo el logo va en minúsculas: en los textos, el nombre sigue siendo «Informado».
**Estado:** vigente.
**Relacionado:** vuelta 002, láminas B4, B5 y B6 del lienzo.

### D-070 · 22/12/2026 · El símbolo de Informado: la «i» gótica en dos tintas
**Pregunta:** qué símbolo representa a Informado en el ícono de la app, el favicon, la barra de los slides y la entrada, en lugar de la línea de pulso del diseño anterior.
**Opciones:** tres direcciones con la misma «i» gótica minúscula, dibujada a mano para cada tamaño: A «Capitular» (sobre un disco rosa, como una inicial iluminada), B «Dos tintas» (dos pasadas corridas, rosa y azul; donde se pisan, azul profundo) y C «Taco» (calada en un bloque de tinta con sombra sólida rosa). Antes se descartó la línea de pulso, porque «no convive con la letra gótica» (Nico). También se descartó la «I» mayúscula: suelta se lee como una «J» y repite el ícono de diarios conocidos.
**Criterio:** la «i» con punto se lee a cualquier tamaño y es la «i» de «información». B usa las mismas dos tintas que las fotos (D-069).
**Decisión:** «El modelo B es el mejor» (Nico). La marca en palabra y la versión final de la entrada siguen en la vuelta 002.
**Estado:** vigente.
**Relacionado:** vuelta 002, lienzo «Informado · Vuelta 002 · Logo y entrada».

### D-069 · 21/12/2026 · Las fotos van teñidas con dos tintas
**Pregunta:** qué mapa de color se usa para las fotos del campo de imagen (lámina B0 del lienzo).
**Opciones:** solo azul; dos tintas (azul profundo, azul, rosa y papel); rosa suave.
**Decisión:** «Definitivamente es 2 tintas» (Nico). El banco de imágenes queda para otra vuelta (`PENDIENTES.md`, punto 4).
**Estado:** vigente.
**Relacionado:** D-068, vuelta 001.

### D-068 · 21/12/2026 · El campo de imagen va a sangre
**Pregunta:** si el campo de imagen del slide del tema va con márgenes (I2, I3) o a sangre (I4, I5).
**Decisión:** a sangre: va de borde a borde y desde arriba de todo, con la barra de progreso encima, sobre una capa oscura (Nico: «I4 e I5 están bien»). El pie de foto va dentro de la foto, para que no corra el texto. Fundamento: Müller-Brockmann (las ilustraciones a sangre, combinadas con texto con márgenes, hacen la página más generosa) y Refactoring UI, p. 202 (contraste parejo para el texto sobre una imagen).
**Sigue en prueba:** un banco de imágenes propio en duotono de dos tintas (pedido de Nico), con 3 fotos de dominio público (`vueltas/001-diseno-casos.md`, «Banco de imágenes»).
**Estado:** vigente.
**Relacionado:** vuelta 001, lienzo «Informado · Vuelta 001 · El slide del tema».

### D-067 · 21/12/2026 · La cifra como imagen
**Pregunta:** qué va en el campo de imagen del slide del tema cuando el título tiene un número.
**Decisión:** la cifra en grande, con su referencia debajo (maqueta I2): «El slide del número me pareció bien» (Nico). Siguen abiertos el campo a sangre o con márgenes (I4 o I2) y el banco de imágenes en duotono.
**Criterio de las medidas:** el campo de imagen mide lo mismo con cualquier contenido. Es un campo de la retícula (Müller-Brockmann) y un tamaño fijo del sistema (Refactoring UI, p. 28).
**Estado:** vigente.
**Relacionado:** vuelta 001, lienzo «Informado · Vuelta 001 · El slide del tema».

### D-066 · 21/12/2026 · «Leer más»: acciones en una barra abajo y la lista solo con títulos
**Pregunta:** cómo queda «Leer más» sin la semana ni «Cómo siguió» (D-064).
**Opciones:** L1 (acciones de texto arriba y cada nota con su bajada y su banderita) o L2 (Guardar, Compartir y Reportar en una barra fija abajo y la lista solo con títulos).
**Decisión:** L2 (Nico). Como las notas ya no tienen banderita, para reportar una nota se toca «Reportar» en la barra, se elige qué está mal (el título, el tema o una nota) y, si es una nota, cuál. Maquetas E3 y E4: «Muy útil» (Nico, 21/12).
**Estado:** vigente.
**Relacionado:** vuelta 001, lienzo «Informado · Vuelta 001 · El slide del tema».

### D-065 · 21/12/2026 · El slide del tema: título y lo último, sello solo si el hecho es nuevo, acciones al lado
**Pregunta:** qué lleva el slide del tema debajo y arriba del título, y cómo se ven las acciones.
**Opciones:**
- Debajo del título: bajada (T1), lo último (T2) o las dos, como hoy (T0).
- Arriba del título: un sello que dice si el hecho es nuevo o desde cuándo sigue el tema.
- Acciones: botones con texto o íconos al lado de «Leer más».
**Criterio:** stories de no más de unos 280 caracteres por pantalla (Google y AMP); una sola acción principal (Refactoring UI, p. 60); el carmesí solo para lo nuevo (estilo B).
**Decisión (Nico):**
- Debajo del título va lo último (T2), sin bajada.
- El sello va solo cuando el hecho es nuevo («Hecho nuevo · hora»). El de «Sigue · desde el …» no sirve.
- Guardar y Compartir van como íconos al lado de «Leer más».
- El sello sale desde que cambia el título hasta el final del día, con la hora del cambio (Nico, 21/12).
- El estilo A no se trabaja: «No trabajemos sobre algo que no estamos usando» (Nico, 21/12).
- En la maqueta E1, la etiqueta de lo último pasó de «Lo nuevo», en carmesí, a «Lo último», en tinta, para que el carmesí quede solo en el sello. Falta que Nico lo vea.
**Estado:** vigente.
**Relacionado:** vuelta 001, lienzo «Informado · Vuelta 001 · El slide del tema».

### D-064 · 21/12/2026 · Afuera la semana del tema y «Cómo siguió»
**Pregunta:** qué queda en «Leer más» del Póster.
**Decisión:** «El desarrollo de la nota durante la semana, ya sea en su versión de gráfico de barras como en el acumulado que explica cómo fue evolucionando el tema, no sirve para Informado» (Nico, con capturas de «La semana del tema» y «Cómo siguió»). Salen de las maquetas de la vuelta 001. En la app siguieron hasta el 22/12, cuando entraron para todos por D-073.
**Choca con:** `PRODUCTO.md`, «Vigencia», que decía que en lugar de la vista de la semana se muestra la evolución de cada tema vigente. Resuelto el 22/12: se sacó esa frase (D-074).
**Estado:** vigente.
**Relacionado:** vuelta 001 (`vueltas/001-diseno.md`).

### D-063 · 21/12/2026 · Ahora, diseño: se cierra el sprint del núcleo con lo que hay
**Pregunta:** si el núcleo (agrupar y titular) y el diseño van en paralelo o primero uno.
**Opciones:** núcleo primero, como dice `PRODUCTO.md` (18/12); los dos en paralelo; diseño primero.
**Decisión:** «Ahora mismo quiero que vayamos a diseño y terminemos este sprint con los resultados que encontremos. Quiero probar un tiempo la aplicación para evaluar si cumple con los requisitos que me propuse» (Nico). Las pruebas del núcleo se cierran con los resultados que haya. Sigue la vuelta de diseño y, después, Nico usa la app un tiempo para evaluar si cumple con `PRODUCTO.md`.
**Estado:** vigente. Por ahora reemplaza la prioridad del núcleo de `PRODUCTO.md` (18/12).

### D-062 · 21/12/2026 · `BITACORA.md` sigue igual
**Pregunta:** si la bitácora sigue existiendo con los documentos nuevos.
**Decisión:** sí, sin cambios. Cada documento responde una pregunta distinta: la bitácora, qué se hizo; `DECISIONES.md`, por qué; `ESTADO.md`, dónde estamos; `PENDIENTES.md`, qué sigue; `vueltas/`, qué se está probando. Los niveles A y B se siguen apoyando en la bitácora para saber si un tipo de arreglo ya tuvo su «primera vez».
**Estado:** vigente.

### D-061 · 21/12/2026 · Las tareas programadas que se repiten quedan dadas de baja
**Pregunta:** qué hacer con la revisión diaria, la calibración semanal y los errores reportados, que estaban apagadas.
**Opciones:** reactivarlas como estaban, rehacerlas con el método o dejarlas de baja.
**Decisión:** «Que permanezcan dadas de baja» (Nico). Los recordatorios de una sola vez que crean las sesiones en la nube siguen funcionando.
**Estado:** vigente.

### D-060 · 21/12/2026 · La fase 4 del método, después de las decisiones 1 a 3
**Decisión:** primero `DECISIONES.md`, `PENDIENTES.md` y `ESTADO.md` de una página. Después, de a una pieza: las skills `/vuelta` y `/cierre` y el hook de arranque.
**Lo que se supo el 21/12:** en las sesiones web con varios repos se cargan el `CLAUDE.md` y las skills de todos los repos, pero no los hooks ni los permisos de ninguno; en los hilos de un Proyecto tampoco corren los hooks. Por eso el método se apoya en `CLAUDE.md` y en skills, y los hooks quedan como un extra para la PC y las sesiones de un solo repo. En la PC, una carpeta sumada con `--add-dir` carga sus skills pero no su `CLAUDE.md` (probado el 21/12).
**Estado:** vigente.

### D-059 · 21/12/2026 · La app en un repo público y el método en un repo privado
**Pregunta:** dónde vive el método de trabajo, para que sirva desde la PC, desde la web y desde el Proyecto de claude.ai.
**Opciones:** (a) en `recursos/metodo/` de la PC, con un resumen en `CLAUDE.md`; (b) en el repo público; (c) la app y lo que necesita para correr en el repo público, como hoy, y el método y lo que Claude necesita para operar en un repo privado.
**Criterio:** las sesiones web y las tareas en la nube no ven el disco de la PC. Nico quiere conservar el repo público tal cual, porque es lo que permite usar gratis las máquinas de GitHub.
**Decisión:** la (c), si la prueba confirma que funciona. Los libros no van a ningún repo.
**Estado:** vigente. La prueba funcionó el 21/12: en la web, una sesión con `informado` y el repo privado de prueba vio el `CLAUDE.md` y la skill del repo privado (Nico). El método quedó en el repo privado `nicoceijas/metodo` (creado el 21/12; los textos con derechos de autor siguen solo en la PC). El repo de prueba `nicoceijas/prueba-metodo` se borra con el permiso de Nico.

### D-058 · 21/12/2026 · GitHub es la fuente de verdad, y el Proyecto de claude.ai sincroniza desde ahí
**Pregunta:** cómo mantener sincronizado el Proyecto «Informado» de claude.ai, que Nico usa bastante.
**Opciones:** copiar a mano, como hasta ahora, o sincronizar desde GitHub con «Sync now».
**Criterio:** la copia a mano desincroniza. Cada KB de los archivos del Proyecto cuesta tokens en cada chat, así que ahí entran solo los documentos cortos.
**Decisión:** GitHub es la fuente de verdad. Los chats sirven para pensar y decidir; Claude Code, para ejecutar y registrar. Lo que se decide en un chat se trae en una línea a este documento y a `PENDIENTES.md`.
**Estado:** vigente. Falta pasar a GitHub los documentos que hoy viven solo en el Proyecto (`PENDIENTES.md`).

### D-057 · 21/12/2026 · Nico es el tester definitivo
**Pregunta:** si el «tenés todos los permisos» del 16/12 pasa a regla («si cumple los umbrales, Claude lo pasa a producción»).
**Opciones:** pasar a producción al cumplir los umbrales, o pasar antes por el uso de Nico.
**Criterio:** «Hay cosas en las que Claude comete errores bastante estúpidos. Si no puedo verlos y pasan directamente a producción es un problema» (Nico). Los umbrales y las prohibiciones filtran, pero la prueba final es el uso.
**Decisión:** nada que el usuario vea llega a otro usuario sin que Nico lo haya visto y usado. No cubre los niveles A y B de `CLAUDE.md` §4: los arreglos chicos y lo roto que el usuario no ve siguen como están.
**Estado:** vigente.

### D-056 · 21/12/2026 · Registro de errores y revisión del método
**Decisión:** cada error que encuentra un control, una revisión de Nico o un reporte se anota en una línea: qué fue, quién lo cometió (la IA, Nico o el sistema) y qué control lo habría evitado. Si algo se corrigió dos veces, pasa a ser una regla o un control. Claude revisa el método cada dos semanas y solo le avisa a Nico si hay algo para decidir.
**Estado:** vigente.

### D-055 · 21/12/2026 · Una cuenta de Cloudflare para pruebas
**Pregunta:** cómo evitar que los experimentos se coman el cupo de producción (incidentes del 14 y el 16/12, y los reintentos de las fichas del 19/12).
**Opciones:** cuenta de pruebas aparte; pagar el excedente (US$ 5 por mes más US$ 0,011 cada 1.000 neuronas); reusar respuestas grabadas; reservar cupo para producción; correr el modelo en la PC.
**Criterio:** Nico quiere terminar las pruebas lo antes posible.
**Decisión:** «Hay que hacer una cuenta de pruebas y listo» (Nico). Los experimentos usan solo la clave de pruebas, y la de producción queda solo en los workflows de producción. Se suma reusar las respuestas grabadas del juez, que es gratis y hace las comparaciones más justas. Se descarta reservar cupo.
**Estado:** vigente. La cuenta la crea Nico.

### D-054 · 21/12/2026 · Los hitos del producto y lo que sigue
**Pregunta:** en qué hito está Informado y cuál es la próxima vuelta grande.
**Decisión:** la arquitectura está cumplida (LCA) y falta que funcione para usuarios reales, medido con ellos (IOC). Antes de medir con gente, una vuelta más de diseño, para tener algo que otra persona pueda ver. Según `PRODUCTO.md` (18/12), el núcleo (agrupar y titular) tiene prioridad máxima. El orden lo fija D-063.
**Estado:** vigente.

### D-053 · 21/12/2026 · Una sola lista de pendientes, y repaso de la lista
**Decisión:** las cinco listas de `ESTADO.md` pasan a `PENDIENTES.md`, ordenadas. En el repaso del 21/12, Nico cerró:
- **Hechos:** modo Nico, `informado-recolector` en la clave de avisos, la cadena del tiempo y «qué hizo el juez». Esto último se conserva para futuras revisiones.
- **Superados:** probar la app 2 semanas, las vueltas cada 10 minutos (las reemplazaron las franjas), «Enviar mi semana» de otras personas, la semana calendario, el agrupador con *embeddings*, cómo se organiza la Semana, y las propuestas F, G, I, J, K, L, P, S, T y U del agrupador viejo.
- **Descartados:** «Verificación» byte a byte, el modo lectura y el modo lectura con texto completo.
- **Reemplazado:** las marcas «Bien/Mal» de los títulos, por la banderita con motivos.
- **Cerrados porque, si se repiten, llegan por la banderita o por la alarma de servicios:** las listas de filtro (N, Y, X, Z, Q, la agenda de TV y W) y las fallas del feed del SMN (R).
- **Pasan a la vuelta de diseño:** H, O, el antetítulo, fusionar temas y el diseño Póster.
**Estado:** vigente.

### D-052 · 21/12/2026 · Existe `DECISIONES.md`
**Pregunta:** dónde se guarda el porqué de las decisiones. `ARQUITECTURA.md`, `PRODUCTO.md` y la bitácora lo citaban y no existía.
**Criterio:** Bruegge y Dutoit, *rationale management*: la bitácora dice qué se hizo, pero no las alternativas descartadas ni el criterio, y una IA no recuerda entre sesiones.
**Decisión:** este documento.
**Estado:** vigente.

### D-051 · 21/12/2026 · `ESTADO.md` de una página
**Pregunta:** qué hacer con `ESTADO.md`, que pesaba 101 KB (unos 25.000 tokens) y se leía en cada sesión, aunque solo 1,7 KB eran estado.
**Decisión:** queda una página con dónde estamos, la vuelta abierta, lo próximo y las alarmas. Lo histórico pasa a `ESTADO-LEGACY.md`; las decisiones, a este documento, y los pendientes, a `PENDIENTES.md`.
**Estado:** vigente.

### D-050 · 21/12/2026 · La vuelta como unidad de trabajo
**Pregunta:** cómo se organiza el trabajo, que funcionaba sin un método explícito.
**Opciones y fuentes:** la propuesta v0 del método (espiral de Boehm, ABET, UP/RUP, Larman, Bruegge y Dutoit, Shape Up y las lecturas sobre IA). Está fuera del repo, en `recursos/metodo/propuesta/PROPUESTA-METODO.md`.
**Decisión:** cada tramo de trabajo es una vuelta, con una ficha que se escribe antes de empezar: el riesgo que baja, el apetito (tiempo y cupo), cómo se sabe que salió bien y, al cerrar, la decisión y el costo real. Plantilla en `vueltas/PLANTILLA.md`.
**Estado:** vigente.

### D-049 · 7/12/2026

**Arreglo de la entrada «Pulso» (reporte de Nico con captura).** Mientras subía la persiana asomaba arriba una franja con el pie de la portada (los botones de tiempo) sobre fondo vacío. Causa: la portada tenía su propia entrada (aparecía y subía 18 px con `transform`), y eso dejaba su pantalla con altura 0 durante ese instante. Se sacó esa entrada: la persiana sube sobre la portada ya armada y quieta. Comprobado grabando la carga en un celular simulado lento. Caché de la app: `informado-v23`.

**Estado:** reemplazada por D-072 en el estilo B (22/12); sigue en el estilo A · migrada de `ESTADO.md` el 21/12/2026.

### D-048 · 6/12/2026

**Póster: animación de entrada «Pulso» (Nico la eligió entre tres propuestas, artefacto «Informado · Animación de entrada: tres propuestas»).** Al cargar la portada con el Póster prendido: pantalla oscura, se dibuja la línea del ícono (0,5 s), aparece «Informado» y el fondo sube como una persiana (0,3 s) mostrando la portada. Sube cuando pasaron al menos 0,8 s y la portada ya está dibujada; si los datos tardan, el logo queda quieto hasta que estén (tope de 8 s). No sale al abrir un enlace compartido a un tema ni en el diseño actual (G3). Archivos: `app/index.html`, `app/poster.css`, `app/poster.js`. Caché de la app: `informado-v22`.

**Estado:** reemplazada por D-072 en el estilo B (22/12); sigue en el estilo A · migrada de `ESTADO.md` el 21/12/2026.


### D-047 · 4/12 (noche)/2026

**Póster: cada carga arranca en la apertura (pedido de Nico).** Cada vez que carga Informado con el diseño Póster vuelve a `#hoy`, a la primera historia («¿Cuánto tiempo tenés?») y con el tiempo por defecto de Ajustes: ya no se recuerdan la pantalla, la historia ni el tiempo elegido en la vuelta anterior (`app/poster.js`). Excepción: un enlace compartido a un tema (`#tema/ID`) abierto desde otra app sigue abriendo el tema. El diseño actual (G3) no cambia. Caché de la app: `informado-v21`.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-046 · 4/12 (noche)/2026

**Ids estables y titulador en producción (pedido y aprobación de Nico).** (1) Ids: el mismo tema y la misma historia conservan su id entre corridas (`agrupador/continuidad.py` de `informado-procesamiento`: hereda el id si comparten al menos la mitad de las notas de los dos lados; la historia, si además su id sigue siendo el de uno de sus temas). «Procesar» arma la entrada con el `actual.json` anterior y la publica como `ids_anterior.json` para que la verificación repita la corrida. Simulado con 5 corridas del 4/12: los cambios de id de una misma historia bajan de 19 (11 visibles) a 3 (ninguno visible) y los de temas, de 12 a 0; el resto del JSON da idéntico. (2) Titulador: Nico pidió mostrar ya los títulos de Qwen y guardar los rótulos para comparar. `informado-titulos` corre «Titular (producción)» después de cada «Procesar» (aviso con `INFORMADO_AVISOS`; respaldo cada 30 minutos): titula las historias visibles por orden de importancia, con tope de 100 minutos por vuelta, y copia sin llamar al modelo las que tienen las mismas notas (huella). Publica `titulos.json` en su rama `publicado` y anota cada título generado, con el rótulo al lado, en `registro/`. «Publicar» lo copia a la app. La app muestra el título de Qwen; si el control lo descartó o todavía no se generó, el rótulo. Solo en modo Nico: «Auto: rótulo» debajo de cada título, «Bien» y «Mal» en el tema y en la pantalla «Títulos» (Guardadas › panel de estado › «Títulos del titulador»), que muestra pendientes, los generados del día y los anteriores en uso, con hecho central, motivo de descarte y título anterior; las marcas se mandan juntas como issue con la etiqueta `titulos`. Para el resto, la banderita de siempre (sus reportes suman `titulo_titulador` y `titulo_propuesto`; tipo nuevo «Dice algo que no pasó»). La revisión diaria resume títulos y marcas. Caché de la app: `informado-v20`. **Primeras vueltas:** 92 historias tituladas en 53 minutos (34 s por título, 6 descartadas por el control); a la vuelta siguiente, 32 para rehacer y 91 copiadas sin llamar al modelo (17 minutos), 95 de 103 visibles con título. En producción, la corrida de las 22:59 UTC heredó los ids: cambió 1 historia («Santiago Peña…», porque desapareció el tema que le daba el id) y ningún tema; la verificación dio idéntica.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-045 · 4/12 (tarde)/2026

**Diseño «Póster · Tinta y papel» en prueba (pedido de Nico).** Se implementa la maqueta del Póster (proyecto «Informado · Propuestas de diseño») como un modo de la app, con los datos reales y sin tocar el diseño actual (G3), que sigue siendo el que ven todos. Se prende en cada celular con https://nicoceijas.github.io/informado/?diseno=poster o desde Guardadas › «Probar el diseño Póster», y se apaga con `?diseno=actual` o desde el Póster › Ajustes › «Volver al diseño actual» (queda guardado en el celular, `localStorage` «diseno»). Código aparte: `app/poster.js` y `app/poster.css`; en `app.js` solo un enganche en `render()`, el botón de Guardadas y el aviso de error de carga. Pantallas: historias (apertura con «¿Cuánto tiempo tenés?» 3/5/10/20 minutos = 5/8/12/12 temas; Tu día con el tiempo de la Ciudad y el GBA, dólar, riesgo país, inflación y «Antes de salir» o la alerta del SMN; un slide por tema de hoy con el nombre del tema resaltado, lo último y cuántos diarios lo cuentan; con «A fondo», además «Cómo lo titula cada diario», «Su semana» y «Lo que casi nadie contó»; cierre), panel con los temas de hoy y filtro por sección, hoja «Leer más» (semana del tema, la nota de cada diario, cómo siguió, guardar, compartir y banderitas), «Antes de salir», La semana, Guardadas, Buscar (temas y notas de la semana) y Ajustes (tiempo por defecto, reportes, volver al diseño actual). Se avanza tocando o deslizando, y el botón atrás del celular cierra hojas y vuelve. Diferencias con la maqueta: sin fotos (no se guardan imágenes de los diarios: van los pictogramas de cada sección), Ciudad suma su color y pictograma, y se agregan las banderitas y el acceso «Antes de salir». No están en el Póster (siguen en el diseño actual): sacar o sumar temas a tu semana, unir, renombrar, fijar notas y «Enviar mi semana». Probado en navegador simulado de 360×640, 390×844 y 412×915. Caché de la app: `informado-v19`.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-044 · 4/12/2026

**Recolector en sombra (aprobado por Nico):** repositorio público `nicoceijas/informado-recolector` (entorno `reloj` de 120 min ya creado por Nico, para después del cambio). Copia del recolector de Informado sin cambios de lógica (con el clasificador y las exclusiones adentro, para comparar igual contra igual), usa la configuración de Informado y arrancó con una copia de las notas. Lo lanza «Recolectar» de Informado al empezar cada recolección (clave `INFORMADO_AVISOS`) y compara nota por nota (`verificacion/recolector.json`: idéntico, diferencias menores —menos del 1 %, esperable por los segundos entre capturas— o distinto). Primera comparación (4/12, 18:51 UTC, lanzada a mano con 2 minutos de diferencia porque la clave todavía no cubría el repositorio): 8 de 16.762 notas distintas (0,05 %), todas por la diferencia de hora; 0 errores de fuentes. Durante la sombra, los diarios reciben los pedidos dos veces.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-043 · 4/12/2026

**Clasificador, opción A (elegida por Nico):** las exclusiones (secciones, títulos, «EN VIVO», notas automáticas de partidos) pasan al clasificador, que marca las notas como «descartada» con su motivo; el recolector va a guardar todo lo que traen los feeds (siempre solo título, bajada, fecha, sección y enlace) y no va a conocer las secciones. **Primer paso, en sombra:** paquete `clasificador/` en `informado-procesamiento` (código de clasificación copiado sin cambios), workflow «Clasificar (sombra)» después de cada «Procesar», `secciones.json` en la rama `clasificado` y comparación nota por nota con lo que guarda el recolector (`verificacion/clasificador.json`). Primera comparación (recolección del 4/12, 17:18 UTC): 10.321 de 10.321 notas de la ventana idénticas en sección, sección de Informado y motivo, ninguna descartada. Detalle: una misma nota puede estar guardada en dos días distintos, por eso `secciones.json` va por día.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-042 · 4/12/2026

Pedidos y aprobaciones de Nico, aplicados el 4/12: (1) **dos carriles.** Los servicios pasan a un repositorio propio, `nicoceijas/informado-servicios` (público), con una cadena cada 10 minutos que publica en su rama `publicado` y que la app lee directo (respaldo: la copia de la página). Frecuencias: tiempo y alertas del SMN cada 10 minutos; dólar cada 30 minutos de lunes a viernes de 10 a 15:30; riesgo país una vez por día desde las 6; inflación el día del INDEC desde las 16, cada 30 minutos hasta que aparece, y el resto una vez por día (calendario del INDEC en `config/servicios.yaml` de servicios). La cadena reintenta el relanzamiento hasta 3 veces (propuesta V). (2) **Inflación provisoria de los diarios:** el día del INDEC, desde las 16, de títulos y bajadas, si coinciden al menos 3 diarios; la app la muestra como «Provisorio · N diarios» hasta que llega el dato oficial; si no coinciden, gana el oficial y queda anotado. (3) **Una sola publicación de Pages:** solo «Publicar»; «Recolectar» ya no publica. (4) **Registro de la cadena:** `datos/cadena.jsonl`, una línea por vuelta (recolección, procesamiento, si los avisos llegaron, demora, Pages y qué parte de lo recolectado llega a verse), 30 días. `origen.json` de procesamiento suma `disparo` (aviso o respaldo). (5) **Alarma automática:** issues «Alarma: cadena de temas» (acá) y «Alarma: servicios» (en servicios), etiqueta `alarma`, que se abren y se cierran solos. Umbrales: temas o recolección con más de 2 h 30 de atraso, JSON rechazado, aviso que no llegó, servicios sin publicar hace más de 30 minutos; tiempo o alertas sin dato bueno por más de 30 minutos, dólar por más de 1 hora en su horario, riesgo país por más de 26 horas, inflación 24 horas después de la publicación sin el mes nuevo. (6) **Revisión diaria** basada en el registro y las alarmas. (7) **Panel «Estado de Informado»** arriba de Guardadas, solo en modo Nico. Los avisos que fallan dejan advertencia visible. Caché de la app: `informado-v18`.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-041 · 24/11/2026

Calibración 1: Sindicales gana sobre cualquier sección; Ciudad solo sobre secciones genéricas; se descartan notas automáticas (clima, quiniela, horóscopo). Cada corrida reaplica las reglas a toda la semana.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-040 · 3/12/2026

Caja «Clima»: Nico eligió la opción C. Se saca la caja con notas de los diarios y «El tiempo» suma el pronóstico de los 3 días siguientes (día, estado del cielo, mínima y máxima, y la probabilidad de lluvia cuando es de 30 % o más), desde Open-Meteo (`leer_pronostico` en `informado/tiempo.py`, con prueba). Si Open-Meteo falla, se conserva el pronóstico anterior sin los días que ya pasaron. Las notas de clima siguen fuera de los temas. Caché de la app: `informado-v16`.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-039 · 2/12 (noche)/2026

Error marcado por Nico en el chat (con captura): «Alerta extrema en Australia: el verano arrancó con una ola de calor…» (Perfil, internacional) salía en la caja «Clima». Pedido de Nico: solo notas del clima en la Argentina. Una nota de clima de la sección internacional, o que nombra un lugar de `clima_exterior`, deja de ser nota de servicio salvo que nombre un lugar de `clima_argentina` (listas nuevas en `config/fuentes.yaml`; `clima_de_afuera` en `informado/agrupar.py`, con prueba). Pasa a ser una noticia más. Simulado sobre todas las notas guardadas: cambia solo esa. Nico pidió además evaluar si la caja «Clima» tiene que seguir o si alcanza con «El tiempo» y la alerta del SMN (opciones en «Propuestas pendientes»).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-038 · 2/12/2026

Error marcado por Nico en el chat (con captura): «YPF y Aerolíneas Argentinas: … expropiaciones en la Corte de los Estados Unidos» salía en «Antes de salir» como aviso «Hoy · vuelos», porque «Corte» (tribunal) contaba como corte de tránsito y «Aerolíneas» como vuelos. Arreglo pedido por Nico: antes de buscar «corte» se borran las frases de otros sentidos (`OTRA_CORTE` en `informado/agrupar.py`: «la corte», «corte suprema», «corte de los Estados Unidos», «corte de pelo», «punto de corte», etc.), con palabras completas (`quitar` en `informado/texto.py`). El filtro de avisos pasa a funciones propias (`afecta_transporte`, `es_marcha`) y tiene prueba. Simulado sobre las 13.924 notas guardadas: cambian 4, todas con «Corte» judicial (las tres de YPF y Aerolíneas y «Los aumentos de diciembre…», que decía «un fallo de la Corte»); los avisos que quedan son los mismos. También pedido por Nico: banderita en los avisos (en la caja «Antes de salir» de Hoy, arriba a la derecha, y en cada aviso de «Antes de salir» y «Lo que viene»), con `sobre: "aviso"` y los motivos «No afecta el tránsito ni el transporte», «El día o el estado están mal», «Está repetido» y «Otro». El JSON suma `aviso_estado`, `aviso_quien` y `aviso_fecha`. Caché de la app: `informado-v15`.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-037 · 29/11/2026

Propuesta M aprobada por Nico (en el chat, con la captura de Rosario Central–Barracas): en fútbol, los temas que comparten un día y tratan el mismo partido se unen en una historia. El partido de un tema son los dos equipos que más notas nombran juntos (al menos 2 notas y un tercio del tema; si hay empate, no se une). Lista de equipos y sus formas en `futbol_equipos` de `config/temas.yaml` (clubes de Primera y rivales brasileños y uruguayos de las copas). Simulado el 29/11 a las 22:40: se unen 7 partidos (25 historias menos), todo en fútbol; Rosario Central–Barracas y River–Instituto quedan como una sola fila en Hoy; la final de la Libertadores junta 11 temas (52 notas). La propuesta por impacto no cambia; en «Variedad de secciones» entra la Libertadores y sale «Cementerio, Malvinas e Islandia». La previa de días anteriores queda aparte (no comparte día).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-036 · 28/11/2026

Arreglo de las alertas del SMN (no detectaban nada): el índice trae más de 60 archivos (87 el 28/11) y se leían solo 60. Ahora se leen hasta 300; se usan los nombres de zona del SMN cuando los trae («Caba y alrededores») y la app muestra «Alerta amarilla por calor extremo en el AMBA». `control.eventos` en `datos/alertas_smn.json` resume cada alerta vigente para revisar. Caché de la app: `informado-v11`.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-035 · 28/11/2026

Error marcado por Nico en el chat: «Llega la Noche de los Templos: cómo estará el clima…» salía en la caja de Clima. Una nota cuenta como clima solo si lo que está antes de los dos puntos nombra el tiempo (`clima_tema_principal` en `config/fuentes.yaml`). En la semana es la única nota que deja de contar como clima.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-034 · 27/11 (noche)/2026

Fechas de «Antes de salir» (Nico: «solo sirven si el evento es hoy o próximamente»): se lee la fecha en título y bajada contando desde el día de publicación (`informado/fechas.py`: hoy, mañana, días de la semana, «30/11», «2 de diciembre», fin de semana, semana que viene, «para 2027»). Hoy y mañana van a «Antes de salir»; hasta 14 días, a «Lo que viene» con la fecha («Lun 30/11»); lo que ya pasó o queda más lejos sale. Sin fecha: solo si la nota es de las últimas 36 h («Sin fecha»). Los avisos miran 7 días de notas. También se sacan las notas de La Nación «TV y streaming para ver el partido».

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-033 · 27/11 (noche)/2026

Propuesta D, opción 1, elegida por Nico entre cuatro: se eliminan las coberturas «EN VIVO» (`excluir_titulos_vivo` en `config/fuentes.yaml`, expresiones sobre el título original: «EN VIVO:», «minuto a minuto», «En directo»). En la semana son 58 notas, todas coberturas en vivo; «programas en vivo» o «cómo ver en vivo» no se tocan. Mezclaban asuntos y aparecían como «Lo último».

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-032 · 27/11 (noche)/2026

Error #1, opción (a), aprobada por Nico: «levantar» y «recaudar» (solo las formas del verbo) no cuentan para comparar notas (`informado/stopwords.py`). La nota de Lemon de La Nación deja de estar en el tema de Kaszek y queda sola; en la simulación es el único tema que cambia.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-031 · 27/11 (noche)/2026

Decisiones de Nico sobre las propuestas pendientes, aplicadas el 28/11: (A) se excluyen las 8 ediciones centroamericanas de Infobae; (B) se descartan las notas automáticas de partidos de La Nación («cómo seguir online» y los resultados «X venció por… / empató… por la Liga 2026»); fútbol del exterior: solo campeones o lo que excede lo futbolístico, y la Selección en todas sus edades y los clubes argentinos como fútbol local (`futbol_exterior` en `config/temas.yaml`); (C) básquet a «otros» salvo que la nota esté en una sección no deportiva; (E) «Antes de salir» deja de mostrar paros en general: solo lo que afecta el tránsito o el transporte de pasajeros (cortes y cierres en el AMBA, paros de colectivos, trenes, subte o vuelos, marchas con destino); alertas de clima desde el SMN (feed CAP oficial, `informado/alertas.py`), con los diarios como respaldo; nombres de tema: pesan las notas de tapa y los títulos clickbait no nombran temas; rótulos: prueba de preferir nombres propios (evaluar en unos días); Semana: por defecto los 12 de mayor impacto, con la opción «Variedad de secciones» (hasta 2 por sección).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-030 · 27/11/2026

Aprobado por Nico: la app pasa al diseño G3 (maqueta del 27/11). Paleta propia (morado, violeta, colorado, amarillo; azul solo para enlaces), líneas negras y esquinas rectas, letra Montserrat, solo tema claro (Nico descartó el oscuro el 27/11). Pantallas Hoy, Semana (antes «Temas») y Guardadas. Hoy: clima afuera, caja «Antes de salir» con contador (avisos de hoy y mañana) e indicadores, y la agenda de las 24 horas con filtro por sección. La Semana suma la caja «Lo que viene» (avisos para más adelante). Sale «¿Qué significa el número?» y «Por qué está Nº». Botón de compartir en temas y notas, con un texto que presenta Informado.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-029 · 27/11/2026

Aprobado por Nico: la inflación se toma del mes más reciente entre datos.gob.ar, el BCRA y ArgentinaDatos, con la fuente que lo trajo. Motivo: datos.gob.ar seguía en septiembre con octubre ya publicado, y como no daba error, el respaldo nunca se consultaba.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-028 · 27/11/2026

Aprobado por Nico: reportes de otras personas. En los celulares que no son el de Nico, la banderita guarda el reporte en el celular (con el nombre de quien reporta) y «Enviar reportes» (píldora flotante, Guardadas y «Cerrar la semana»; recordatorio los domingos) lo comparte como archivo .txt por el menú de Android, o como texto para copiar. En el celular de Nico («modo Nico»: enlace `?soy=nico` o 5 toques en el título «Guardadas»), la banderita sigue abriendo GitHub al momento, y «Cargar reportes recibidos» (#reportes) importa el archivo o el texto, muestra cada reporte y lo sube como issue con las etiquetas `error` y `de-otros`. La tarea de errores los trata igual que los de Nico (opción a). Banderitas nuevas en el nombre de cada tema: al lado del título y en las filas de Hoy, Temas y Guardadas (`sobre: "titulo"`).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-027 · 25/11/2026

Rótulos con «e» delante de palabras con sonido i («e informe», «e INDEC»), pedido de Nico.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-026 · 25/11/2026

Aprobado por Nico: poda de notas encadenadas en el agrupador (en grupos de 3 a 6, sale la nota que no comparte nada con algún integrante y cuyo único lazo es débil).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-025 · 25/11/2026

Aprobado por Nico: indicadores arriba de Hoy (dólar BNA compra y venta, riesgo país, inflación mensual), cada uno con fuente y fecha (`informado/indicadores.py` → `datos/indicadores.json`).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-024 · 25/11/2026

Aprobado por Nico: botón «Reportar un error» (banderita en cada nota y al pie de cada tema), que abre un *issue* con la etiqueta `error`. La tarea programada «Informado · errores reportados» arregla sola los errores chicos (listas de configuración) y le propone a Nico lo estructural. Excepción agregada a la regla 1 de CLAUDE.md.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-023 · 25/11/2026

Indicador de puesto: se mantiene el número y se explica («¿Qué significa el número?», «8 de 9 diarios · En la tapa de 3», «Por qué está Nº 1»). Maqueta v6 en revisión de Nico antes de programarla.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-022 · 25/11/2026

Aprobado por Nico (opción A): las corridas cada 2 h las marca una cadena en GitHub (`reloj.yml`): lanza la recolección, espera 120 min en el entorno «reloj» (wait timer, sin ocupar máquinas) y se relanza. Los horarios de `recolectar.yml` quedan de respaldo (solo corren si la última recolección tiene más de 90 min). Nada depende de intervenciones a mano.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-021 · 25/11/2026

Aprobado por Nico: pantalla «Temas» como pestaña nueva (sin sacar Hoy ni Semana), con el bloque «Tu día» (clima, dólar, paros y transporte) y la regla de notas de servicio ampliada.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-020 · 25/11/2026

Aprobado por Nico: títulos de tema (a) el título de cada nota se actualiza si el diario lo cambia; (b) el tema toma su nombre de la última nota de cada diario, eligiendo la que más se parece a las demás.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-019 · 25/11/2026

Aprobado por Nico: la publicación en Pages se reintenta hasta 3 veces (esperas de 15 s y 45 s) cuando GitHub todavía no lista el paquete recién subido.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-018 · 25/11/2026

Aprobado por Nico (opción A, aplicada): horario de respaldo en el minuto 47 de cada hora par; corre solo si la última recolección tiene más de 90 min. Así el ritmo sigue siendo de 2 h aunque GitHub saltee una corrida programada.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-017 · 25/11/2026

Aprobado por Nico: «miss universo», «reality» y «farándula» mandan la nota a «otros» aunque la sección tenga tema (`palabras_otros` en `config/temas.yaml`).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-016 · 25/11/2026

Aprobado por Nico: las notas de servicio («dólar hoy», «dólar blue hoy», «cómo estará el clima/el tiempo») no forman temas; siguen en la búsqueda y en «Afecta tu día». Lista en `servicio_sin_tema` de `config/fuentes.yaml`.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-015 · 25/11/2026

Aprobado por Nico: deduplicar notas para temas y búsqueda (URL sin «www» ni barra final, id propio de Perfil, entre días distintos; queda la versión vista por última vez; los archivos de datos no se tocan).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-014 · 25/11/2026

El modo lectura muestra título y bajada; el texto completo se lee en el sitio del diario (no se copia ni se guarda el cuerpo de las notas).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-013 · 25/11/2026

Por ahora solo nicoceijas puede enviar feedback: la calibración semanal ignora los issues de otros autores.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-012 · 25/11/2026

Regla: ningún cambio sin consulta previa (ver CLAUDE.md). Se revirtió la apertura de notas en Chrome, que se había hecho sin pedirla; Nico no usa Chrome.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-011 · 24/11/2026

«Semana» usa los últimos 7 días móviles hasta que haya una semana calendario completa (1/12).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-010 · 24/11/2026

Un tema necesita notas de al menos 2 diarios. Propuesta semanal: hasta 2 por sección, completando 12 con los de mayor puntaje.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-009 · 24/11/2026

Jerarquía (40% del puntaje): posición de la nota en la home de cada diario (top 3, top 10, top 25) y marca de edición impresa de Página/12.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-008 · 24/11/2026

Crónica queda afuera de la versión 1: no tiene RSS ni sitemap públicos.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-007 · 24/11/2026

Se excluyen las ediciones de otros países (Infobae, La Nación, Clarín, El Cronista) por la URL.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-006 · 24/11/2026

Sindicales y Ciudad se asignan por palabras clave con prioridad sobre la sección, porque casi ningún diario tiene esas secciones.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-005 · 24/11/2026

Agenda de la semana próxima e imágenes de tapa quedan para la versión 1.1.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-004 · 24/11/2026

Fuentes: solo diarios nacionales. Se guarda título, bajada breve y enlace; nunca la nota completa.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-003 · 24/11/2026

Infraestructura de la etapa de prueba: GitHub Actions (proceso cada 2 h) + GitHub Pages (app). Repositorio público.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-002 · 24/11/2026

Algoritmo programado y reproducible, sin consultar una IA en cada uso. Base: TF-IDF + agrupamiento; modelo de significado liviano a evaluar.

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.


### D-001 · 24/11/2026

Criterio de tema: propuesta C (híbrido convergencia 60% + jerarquía 40%, con curaduría del usuario los domingos).

**Estado:** sin revisar · migrada de `ESTADO.md` el 21/12/2026.

