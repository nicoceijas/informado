# Vuelta 002 · Diseño: el logo y la animación de entrada

**Abierta el:** 21/12/2026 (Nico aprobó la ficha el 21/12) · **Rama:** `vuelta-002-logo` · **Nivel:** C (`CLAUDE.md` §4) · **Estado:** cerrada el 22/12 · pasó a producción (D-073)

## Al abrir (se escribe antes de empezar)

- **Riesgo que baja:** que lo primero que se ve de Informado, antes de leer un tema, no diga qué es ni transmita el tono del estilo B, o que le cueste tiempo a quien la abre todos los días. Eso es el ícono en el celular, la pestaña, la barra de los slides y la entrada. Es un solo riesgo porque la entrada presenta el símbolo: si se hicieran por separado, la animación se rehace cuando cambia el símbolo. Lo que hay hoy:
  - **El ícono** (`app/icono-192.png` y `app/icono-512.png`) es del diseño anterior: una línea de pulso blanca sobre casi negro. Está declarado `any maskable` sin una versión para el recorte, así que en Android puede quedar cortado.
  - **El manifiesto** tiene los colores viejos (`#F2F3EF`). Con la app instalada desde Chrome en Android, el sistema dibuja su propia pantalla de inicio con el ícono y ese color, antes de la nuestra. Hoy son dos entradas seguidas que no combinan.
  - **El favicon** es el mismo PNG de 192 achicado. No hay una versión dibujada para 16 y 32 px (Refactoring UI, p. 208).
  - **La entrada «Pulso»** dura al menos 0,8 s más los 0,3 s de la persiana, también cuando los datos ya están en el celular. Además no respeta «reducir movimiento» (el `prefers-reduced-motion` de `poster.css` cubre solo `.hoja-p`).
  - **La gótica** se baja de Google Fonts con `display=block`: la primera vez, o con mala conexión, la marca puede quedar invisible durante la entrada.
- **Por qué ahora:** es el punto 5 de `PENDIENTES.md`, lo pediste el 21/12 y va en otra sesión, en paralelo con la vuelta 001. Tiene que estar antes de tu período de uso (punto 13), porque el ícono y la entrada son lo que se ve cada día. No gasta cupo de modelos.
- **Apetito:** hasta el 28/12, unas dos sesiones de trabajo. Cupo: nada de Cloudflare ni de Groq, solo los tokens de las sesiones de Claude Code. El logo y el símbolo los dibujo a mano en SVG: sin generar imágenes y sin servicios nuevos. Si se pasa, paro y decidimos.
  - **Límite:** esta vuelta toca solo la marca y la entrada: `#entrada` en `app/index.html`, el bloque «Animación de entrada» de `app/poster.css`, `levantarEntrada` en `app/poster.js`, la marca de la barra, los íconos, el favicon y el manifiesto. El resto del slide es de la vuelta 001. Si algo de la 001 hace falta acá, lo consulto.
- **Éxito si:**
  1. **Elegís una dirección** entre dos o tres del lienzo, con el ícono puesto en la pantalla de inicio de tu celular y la animación andando. Se anota en `DECISIONES.md`.
  2. **El símbolo se entiende chico.** Hay una versión dibujada para cada tamaño: 16 y 32 (favicon), 24 (barra), 180 (iPhone), 192 y 512, y 512 para el recorte. Control: los pongo uno al lado del otro en su tamaño real, y en el recorte circular y en el de cuadrado redondeado, con el contenido dentro de la zona segura de la especificación del W3C. Sin contorno de pulso y sin detalles que se pierdan a 16 px.
  3. **Se distingue de los diarios.** Control: comparo la marca contra las cabeceras de los diarios que compara Informado y de los diarios en gótica más conocidos. Si alguno se parece, se cambia (la gótica sí, la cabecera de un diario no).
  4. **La entrada no demora.** Control: la grabo con las herramientas de rendimiento de Firefox y de Chrome, y mido desde que se pinta la primera vez hasta que se puede tocar la portada. Hoy: unos 1,1 s aunque los datos ya estén. Meta: **menos de 1 s la primera vez del día y bastante menos en las siguientes**. El número exacto lo fijo con la fuente que cite. Con datos lentos (red simulada lenta), la espera no tiene que parecer una pantalla trabada.
  5. **Respeta «reducir movimiento»:** con esa opción prendida no se mueve nada y la portada aparece directo, o con un fundido corto. Control: la emulación del sistema operativo en Firefox y en Chrome.
  6. **Lo que se implementa cumple lo de siempre:** anda en Firefox para Android y en Chrome, en 360×640, 390×844 y 412×915, sin errores en la consola. El símbolo tiene un contraste de al menos 3:1 contra el papel (WCAG 1.4.11, para lo que no es texto) y el rosa va solo en formas. La marca no depende de que se baje la letra. La caché de la app sube de versión.
