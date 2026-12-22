# Vuelta 001 · Casos de H y del antetítulo

Control 2 de la ficha (`001-diseno.md`), medido el 21/12/2026. Son los 12 slides de tema del Póster en tres publicaciones del mediodía:

- **15/12, martes:** commit `9026d26`, agrupador viejo. Ese día el titulador todavía no guardaba la `foto`.
- **20/12, domingo:** commit `ec4b03d`, núcleo.
- **21/12, lunes:** commit `0b56ea9`, núcleo.

Se reconstruyó lo que muestra el slide con las mismas reglas de `app/poster.js` (`agendaHoy`, `ultimoEvento`). Los scripts quedaron fuera del repo.

## H · «Lo último» de hoy

En 29 de los 36 slides, «Lo último» cuenta el hecho del tema o un desarrollo del mismo hecho.

| Slide | Título | «Lo último» | Qué pasa |
|---|---|---|---|
| 15 · 8 | La Ciudad de Buenos Aires inauguró una nueva plaza en Colegiales | El tiempo en el AMBA para este martes 15 de diciembre | **Mal:** otro asunto (el agrupador mezcló el clima) |
| 21 · 7 | El SMN anticipa tormentas y ráfagas de viento en el AMBA | El tiempo en el AMBA para este lunes 21 de diciembre | **Mal:** servicio sin dato |
| 21 · 9 | Corrientes espera tormentas con ráfagas de 100 km/h y lluvias de 180 mm | Clima en Ciudad de Buenos Aires: calor de 32 °C y llegada de tormentas este lunes 21 de diciembre | **Mal:** otro lugar (el agrupador mezcló el clima) |
| 15 · 2 | Caputo se reunió con Scott Bessent en el G20 | El embajador Peter Lamelas anticipó novedades del Tesoro de EEUU y dio una pista sobre Scott Bessent | Floja: adelanto sin dato |
| 20 · 5 | Deportivo Madryn venció a Colón y ascendió a Primera División | De la Patagonia a Primera: el largo viaje de Deportivo Madryn al cielo del fútbol… | Floja: crónica de color |
| 20 · 6 | River goleó a Belgrano y ganó el Trofeo de Campeones | River cerró el año con goles, lujos y festejos | Floja: crónica de color |
| 21 · 2 | Carlos Tevez jugó su partido de despedida en la Bombonera | Messi y Tevez, en una charla íntima pero imperdible en el vestuario de la Bombonera | Floja: crónica de color |

**Línea de base: 3 mal y 4 flojas de 36.** Los tres casos mal son notas del tiempo. En dos de ellos el agrupador las mezcló con otro tema.

### Las alternativas medidas

| Alternativa | Mal | Flojas | Qué cambia |
|---|---|---|---|
| Hoy (línea de base) | 3 | 4 | — |
| **Saltear el servicio sin dato** («El tiempo en…», «Clima en…»). Si hoy no queda otra, no se muestra «Lo último» | 0 | 4 | Se arreglan los 3 casos mal. A cambio se pierde un caso útil: el 20 · 3, donde el título está vencido y «Lo último» era lo vigente. Los otros 32 slides no cambian |
| La nota del titulador que más se parece al título (`foto`) | 0 de 24 | 3 de 24 | Nunca es de otro asunto, pero repite el título con otras palabras: no dice qué hay de nuevo. Las 3 flojas son una crónica de color (20 · 1) y dos notas vencidas (20 · 3 y 21 · 9). No existe cuando no hay `foto` (el 15/12) |
| La nota más nueva del tema sin preguntas, servicio ni títulos cortos sin bajada | 3 | — | **Peor:** arregla el 21 · 7, pero el 15 · 8 y el 21 · 9 siguen con otra nota del clima, y trae una nota que el agrupador mezcló: «Ley de Vandalismo Rural» en el tema de la ludopatía (21 · 4) |
| La nota más nueva del tema con 2 palabras en común con el título | 3 | — | **No mejora:** los tres casos mal siguen con otra nota del clima (en el 21 · 7, tormentas en el norte). A favor: en el 21 · 1 trae «Arrancó el paro de la CGT en Aeroparque» |

## Antetítulo · el hecho central

`titulos.json` ya trae `hecho_central` y la app ya lo descarga. **En los 36 slides el hecho central dice lo mismo que el título**: en 6 es idéntico y en el resto, con otras palabras. Ejemplos:

- «El pago del aguinaldo de diciembre 2026» y «Se confirmó la fecha de cobro del aguinaldo de diciembre 2026».
- «Pagos de ANSES en diciembre 2026» y «ANSES paga montos de hasta $568.287 a beneficiarios en diciembre».

Puesto arriba del título, repetiría el título.

## Títulos vencidos (no es de esta vuelta)

En 2 de los 36 slides, «Lo último» es lo vigente y el título está vencido:

- **20 · 3:** el título dice «Llegan tormentas… este 17 de diciembre», y era el 20.
- **21 · 1:** el título dice «ATE postergó el paro aeroportuario y anunció una medida nacional el 21 de diciembre», y ese día era el paro.

Es del titulador, que rehace el título solo con un hecho nuevo (punto 2 de `PENDIENTES.md`).

## O · temas sin hecho

En los 36 slides no hay ningún tema armado con epígrafes. Hay un explicador, el 20 · 11 («Auge y caída de la convertibilidad»).

## Banco de imágenes · prueba del 21/12

Tres fotos de Wikimedia Commons, todas cosas o lugares, sin personas reconocibles:

| Para | Archivo | Autor | Licencia |
|---|---|---|---|
| Aeropuertos y vuelos | [N825MH (aircraft) taxiing at Schiphol towards runway 36L pic3.JPG](https://commons.wikimedia.org/wiki/File:N825MH_(aircraft)_taxiing_at_Schiphol_towards_runway_36L_pic3.JPG) | Alf van Beem | Dominio público |
| Clima | [Rain on a blue umbrella.jpg](https://commons.wikimedia.org/wiki/File:Rain_on_a_blue_umbrella.jpg) | CorraleH | CC0 |
| Congreso y leyes | [Edificio del Congreso en Buenos Aires 2004.JPG](https://commons.wikimedia.org/wiki/File:Edificio_del_Congreso_en_Buenos_Aires_2004.JPG) | Aastrup | Dominio público |

**Cómo se tiñen.** Cada gris de la foto pasa a un color, de oscuro a claro: azul profundo `#0A1F4D`, azul `#0078BF`, rosa `#FF48B0` y papel `#F4EFE4`. El color queda guardado en el archivo, y cada foto pesa entre 75 y 165 KB.

**Lo que no sirvió:** teñir en el navegador superponiendo capas de color con modos de mezcla. El resultado era bordó y opaco.

**Para tener en cuenta:** el avión muestra la marca de la aerolínea.
