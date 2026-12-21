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
 * Pantallas (por dirección, así el botón «atrás» del celular funciona):
 *   #hoy        historias: apertura con el tiempo de lectura, Tu día, los temas de hoy y cierre
 *   #todos      «Todos los temas de hoy» (también «20 min · A fondo»): filtro por sección, «Lo que casi nadie contó» y accesos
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
  let TEMA_ID = null;
  const temaDatos = id => { if (!TEMA_ID) { TEMA_ID = {}; D.temas.forEach(t => { TEMA_ID[t.id] = t; }); } return TEMA_ID[id]; };

  // Los temas de hoy, en el mismo orden que la pantalla Hoy del diseño actual.
  function agendaHoy() {
    const vistos = new Set();
    return (D.hoy.historias || []).map(id => DE_TEMA[id]).filter(h => h && !vistos.has(h.id) && vistos.add(h.id))
      .sort((a, b) => b.hoy - a.hoy || a.puesto - b.puesto).slice(0, 12);
  }
  // «Lo que casi nadie contó»: temas de hoy que publicaron solo 2 diarios y que no están entre los de hoy.
  function pocoHoy() {
    const ag = new Set(agendaHoy().map(h => h.id));
    return (D.hoy.temas || []).map(temaDatos).filter(t => t && t.diarios.length === 2 && !(DE_TEMA[t.id] && ag.has(DE_TEMA[t.id].id)));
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
    const v = h.dias, mx = Math.max(...v, 1), pr = v.findIndex(x => x > 0);
    let pc = 0; v.forEach((x, j) => { if (x >= v[pc]) pc = j; });
    const frase = pr < 0 ? '' : pr === 6 ? 'Apareció hoy.' : `Viene desde ${nombreDia(dia7(pr))}.` + (pc === 6 ? ' Hoy es su pico.' : ` Su pico fue ${nombreDia(dia7(pc))}.`);
    return {frase, barras: v.map((x, j) => ({l: letra(dia7(j)), h: x ? Math.max(4, Math.round(x / mx * alto)) : 2, v: x, hoy: j === 6}))};
  }
  // Lo último del tema: el hecho más nuevo de hoy (o el más nuevo de todos), con su hora y su diario.
  function ultimoEvento(h) {
    const d = h.feed.find(x => x.dia === D.hoy.fecha) || h.feed[0];
    const e = d && d.eventos[0]; if (!e) return null;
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
  // Animación de entrada «Pulso» (6/12, index.html y poster.css): el telón sube cuando la portada ya está
  // dibujada y la animación tuvo al menos 0,8 s; si los datos tardan, el logo queda quieto hasta que estén.
  function levantarEntrada() {
    const html = document.documentElement;
    if (!html.classList.contains('entrada') || st.levantando) return;
    st.levantando = true;
    setTimeout(() => {
      html.classList.add('sale');
      const m = temaColor(); if (m && st.barra) m.setAttribute('content', st.barra);
      setTimeout(() => { html.classList.remove('entrada', 'sale'); const e = document.getElementById('entrada'); if (e) e.remove(); }, 500);
    }, Math.max(0, 800 - (performance.now() - (window.entradaDesde || 0))));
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
      `<div class="p-arriba"><span class="marca-c">Informado</span><button class="p-ib" data-acc="ir" data-a="#todos" aria-label="Cerrar y ver todos los temas de hoy">${I.x}</button></div>`);
    const cuerpo = (esA() ? {apertura: slAperturaA, servicios: slServicios, tema: slTemaA, fin: slFinA} : {apertura: slApertura, servicios: slServicios, tema: slTema, fin: slFin})[t](sl, segs);
    base().innerHTML = `<div class="pant hist" data-slide="${t}">${arriba}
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
          <div class="marca-g">Informado</div><div class="doble" aria-hidden="true"></div>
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
  function slTema(sl) {
    const h = sl.h, nom = nombre(h), g = guardado(h.id), n = Math.min(CANT[minutos()], agendaHoy().length);
    const b = bajadaDe(h), u = ultimoEvento(h);
    const deTit = h.tit && h.tit.generado ? ` · título ${diaAR(h.tit.generado) === D.hoy.fecha ? 'de' : 'del'} ${cuandoCorto(h.tit.generado)}` : '';
    return `<div class="cont tema">
      <div class="tm-arriba">
        <div class="heroe">${pictoSec(h.seccion, 150, 128, 'grande')}
          <div class="heroe-t"><span class="eti">${esc(h.seccion_nombre)} · Tema ${sl.i + 1} de ${n}</span>
          <span class="fg2 chico">${diarios(h.n_diarios)}${h.tapas ? ` · en tapa de ${h.tapas}` : ''}</span></div></div>
        <h1 class="tt-t" style="font-size:${tamTitulo(nom)}">${marcasDe(h)}</h1>
        ${b ? `<div class="baj"><p>${esc(b.txt)}</p><span class="fg2 fuente">Bajada de ${esc(b.diario)}${esc(deTit)}</span></div>` : ''}
        ${u ? `<div class="ult"><span class="eti"><span class="${u.hoy ? 'carm' : ''}">Lo último · ${esc(cuandoCorto(u.fecha))}</span>${u.diario ? ` · ${esc(u.diario)}` : ''}</span><p>${esc(u.titulo)}</p></div>` : ''}
      </div>
      <div class="tm-acc"><button class="b-prim" data-acc="ir" data-a="#tema/${h.id}">Leer más${I.sigue}</button>
        <div class="dos"><button class="b-sec" data-acc="guardar" data-id="${h.id}" aria-pressed="${g}">${I.guardar}${g ? 'Guardado' : 'Guardar'}</button>
        <button class="b-sec" data-acc="compartir" data-id="${h.id}">${I.compartir}Compartir</button></div></div></div>`;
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
  // «Desde el vie 11/12»: el día de la nota más vieja del tema.
  function desdeA(h) {
    const ns = notasDe(h); if (!ns.length) return '';
    const iso = diaAR(ns[ns.length - 1].fecha); if (iso === D.hoy.fecha) return 'Desde hoy';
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
          <div class="num-fila"><span class="num-xl">${n}</span><span class="eti meta-a"><span>${diarios(h.n_diarios)}</span>${h.tapas ? `<span>En tapa de ${h.tapas}</span>` : ''}<span>${esc(desdeA(h))}</span></span></div>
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
    return `<div class="p-cab"><span class="izq">${conAtras ? `<button class="p-ib" data-acc="volver" aria-label="Volver">${I.atras}</button>` : ''}<span class="marca-c">Informado</span></span>
      <button class="p-ib x" data-acc="ir" data-a="#hoy" aria-label="Volver a las historias">${I.x}</button></div>`;
  }
  const tituloPanel = (t, sub) => `<div class="p-tit"><h1>${esc(t)}</h1>${sub ? `<span class="eti fg2">${sub}</span>` : ''}</div>`;
  function pantallaPanel(conAtras, html) {
    base().innerHTML = `<div class="pant p-panel">${cabPanel(conAtras)}<div class="p-scroll">${html}</div></div>`;
    pintarBarraDelSistema(papel());
  }
  function itemPoco(t) {
    const h = DE_TEMA[t.id];
    const cab = `<span class="eti">${esc(D.secciones[t.seccion] || t.seccion_nombre || '')}</span><span class="p-t">${esc(t.titulo)}</span>`;
    return h ? `<li><button data-acc="ir" data-a="#tema/${h.id}">${cab}</button></li>`
      : `<li><a href="${esc((t.notas[0] || {}).url || '#')}" target="_blank" rel="noopener">${cab}</a></li>`;
  }
  function pintarTodos() {
    const ag = agendaHoy(), secs = Object.keys(D.secciones).filter(s => ag.some(h => h.seccion === s));
    if (st.filtro && !secs.includes(st.filtro)) st.filtro = null;
    const l = ag.filter(h => !st.filtro || h.seccion === st.filtro), poco = pocoHoy().slice(0, 6);
    const filtros = [['', 'Todo'], ...secs.map(s => [s, D.secciones[s]])].map(([k, n]) => `<button class="ch" data-acc="filtro" data-f="${k}" aria-pressed="${(st.filtro || '') === k}">${esc(n)}</button>`).join('');
    const reps = esNico() ? recibidos().filter(r => r.estado === 'nuevo').length + pendientes().length : pendientes().length;
    const nc = avisosCerca().length;
    pantallaPanel(false, `
      <section class="p-sec">${tituloPanel('Todos los temas de hoy', `${esc(fechaMedia(D.hoy.fecha))} · ${plural(l.length, 'tema', 'temas')} · actualizado ${esc(horaCorta(D.generado))}`)}
        ${secs.length > 1 ? `<div class="filtros" role="group" aria-label="Filtrar por sección">${filtros}</div>` : ''}
        ${l.length ? `<ol class="lista">${l.map(h => filaTema(h, String(ag.indexOf(h) + 1).padStart(2, '0'), false)).join('')}</ol>` : '<p class="vacio-p">Todavía no hay temas cubiertos por dos o más diarios hoy.</p>'}</section>
      ${poco.length ? `<section class="p-sec doble-arriba"><h2>Lo que casi nadie contó</h2><p class="p-expl">Temas de hoy que publicaron solo 2 de los ${activos()} diarios.</p>
        <ul class="poco">${poco.map(itemPoco).join('')}</ul></section>` : ''}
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
    const fila = t => { const h = tema(t.id); return h ? filaTema(h, '') : `<li><button class="p-fila sin-n" data-acc="ir" data-a="#tema/${esc(t.id)}"><span class="c"><span class="eti">${esc(t.seccion_nombre || '')}</span><span class="r">${esc(t.titulo)}</span><span class="p-d">Ya no está en la semana actual</span></span></button></li>`; };
    pantallaPanel(true, `<section class="p-sec">${tituloPanel('Guardadas', plural(temas.length, 'tema', 'temas'))}
      ${temas.length ? `<ol class="lista">${temas.map(fila).join('')}</ol>` : '<p class="vacio-p">Todavía no guardaste temas. Tocá «Guardar» en un tema o en «Leer más».</p>'}</section>
      ${notas.length ? `<section class="p-sec"><h2>Notas guardadas</h2><div class="lista">${notas.map(n => `<a class="nota-f" href="${esc(n.url)}" target="_blank" rel="noopener"><span><span class="eti">${esc(nombreDiario(n.diario))}</span><span class="p-t">${esc(n.titulo)}</span></span>${I.sale}</a>`).join('')}</div></section>` : ''}
      <p class="p-expl">Todo se guarda en este celular, igual que en el diseño actual.</p>`);
  }
  function resultadosTemas(texto) {
    const ws = norm(texto).split(/\s+/).filter(w => w.length > 2);
    if (!ws.length) return '';
    const hits = HS.filter(h => { const t = norm(nombre(h) + ' ' + h.feed.map(d => d.eventos.map(e => e.titulo).join(' ')).join(' ')); return ws.every(w => t.includes(w)); }).slice(0, 12);
    return hits.length ? `<ol class="lista">${hits.map(h => filaTema(h, '')).join('')}</ol>` : '<p class="vacio-p">Ningún tema de la semana tiene esas palabras.</p>';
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
  function hojaHTML(etiqueta, cab, titulo, cuerpo) {
    return `<div class="capa"><button class="velo-p" data-acc="volver" aria-label="Cerrar" tabindex="-1"></button>
      <div class="hoja-p" role="dialog" aria-modal="true" aria-label="${esc(etiqueta)}">
      <div class="h-cab"><div><span class="eti">${cab}</span><h2>${esc(titulo)}</h2></div><button class="p-ib" data-acc="volver" aria-label="Cerrar">${I.x}</button></div>
      <div class="h-scroll">${cuerpo}</div></div></div>`;
  }
  function hojaTema(id) {
    const h = tema(id);
    if (!h) return hojaGuardada(id);
    if (esA()) return hojaTemaA(h);
    const s = semanaDe(h, 92), g = guardado(h.id);
    const notas = porDiario(h), faltan = Object.keys(D.diarios).filter(k => D.diarios[k].activo !== false && !notas.some(n => n.diario === k));
    const sigue = h.feed.map(d => {
      const ns = [...new Set(d.eventos.flatMap(x => x.notas))].map(i => NOTA[i]).filter(Boolean);
      const ds = [...new Set(ns.map(n => nombreDiario(n.diario)))];
      return `<div class="sigue"><span class="eti${d.dia === D.hoy.fecha ? ' carm' : ''}">${esc(diaCorto(d.dia))}</span><span><span class="p-t">${esc(d.eventos[0].titulo)}</span><small>${esc(y(ds))}</small></span></div>`;
    }).join('');
    return hojaHTML('Leer más', `${esc(h.seccion_nombre)} · ${diarios(h.n_diarios)}`, nombre(h), `
      <div class="h-acc"><button class="b-sec" data-acc="guardar" data-id="${h.id}" aria-pressed="${g}">${I.guardar}${g ? 'Guardado' : 'Guardar'}</button>
        <button class="b-sec" data-acc="compartir" data-id="${h.id}">${I.compartir}Compartir</button>
        <button class="b-sec" data-acc="reportar-tema" data-id="${h.id}">${I.bandera}Reportar</button></div>
      <section class="h-sec"><h3 class="eti">La semana del tema</h3>
        <div class="hbarras" role="img" aria-label="${esc(s.frase)}">${s.barras.map(b => `<span style="height:${b.h}px;background:${b.hoy ? C.carmesi : C.azul}"></span>`).join('')}</div>
        <div class="hletras eti">${s.barras.map(b => `<span class="${b.hoy ? 'carm' : 'fg2'}">${b.hoy ? 'Hoy' : b.l}</span>`).join('')}</div>
        <span class="hfrase">${esc(s.frase)}</span></section>
      <section class="h-sec"><h3 class="eti">Leé la nota en cada diario</h3>
        ${notas.map(n => `<div class="lee"><a href="${esc(n.url)}" target="_blank" rel="noopener"><span><span class="eti">${esc(nombreDiario(n.diario))} · ${esc(diaCorto(diaAR(n.fecha)))} ${esc(horaCorta(n.fecha))}</span><span class="p-t">${esc(n.titulo)}</span></span>${I.sale}</a>
          <button class="p-flag" data-acc="reportar-nota" data-id="${esc(n.id)}" aria-label="Reportar un error con esta nota">${I.bandera}</button></div>`).join('')}
        ${faltan.length ? `<p class="faltan">No lo cubrieron: ${esc(y(faltan.map(nombreDiario)))}.</p>` : ''}</section>
      <section class="h-sec"><h3 class="eti">Cómo siguió</h3>${sigue}</section>`);
  }
  // «Leer más» del estilo A: las dos pantallas «a fondo» de la maqueta (A4 y A5) en una hoja.
  function hojaTemaA(h) {
    const g = guardado(h.id), notas = porDiario(h);
    const orden = notas.slice().sort((a, b) => (a.home_mejor_pos ?? 1e9) - (b.home_mejor_pos ?? 1e9));
    const faltan = Object.keys(D.diarios).filter(k => D.diarios[k].activo !== false && !notas.some(n => n.diario === k));
    const mx = Math.max(...h.dias, 1), total = h.dias.reduce((a, b) => a + b, 0);
    const barras = h.dias.map((v, j) => `<div class="c"><span class="eti${j === 6 ? ' rojo' : ''}">${v}</span><span class="barra-a${j === 6 ? ' hoy' : ''}" style="height:${v ? Math.max(4, Math.round(v / mx * 64)) : 2}px"></span></div>`).join('');
    const dias = h.dias.map((_, j) => { const iso = dia7(j), d = new Date(iso + 'T12:00:00-03:00');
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
      <section class="h-sec"><h3 class="h-a">Cómo fue avanzando</h3><span class="eti">${plural(total, 'nota', 'notas')} en 7 días · ${diarios(h.n_diarios)}</span>
        <figure class="barras-a" role="img" aria-label="${esc(semanaDe(h, 64).frase)}"><div class="b-fila">${barras}</div><div class="b-dias eti" aria-hidden="true">${dias}</div></figure>
        <div class="hitos">${avance}</div></section>`);
  }
  function hojaGuardada(id) {
    const t = guardadas().temas[id];
    if (!t) return hojaHTML('Tema', 'Informado', 'Este tema ya no está', '<p class="vacio-p">Este tema ya no está en la semana actual.</p>');
    return hojaHTML('Tema guardado', `${esc(t.seccion_nombre || '')} · guardado`, t.titulo, `
      <div class="h-acc" style="grid-template-columns:1fr"><button class="b-sec" data-acc="quitar-guardado" data-id="${esc(t.id)}" aria-pressed="true">${I.guardar}Quitar de Guardadas</button></div>
      <section class="h-sec"><h3 class="eti">Ya no está en la semana actual. Estas son las notas que tenía cuando lo guardaste</h3>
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
        const b = capa().querySelector('.h-cab .p-ib'); if (b) b.focus({preventScroll: true});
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
    base().innerHTML = `<div class="pant p-panel"><div class="p-cab"><span class="izq"><span class="marca-c">Informado</span></span></div><div class="p-scroll"><p class="vacio-p">No se pudieron cargar los datos. Revisá la conexión y volvé a abrir la app.</p></div></div>`;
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
    aplicarEstilo(); fuentes(); asegurarRaiz(); base().innerHTML = `<div class="cargando-p ${esA() ? 'marca-a' : 'marca-g'}">Informado</div>`;
    setTimeout(levantarEntrada, 8000); // por las dudas: nunca queda tapada más de 8 s
  }
  // Si el diseño Póster no está prendido, la animación no se muestra (index.html solo la prende con el Póster).
  else document.documentElement.classList.remove('entrada');
})();