- **Safari:** por ahora no se prueba con WebKit (Nico, 21/12: «ahora mismo no hace falta»). Se usa solo CSS y SVG que anden en los tres navegadores según las tablas de compatibilidad.
- **Fundamentos:** `criterios-informado.md` no trae nada sobre marca, ícono ni movimiento. Los traigo de afuera, citados, por ejemplo los tiempos de respuesta de Nielsen, la zona segura de los íconos para el recorte (W3C), la pauta de animación de WCAG 2.3.3 y lo que dicen Apple y Android sobre las pantallas de inicio. El estilo sale primero de `recursos/estilos/` (`future-medieval`, `risograph` y `editorial-brutalism`).
- **Alternativas:** tres direcciones en el lienzo de diseño, a 390×844, que salen del estilo B: la gótica, el papel, la imprenta y la risografía. **Nada de la línea de pulso**, que no convive con la gótica (Nico, 21/12). «Pulso» queda solo como línea de base para medir el tiempo de la entrada, no como dirección. En las tres:
  - la marca en palabra, en gótica o reemplazada con fundamento;
  - el ícono, con su versión para el recorte;
  - el favicon y la barra;
  - los colores del manifiesto en papel;
  - cómo se ve con «reducir movimiento» y con datos lentos.
- **Avance (22/12):** Nico eligió el símbolo B «Dos tintas» (D-070), la palabra «informado» en minúsculas con la «i» del símbolo (M2, D-071) y la entrada en la que la «i» viaja a la palabra (B6, D-072). El mismo día pidió subirlo a la app de todos, sin la etapa de prueba (D-073).
- **Quién la ve antes que otros usuarios:** vos (D-057). Lo que elijas entra primero como opción a prueba solo para vos. Pasa a ser lo de todos cuando lo usaste y lo aprobaste.
- **Queda afuera:** el estilo A, el cierre «Ya estás al día» (salvo que la marca nueva obligue a revisarlo, y en ese caso lo consulto), la apertura «¿Cuánto tiempo tenés?» más allá de la marca, y el contenido.

## Al cerrar

- **Resultado** (criterios de éxito):
  1. **Dirección elegida:** el símbolo B (D-070), la palabra M2 (D-071) y la entrada B6 (D-072). Falta que Nico vea el ícono en la pantalla de inicio de su celular, ahora con la app publicada.
  2. **Tamaños:** hay una versión dibujada para 16 px (píxel por píxel, una tinta), 24 y 32 (la «i» chica) y 180, 192 y 512 (la «i» grande con grano), más la de 512 para el recorte, dentro del círculo de radio 40 %. Se revisaron uno al lado del otro y en los recortes (lámina de tamaños del lienzo).
  3. **Diarios:** no se hizo la comparación lado a lado con las cabeceras. Se razonó así: las cabeceras en gótica conocidas van con mayúscula inicial y en negro, y sus íconos son una mayúscula suelta. La marca de Informado va toda en minúsculas, en azul profundo, con la «i» en dos tintas de risografía. Queda pendiente una comparación visual, si Nico la quiere.
  4. **Tiempo:** con datos rápidos, la portada se puede tocar a los 0,64 s la primera vez del día (0,46 s de gesto más 0,18 s de fundido) y apenas llegan los datos las otras veces. «Pulso» tardaba 1,10 s. Los tiempos salen de los temporizadores del código y de las pruebas con Playwright: no se grabaron con las herramientas de rendimiento. Con datos lentos, pasado 1 s aparece «Juntando los diarios de hoy».
  5. **Reducir movimiento:** sin gesto y sin fundido (probado con la emulación en Chrome y en Firefox).
  6. **Lo de siempre:**
     - Chrome y Firefox en 360×640, 390×844 y 412×915, sin errores en la consola.
     - La marca no depende de la letra: está en contornos SVG.
     - Contraste del símbolo: el azul profundo sobre el papel da 13,9:1 y el azul, 4,1:1. El rosa va solo en formas.
     - La caché pasó a `informado-v27`.
     - Safari no se probó (como acordamos).
- **Decisión:** pasar a producción para todos (D-073).
- **Costo real:** dos sesiones de Claude Code (21 y 22/12). Sin Cloudflare ni Groq.
- **Errores** (qué falló, quién lo cometió y qué control lo habría evitado, D-056):
  - 22/12 · la IA · El recorte en dos tintas no recortaba porque la transformación estaba en un `<g>` dentro del `clipPath`, y faltaba el azul profundo. Control: mirar cada símbolo dibujado en grande antes de armar la lámina.
  - 22/12 · la IA · La versión para recorte de C se salía de la zona segura. Control: dibujar el círculo de radio 40 % sobre cada ícono para recorte.
  - 22/12 · la IA · Las capturas de Chrome sin ventana salían antes de que cargara la letra de la web. Control: usar la letra local y esperar a que cargue en cada captura.
- **Registro:** `BITACORA.md`, 22/12 (dos entradas); pull request de la rama `vuelta-002-logo`.
