/* Informado · diseño «Póster», en prueba (pedido de Nico del 4/12).
 * Desde el 18/12 tiene el estilo B «Cabecera», que eligió Nico en el artefacto «Informado · Estilo: dos versiones»
 * (claude.ai): papel y tinta, la marca en gótica, titulares en serif (Newsreader), interfaz en palo seco
 * (Public Sans) y pictogramas de sección en dos tintas de risografía (rosa y azul). Publicado el 18/12 a pedido de Nico,
 * con «Publicar» prendido solo para esa corrida (la pausa del 18/12 sigue).
 * Desde el 19/12 convive con el estilo A «Diario» del mismo artefacto (pedido de Nico): Archivo condensada, IBM Plex Mono,
 * amarillo resaltador, rojo señal y formas de sección. Se elige en Ajustes › Estilo y queda guardado en el celular
 * (localStorage «poster_estilo»: «a» o «b»; sin elegir, B). Las pantallas que cambian de forma tienen su versión A
 * (apertura, tema, cierre y «Leer más», que en A muestra «Cómo lo titula cada diario» y «Cómo fue avanzando»);
 * el resto cambia solo con poster.css (html.est-a).
 * Se prende con …/informado/?diseno=poster o desde Guardadas › «Probar el diseño Póster»,
 * y se apaga con ?diseno=actual o desde el Póster › Ajustes › «Volver al diseño actual».
 * Queda guardado en el celular (localStorage «diseno»). No cambia el diseño actual (G3):
 * usa los mismos datos y las mismas acciones de app.js (guardar, compartir, banderita, búsqueda).
 *
 * Desde el 22/12 (pedido de Nico: «Nada de prueba solo para mí», D-073) tiene lo decidido en las vueltas 001 y 002:
 * el slide del tema E1, con el sello «Hecho nuevo» y la cifra a sangre (D-065, D-067, D-068); «Leer más» L2, con la barra
 * de abajo y «Reportar» en dos pasos (D-064, D-066); la marca nueva (el símbolo en la barra, «informado» en minúsculas,
 * D-070 y D-071) y la entrada en la que la «i» viaja a la palabra (D-072). El estilo A no cambia.
 *
 * Pantallas (por dirección, así el botón «atrás» del celular funciona):
 *   #hoy        historias: apertura con el tiempo de lectura, Tu día, los temas de hoy y cierre
 *   #todos      «Todos los temas de hoy» (también «20 min · A fondo»): filtro por sección y accesos
 *   #semana · #guardadas · #buscar · #ajustes   vistas de lista
 *   #tema/ID    hoja «Leer más» encima de lo que se estaba viendo
 *   #antes      hoja «Antes de salir» (avisos de hoy y mañana, lo que viene, alerta del SMN y los números)
 *   #reportes   (modo Nico) usa la pantalla del diseño actual
 */
