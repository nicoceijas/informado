# Prompt · Vuelta del logo y la animación de entrada

Para pegar en una sesión nueva de Claude Code abierta en el repositorio `informado`. Lo preparó Claude el 21/12/2026, al cerrar el diseño del slide del tema (vuelta 001).

---

Vamos a trabajar el **logo de Informado** y la **animación corta que se ve al abrir la app**. Es diseño, maquetado, UX y UI: no se toca el contenido (temas, títulos, agrupador) salvo que haya un fundamento de diseño.

## Antes de empezar

1. Leé `CLAUDE.md` (reglas de trabajo), `ESTADO.md` y `PENDIENTES.md` (punto 5).
2. Escribí la ficha de la vuelta en `vueltas/` con `vueltas/PLANTILLA.md`: el riesgo que baja, el apetito y cómo se sabe que salió bien. Proponémela y esperá mi visto bueno antes de diseñar.
3. Antes de diseñar, leé `/home/nico/Escritorio/proyectos/recursos/libros-ux/fichas/criterios-informado.md`. Los fundamentos tienen que coincidir con ese material, o con lo que traigas de internet, citado. Para el estilo, consultá la biblioteca `/home/nico/Escritorio/proyectos/recursos/estilos/` (sobre todo `future-medieval`, `risograph` y `editorial-brutalism`) antes de buscar afuera.
4. Trabajá con maquetas y un prototipo de la animación. Yo te digo qué me gusta y qué no con el diseño en mano. **La app no se cambia sin mi aprobación.** Lo que apruebe entra primero como opción a prueba, solo para mí, y después para todos (D-057).

## Qué es Informado y qué experiencia se busca

- **Qué es:** un resumen diario para quien quiere informarse y tiene poco tiempo (`PRODUCTO.md`). Elegís cuánto tiempo tenés (3, 5 o 10 minutos), recorrés una serie de slides tipo historias y salís sabiendo de qué se habla hoy y qué te va a afectar. Cierra con «Ya estás al día».
- **Dónde se usa:** es una app web que se instala en el celular. Tiene que andar igual en cualquier navegador, en Android y en iPhone. Yo uso Android **sin Chrome**, así que se prueba en Firefox y en Chrome.
- **El tono:** orden, credibilidad e imparcialidad, porque compara diarios. Es un diario de papel llevado a la pantalla, sin solemnidad.

## El sistema visual vigente: el estilo B «Cabecera»

Es el diseño por defecto desde el 21/12. El estilo A no se trabaja.

- **Colores:**
  - papel `#F4EFE4`, tinta `#1C1813`, gris `#5F574B` y línea `#D9D1C1`;
  - carmesí `#9B1C1C`, **solo** para lo nuevo, lo de hoy y las alertas;
  - rosa `#FF48B0` y azul `#0078BF` de risografía, solo en pictogramas, imágenes y la sombra del botón principal;
  - las fotos van en duotono de dos tintas: azul profundo `#0A1F4D`, azul, rosa y papel (D-069).
- **Letras:**
  - **UnifrakturMaguntia** (gótica) solo para la marca y el cierre «Ya estás al día», como las cabeceras de los diarios;
  - **Newsreader** para los titulares;
  - **Public Sans** para la interfaz.
- **Formas:** esquinas rectas, sombras sólidas sin desenfoque, pocos bordes y el grano de risografía en las imágenes.
- **Dónde verlo:** el lienzo «Informado · Vuelta 001 · El slide del tema» (https://claude.ai/artifact/9TNupwPpzWHZQoaDqn2pWe) y el código de `app/poster.css` y `app/poster.js`. Las decisiones de diseño más recientes son D-063 a D-069 de `DECISIONES.md`.

## Lo que hay hoy

- **El logo:** la palabra «Informado» en gótica (24 px en la barra de cada slide, 64 px en la apertura). No hay un logo dibujado: es la letra tal cual.
- **El ícono de la app** (`app/icono-192.png` y `app/icono-512.png`): una línea de pulso blanca sobre un cuadrado casi negro. Es del diseño anterior y no tiene que ver con el estilo B.
  - El manifiesto (`app/manifest.webmanifest`) tiene colores del diseño viejo: `#F2F3EF` en lugar del papel `#F4EFE4`.
  - Los dos íconos están declarados `any maskable` sin una versión para el recorte.
- **La animación de entrada «Pulso»** (D-048 y D-049; en estilo B desde el 18/12; código en `app/index.html`, el bloque `#entrada`, y en `app/poster.css`, «Animación de entrada»):
  1. Sobre papel se dibuja una línea de pulso (0,5 s).
  2. Aparece «Informado» en gótica.
  3. El fondo sube como una persiana (0,3 s) y muestra la portada.

  Sube cuando pasaron al menos 0,8 s y la portada ya está dibujada. Si los datos tardan, el logo queda quieto hasta que estén, con un tope de 8 s. No sale al abrir un enlace compartido a un tema. La elegí entre tres propuestas el 6/12.

## Lo que quiero de esta vuelta

1. **El logo:** la marca en palabra (desde la gótica o algo que la reemplace, con fundamento) y un símbolo que funcione solo:
   - en el ícono de la app (192 y 512, con versión para el recorte);
   - en el favicon;
   - en la barra de los slides.

   Hay que dibujar una versión para cada tamaño, no achicar la grande (Refactoring UI, p. 208).
2. **La animación de entrada:** que presente la marca y el tono en menos de un segundo. Tiene que cubrir la espera de datos sin parecer una espera, y no puede demorar a quien abre la app todos los días. Tiene que respetar «reducir movimiento» y funcionar igual en Firefox, Chrome y Safari.
3. **Dos o tres direcciones** en un lienzo de diseño, con la animación como prototipo. Después de elegir, la versión final como opción a prueba en la app.

## Cuidados

- Nada de imitar la marca de un diario real (cabeceras, logos o nombres), aunque la gótica remita a esa tradición.
- El rosa no alcanza el contraste para texto sobre papel: va en formas.
- Cada decisión mía se anota en `DECISIONES.md`, cada cambio en `BITACORA.md`, y al cerrar se actualizan `ESTADO.md` y `PENDIENTES.md`.