(function () {
  'use strict';
  // Paleta B (artefacto «Estilo: dos versiones» › B · Sistema). El carmesí es solo para lo nuevo, lo de hoy y las alertas;
  // el rosa y el azul, solo para pictogramas, sombras y gráficos, nunca para texto.
  const C = {papel: '#F4EFE4', tinta: '#1C1813', gris: '#5F574B', carmesi: '#9B1C1C', rosa: '#FF48B0', azul: '#0078BF', linea: '#D9D1C1'};
  // Paleta A (A · Sistema): el rojo señal es lo de hoy; el amarillo, solo fondo (resaltador); el azul, solo formas de sección.
  const CA = {papel: '#F2F0EB', tinta: '#141414', gris: '#5C5A55', rojo: '#C42A12', amarillo: '#FFE14D', azul: '#1F44B8'};
  const estilo = () => leer('poster_estilo', 'b') === 'a' ? 'a' : 'b';
  const esA = () => estilo() === 'a';
  const papel = () => esA() ? CA.papel : C.papel;
  // Formas de sección del estilo A (A · Sistema › Piezas); «otros» se suma: un cuadrado con borde.
  const formaSec = s => `<span class="forma f-${SEC_A[s] ? s : 'otros'}" aria-hidden="true"></span>`;
  const SEC_A = {politica: 1, economia: 1, internacionales: 1, ciudad: 1, sindicales: 1, futbol: 1};

  const svg = (d, t = 16, extra = '') => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true"${extra}><path d="${d}"/></svg>`;
  const I = {
    x: svg('M5 5l14 14M19 5L5 19', 20),
    atras: svg('M15 5l-7 7 7 7', 22),
    guardar: svg('M6 3h12v18l-6-5-6 5z', 18),
    compartir: svg('M12 3v13M7 8l5-5 5 5M5 14v7h14v-7', 18),
    bandera: svg('M5 21V4M5 4h11l-2 4 2 4H5', 18),
    sale: svg('M7 17L17 7M9 7h8v8', 18),
    sigue: svg('M5 12h14M13 6l6 6-6 6', 20, ' stroke-width="2"'),
    chevron: svg('M9 6l6 6-6 6', 20),
    lupa: svg('M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13M20 20l-4.8-4.8', 20),
  };

  // Pictogramas en dos tintas (rosa debajo, azul encima), con grano y multiplicación, como en la maqueta B.
  // Ciudad, Sindicales, Fútbol, Política, Economía e Internacionales son los de la maqueta; «otros» se suma en la misma familia.
  const R = (x, op = 0.6) => `<g filter="url(#p-grano)" opacity="${op}" style="mix-blend-mode:multiply" fill="${C.rosa}">${x}</g>`;
  const A = (x, op = 0.6) => `<g filter="url(#p-grano)" opacity="${op}" style="mix-blend-mode:multiply" fill="${C.azul}">${x}</g>`;
  const AT = (x, op = 0.65) => `<g filter="url(#p-grano)" opacity="${op}" style="mix-blend-mode:multiply" fill="none" stroke="${C.azul}" stroke-width="3" stroke-linecap="round">${x}</g>`;
  const SEC = {
    politica: R('<path d="M4 14L28 2l24 12z"/><rect x="3" y="41" width="50" height="6"/>') + A('<rect x="6" y="17" width="44" height="4"/><rect x="9" y="22" width="6" height="18"/><rect x="21" y="22" width="6" height="18"/><rect x="33" y="22" width="6" height="18"/><rect x="44" y="22" width="5" height="18"/>'),
    economia: R('<ellipse cx="24" cy="40" rx="18" ry="6"/><ellipse cx="24" cy="30" rx="18" ry="6"/>') + A('<ellipse cx="32" cy="20" rx="18" ry="6"/><ellipse cx="32" cy="10" rx="18" ry="6"/>'),
    internacionales: R('<circle cx="26" cy="24" r="21"/>') + AT('<ellipse cx="30" cy="24" rx="9" ry="21"/><path d="M9 17h42M9 31h42"/>'),
    ciudad: R('<rect x="4" y="18" width="16" height="29"/><rect x="34" y="24" width="18" height="23"/>') + A('<rect x="17" y="4" width="20" height="43"/>'),
    sindicales: R('<path d="M8 18h10l22-12v36L18 30H8z"/>') + AT('<path d="M46 16c3 3 3 9 0 12M50 11c6 6 6 16 0 22M14 31l4 13"/>'),
    futbol: R('<circle cx="26" cy="24" r="21"/>') + A('<path d="M30 14l8 6-3 10H25l-3-10z"/>', 0.65),
    otros: R('<rect x="4" y="12" width="28" height="32"/>') + A('<rect x="22" y="4" width="28" height="32"/>'),
  };
  const pictoSec = (s, w = 56, h = 48, cls = '') => `<svg class="riso${cls ? ' ' + cls : ''}" width="${w}" height="${h}" viewBox="0 0 56 48" aria-hidden="true">${SEC[s] || SEC.otros}</svg>`;
  const NUBE = `<svg class="riso nube" width="132" height="96" viewBox="0 0 132 96" aria-hidden="true">${R('<path d="M28 64a18 18 0 0 1 4-35 26 26 0 0 1 49-6 20 20 0 0 1 27 19 15 15 0 0 1-3 22z"/>', 0.45)}<g filter="url(#p-grano)" style="mix-blend-mode:multiply"><path d="M44 74l-6 14M62 74l-6 14M80 74l-6 14M98 74l-6 14" stroke="${C.azul}" stroke-width="6" stroke-linecap="round" opacity="0.5" fill="none"/><path d="M33 61a18 18 0 0 1 4-35 26 26 0 0 1 49-6" fill="none" stroke="${C.azul}" stroke-width="6" opacity="0.4"/></g></svg>`;
  const ESTRELLA = `<svg class="riso estrella" width="128" height="96" viewBox="0 0 128 104" aria-hidden="true">${R('<circle cx="54" cy="52" r="44"/>', 0.5)}${A('<path d="M78 14l9 22 24 2-18 15 6 23-21-13-21 13 6-23-18-15 24-2z"/>', 0.55)}</svg>`;
  const GRANO = `<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><filter id="p-grano"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="3"/><feComponentTransfer><feFuncA type="discrete" tableValues="0 1 1 1"/></feComponentTransfer><feComposite in="SourceGraphic" operator="in"/></filter></defs></svg>`;

  // La marca (vuelta 002, D-070 y D-071): «informado» en minúsculas, con el símbolo (la «i» gótica en dos tintas) como
  // primera letra y «nformado» en UnifrakturMaguntia, en contornos (generados con fontTools desde la letra, licencia OFL).
  // Unidades de 1000 em, línea de base en 0. A 32 px o menos va en una sola tinta (azul profundo).
  // Los trazos y el símbolo de 24 salen de los generadores de la vuelta 002 (vueltas/002-logo/).
  const PROF = '#0A1F4D';
  const I_A = 'M30 49Q36 46 41 41L50 32Q55 37 61 40L61 77Q61 80 64 78L68 74L71.5 77.5L52 95Q47 90 41 86L41 53Q36 51 30 49Z', I_B = 'M52 7Q60 9 61 16Q59 24 50 28Q43 25 43 19Q45 10 52 7Z';
  const RESTO = 'M518.2 -176.3Q517.7 -97.7 547.5 -85.4Q550.9 -83 550.9 -78.9Q550.9 -74.7 547.5 -72.8Q503.6 -39.6 476.2 15.6Q473.3 19.5 468.9 19.5Q464.5 19.5 461.6 15.6Q434.2 -39.6 387.4 -72.3Q384.4 -74.2 384.4 -78.6Q384.4 -83 387.9 -85.4Q419.6 -97.7 419.6 -176.3V-338.4Q419.6 -388.2 401 -399.4Q379.6 -413.6 365.9 -389.2Q360.5 -378.9 353.7 -384.3Q346.8 -389.6 354.2 -401.4Q368.3 -423.8 381.3 -447.3Q394.2 -470.7 407.9 -494.1Q415.7 -508.3 429.9 -500L430.3 -499.5Q502.1 -463.4 516.3 -411.1Q517.3 -405.8 521.2 -404.8Q525.1 -403.8 529 -406.7Q555.8 -429.2 584.2 -454.1Q612.5 -479 622.7 -500Q628.1 -512.7 640.3 -499.5Q669.6 -468.8 690.4 -450.7Q711.1 -432.6 760.9 -423.8Q769.7 -421.9 769.9 -416.3Q770.2 -410.6 763.8 -408.7Q751.1 -403.8 741.4 -391.8Q731.6 -379.9 731.6 -352.1V-145.5Q731.6 -95.7 750.2 -84.5Q771.7 -71.3 784.8 -95.2Q790.2 -104.5 797.3 -99.4Q804.4 -94.2 797 -82.5Q782.4 -59.6 769.5 -36.4Q756.5 -13.2 743.3 9.8Q734.5 23.4 721.4 16.1Q632.5 -26.9 632.5 -111.3L633 -361.3Q633 -376 625.7 -380.4H625.2V-381.3L583.7 -415.5Q578.3 -419.4 572.4 -416L521.7 -376.5Q518.2 -374 518.2 -370.6ZM987.5 -493.7H1071.9Q1079.8 -493.7 1079.8 -485.8V-455.6Q1079.8 -447.8 1071.9 -447.8H1012.9Q1009.4 -447.8 1006.8 -444.8Q1004.1 -441.9 1005.1 -439Q1008 -411.6 1003.6 -362.8L954.3 150.9Q952.3 167.5 944.5 167.7Q936.7 168 934.7 149.9Q922.5 0.5 909.8 -148.4Q897.1 -297.4 883 -446.8H826.3Q819 -446.8 818.8 -453.9Q818.5 -460.9 824.4 -461.9Q856.1 -467.3 877.1 -494.6Q898.1 -522 895.2 -565.9Q891.8 -635.3 913.3 -682.4Q934.7 -729.5 999.2 -708.5Q1034.8 -696.3 1064.4 -687.3Q1093.9 -678.2 1106.1 -697.3Q1112 -707.5 1116.9 -706.1Q1121.7 -704.6 1115.4 -687Q1097.8 -631.3 1069.7 -612.1Q1041.7 -592.8 982.6 -621.1Q925.5 -647.5 915.5 -595Q905.4 -542.5 936.7 -526.4Q967 -509.8 976.2 -499Q981.6 -493.7 987.5 -493.7ZM1260.9 8.8Q1253.6 21 1242.8 8.8Q1189.1 -58.1 1079.8 -91.8Q1071 -94.2 1071.2 -99.6Q1071.5 -105 1076.8 -107.4Q1108.1 -118.2 1108.1 -172.4L1106.6 -421.4Q1106.6 -426.8 1105.6 -429.9Q1104.7 -433.1 1106.4 -435.8Q1108.1 -438.5 1113 -439Q1242.8 -449.7 1343.9 -509.8Q1348.3 -512.2 1352 -511.2Q1355.6 -510.3 1356.1 -504.4Q1364.4 -451.7 1407.9 -400.9Q1431.8 -371.6 1447.7 -320.8Q1463.5 -270 1460.1 -236.3Q1455.2 -196.8 1434.2 -165.3Q1413.3 -133.8 1386.4 -107.4Q1354.7 -76.2 1318 -54.7Q1281.4 -33.2 1260.9 8.8ZM1207.7 -427.7 1209.6 -146.5Q1209.6 -139.2 1215.5 -136.2L1301.9 -82.5Q1314.6 -74.2 1325.4 -87.4Q1371.7 -137.2 1367.4 -207Q1366.4 -250.5 1350.5 -284.7Q1334.6 -318.8 1311.2 -345.2Q1273.1 -383.8 1253.1 -440.9Q1252.1 -443.4 1248.7 -445.1Q1245.3 -446.8 1242.4 -445.3Q1227.7 -439.9 1213.1 -436Q1207.7 -434.1 1207.7 -427.7ZM1676.4 -366.2 1675.9 -129.4Q1675.9 -113.8 1683.8 -109.4L1718.9 -88.9Q1730.1 -82 1753.1 -112.8Q1758 -119.1 1765.3 -115.5Q1772.6 -111.8 1765.3 -103Q1714 -45.9 1686.7 9.3Q1678.4 20.5 1668.6 9.3Q1641.3 -22.5 1617.6 -39.1Q1593.9 -55.7 1548 -66.4Q1539.2 -68.8 1539.2 -74.2Q1539.2 -79.6 1545.6 -82Q1578.3 -87.4 1577.8 -138.2V-344.7Q1577.8 -394.5 1559.2 -405.8Q1537.8 -419.9 1524.1 -395.5Q1518.7 -385.3 1511.9 -390.6Q1505.1 -396 1512.4 -407.7Q1526.5 -430.2 1539.5 -453.6Q1552.4 -477.1 1566.1 -500.5Q1574.4 -515.1 1588.1 -505.9Q1659.8 -471.2 1674 -418Q1675.5 -413.1 1679.9 -411.9Q1684.2 -410.6 1687.7 -415L1762.9 -501.5Q1765.8 -504.4 1769.7 -504.2Q1773.6 -503.9 1776 -500L1827.3 -401.9Q1829.3 -397.5 1826.3 -393.6L1767.7 -323.2Q1764.3 -319.8 1760.2 -320.3Q1756 -320.8 1754.6 -324.7L1715 -397.9Q1713.1 -400.9 1708.9 -401.6Q1704.8 -402.3 1701.3 -398.9L1678.4 -371.1Q1676.4 -369.1 1676.4 -366.2ZM2045.6 -383.8 2045.1 -176.8Q2044.6 -97.2 2074.4 -86.4Q2077.8 -83.5 2077.8 -79.6Q2077.8 -75.7 2074.4 -73.2Q2031.4 -41.5 2003.1 14.2Q2000.2 18.6 1995.5 18.6Q1990.9 18.6 1988.4 14.2Q1960.1 -41 1914.2 -72.8Q1911.3 -75.7 1911.3 -79.6Q1911.3 -83.5 1914.7 -86.4Q1947.4 -97.2 1946.5 -176.8V-349.1Q1946.5 -398.9 1927.9 -410.2Q1906.4 -424.3 1892.7 -399.9Q1887.4 -389.6 1880.3 -394.3Q1873.2 -398.9 1881 -412.1Q1895.2 -434.6 1908.1 -458Q1921.1 -481.4 1934.7 -504.9Q1942.6 -519 1956.7 -510.7L1957.2 -510.3Q2027.5 -475.6 2042.2 -424.3Q2043.6 -419.4 2047.5 -418.9Q2051.4 -417.5 2055.3 -419.9Q2079.3 -440.4 2105.9 -464.1Q2132.5 -487.8 2142.7 -504.9Q2150.6 -518.6 2164.2 -510.7Q2234.5 -476.1 2249.7 -426.3Q2251.6 -419.4 2255.5 -419.4Q2259.4 -419.4 2262.4 -422.4Q2288.7 -443.8 2314.4 -467Q2340 -490.2 2350.3 -510.7Q2355.6 -523.4 2367.8 -510.3Q2397.1 -479.5 2418.1 -461.4Q2439.1 -443.4 2488.9 -434.6Q2496.3 -433.1 2496.7 -428.2Q2496.7 -419.9 2491.4 -419.4Q2478.7 -414.6 2468.9 -402.6Q2459.2 -390.6 2459.2 -362.8V-150.4Q2459.2 -100.6 2477.7 -89.4Q2499.2 -76.7 2512.9 -100.1Q2517.7 -109.4 2524.8 -104.2Q2531.9 -99.1 2525.1 -87.4Q2510.4 -64.5 2497.2 -41.3Q2484.1 -18.1 2470.9 4.9Q2462.1 18.6 2448.9 11.2Q2404.5 -10.3 2382.2 -41.5Q2360 -72.8 2360 -116.2L2360.5 -372.1Q2360.5 -386.7 2352.7 -392.1L2311.7 -426.3Q2305.8 -430.2 2300 -426.8Q2268.2 -402.3 2260.9 -396.2Q2253.6 -390.1 2253.6 -382.8L2253.1 -176.8Q2253.1 -96.7 2282.9 -86.4Q2286.3 -83 2286.3 -79.8Q2286.3 -76.7 2282.9 -73.2Q2239.9 -42.5 2211.1 14.2Q2208.2 18.6 2203.3 18.6Q2198.4 18.6 2196.9 14.2Q2169.1 -40 2122.7 -72.8Q2119.3 -75.2 2119.3 -79.1Q2119.3 -83 2122.7 -86.4Q2157.4 -97.2 2155 -176.8L2154.5 -349.1Q2154.5 -385.3 2135.9 -410.2Q2113 -440.4 2089.5 -421.9L2048.5 -390.6L2046.6 -387.7ZM2818 -68.8Q2793.1 -49.8 2763.4 -27.1Q2733.6 -4.4 2708.2 14.6Q2699.4 21.5 2694.3 20.5Q2689.1 19.5 2690.1 11.7Q2690.1 1.5 2659.8 -27.3Q2580.2 -102.1 2583.2 -221.7Q2586.1 -324.2 2678.4 -395Q2706.7 -416.5 2731.4 -440.4Q2756 -464.4 2775.1 -498.5Q2782.9 -513.7 2796.6 -499.5Q2870.8 -415.5 2945 -400.4Q2968.4 -396 2949.9 -381.8Q2926.9 -365.2 2925 -340.8V-339.8L2926.4 -116.7Q2926.4 -94.2 2942.8 -85.9Q2959.2 -77.6 2978.2 -98.6Q2985.5 -106.9 2992.1 -102.8Q2998.7 -98.6 2992.4 -87.9Q2974.8 -61.5 2958.4 -36.1Q2942.1 -10.7 2930.8 16.6L2930.3 17.1Q2923.5 28.3 2913.7 17.1Q2908.4 11.2 2901 9.3Q2845.4 -2.9 2830.7 -64.5Q2829.8 -67.4 2825.9 -70.3Q2821.5 -70.8 2818 -68.8ZM2823.4 -356.4Q2793.1 -364.7 2752.6 -403.3Q2733.1 -426.8 2721.4 -407.7Q2669.6 -330.6 2680.8 -237.3Q2696.5 -104 2774.6 -72.8Q2775.1 -72.8 2775.6 -72.3Q2795.6 -65.9 2823.9 -96.2Q2825.9 -99.1 2825.9 -101.6Q2825.4 -108.9 2825.4 -124.5L2829.8 -348.6Q2829.8 -354.5 2823.4 -356.4ZM3143.7 -680.2Q3105.1 -669.4 3106.1 -634.8Q3106.6 -612.8 3131.3 -594Q3155.9 -575.2 3189.1 -568.8Q3189.6 -568.8 3190.1 -568.4Q3292.6 -530.3 3368.6 -468.8Q3444.5 -407.2 3454.8 -290V-288.6Q3444.5 -200.7 3412.3 -142.1Q3380.1 -83.5 3336.1 -52.7L3335.6 -51.8Q3315.1 -34.2 3287.3 -20.5Q3259.4 -6.8 3238 7.8Q3224.3 17.1 3220.4 7.8Q3193 -57.1 3069.5 -91.3Q3062.2 -92.8 3061.7 -98.6Q3061.2 -104.5 3067.1 -106.9Q3097.8 -118.7 3097.8 -171.9L3096.8 -375Q3096.8 -392.1 3112.5 -391.1Q3161.3 -384.8 3210.1 -424.3Q3213.1 -426.3 3213.1 -431.6Q3212.1 -435.5 3208.2 -437.5Q3189.6 -445.3 3171.1 -452.9Q3152.5 -460.4 3134.9 -469.2Q3089.5 -489.7 3067.8 -522.5Q3046.1 -555.2 3042.2 -587.4V-589.8Q3054.4 -683.1 3135.9 -693.8Q3148.6 -695.8 3149.8 -689Q3151 -682.1 3143.7 -680.2ZM3238.9 -423.8Q3234.5 -425.8 3230.6 -422.9L3207.7 -404.8Q3197.9 -397.5 3197.9 -387.2L3199.9 -146Q3199.9 -138.7 3205.7 -135.7L3311.2 -73.7Q3323.9 -65.9 3334.6 -79.6Q3378.6 -141.6 3368.6 -244.4Q3358.6 -347.2 3283.9 -399.9Q3270.2 -409.2 3238.9 -423.8ZM3661.3 8.8Q3654 21 3643.2 8.8Q3589.5 -58.1 3480.1 -91.8Q3471.4 -94.2 3471.6 -99.6Q3471.8 -105 3477.2 -107.4Q3508.5 -118.2 3508.5 -172.4L3507 -421.4Q3507 -426.8 3506 -429.9Q3505.1 -433.1 3506.8 -435.8Q3508.5 -438.5 3513.4 -439Q3643.2 -449.7 3744.3 -509.8Q3748.7 -512.2 3752.4 -511.2Q3756 -510.3 3756.5 -504.4Q3764.8 -451.7 3808.3 -400.9Q3832.2 -371.6 3848.1 -320.8Q3863.9 -270 3860.5 -236.3Q3855.6 -196.8 3834.6 -165.3Q3813.6 -133.8 3786.8 -107.4Q3755.1 -76.2 3718.4 -54.7Q3681.8 -33.2 3661.3 8.8ZM3608.1 -427.7 3610 -146.5Q3610 -139.2 3615.9 -136.2L3702.3 -82.5Q3715 -74.2 3725.8 -87.4Q3772.1 -137.2 3767.7 -207Q3766.8 -250.5 3750.9 -284.7Q3735 -318.8 3711.6 -345.2Q3673.5 -383.8 3653.5 -440.9Q3652.5 -443.4 3649.1 -445.1Q3645.7 -446.8 3642.7 -445.3Q3628.1 -439.9 3613.4 -436Q3608.1 -434.1 3608.1 -427.7Z';
  const SIMBOLO24 = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><defs><clipPath id="kb24"><path d="M29 51L39 43L50 31L64 41L64 75L69 71L74 76L52 96L37 85L37 55Z" fill="#000" transform="translate(12.90 11.46) scale(0.2258) translate(-51.5 -49.5)"/><path d="M51 3L64 15L51 27L38 15Z" fill="#000" transform="translate(12.90 11.46) scale(0.2258) translate(-51.5 -49.5)"/></clipPath></defs><g><g transform="translate(11.10 12.54) scale(0.2258) translate(-51.5 -49.5)"><path d="M29 51L39 43L50 31L64 41L64 75L69 71L74 76L52 96L37 85L37 55Z" fill="#0078BF"/><path d="M51 3L64 15L51 27L38 15Z" fill="#0078BF"/></g><g transform="translate(12.90 11.46) scale(0.2258) translate(-51.5 -49.5)"><path d="M29 51L39 43L50 31L64 41L64 75L69 71L74 76L52 96L37 85L37 55Z" fill="#FF48B0"/><path d="M51 3L64 15L51 27L38 15Z" fill="#FF48B0"/></g></g><g clip-path="url(#kb24)"><g transform="translate(11.10 12.54) scale(0.2258) translate(-51.5 -49.5)"><path d="M29 51L39 43L50 31L64 41L64 75L69 71L74 76L52 96L37 85L37 55Z" fill="#0A1F4D"/><path d="M51 3L64 15L51 27L38 15Z" fill="#0A1F4D"/></g></g></svg>';
  const iT = (dx, dy) => `translate(${(20 + dx).toFixed(1)} ${dy.toFixed(1)}) scale(6.781 8.4762) translate(-30 -92.5225)`;
  const iG = (fill, dx = 0, dy = 0) => `<g transform="${iT(dx, dy)}" fill="${fill}"><path d="${I_A}"/><path d="${I_B}"/></g>`;
  let nMarca = 0;
  // El tamaño lo pone el CSS (--m, el cuerpo de la letra). «dos»: la «i» en dos tintas, con 1,6 px de corrimiento a 64.
  function palabra(dos) {
    const c = 25, id = 'km' + (++nMarca);
    const i = dos ? `<defs><clipPath id="${id}"><path transform="${iT(c, -c * .6)}" d="${I_A}"/><path transform="${iT(c, -c * .6)}" d="${I_B}"/></clipPath></defs>`
      + iG(C.azul, -c, c * .6) + iG(C.rosa, c, -c * .6) + `<g clip-path="url(#${id})">${iG(PROF, -c, c * .6)}</g>` : iG(PROF);
    const vb = 'viewBox="0 -770 3925 970"';
    return `<span class="palabra" role="img" aria-label="informado"><svg class="i-chica" ${vb} aria-hidden="true">${i}</svg><svg class="resto" ${vb} aria-hidden="true"><path fill="${PROF}" d="${RESTO}"/></svg></span>`;
  }
  // La marca chica de los paneles (24 px, una tinta); en el estilo A sigue la palabra en Archivo.
  const marcaPanel = () => esA() ? '<span class="marca-c">Informado</span>' : `<span class="marca-p">${palabra(false)}</span>`;
  // En la barra de los slides va el símbolo solo (D-070).
  const marcaBarra = () => esA() ? '<span class="marca-c">Informado</span>' : `<span class="simbolo" role="img" aria-label="Informado">${SIMBOLO24}</span>`;

  // 3, 5 o 10 minutos en la apertura; «20 min · A fondo» abre «Todos los temas de hoy» (maqueta B, 18/12).
  const CANT = {3: 5, 5: 8, 10: 12};
  const VISTAS_FONDO = ['todos', 'semana', 'guardadas', 'buscar', 'ajustes'];
  const st = {
    pos: +(sessionStorage.getItem('poster_pos') || 0),
    min: +(sessionStorage.getItem('poster_min_sesion') || 0) || null,
    filtro: null, fondo: 'hoy', pintado: null, sucio: false, pila: [], busqueda: '', notasBuscadas: null, buscandoNotas: false,
  };
  let raiz = null;

  /* ---------- utilidades ---------- */
  const activo = () => leer('diseno', 'poster') === 'poster';
  // Un tiempo por defecto de 20 minutos (de antes del 18/12) equivale ahora a 10: los dos daban 12 temas.
  const minDef = () => { const m = +leer('poster_min', 5); return m === 20 ? 10 : CANT[m] ? m : 5; };
  const minutos = () => (CANT[st.min] ? st.min : minDef());
  const diarios = n => `${n} de ${activos()} diarios`;
  const y = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1];
  const dia7 = k => dias7()[k];
  // Los temas se arman con los últimos 3 días (D-079): de los 7 lugares de h.dias, solo cuentan los días de calendario
  // que toca la ventana, desde D.semana.desde. Devuelve el índice del primero (0 con la ventana de 7 días).
  const primerDia = () => Math.max(0, dias7().indexOf(D.semana.desde));
  const NOMBRE_DIA = ['el domingo', 'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 'el sábado'];
  const nombreDia = iso => NOMBRE_DIA[new Date(iso + 'T12:00:00-03:00').getUTCDay()];
  const DIA_C = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  function diaCorto(iso) {
    if (iso === D.hoy.fecha) return 'Hoy';
    const d = new Date(iso + 'T12:00:00-03:00');
    return `${DIA_C[d.getUTCDay()]} ${d.getUTCDate()}`;
  }
  // «Viernes 18 de diciembre» → «Viernes 18»
  const fechaMedia = iso => fechaLarga(iso).split(' de ')[0];
  // «Lun 21/12» → «Lun 21»
  const estadoCorto = s => String(s).replace(/ (\d+)\/\d+$/, ' $1');
  const ahora = () => horaCorta(new Date().toISOString());
  function tema(id) { return H[id] || DE_TEMA[id] || null; }

  // Los temas de hoy, en el orden de hoy.historias, que ya viene ordenado por vigencia (D-079): la app no reordena.
  function agendaHoy() {
    const vistos = new Set();
    return (D.hoy.historias || []).map(id => DE_TEMA[id]).filter(h => h && !vistos.has(h.id) && vistos.add(h.id)).slice(0, 12);
  }
  // En los nombres automáticos («Lula, cumbre y Mercosur») cada término va en negrita; los títulos del titulador, tal cual.
  function marcas(txt) {
    const partes = String(txt).split(/(, | y | e )/);
    if (partes.length < 3) return esc(txt);
    return partes.map((p, i) => i % 2 ? esc(p) : `<strong>${esc(p)}</strong>`).join('');
  }
  // Solo se marcan los nombres automáticos: un título del titulador con «y» o comas va tal cual.
  const marcasDe = h => { const n = nombre(h); return h.rotulo && n === h.rotulo && !(h.tit && h.tit.titulo === n) ? marcas(n) : esc(n); };
  const tamTitulo = t => { const n = String(t).length; const px = n <= 50 ? 32 : n <= 80 ? 28 : n <= 110 ? 25 : 22; return `min(${px}px, ${(px / 3.9).toFixed(1)}vw)`; };
  // Última nota de cada diario en un tema (la más nueva primero)
  function porDiario(h) {
    const vistos = new Set();
    return notasDe(h).filter(n => !vistos.has(n.diario) && vistos.add(n.diario));
  }
  function semanaDe(h, alto) {
    const i0 = primerDia(), v = h.dias, mx = Math.max(...v, 1), pr = v.findIndex(x => x > 0);
    let pc = 0; v.forEach((x, j) => { if (x >= v[pc]) pc = j; });
    // Si empezó el primer día de la ventana, puede venir de antes: no se dice «Viene desde…» (D-079).
    const pico = pc === 6 ? 'Hoy es su pico.' : `Su pico fue ${nombreDia(dia7(pc))}.`;
    const frase = pr < 0 ? '' : pr === 6 ? 'Apareció hoy.' : pr <= i0 ? pico : `Viene desde ${nombreDia(dia7(pr))}. ${pico}`;
    return {frase, barras: v.slice(i0).map((x, k) => { const j = i0 + k; return {l: letra(dia7(j)), h: x ? Math.max(4, Math.round(x / mx * alto)) : 2, v: x, hoy: j === 6}; })};
  }
  // Lo último del tema: el hecho más nuevo de hoy (o el más nuevo de todos), con su hora y su diario.
  // Se saltean los hechos titulados con una nota de servicio del tiempo (D-077): si ese día no queda otro, va sin «Lo último».
  const SERVICIO_TIEMPO = /^\s*(el tiempo|clima) en\s/i;
  function ultimoEvento(h) {
    const d = h.feed.find(x => x.dia === D.hoy.fecha) || h.feed[0];
    const e = d && d.eventos.find(x => !SERVICIO_TIEMPO.test(x.titulo)); if (!e) return null;
    const n = (e.notas || []).map(i => NOTA[i]).find(Boolean);
    return {titulo: e.titulo, fecha: e.fecha, hoy: d.dia === D.hoy.fecha, diario: n ? nombreDiario(n.diario) : ''};
  }
  // La bajada del slide: la de una nota en la que se basó el titulador; si no hay, la de la nota más nueva que tenga.
  function bajadaDe(h) {
    const foto = (h.tit && h.tit.foto) || [];
    const f = foto.find(x => x.bajada && x.bajada.trim());
    if (f) return {txt: f.bajada.trim(), diario: nombreDiario(f.diario)};
    const n = notasDe(h).find(x => x.bajada && x.bajada.trim());
    return n ? {txt: n.bajada.trim(), diario: nombreDiario(n.diario)} : null;
  }
  // «hoy 6:01» o «jue 17 20:30»
  const cuandoCorto = iso => `${diaCorto(diaAR(iso)).toLowerCase()} ${horaCorta(iso)}`;
  const guardado = id => !!guardadas().temas[id];
  function temaColor() { return document.querySelector('meta[name=theme-color]'); }
  function pintarBarraDelSistema(c) {
    st.barra = c; document.documentElement.style.setProperty('--p-fondo', c);
    const m = temaColor(); if (m && !document.documentElement.classList.contains('entrada')) m.setAttribute('content', c);
  }
  // Alerta oficial del SMN para el AMBA, si hay.
  function alertaAMBA() {
    const a = SMN && SMN.ok && SMN.amba && SMN.amba[0];
    if (!a) return null;
    const fen = a.evento.split(' - ')[0].toLowerCase().replace('temperaturas extremas calor', 'calor extremo').replace('temperaturas extremas frio', 'frío extremo');
    return {a, txt: `Alerta ${a.nivel ? a.nivel + ' ' : ''}por ${fen}`, hasta: a.hasta ? ` Hasta las ${horaCorta(a.hasta)}.` : ''};
  }
  const diariosAviso = p => { const v = new Set(); return p.notas.filter(n => !v.has(n.diario) && v.add(n.diario)).map(n => nombreDiario(n.diario)); };
  // Entrada (vuelta 002, D-072; index.html y poster.css). Estilo B: la primera vez del día las tintas se encuentran y la «i»
  // viaja a su lugar en la palabra (0,46 s); las otras veces del día, o con «reducir movimiento», la cabecera quieta.
  // El telón se va con un fundido de 0,18 s cuando la portada ya está dibujada: la cabecera del telón es la misma que la
  // de la apertura, así que no salta. Estilo A: sigue «Pulso» (6/12), que sube como persiana después de 0,8 s.
  function levantarEntrada() {
    const html = document.documentElement;
    if (!html.classList.contains('entrada') || st.levantando) return;
    st.levantando = true;
    const a = html.classList.contains('est-a'), quieto = !a && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minimo = a ? 800 : html.classList.contains('gesto') ? 460 : 0;
    setTimeout(() => {
      html.classList.add('sale');
      const m = temaColor(); if (m && st.barra) m.setAttribute('content', st.barra);
      setTimeout(() => { html.classList.remove('entrada', 'sale', 'gesto', 'espera'); const e = document.getElementById('entrada'); if (e) e.remove(); }, a ? 500 : quieto ? 0 : 200);
    }, Math.max(0, minimo - (performance.now() - (window.entradaDesde || 0))));
  }

  /* ---------- historias ---------- */
  function slides() {
    const ag = agendaHoy().slice(0, CANT[minutos()]);
    const l = [{t: 'apertura'}, {t: 'servicios'}];
    ag.forEach((h, i) => l.push({t: 'tema', h, i}));
    l.push({t: 'fin', n: ag.length});
    return l;
  }
  function pintarHistorias() {
    const SL = slides(), total = SL.length;
    st.pos = Math.max(0, Math.min(st.pos, total - 1));
    sessionStorage.setItem('poster_pos', st.pos);
    const sl = SL[st.pos], t = sl.t;
    const segs = Array.from({length: total - 1}, (_, j) => `<span class="${j < st.pos ? 'ya' : ''}"></span>`).join('');
    const arriba = t === 'apertura' || (t === 'fin' && esA()) ? '' : `<div class="segs${total > 20 ? ' muchos' : ''}" aria-hidden="true">${segs}</div>` + (t === 'fin' ? '' :
      `<div class="p-arriba">${marcaBarra()}<button class="p-ib" data-acc="ir" data-a="#todos" aria-label="Cerrar y ver todos los temas de hoy">${I.x}</button></div>`);
    const cf = t === 'tema' && !esA() ? cifraDe(sl.h) : null;
    const cuerpo = (esA() ? {apertura: slAperturaA, servicios: slServicios, tema: slTemaA, fin: slFinA} : {apertura: slApertura, servicios: slServicios, tema: slTema, fin: slFin})[t](sl, segs);
    base().innerHTML = `<div class="pant hist${cf ? ' con-campo' : ''}" data-slide="${t}">${cf ? campoCifra(cf) : ''}${arriba}
      <div class="escena"><button class="tap atras" data-acc="atras" aria-label="Anterior"></button><button class="tap adelante" data-acc="adelante" aria-label="Siguiente"></button>
        ${cuerpo}</div></div>`;
    pintarBarraDelSistema(papel());
    st.pintado = 'hoy'; st.sucio = false;
  }
  // El aviso de la apertura: el más urgente de hoy y mañana o, si no hay, el primero de lo que viene.
  function avisoApertura() {
    const c = avisosCerca(), urg = c.filter(p => p.estado !== 'Sin paro');
    return urg[0] || avisosLejos()[0] || c[0] || null;
  }
  function slApertura() {
    const ag = agendaHoy().length, p = avisoApertura(), al = alertaAMBA();
    const desc = m => { const n = Math.min(CANT[m], ag); if (!n) return 'Lo que te afecta';
      return m === 10 ? `${n === 1 ? 'El tema' : `Los ${n} temas`} de hoy` : `Lo que te afecta y ${plural(n, 'tema', 'temas')}`; };
    const ops = [3, 5, 10].map(m => `<button class="op" data-acc="min-ir" data-min="${m}"><span class="nu">${m}</span><span class="eti">minutos</span><span class="op-d">${desc(m)}</span></button>`).join('');
    let antes;
    if (p) antes = `<span class="eti"><span class="carm">Antes de salir · ${esc(estadoCorto(p.estado))}</span> · ${esc(p.quien)}</span>
      <span class="av-t">${esc(tituloAviso(p))}</span>${al ? `<span class="av-s">Y hay ${esc(al.txt.charAt(0).toLowerCase() + al.txt.slice(1))} en el AMBA.</span>` : ''}`;
    else if (al) antes = `<span class="eti"><span class="carm">Antes de salir · Alerta del SMN</span></span><span class="av-t">${esc(al.txt)} en el AMBA.${esc(al.hasta)}</span>`;
    else antes = `<span class="eti">Antes de salir</span><span class="av-s">Nada anunciado de tránsito ni transporte para hoy y mañana.</span>`;
    return `<div class="cont apertura">
      <div class="ap-arriba">
        <header class="cabecera"><div class="eti linea-f"><span>${esc(fechaLarga(D.hoy.fecha))}</span><span>${esc(horaCorta(D.generado))}</span></div>
          <div class="marca-m">${palabra(true)}</div><div class="doble" aria-hidden="true"></div>
          <p class="bajada-app">El día, en el tiempo que tengas</p></header>
        <button class="ap-antes" data-acc="ir" data-a="#antes">${antes}</button>
        <div class="ap-tiempo"><h1 class="h-pregunta">¿Cuánto tiempo tenés?</h1>
          <div class="ops" role="group" aria-label="Elegí cuánto tiempo tenés">${ops}</div>
          ${ag ? '' : '<p class="av-s" style="text-align:center">Todavía no hay temas de hoy</p>'}</div>
      </div>
      <a class="afondo" href="#todos" data-acc="ir" data-a="#todos">20 min · A fondo</a></div>`;
  }
  function slServicios() {
    const zs = zonasTiempo(), caba = zs.find(z => z.id === 'caba') || zs[0], gba = zs.find(z => z !== caba), al = alertaAMBA();
    const manana = caba && (caba.pronostico || [])[0];
    const extra = [al ? `<strong class="carm">${esc(al.txt)}</strong> en el AMBA.${esc(al.hasta)}` : '',
      manana ? `Mañana, ${esc(String(manana.estado).toLowerCase())}, de ${grados(manana.min)} a ${grados(manana.max)}.` : ''].filter(Boolean).join(' ');
    const clima = caba ? `<div class="cl-1"><span class="num-g">${grados(caba.temp)}</span><span class="cl-d"><span class="cl-e">${esc(caba.estado)}</span>
        <span class="fg2">${caba.id === 'caba' ? 'CABA' : esc(caba.nombre)}${caba.min != null && caba.max != null ? ` · mín. ${grados(caba.min)}, máx. ${grados(caba.max)}` : ''}</span></span></div>
        ${extra ? `<p class="cl-2">${extra}</p>` : ''}${gba ? `<p class="cl-3 fg2">Gran Buenos Aires: ${grados(gba.temp)}, ${esc(String(gba.estado).toLowerCase())}.</p>` : ''}`
      : `<p class="cl-2">No pudimos obtener el tiempo. <a href="https://www.smn.gob.ar" target="_blank" rel="noopener" style="text-decoration:underline">Consultalo en el SMN ↗</a></p>${al ? `<p class="cl-2"><strong class="carm">${esc(al.txt)}</strong> en el AMBA.${esc(al.hasta)}</p>` : ''}`;
    const nombreN = esA() ? {'Dólar BNA': ['Dólar BNA', 'venta'], 'Riesgo país': ['Riesgo país', ''], 'Inflación': ['Inflación', '']}
      : {'Dólar BNA': ['Dólar', 'BNA'], 'Riesgo país': ['Riesgo', 'país'], 'Inflación': ['Inflación', '']};
    const nums = indicadores().slice(0, 3).map(x => {
      const [n, s] = nombreN[x.n] || [x.n, ''];
      const v = x.n === 'Dólar BNA' && IND && IND.dolar ? '$' + Math.round(IND.dolar.venta).toLocaleString('es-AR') : x.n === 'Inflación' ? String(x.v).replace('%', ' %') : x.v;
      const prov = x.n === 'Inflación' && IND && IND.inflacion && IND.inflacion.provisorio;
      const sub = [s, prov ? 'provisorio' : '', x.fecha, x.viejo ? 'sin actualizar' : ''].filter(Boolean).join(' · ');
      return `<a href="${esc(x.u)}" target="_blank" rel="noopener"><span class="eti">${esc(n)}</span><span class="num-m">${esc(v)}</span><small>${esc(sub)}</small></a>`;
    }).join('');
    const cerca = avisosCerca().slice(0, 2), lejos = avisosLejos()[0];
    const item = (lab, p) => `<span class="it"><span class="eti"><span class="carm">${esc(lab)}</span> · ${esc(p.quien)}</span><span class="it-t">${esc(tituloAviso(p))} <small>${esc(diariosAviso(p).slice(0, 3).join(' · '))}</small></span></span>`;
    const items = (cerca.length ? cerca.map(p => item(p.estado, p)).join('') : '<span class="it"><span class="eti">Hoy y mañana</span><span class="it-t fg2">Nada anunciado de tránsito ni transporte.</span></span>')
      + (lejos ? item(`La semana · ${estadoCorto(lejos.estado).toLowerCase()}`, lejos).replace('class="it"', 'class="it lejos"') : '');
    const n = Math.min(CANT[minutos()], agendaHoy().length);
    return `<div class="cont tudia">
      <div class="td-arriba">
        <div class="tit-sec"><h1>Tu día</h1><span class="eti">Ahora · ${esc(ahora())}</span></div>
        <section class="td-clima">${caba && !esA() ? NUBE : ''}${clima}</section>
        ${nums ? `<section class="nums3">${nums}</section>` : ''}
        <button class="antes" data-acc="ir" data-a="#antes"><span class="antes-h"><span class="h2">Antes de salir</span>${I.chevron}</span><span class="its">${items}</span></button>
      </div>
      <button class="b-prim" data-acc="adelante">${n ? `Empezar ${n === 1 ? 'el tema' : `los ${n} temas`}` : 'Seguir'}${I.sigue}</button></div>`;
  }
  // La hora en que el titulador puso el título que se ve: la del primer título igual, contando hacia atrás en «anteriores».
  function cambioTitulo(h) {
    const t = h.tit; if (!t || !t.titulo || !t.generado) return null;
    let iso = t.generado;
    // Un cambio de mayúsculas, tildes o signos no es un título nuevo.
    const igual = x => norm(x).replace(/[^a-z0-9ñ ]/g, '').replace(/\s+/g, ' ').trim() === norm(t.titulo).replace(/[^a-z0-9ñ ]/g, '').replace(/\s+/g, ' ').trim();
    for (const a of (Array.isArray(t.anteriores) ? t.anteriores : [])) { if (a && a.titulo && igual(a.titulo) && a.generado) iso = a.generado; else break; }
    return iso;
  }
  // La cifra como imagen (D-067): la primera cifra del título que tiene unidad (%, $, US$, millones, grados, km/h, mm).
  // Sin unidad no cuenta: así no se toman años, fechas, horas ni números de orden. Se muestra tal como la escribió el título.
  const RE_CIFRA = [
    [/(^|[\s(«"])((?:US\$|u\$s|\$)\s?\d{1,3}(?:\.\d{3})*(?:,\d+)?|(?:US\$|u\$s|\$)\s?\d+(?:,\d+)?)(\s(?:mil millones|millones|millón|billones|mil)\b)?/i, m => [m[2].replace(/\s/g, ''), m[3] || '']],
    [/(^|[\s(«"])([−-]?\d+(?:,\d+)?)\s?%/, m => [m[2].replace('-', '−'), ' %']],
    [/(^|[\s(«"])([−-]?\d+(?:,\d+)?)\s?(°C|°|grados\b)/i, m => [m[2].replace('-', '−'), '°']],
    [/(^|[\s(«"])(\d+(?:,\d+)?)\s?(km\/h|mm\b|milímetros\b)/i, m => [m[2], ' ' + m[3].toLowerCase()]],
    [/(^|[\s(«"])(\d{1,3}(?:\.\d{3})*(?:,\d+)?)\s(mil millones|millones|millón)\b/i, m => [m[2], ' ' + m[3].toLowerCase()]],
  ];
  function cifraDe(h) {
    if (!h) return null;
    const t = String(nombre(h)); let mejor = null;
    RE_CIFRA.forEach(([re, f]) => { const m = re.exec(t); if (m && (!mejor || m.index < mejor.i)) mejor = {i: m.index, v: f(m)}; });
    if (!mejor) return null;
    const [num, uni] = mejor.v;
    // La referencia: los términos del rótulo automático («PBI · INDEC · recesión»); si no hay, la sección.
    const ref = h.rotulo ? String(h.rotulo).split(/, | y | e /).slice(0, 3).join(' · ') : h.seccion_nombre;
    const peso = num.length + uni.length * 0.5, px = Math.max(56, Math.min(128, Math.floor(342 / (peso * 0.56))));
    return {num, uni, ref, px};
  }
  // El campo de imagen a sangre (D-068, maqueta I4): fondo arena, trama de puntos azules y un triángulo rosa a la derecha.
  function campoCifra(cf) {
    return `<div class="campo" aria-hidden="true">
      <svg class="campo-f" viewBox="0 0 390 320" preserveAspectRatio="xMaxYMax slice"><defs><pattern id="trama-c" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.6" fill="${C.azul}"/></pattern></defs><rect x="214" y="0" width="176" height="320" fill="url(#trama-c)" opacity=".35"/><path d="M214 96L390 266V320H214Z" fill="${C.rosa}" opacity=".35" style="mix-blend-mode:multiply"/></svg>
      <svg class="campo-f"><filter id="grano-c"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .11  0 0 0 0 .09  0 0 0 0 .07  0 0 0 .32 0"/></filter><rect width="100%" height="100%" filter="url(#grano-c)"/></svg>
      <div class="cf"><span class="cf-n" style="font-size:min(${cf.px}px,${(cf.px / 3.9).toFixed(1)}vw,${(cf.px / 8.44).toFixed(1)}dvh)">${esc(cf.num)}${cf.uni ? `<span class="cf-u">${esc(cf.uni)}</span>` : ''}</span>
        <span class="eti">${esc(cf.ref)}</span></div></div>`;
  }
  // El tema (D-065, maquetas E1 e I4): sección y sello, título, lo último; abajo, el número del tema y las acciones.
  function slTema(sl) {
    const h = sl.h, nom = nombre(h), g = guardado(h.id), n = Math.min(CANT[minutos()], agendaHoy().length), u = ultimoEvento(h);
    const cambio = cambioTitulo(h), sello = cambio && diaAR(cambio) === D.hoy.fecha ? `<span class="eti sello">Hecho nuevo · ${esc(horaCorta(cambio))}</span>` : '';
    const cf = cifraDe(h);
    return `<div class="cont tema${cf ? ' con-cifra' : ''}">
      <div class="tm-arriba">
        <div class="tm-sec"><div class="tm-etis"><span class="eti">${esc(h.seccion_nombre)}</span>${sello}</div>${cf ? '' : pictoSec(h.seccion, 64, 55)}</div>
        <h1 class="tt-t" style="font-size:${tamTitulo(nom)}">${marcasDe(h)}</h1>
        ${u ? `<div class="ult"><span class="eti">Lo último · ${esc(u.hoy ? horaCorta(u.fecha) : cuandoCorto(u.fecha))}${u.diario ? ` · <span class="fg2">${esc(u.diario)}</span>` : ''}</span><p>${esc(u.titulo)}</p></div>` : ''}
      </div>
      <div class="tm-acc"><span class="tm-meta">Tema ${sl.i + 1} de ${n} · ${diarios(h.n_diarios)}${h.tapas ? ` · en tapa de ${h.tapas}` : ''}</span>
        <div class="tm-bot"><button class="b-prim" data-acc="ir" data-a="#tema/${h.id}">Leer más${I.sigue}</button>
          <button class="ib" data-acc="guardar" data-id="${h.id}" aria-pressed="${g}" aria-label="${g ? 'Guardado. Tocá para quitarlo' : 'Guardar'}">${I.guardar}</button>
          <button class="ib" data-acc="compartir" data-id="${h.id}" aria-label="Compartir">${I.compartir}</button></div></div></div>`;
  }
  // Cierre: las preguntas se ven, pero todavía no hacen nada (Nico, 18/12): esperan el servicio de feedback.
  function slFin(sl) {
    const preg = q => `<fieldset class="preg"><legend>${q}</legend><div class="dos"><button class="b-sn" type="button">Sí</button><button class="b-sn" type="button">No</button></div></fieldset>`;
    return `<div class="cont fin">
      <div class="fin-arriba"><section class="fin-cab">${ESTRELLA}<h1 class="marca-g fin-t">Ya estás<br>al día</h1>
        <span class="eti fg2">${esc(fechaMedia(D.hoy.fecha))} · actualizado ${esc(horaCorta(D.generado))} · ${sl.n ? plural(sl.n, 'tema', 'temas') : 'todavía sin temas de hoy'}</span></section>
        <div class="pregs">${preg('¿Te sentiste al día?')}${preg('¿Algo de esto te afecta?')}</div></div>
      <nav class="fin-nav"><button data-acc="inicio">Volver al principio</button><button class="fg2" data-acc="ir" data-a="#todos">Todos los temas de hoy</button></nav></div>`;
  }
  /* ---------- historias, estilo A «Diario» ---------- */
  function avisoTexto(p, al) {
    if (p) return `<span class="eti">Antes de salir · ${esc(estadoCorto(p.estado))} · ${esc(p.quien)}</span><span class="av-t">${esc(tituloAviso(p))}</span>${al ? `<span class="av-s">Y hay ${esc(al.txt.charAt(0).toLowerCase() + al.txt.slice(1))} en el AMBA.</span>` : ''}`;
    if (al) return `<span class="eti">Antes de salir · Alerta del SMN</span><span class="av-t">${esc(al.txt)} en el AMBA.${esc(al.hasta)}</span>`;
    return `<span class="eti">Antes de salir</span><span class="av-s">Nada anunciado de tránsito ni transporte para hoy y mañana.</span>`;
  }
  function slAperturaA() {
    const ag = agendaHoy().length;
    const lema = {3: 'Lo que te afecta y lo más importante', 5: 'Lo que te afecta y los temas del día', 10: 'Todo lo de hoy'};
    const ops = [3, 5, 10].map(m => { const n = Math.min(CANT[m], ag);
      return `<button class="op-a" data-acc="min-ir" data-min="${m}"><span class="nu">${m}</span><span class="op-c"><span class="eti">Minutos · ${plural(n, 'tema', 'temas')}</span><span class="op-d">${n ? lema[m] : 'Lo que te afecta'}</span></span>${I.sigue}</button>`; }).join('');
    return `<div class="cont apertura-a">
      <div class="ap-arriba">
        <header class="cabecera-a"><div class="marca-a">Informado</div><div class="filete6" aria-hidden="true"></div>
          <div class="eti linea-a"><span>${esc(fechaLarga(D.hoy.fecha))}</span><span>Actualizado ${esc(horaCorta(D.generado))}</span></div></header>
        <button class="ap-antes-a" data-acc="ir" data-a="#antes">${avisoTexto(avisoApertura(), alertaAMBA())}</button>
        <div class="ap-tiempo"><h1 class="h-pregunta">¿Cuánto tiempo tenés?</h1>
          <div class="ops-a" role="group" aria-label="Elegí cuánto tiempo tenés">${ops}</div>
          ${ag ? '' : '<p class="av-s">Todavía no hay temas de hoy</p>'}</div>
      </div>
      <a class="afondo" href="#todos" data-acc="ir" data-a="#todos">20 min · A fondo: ${ag > 1 ? `los ${Math.min(12, ag)} temas` : 'los temas'} y cómo los cuenta cada diario</a></div>`;
  }
  // «Desde el vie 11/12»: el día de la nota más vieja del tema. Si cae en el primer día de la ventana de los temas,
  // el tema puede venir de antes, y no se dice (D-079).
  function desdeA(h) {
    const ns = notasDe(h); if (!ns.length) return '';
    const iso = diaAR(ns[ns.length - 1].fecha); if (iso === D.hoy.fecha) return 'Desde hoy';
    if (iso <= dia7(primerDia())) return '';
    const d = new Date(iso + 'T12:00:00-03:00');
    return `Desde el ${DIA_C[d.getUTCDay()].toLowerCase()} ${fechaCorta(iso)}`;
  }
  function slTemaA(sl) {
    const h = sl.h, nom = nombre(h), g = guardado(h.id), b = bajadaDe(h), u = ultimoEvento(h);
    const deTit = h.tit && h.tit.generado ? ` · título ${diaAR(h.tit.generado) === D.hoy.fecha ? 'de' : 'del'} ${cuandoCorto(h.tit.generado)}` : '';
    const n = String(sl.i + 1).padStart(2, '0'), px = String(nom).length <= 60 ? 36 : String(nom).length <= 95 ? 30 : 26;
    return `<div class="cont tema-a">
      <div class="tm-arriba">
        <div class="sec-a"><span class="sec-l">${formaSec(h.seccion)}${esc(h.seccion_nombre)}</span>
          <div class="num-fila"><span class="num-xl">${n}</span><span class="eti meta-a"><span>${diarios(h.n_diarios)}</span>${h.tapas ? `<span>En tapa de ${h.tapas}</span>` : ''}${desdeA(h) ? `<span>${esc(desdeA(h))}</span>` : ''}</span></div>
          <div class="filete6" aria-hidden="true"></div></div>
        <h1 class="tt-a" style="font-size:min(${px}px, ${(px / 3.9).toFixed(1)}vw)">${marcasDe(h)}</h1>
        ${b ? `<div class="baj"><p>${esc(b.txt)}</p><span class="eti fg2 fuente">Bajada de ${esc(b.diario)}${esc(deTit)}</span></div>` : ''}
        ${u ? `<div class="ult"><span class="eti"><span class="${u.hoy ? 'rojo' : ''}">Lo último · ${esc(cuandoCorto(u.fecha))}</span>${u.diario ? ` · ${esc(u.diario)}` : ''}</span><p>${esc(u.titulo)}</p></div>` : ''}
      </div>
      <div class="tm-acc"><button class="b-prim" data-acc="ir" data-a="#tema/${h.id}">Leer más${I.sigue}</button>
        <div class="dos"><button class="b-sec" data-acc="guardar" data-id="${h.id}" aria-pressed="${g}">${I.guardar}${g ? 'Guardado' : 'Guardar'}</button>
        <button class="b-sec" data-acc="compartir" data-id="${h.id}">${I.compartir}Compartir</button></div></div></div>`;
  }
  // Cierre A: bloque rojo arriba con su propia barra de avance. Las preguntas se ven, pero todavía no hacen nada (Nico, 18/12).
  function slFinA(sl, segs) {
    const preg = q => `<fieldset class="preg"><legend>${q}</legend><div class="dos"><button class="b-sn" type="button">Sí</button><button class="b-sn" type="button">No</button></div></fieldset>`;
    const resto = agendaHoy().length - sl.n;
    return `<div class="cont fin-a">
      <section class="fin-rojo"><div class="segs" aria-hidden="true">${segs}</div>
        <div class="fin-r-t"><h1 class="marca-a fin-t">Ya estás<br>al día.</h1>
        <span class="eti">${esc(fechaMedia(D.hoy.fecha))} · actualizado ${esc(horaCorta(D.generado))} · ${sl.n ? plural(sl.n, 'tema', 'temas') : 'todavía sin temas de hoy'}</span></div></section>
      <div class="pregs">${preg('¿Te sentiste al día?')}${preg('¿Algo de esto te afecta?')}</div>
      <nav class="fin-nav"><button data-acc="inicio">Volver al principio</button><button class="fg2" data-acc="ir" data-a="#todos">${resto > 0 ? `Seguir: ${resto === 1 ? 'el otro tema' : `los otros ${resto} temas`}` : 'Todos los temas de hoy'}</button></nav></div>`;
  }
  function mover(d) { st.pos += d; pintarHistorias(); }

  /* ---------- panel y vistas de lista ---------- */
  function filaTema(h, n, detalle = true) {
    return `<li><button class="p-fila${n ? '' : ' sin-n'}" data-acc="ir" data-a="#tema/${h.id}">${n ? `<span class="n">${n}</span>` : ''}
      <span class="c"><span class="eti">${esA() ? formaSec(h.seccion) : ''}${esc(h.seccion_nombre)}</span><span class="r">${marcasDe(h)}</span>
      ${detalle ? `<span class="p-d">${diarios(h.n_diarios)}${h.hoy ? ` · ${plural(h.hoy, 'nota', 'notas')} hoy` : ''}</span>` : ''}</span></button></li>`;
  }
  function cabPanel(conAtras) {
    return `<div class="p-cab"><span class="izq">${conAtras ? `<button class="p-ib" data-acc="volver" aria-label="Volver">${I.atras}</button>` : ''}${marcaPanel()}</span>
      <button class="p-ib x" data-acc="ir" data-a="#hoy" aria-label="Volver a las historias">${I.x}</button></div>`;
  }
  const tituloPanel = (t, sub) => `<div class="p-tit"><h1>${esc(t)}</h1>${sub ? `<span class="eti fg2">${sub}</span>` : ''}</div>`;
  function pantallaPanel(conAtras, html) {
    base().innerHTML = `<div class="pant p-panel">${cabPanel(conAtras)}<div class="p-scroll">${html}</div></div>`;
    pintarBarraDelSistema(papel());
  }
  function pintarTodos() {
    const ag = agendaHoy(), secs = Object.keys(D.secciones).filter(s => ag.some(h => h.seccion === s));
    if (st.filtro && !secs.includes(st.filtro)) st.filtro = null;
    const l = ag.filter(h => !st.filtro || h.seccion === st.filtro);
    const filtros = [['', 'Todo'], ...secs.map(s => [s, D.secciones[s]])].map(([k, n]) => `<button class="ch" data-acc="filtro" data-f="${k}" aria-pressed="${(st.filtro || '') === k}">${esc(n)}</button>`).join('');
    const reps = esNico() ? recibidos().filter(r => r.estado === 'nuevo').length + pendientes().length : pendientes().length;
    const nc = avisosCerca().length;
    pantallaPanel(false, `
      <section class="p-sec">${tituloPanel('Todos los temas de hoy', `${esc(fechaMedia(D.hoy.fecha))} · ${plural(l.length, 'tema', 'temas')} · actualizado ${esc(horaCorta(D.generado))}`)}
        ${secs.length > 1 ? `<div class="filtros" role="group" aria-label="Filtrar por sección">${filtros}</div>` : ''}
        ${l.length ? `<ol class="lista">${l.map(h => filaTema(h, String(ag.indexOf(h) + 1).padStart(2, '0'), false)).join('')}</ol>` : '<p class="vacio-p">Todavía no hay temas cubiertos por dos o más diarios hoy.</p>'}</section>
      <nav class="accesos" aria-label="Más secciones">${[
        ['#antes', 'Antes de salir', nc ? `Hoy y mañana: ${plural(nc, 'aviso', 'avisos')}` : 'Hoy y mañana: nada anunciado'],
        ['#guardadas', 'Guardadas', 'Temas y notas que guardaste'],
        ['#buscar', 'Buscar', 'Un tema, una persona, un lugar'],
        ['#ajustes', 'Ajustes', `Tiempo por defecto${reps ? `, ${plural(reps, 'reporte', 'reportes')} sin enviar` : ' y reportes'}`],
      ].map(([a, n, d]) => `<a href="${a}" data-acc="ir" data-a="${a}"><span><b>${n}</b><small>${esc(d)}</small></span>${I.chevron}</a>`).join('')}</nav>`);
  }
  function pintarSemana() {
    const c = cur(), l = HS.filter(h => enSemana(h, c)).sort((a, b) => a.puesto - b.puesto);
    pantallaPanel(true, `<section class="p-sec">${tituloPanel('La semana', `${esc(diaSemana(D.semana.desde))} al ${esc(diaSemana(D.semana.hasta))}`)}
      <p class="p-expl">${ordenSemana() === 'variedad' ? 'Hasta dos temas por sección' : 'Los 12 temas que más diarios cubrieron y que más veces fueron tapa'}${c.sumados.length || c.quitados.length ? ', con los cambios que hiciste' : ''}.</p>
      ${l.length ? `<ol class="lista">${l.map(h => filaTema(h, String(h.puesto).padStart(2, '0'))).join('')}</ol>` : '<p class="vacio-p">No hay temas en la semana.</p>'}</section>`);
  }
  function pintarGuardadas() {
    const g = guardadas(), temas = Object.values(g.temas).sort((a, b) => b.guardado.localeCompare(a.guardado)), notas = Object.values(g.notas);
    const fila = t => { const h = tema(t.id); return h ? filaTema(h, '') : `<li><button class="p-fila sin-n" data-acc="ir" data-a="#tema/${esc(t.id)}"><span class="c"><span class="eti">${esc(t.seccion_nombre || '')}</span><span class="r">${esc(t.titulo)}</span><span class="p-d">Ya no está entre los temas actuales</span></span></button></li>`; };
    pantallaPanel(true, `<section class="p-sec">${tituloPanel('Guardadas', plural(temas.length, 'tema', 'temas'))}
      ${temas.length ? `<ol class="lista">${temas.map(fila).join('')}</ol>` : '<p class="vacio-p">Todavía no guardaste temas. Tocá «Guardar» en un tema o en «Leer más».</p>'}</section>
      ${notas.length ? `<section class="p-sec"><h2>Notas guardadas</h2><div class="lista">${notas.map(n => `<a class="nota-f" href="${esc(n.url)}" target="_blank" rel="noopener"><span><span class="eti">${esc(nombreDiario(n.diario))}</span><span class="p-t">${esc(n.titulo)}</span></span>${I.sale}</a>`).join('')}</div></section>` : ''}
      <p class="p-expl">Todo se guarda en este celular, igual que en el diseño actual.</p>`);
  }
  function resultadosTemas(texto) {
    const ws = norm(texto).split(/\s+/).filter(w => w.length > 2);
    if (!ws.length) return '';
    const hits = HS.filter(h => { const t = norm(nombre(h) + ' ' + h.feed.map(d => d.eventos.map(e => e.titulo).join(' ')).join(' ')); return ws.every(w => t.includes(w)); }).slice(0, 12);
    return hits.length ? `<ol class="lista">${hits.map(h => filaTema(h, '')).join('')}</ol>` : '<p class="vacio-p">Ninguno de los temas actuales tiene esas palabras.</p>';
  }
  function resultadosNotas() {
    if (st.buscandoNotas) return '<p class="vacio-p">Buscando…</p>';
    if (!st.notasBuscadas) return '';
    const ws = norm(st.notasBuscadas.texto).split(/\s+/).filter(w => w.length > 2);
    const hits = (busqueda || []).filter(n => { const t = norm(n.t); return ws.length && ws.every(w => t.includes(w)); }).slice(0, 60);
    return `<h2>${plural(hits.length, 'nota', 'notas')}</h2>` + (hits.length
      ? `<div class="lista">${hits.map(n => `<a class="nota-f" href="${esc(n.u)}" target="_blank" rel="noopener"><span><span class="eti">${esc(nombreDiario(n.d))} · ${esc(n.f.slice(8, 10) + '/' + n.f.slice(5, 7))}</span><span class="p-t">${esc(n.t)}</span></span>${I.sale}</a>`).join('')}</div>`
      : '<p class="vacio-p">No hay notas con esas palabras. Probá con menos palabras.</p>');
  }
  function pintarBuscar() {
    pantallaPanel(true, `<section class="p-sec">${tituloPanel('Buscar', '')}
      <label class="buscador">${I.lupa}<input id="p-buscar" type="search" value="${esc(st.busqueda)}" placeholder="Un tema, una persona, un lugar" autocomplete="off" enterkeyhint="search" aria-label="Buscar"></label>
      <div id="p-res-temas">${resultadosTemas(st.busqueda)}</div>
      <button class="b-sec ancho" data-acc="buscar-notas">Buscar en todas las notas de la semana</button>
      <div id="p-res-notas" class="p-sec">${resultadosNotas()}</div></section>`);
  }
  async function buscarNotas() {
    const v = ((document.getElementById('p-buscar') || {}).value || st.busqueda).trim();
    if (!v) { toast('Escribí qué buscar'); return; }
    st.busqueda = v; st.buscandoNotas = true;
    const el = document.getElementById('p-res-notas'); if (el) el.innerHTML = resultadosNotas();
    try { if (!busqueda) busqueda = await (await fetch('datos/notas_semana.json', {cache: 'no-cache'})).json(); }
    catch (e) { st.buscandoNotas = false; toast('No se pudo buscar: revisá la conexión'); return; }
    st.buscandoNotas = false; st.notasBuscadas = {texto: v};
    const el2 = document.getElementById('p-res-notas'); if (el2) el2.innerHTML = resultadosNotas();
  }
  function pintarAjustes() {
    const m = minDef(), nico = esNico(), np = pendientes().length, nr = recibidos().filter(r => r.estado === 'nuevo').length;
    const ops = [3, 5, 10].map(k => `<button class="op" data-acc="min-def" data-min="${k}" aria-pressed="${k === m}"><span class="nu">${k}</span><span class="eti">minutos</span><span class="op-d">${plural(CANT[k], 'tema', 'temas')}</span></button>`).join('');
    pantallaPanel(true, `<section class="p-sec">${tituloPanel('Ajustes', '')}
      <div class="ajuste"><b class="eti">Tiempo por defecto</b><p>Con cuánto tiempo arrancan las historias cada vez que abrís Informado.</p><div class="ops" role="group" aria-label="Tiempo por defecto">${ops}</div></div>
      <div class="ajuste"><b class="eti">Reportes de errores</b>${nico
        ? `<p>Modo Nico: la banderita abre GitHub con el error ya escrito.${np + nr ? ` Tenés ${plural(np + nr, 'reporte', 'reportes')} para revisar.` : ''}</p><button class="b-sec ancho" data-acc="ir" data-a="#reportes">Cargar reportes recibidos</button>`
        : `<p>${np ? `Tenés ${plural(np, 'reporte', 'reportes')} sin enviar.` : 'Usá la banderita de «Leer más» para avisar de un error. Los reportes quedan guardados acá hasta que se los mandes a Nico.'}</p>${np ? '<button class="b-sec ancho" data-acc="enviar-reportes">Enviar reportes</button>' : ''}`}</div>
      <div class="ajuste"><b class="eti">Estilo</b><p>Las dos versiones del artefacto «Estilo: dos versiones». Queda guardado en este celular.</p>
        <div class="ops" role="group" aria-label="Estilo">${[['a', 'A', 'Diario'], ['b', 'B', 'Cabecera']].map(([k, l, d]) => `<button class="op" data-acc="estilo" data-e="${k}" aria-pressed="${estilo() === k}"><span class="nu">${l}</span><span class="op-d">${d}</span></button>`).join('')}</div></div>
      <div class="ajuste"><b class="eti">Diseño</b><p>Estás probando el diseño <b>Póster</b>. Lo que guardaste, tus reportes y tu semana son los mismos en los dos diseños.</p>
        <button class="b-prim" data-acc="diseno-actual">Volver al diseño actual</button></div></section>`);
  }

  /* ---------- hojas ---------- */
  // pie: una barra fija abajo (D-066). cerrar: la acción de la X y del velo (las hojas de reporte vuelven a «Leer más»).
  function hojaHTML(etiqueta, cab, titulo, cuerpo, {pie = '', cerrar = 'volver', id = '', clase = ''} = {}) {
    const ac = `data-acc="${cerrar}"${id ? ` data-id="${esc(id)}"` : ''}`;
    return `<div class="capa"><button class="velo-p" ${ac} aria-label="Cerrar" tabindex="-1"></button>
      <div class="hoja-p${clase ? ' ' + clase : ''}${pie ? ' con-pie' : ''}" role="dialog" aria-modal="true" aria-label="${esc(etiqueta)}">
      <div class="h-cab"><div><span class="eti">${cab}</span><h2>${esc(titulo)}</h2></div><button class="p-ib" ${ac} aria-label="${cerrar === 'volver' ? 'Cerrar' : 'Volver'}">${I.x}</button></div>
      <div class="h-scroll">${cuerpo}</div>${pie}</div></div>`;
  }
  function hojaTema(id) {
    const h = tema(id);
    if (!h) return hojaGuardada(id);
    if (esA()) return hojaTemaA(h);
    // «Leer más» L2 (D-064 y D-066): sin la semana ni «Cómo siguió»; la lista solo con títulos y, abajo, una barra fija
    // con Guardar, Compartir y Reportar. Las notas ya no tienen banderita: se reportan desde «Reportar».
    const g = guardado(h.id), notas = porDiario(h), faltan = Object.keys(D.diarios).filter(k => D.diarios[k].activo !== false && !notas.some(n => n.diario === k));
    const barra = `<div class="h-barra"><button data-acc="guardar" data-id="${h.id}" aria-pressed="${g}">${I.guardar}${g ? 'Guardado' : 'Guardar'}</button>
      <button data-acc="compartir" data-id="${h.id}">${I.compartir}Compartir</button>
      <button data-acc="reportar" data-id="${h.id}">${I.bandera}Reportar</button></div>`;
    return hojaHTML('Leer más', `${esc(h.seccion_nombre)} · ${diarios(h.n_diarios)}`, nombre(h), `
      <section class="h-sec"><h3 class="eti">Leé la nota en cada diario</h3>
        ${notas.map(n => `<a class="lee2" href="${esc(n.url)}" target="_blank" rel="noopener"><span class="eti">${esc(nombreDiario(n.diario))} <span class="fg2">· ${esc(diaCorto(diaAR(n.fecha)).toLowerCase())} ${esc(horaCorta(n.fecha))}</span></span>
          <span class="p-t">${esc(n.titulo)} <span class="sale">${I.sale}</span></span></a>`).join('')}
        ${faltan.length ? `<p class="faltan">${faltan.length === 1 ? 'No lo cubrió' : 'No lo cubrieron'}: ${esc(y(faltan.map(nombreDiario)))}.</p>` : ''}</section>`, {pie: barra});
  }
  // Reportar (D-066, maquetas E3 y E4): primero qué está mal; si es una nota, cuál. Después sigue la hoja de app.js.
  function hojaReportar(id) {
    const h = tema(id); if (!h) return hojaTema(id);
    const fila = (acc, t, d) => `<button class="rep-op" data-acc="${acc}" data-id="${h.id}"><span><b>${t}</b><small>${d}</small></span>${I.chevron}</button>`;
    return hojaHTML('Reportar un error', 'Reportar un error', '¿Qué está mal?', `
      <div class="rep-ops">${fila('rep-titulo', 'El título', 'Dice algo que no pasó, toma una reacción, no se entiende')}
        ${fila('rep-tema', 'El tema', 'Mezcla asuntos, debería unirse con otro, no es un tema')}
        ${fila('rep-nota', 'Una nota', 'No pertenece a este tema, es de servicio, está repetida')}</div>
      <p class="p-expl">${esNico() ? 'Modo Nico: se abre GitHub con el error ya escrito.' : 'El reporte queda guardado en tu celular hasta que se lo mandes a Nico.'}</p>`, {cerrar: 'rep-volver', id: h.id, clase: 'corta'});
  }
  function hojaQueNota(id) {
    const h = tema(id); if (!h) return hojaTema(id);
    return hojaHTML('Reportar una nota', 'Reportar · Una nota', '¿Qué nota?', `
      <div class="rep-notas" role="radiogroup" aria-label="Elegí la nota">${porDiario(h).map(n => `<label class="rep-n"><input type="radio" name="rep-nota" value="${esc(n.id)}">
        <span><span class="eti">${esc(nombreDiario(n.diario))}</span><span class="p-t">${esc(n.titulo)}</span></span></label>`).join('')}</div>`,
      {pie: `<div class="h-pie"><button class="b-prim" data-acc="rep-seguir" data-id="${h.id}">Seguir${I.sigue}</button></div>`, cerrar: 'rep-volver', id: h.id});
  }
  // «Leer más» del estilo A: las dos pantallas «a fondo» de la maqueta (A4 y A5) en una hoja.
  function hojaTemaA(h) {
    const g = guardado(h.id), notas = porDiario(h);
    const orden = notas.slice().sort((a, b) => (a.home_mejor_pos ?? 1e9) - (b.home_mejor_pos ?? 1e9));
    const faltan = Object.keys(D.diarios).filter(k => D.diarios[k].activo !== false && !notas.some(n => n.diario === k));
    // Solo los días de calendario que toca la ventana de los temas (D-079).
    const i0 = primerDia(), ventana = h.dias.slice(i0), mx = Math.max(...ventana, 1), total = ventana.reduce((a, b) => a + b, 0);
    const cols = `grid-template-columns:repeat(${ventana.length},minmax(0,1fr))`;
    const barras = ventana.map((v, k) => { const j = i0 + k; return `<div class="c"><span class="eti${j === 6 ? ' rojo' : ''}">${v}</span><span class="barra-a${j === 6 ? ' hoy' : ''}" style="height:${v ? Math.max(4, Math.round(v / mx * 64)) : 2}px"></span></div>`; }).join('');
    const dias = ventana.map((_, k) => { const j = i0 + k, iso = dia7(j), d = new Date(iso + 'T12:00:00-03:00');
      return `<span class="${j === 6 ? 'rojo' : ''}">${j === 6 ? 'Hoy' : DIA_C[d.getUTCDay()]}<br>${d.getUTCDate()}</span>`; }).join('');
    const avance = h.feed.map(d => {
      const e = d.eventos[0], ns = [...new Set(d.eventos.flatMap(x => x.notas))].map(i => NOTA[i]).filter(Boolean);
      const ds = [...new Set(ns.map(n => nombreDiario(n.diario)))], hoy = d.dia === D.hoy.fecha;
      return `<div class="hito"><span class="eti"><span class="${hoy ? 'rojo' : ''}">${esc(diaCorto(d.dia))} ${hoy ? '' : '· '}${esc(horaCorta(e.fecha))}</span> · ${esc(ds.length <= 3 ? ds.join(', ') : ds.length + ' diarios')}</span><p>${esc(e.titulo)}</p></div>`;
    }).join('');
    return hojaHTML('Leer más', 'A fondo', nombre(h), `
      <div class="h-acc"><button class="b-sec" data-acc="guardar" data-id="${h.id}" aria-pressed="${g}">${I.guardar}${g ? 'Guardado' : 'Guardar'}</button>
        <button class="b-sec" data-acc="compartir" data-id="${h.id}">${I.compartir}Compartir</button>
        <button class="b-sec" data-acc="reportar-tema" data-id="${h.id}">${I.bandera}Reportar</button></div>
      <section class="h-sec"><span class="sec-l">${formaSec(h.seccion)}${esc(h.seccion_nombre)}</span>
        <h3 class="h-a">Cómo lo titula cada diario</h3><p class="p-expl">La última nota de cada uno, en el orden del lugar que le dio en su portada web.</p>
        <div class="filete6" aria-hidden="true"></div>
        ${orden.map(n => `<div class="lee"><a href="${esc(n.url)}" target="_blank" rel="noopener"><span><span class="eti">${esc(nombreDiario(n.diario))}${n.home_mejor_pos ? ` #${n.home_mejor_pos}` : ' · fuera de portada'}</span><span class="p-t">${esc(n.titulo)}</span></span>${I.sale}</a>
          <button class="p-flag" data-acc="reportar-nota" data-id="${esc(n.id)}" aria-label="Reportar un error con esta nota">${I.bandera}</button></div>`).join('')}
        ${faltan.map(k => `<div class="lee no-pub"><span><span class="eti">${esc(nombreDiario(k))}</span><span class="p-t">No lo publicó.</span></span></div>`).join('')}</section>
      <section class="h-sec"><h3 class="h-a">Cómo fue avanzando</h3><span class="eti">${plural(total, 'nota', 'notas')} en ${ventana.length} días · ${diarios(h.n_diarios)}</span>
        <figure class="barras-a" role="img" aria-label="${esc(semanaDe(h, 64).frase)}"><div class="b-fila" style="${cols}">${barras}</div><div class="b-dias eti" aria-hidden="true" style="${cols}">${dias}</div></figure>
        <div class="hitos">${avance}</div></section>`);
  }
  function hojaGuardada(id) {
    const t = guardadas().temas[id];
    if (!t) return hojaHTML('Tema', 'Informado', 'Este tema ya no está', '<p class="vacio-p">Este tema ya no está entre los temas actuales.</p>');
    return hojaHTML('Tema guardado', `${esc(t.seccion_nombre || '')} · guardado`, t.titulo, `
      <div class="h-acc" style="grid-template-columns:1fr"><button class="b-sec" data-acc="quitar-guardado" data-id="${esc(t.id)}" aria-pressed="true">${I.guardar}Quitar de Guardadas</button></div>
      <section class="h-sec"><h3 class="eti">Ya no está entre los temas actuales. Estas son las notas que tenía cuando lo guardaste</h3>
        ${(t.notas || []).map(n => `<div class="lee"><a href="${esc(n.url)}" target="_blank" rel="noopener"><span><span class="eti">${esc(nombreDiario(n.diario))}</span><span class="p-t">${esc(n.titulo)}</span></span>${I.sale}</a><span></span></div>`).join('')}</section>`);
  }
  function hojaAvisos() {
    const c = avisosCerca(), hoyL = c.filter(p => CERCA[p.estado] === 'hoy'), man = c.filter(p => CERCA[p.estado] === 'manana'), lej = avisosLejos();
    const aviso = p => {
      const vistos = new Set(), ns = p.notas.filter(n => !vistos.has(n.diario) && vistos.add(n.diario)), h = p.tema_id && DE_TEMA[p.tema_id];
      return `<div class="aviso-p"><span class="p-tipo"><span class="eti"><span class="${p.estado === 'Sin paro' ? '' : 'carm'}">${esc(p.estado)}</span> · ${esc(p.quien)}</span>
        ${p.notas[0] ? `<button class="p-flag" data-acc="reportar-aviso" data-id="${esc(p.notas[0].id)}" aria-label="Reportar un error con este aviso">${I.bandera}</button>` : ''}</span>
        <p>${esc(tituloAviso(p))}</p><span class="p-links">${ns.map(n => `<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(nombreDiario(n.diario))} ↗</a>`).join('')}${h ? `<a href="#tema/${h.id}" data-acc="ir" data-a="#tema/${h.id}">Ver el tema →</a>` : ''}</span></div>`;
    };
    const bloque = (tit, l, vacio) => `<section class="h-sec"><h3 class="eti">${tit}</h3>${l.length ? l.map(aviso).join('') : `<p class="vacio-p">${vacio}</p>`}</section>`;
    const a = SMN && SMN.ok && SMN.amba && SMN.amba[0];
    const alerta = a ? `<div class="alerta-p"><b class="eti">Alerta oficial del SMN</b><span>${esc(a.evento)}${a.hasta ? ` · hasta las ${esc(horaCorta(a.hasta))} del ${esc(fechaCorta(a.hasta.slice(0, 10)))}` : ''}</span><span>${esc(a.zonas.slice(0, 6).join(', '))}${a.zonas.length > 6 ? ` y ${a.zonas.length - 6} zonas más` : ''}. <a href="${esc(SMN.url)}" target="_blank" rel="noopener">Ver en el SMN ↗</a></span></div>` : '';
    const ind = indicadores();
    return hojaHTML('Antes de salir', 'Tránsito y transporte', 'Antes de salir', `${alerta}
      <p class="p-expl">Lo que afecta el tránsito y el transporte (cortes, paros de transporte, desvíos), según lo que publicaron los diarios.</p>
      ${bloque('Hoy', hoyL, 'Nada anunciado para hoy.')}${bloque('Mañana', man, 'Nada anunciado para mañana.')}${bloque('Lo que viene', lej, 'Nada anunciado para los próximos días.')}
      ${ind.length ? `<section class="h-sec"><h3 class="eti">Los números</h3>${ind.map(x => `<a class="ind-p" href="${esc(x.u)}" target="_blank" rel="noopener"><span><span class="eti">${esc(x.n)}</span><small>${esc(x.f)} · ${esc(x.fecha)}${x.viejo ? ' · sin actualizar' : ''} ↗</small></span><b>${esc(x.v)}</b></a>`).join('')}</section>` : ''}`);
  }

  /* ---------- armado ---------- */
  function asegurarRaiz() {
    if (raiz && document.body.contains(raiz)) return raiz;
    raiz = document.getElementById('poster');
    if (!raiz) { raiz = document.createElement('div'); raiz.id = 'poster'; document.body.appendChild(raiz); }
    raiz.innerHTML = GRANO + '<div class="p-base"></div><div class="p-capa"></div>';
    raiz.addEventListener('click', alTocar);
    raiz.addEventListener('input', e => { if (e.target.id === 'p-buscar') { st.busqueda = e.target.value; st.notasBuscadas = null; const r = document.getElementById('p-res-temas'); if (r) r.innerHTML = resultadosTemas(st.busqueda); const n = document.getElementById('p-res-notas'); if (n) n.innerHTML = ''; } });
    raiz.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'p-buscar') { e.preventDefault(); buscarNotas(); } });
    let x0 = null, y0 = null;
    raiz.addEventListener('touchstart', e => { if (e.target.closest('.hist .escena') && !raiz.querySelector('.p-capa').innerHTML) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } else x0 = null; }, {passive: true});
    raiz.addEventListener('touchend', e => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { e.preventDefault(); mover(dx < 0 ? 1 : -1); }
    });
    return raiz;
  }
  const base = () => asegurarRaiz().querySelector('.p-base');
  const capa = () => asegurarRaiz().querySelector('.p-capa');
  // Letras del estilo B. La gótica va aparte y con display=block, así nunca se ve primero con otra letra.
  const URL_LETRAS = 'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,600&family=Public+Sans:wght@400;600&display=swap';
  const URL_GOTICA = 'https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&display=block';
  // Letras del estilo A: Archivo con su eje de ancho (62 a 125 %) e IBM Plex Mono.
  const URL_A = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=IBM+Plex+Mono:wght@500&display=swap';
  function aplicarEstilo() { document.documentElement.classList.toggle('est-a', esA()); }
  function fuentes() {
    (esA() ? [['p-fuentes-a', URL_A]] : [['p-fuentes', URL_LETRAS], ['p-gotica', URL_GOTICA]]).forEach(([id, href]) => {
      if (document.getElementById(id)) return;
      const l = document.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = href;
      document.head.appendChild(l);
    });
  }
  function pintarFondo(forzar) {
    if (!forzar && !st.sucio && st.pintado === st.fondo && base().innerHTML) return;
    ({hoy: pintarHistorias, todos: pintarTodos, semana: pintarSemana, guardadas: pintarGuardadas, buscar: pintarBuscar, ajustes: pintarAjustes})[st.fondo]();
    st.pintado = st.fondo; st.sucio = false;
    const sc = base().querySelector('.p-scroll'); if (sc) sc.scrollTop = 0;
  }
  function render(vista, arg) {
    try {
      if (vista === 'reportes') { document.documentElement.classList.remove('poster'); return false; }
      document.documentElement.classList.add('poster');
      aplicarEstilo(); fuentes(); asegurarRaiz();
      if (st.pila.length && st.pila[st.pila.length - 1] === location.hash) st.pila.pop();
      const hoja = vista === 'tema' || vista === 'antes' || vista === 'proximos';
      if (!hoja) {
        const nueva = VISTAS_FONDO.includes(vista) ? vista : 'hoy';
        if (nueva === 'buscar' && arg) { st.busqueda = decodeURIComponent(arg); }
        const cambio = nueva !== st.fondo; st.fondo = nueva;
        pintarFondo(cambio);
        capa().innerHTML = '';
        const f = base().querySelector('.p-scroll, .hist'); if (f && cambio) f.focus && f.focus({preventScroll: true});
      } else {
        pintarFondo(false);
        capa().innerHTML = vista === 'tema' ? hojaTema(arg) : hojaAvisos();
        enfocarHoja();
      }
      levantarEntrada();
      return true;
    } catch (err) {
      console.error('Póster:', err);
      document.documentElement.classList.remove('poster');
      levantarEntrada();
      return false;
    }
  }
  function enfocarHoja() { const b = capa().querySelector('.h-cab .p-ib'); if (b) b.focus({preventScroll: true}); }
  // Navegación: se recuerda de dónde se vino para que «volver» y la X hagan lo mismo que el botón atrás.
  function ir(a) { if (location.hash === a) { render(...(a.slice(1) || 'hoy').split('/')); return; } st.pila.push(location.hash || '#hoy'); location.hash = a; }
  function volver() {
    if (st.pila.length) { st.pila.pop(); history.back(); return; }
    const [v] = (location.hash.slice(1) || 'hoy').split('/');
    location.replace(v === 'tema' || v === 'antes' || v === 'proximos' ? '#' + (st.fondo === 'hoy' ? 'hoy' : st.fondo) : VISTAS_FONDO.includes(v) && v !== 'todos' ? '#todos' : '#hoy');
  }
  function repintarTodo() { st.sucio = true; const [v, a] = (location.hash.slice(1) || 'hoy').split('/'); render(v, a); }

  function alTocar(e) {
    const el = e.target.closest('[data-acc]');
    if (!el || !raiz.contains(el)) return;
    const acc = el.dataset.acc, id = el.dataset.id;
    if (acc === 'ir') { e.preventDefault(); ir(el.dataset.a); return; }
    if (acc === 'volver') { e.preventDefault(); volver(); return; }
    if (acc === 'adelante') { mover(1); return; }
    if (acc === 'atras') { mover(-1); return; }
    if (acc === 'inicio') { st.pos = 0; pintarHistorias(); return; }
    // Elegir el tiempo en la apertura lleva directo a «Tu día» (maqueta B).
    if (acc === 'min-ir') { st.min = +el.dataset.min; sessionStorage.setItem('poster_min_sesion', st.min); mover(1); return; }
    if (acc === 'min-def') { guardar('poster_min', +el.dataset.min); st.min = +el.dataset.min; sessionStorage.setItem('poster_min_sesion', st.min); toast('Tiempo por defecto guardado'); pintarAjustes(); return; }
    if (acc === 'filtro') { st.filtro = el.dataset.f || null; const sc = base().querySelector('.p-scroll'), y0 = sc ? sc.scrollTop : 0; pintarTodos(); const sc2 = base().querySelector('.p-scroll'); if (sc2) sc2.scrollTop = y0; return; }
    if (acc === 'guardar') { alternarGuardado(id); repintarTodo(); return; }
    if (acc === 'quitar-guardado') { const g = guardadas(); delete g.temas[id]; guardar('guardadas', g); toast('Tema quitado de Guardadas'); st.sucio = true; volver(); return; }
    if (acc === 'compartir') { const h = tema(id); if (h) compartirContenido('Informado · ' + nombre(h), textoTema(h)); return; }
    if (acc === 'reportar-tema') { abrirReporte('tema', id); return; }
    // Reportar desde «Leer más» (D-066): las hojas de reporte reemplazan a «Leer más» y su X vuelve a ella.
    if (acc === 'reportar' || acc === 'rep-volver' || acc === 'rep-nota') { capa().innerHTML = {reportar: hojaReportar, 'rep-volver': hojaTema, 'rep-nota': hojaQueNota}[acc](id); enfocarHoja(); return; }
    if (acc === 'rep-titulo' || acc === 'rep-tema') { capa().innerHTML = hojaTema(id); abrirReporte(acc === 'rep-titulo' ? 'titulo' : 'tema', id); return; }
    if (acc === 'rep-seguir') { const r = capa().querySelector('input[name=rep-nota]:checked'); if (!r) { toast('Elegí una nota'); return; } capa().innerHTML = hojaTema(id); abrirReporte('nota', r.value); return; }
    if (acc === 'reportar-nota') { abrirReporte('nota', id); return; }
    if (acc === 'reportar-aviso') { abrirReporte('aviso', id); return; }
    if (acc === 'enviar-reportes') { abrirEnvio(); return; }
    if (acc === 'buscar-notas') { buscarNotas(); return; }
    if (acc === 'diseno-actual') { cambiar('actual'); return; }
    if (acc === 'estilo') { guardar('poster_estilo', el.dataset.e); aplicarEstilo(); fuentes(); toast(el.dataset.e === 'a' ? 'Estilo A · Diario' : 'Estilo B · Cabecera'); pintarAjustes(); return; }
  }
  document.addEventListener('keydown', e => {
    if (!activo() || !raiz || !document.documentElement.classList.contains('poster') || document.getElementById('velo-reporte')) return;
    if (e.key === 'Escape' && capa().innerHTML) { volver(); return; }
    if (capa().innerHTML || st.fondo !== 'hoy' || /input|textarea/i.test((e.target.tagName || ''))) return;
    if (e.key === 'ArrowRight') mover(1);
    if (e.key === 'ArrowLeft') mover(-1);
  });
  // El tiempo y los servicios se actualizan solos (app.js los pide cada 5 minutos).
  setInterval(() => { if (activo() && D && st.fondo === 'hoy' && !capa().innerHTML && base().querySelector('[data-slide=servicios]')) pintarHistorias(); }, 60000);
  // Después de guardar o enviar un reporte, la vista se mantiene al día.
  document.body.addEventListener('click', e => { if (activo() && e.target.closest('.velo [data-guardar-reporte], .velo [data-ya-enviado], .velo [data-compartir]')) setTimeout(() => { st.sucio = st.fondo === 'ajustes' || st.fondo === 'todos'; if (st.sucio) pintarFondo(true); }, 400); });

  function cambiar(d) {
    guardar('diseno', d);
    if (d === 'poster') {
      st.pos = 0; st.fondo = null; document.documentElement.classList.add('poster');
      toast('Diseño Póster en prueba. Lo apagás en Ajustes.');
      if (location.hash === '#hoy') window.render(); else location.hash = '#hoy';
    } else {
      document.documentElement.classList.remove('poster');
      if (raiz) { raiz.querySelector('.p-base').innerHTML = ''; raiz.querySelector('.p-capa').innerHTML = ''; }
      st.pintado = null;
      const m = temaColor(); if (m) m.setAttribute('content', '#FAF8F5');
      document.documentElement.style.removeProperty('--p-fondo');
      toast('Volviste al diseño actual');
      if (location.hash === '#guardadas') window.render(); else location.hash = '#guardadas';
    }
  }
  function error() {
    if (!activo()) return;
    asegurarRaiz();
    base().innerHTML = `<div class="pant p-panel"><div class="p-cab"><span class="izq">${marcaPanel()}</span></div><div class="p-scroll"><p class="vacio-p">No se pudieron cargar los datos. Revisá la conexión y volvé a abrir la app.</p></div></div>`;
    levantarEntrada();
  }

  window.Poster = {activo, render, cambiar, error};
  // Cada vez que carga Informado, arranca en la apertura «¿Cuánto tiempo tenés?» con el tiempo por defecto
  // (pedido de Nico del 4/12). Excepción: un enlace compartido a un tema (#tema/ID) abierto desde otra app.
  if (activo()) {
    st.pos = 0; st.min = null;
    sessionStorage.removeItem('poster_pos'); sessionStorage.removeItem('poster_min_sesion');
    const nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type;
    const enlace = nav === 'navigate' && /^#tema\//.test(location.hash);
    if (!enlace && location.hash !== '#hoy') history.replaceState(null, '', location.pathname + location.search + '#hoy');
    aplicarEstilo(); fuentes(); asegurarRaiz(); base().innerHTML = esA() ? '<div class="cargando-p marca-a">Informado</div>' : `<div class="cargando-p">${palabra(true)}</div>`;
    setTimeout(levantarEntrada, 8000); // por las dudas: nunca queda tapada más de 8 s
  }
  // Si el diseño Póster no está prendido, la animación no se muestra (index.html solo la prende con el Póster).
  else document.documentElement.classList.remove('entrada');
})();
