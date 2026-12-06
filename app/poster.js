/* Informado · diseño «Póster · Tinta y papel», en prueba (pedido de Nico del 4/12).
 * Maqueta: «Informado · Propuestas de diseño» › Póster · Tinta y papel (claude.ai).
 * Se prende con …/informado/?diseno=poster o desde Guardadas › «Probar el diseño Póster»,
 * y se apaga con ?diseno=actual o desde el Póster › Ajustes › «Volver al diseño actual».
 * Queda guardado en el celular (localStorage «diseno»). No cambia el diseño actual (G3):
 * usa los mismos datos y las mismas acciones de app.js (guardar, compartir, banderita, búsqueda).
 *
 * Pantallas (por dirección, así el botón «atrás» del celular funciona):
 *   #hoy        historias: apertura con el tiempo de lectura, Tu día, los temas de hoy, «A fondo» y cierre
 *   #todos      panel con los temas de hoy, filtro por sección, «Lo que casi nadie contó» y accesos
 *   #semana · #guardadas · #buscar · #ajustes   vistas de lista
 *   #tema/ID    hoja «Leer más» encima de lo que se estaba viendo
 *   #antes      hoja «Antes de salir» (avisos de hoy y mañana, lo que viene, alerta del SMN y los números)
 *   #reportes   (modo Nico) usa la pantalla del diseño actual
 */
(function () {
  'use strict';
  const TINTA = '#141210', PAPEL = '#F3EEE4', TINTA2 = '#5A5249';
  const BASE = {bg: PAPEL, fg: TINTA, fg2: TINTA2, chipBg: TINTA, chipFg: PAPEL, btnBg: TINTA, btnFg: PAPEL, marcaFg: TINTA, acento: TINTA};
  // Paleta «Tinta» de la maqueta. Ciudad y «otros» no estaban: se suman en la misma familia.
  const PAL = {
    apertura: {deco: '#FFD84D', deco2: '#F2C7B5', marca: '#FFD84D'},
    servicios: {deco: '#BCD3FF', deco2: '#FFE58A', marca: '#FFD84D'},
    politica: {deco: '#FFB59E', deco2: '#F6D9CC', marca: '#FFC9B8'},
    internacionales: {deco: '#A9C4FF', deco2: '#D9E4FF', marca: '#C9DAFF'},
    futbol: {deco: '#98DDB7', deco2: '#CFEFDC', marca: '#BFEBD3'},
    economia: {deco: '#FFD27A', deco2: '#FFE9B8', marca: '#FFE3A3'},
    sindicales: {deco: '#F2A7C8', deco2: '#F8D6E5', marca: '#F8CFE0'},
    ciudad: {deco: '#C9B8F0', deco2: '#E6DDF8', marca: '#DCCFF7'},
    otros: {deco: '#D9D0C1', deco2: '#E9E2D6', marca: '#E3DACB'},
    fin: {bg: TINTA, fg: PAPEL, fg2: '#BDB4A6', deco: '#26221E', deco2: '#1D1A17', acento: '#FFD84D', marca: '#FFD84D', chipBg: PAPEL, chipFg: TINTA, btnBg: PAPEL, btnFg: TINTA},
  };
  const PANEL = {bg: PAPEL, fg: TINTA, fg2: TINTA2, linea: '#D6CDBE'};
  const estilo = k => ({...BASE, ...(PAL[k] || PAL.otros)});
  const vars = e => Object.entries(e).map(([k, v]) => `--${k}:${v}`).join(';');

  // Pictogramas chicos (24 px, trazo), al lado del nombre de la sección
  const ICONO_SEC = {
    politica: 'M4 20h16M6 20v-5M10 20v-5M14 20v-5M18 20v-5M4 13h16M7 13a5 5 0 0 1 10 0M12 8V4h3',
    internacionales: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c3.5 3 3.5 15 0 18M12 3c-3.5 3-3.5 15 0 18',
    economia: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M14.5 9.5c-.4-1-1.4-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1.1 1.6 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1.1 0-2.1-.5-2.5-1.5M12 6.5v11',
    futbol: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 8l3.5 2.5-1.3 4H9.8l-1.3-4zM12 8V3M15.5 10.5l4.5-1.5M14.2 14.5l2.6 3.8M9.8 14.5l-2.6 3.8M8.5 10.5L4 9',
    sindicales: 'M4 10v4h3l9 5V5l-9 5zM19 9.5c1 1.4 1 3.6 0 5M7 14l1.5 6h2.5L10 14',
    ciudad: 'M4 20V10h6v10M10 20V4h9v16M3 20h18M13 8h3M13 12h3M13 16h3M6 13h2M6 16h2',
    otros: 'M5 5h14v14H5zM9 10h6M9 14h6',
  };
  const svg = (d, t = 16, extra = '') => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true"${extra}><path d="${d}"/></svg>`;
  const iconoSec = (s, t = 16) => svg(ICONO_SEC[s] || ICONO_SEC.otros, t);
  const I = {
    menu: svg('M4 6h16M4 12h16M4 18h10', 22),
    x: svg('M6 6l12 12M18 6L6 18', 22),
    atras: svg('M15 5l-7 7 7 7', 22),
    guardar: svg('M7 4h10v16l-5-4-5 4z', 22),
    compartir: svg('M12 15V4M8 8l4-4 4 4M5 13v7h14v-7', 22),
    bandera: svg('M5 21V4M5 4h11l-2 4 2 4H5', 20),
    sale: svg('M7 17L17 7M9 7h8v8', 18),
    sigue: svg('M5 12h14M13 6l6 6-6 6', 22),
    chevron: svg('M9 5l7 7-7 7', 20),
    lupa: svg('M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13M20 20l-4.8-4.8', 22),
    avion: svg('M10.5 3.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5V9l8 5v2l-8-2.5V19l2.5 2v1.5L12 21.5l-4 1V21l2.5-2v-5.5L2.5 16v-2l8-5z', 24, ' stroke-width="2" stroke-linejoin="round"'),
    bus: svg('M5 3h14v14H5zM5 11h14M8 17v3M16 17v3M8 14h1M15 14h1', 24, ' stroke-width="2"'),
    cono: svg('M12 3l9 17H3zM12 10v4M12 17v.5', 24, ' stroke-width="2"'),
    viento: svg('M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7', 24, ' stroke-width="2"'),
  };
  // Pictogramas grandes de cada sección (rellenos), en lugar de fotos
  const PICTO = {
    futbol: '<circle cx="100" cy="100" r="96" style="fill:var(--deco)"/><path d="M100 62l36 26-14 42H78L64 88z" style="fill:var(--bg)"/><path d="M100 62V6M136 88l52-18M122 130l32 46M78 130l-32 46M64 88L12 70" style="stroke:var(--bg)" stroke-width="7" fill="none"/>',
    politica: '<g style="fill:var(--deco)"><rect x="96" y="8" width="8" height="34"/><path d="M40 104a60 60 0 0 1 120 0z"/><rect x="24" y="110" width="152" height="12"/><rect x="34" y="128" width="16" height="48"/><rect x="66" y="128" width="16" height="48"/><rect x="92" y="128" width="16" height="48"/><rect x="118" y="128" width="16" height="48"/><rect x="150" y="128" width="16" height="48"/><rect x="14" y="182" width="172" height="14"/></g>',
    internacionales: '<circle cx="100" cy="100" r="96" style="fill:var(--deco)"/><path d="M4 100h192M100 4c40 30 40 162 0 192M100 4c-40 30-40 162 0 192M20 52h160M20 148h160M100 4v192" style="stroke:var(--bg)" stroke-width="6" fill="none"/>',
    economia: '<circle cx="100" cy="100" r="96" style="fill:var(--deco)"/><circle cx="100" cy="100" r="76" fill="none" style="stroke:var(--bg)" stroke-width="6"/><text x="100" y="140" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="120" style="fill:var(--bg)">$</text>',
    sindicales: '<g style="fill:var(--deco)"><path d="M20 76h40l100-56v160L60 124H20z"/><path d="M44 128l14 56h26l-12-56z"/></g><path d="M176 70c14 16 14 44 0 60" style="stroke:var(--deco)" stroke-width="10" fill="none"/>',
    ciudad: '<g style="fill:var(--deco)"><rect x="20" y="96" width="56" height="96"/><rect x="84" y="20" width="72" height="172"/><rect x="164" y="120" width="28" height="72"/><rect x="8" y="188" width="188" height="8"/></g><g style="fill:var(--bg)"><rect x="100" y="44" width="14" height="14"/><rect x="126" y="44" width="14" height="14"/><rect x="100" y="76" width="14" height="14"/><rect x="126" y="76" width="14" height="14"/><rect x="100" y="108" width="14" height="14"/><rect x="126" y="108" width="14" height="14"/><rect x="34" y="120" width="12" height="12"/><rect x="52" y="120" width="12" height="12"/><rect x="34" y="148" width="12" height="12"/><rect x="52" y="148" width="12" height="12"/></g>',
  };
  const picto = s => PICTO[s] ? `<svg class="picto lleno" viewBox="0 0 200 200" aria-hidden="true">${PICTO[s]}</svg>` : '';

  const CANT = {3: 5, 5: 8, 10: 12, 20: 12};
  const OPCIONES = [[3, 'Rápido'], [5, 'Normal'], [10, 'Completo'], [20, 'A fondo']];
  const VISTAS_FONDO = ['todos', 'semana', 'guardadas', 'buscar', 'ajustes'];
  const st = {
    pos: +(sessionStorage.getItem('poster_pos') || 0),
    min: +(sessionStorage.getItem('poster_min_sesion') || 0) || null,
    filtro: null, fondo: 'hoy', pintado: null, sucio: false, pila: [], busqueda: '', notasBuscadas: null, buscandoNotas: false,
  };
  let raiz = null;

  /* ---------- utilidades ---------- */
  const activo = () => leer('diseno', 'actual') === 'poster';
  const minDef = () => { const m = +leer('poster_min', 5); return CANT[m] ? m : 5; };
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
  // Marcas del título: en los nombres automáticos («Lula, cumbre y Mercosur») se resalta cada término.
  function marcas(txt) {
    const partes = String(txt).split(/(, | y | e )/);
    if (partes.length < 3) return `<span>${esc(txt)}</span>`;
    return partes.map((p, i) => i % 2 ? `<span${p[0] === ',' ? ' class="coma"' : ''}>${esc(p)}</span>` : `<span class="m">${esc(p)}</span>`).join('');
  }
  const tamTitulo = t => { const n = String(t).length; const px = n <= 22 ? 64 : n <= 40 ? 52 : n <= 64 ? 42 : 34; return `min(${px}px, ${(px / 3.9).toFixed(1)}vw)`; };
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
  const guardado = id => !!guardadas().temas[id];
  function temaColor() { const m = document.querySelector('meta[name=theme-color]'); return m; }
  function pintarBarraDelSistema(c) {
    st.barra = c; document.documentElement.style.setProperty('--p-fondo', c);
    const m = temaColor(); if (m && !document.documentElement.classList.contains('entrada')) m.setAttribute('content', c);
  }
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
    const min = minutos(), ag = agendaHoy().slice(0, CANT[min]), afondo = min === 20;
    const l = [{t: 'apertura'}, {t: 'servicios'}];
    ag.forEach((h, i) => { l.push({t: 'tema', h, i}); if (afondo) { l.push({t: 'compara', h, i}); l.push({t: 'semana', h, i}); } });
    if (afondo && pocoHoy().length) l.push({t: 'poco'});
    l.push({t: 'fin', n: ag.length});
    return l;
  }
  function pintarHistorias() {
    const SL = slides(), total = SL.length;
    st.pos = Math.max(0, Math.min(st.pos, total - 1));
    sessionStorage.setItem('poster_pos', st.pos);
    const sl = SL[st.pos], t = sl.t, h = sl.h;
    const esTema = t === 'tema' || t === 'compara' || t === 'semana';
    const clave = esTema ? h.seccion : t === 'poco' ? 'apertura' : t;
    const e = estilo(clave);
    const n = CANT[minutos()];
    const etiqueta = {apertura: horaCorta(D.generado), servicios: 'Tu día', tema: `${(sl.i || 0) + 1} de ${Math.min(n, agendaHoy().length)}`,
      compara: `${(sl.i || 0) + 1} · los diarios`, semana: `${(sl.i || 0) + 1} · su semana`, poco: 'Extra', fin: ''}[t];
    const grande = t === 'tema' ? String(sl.i + 1).padStart(2, '0') : t === 'apertura' ? 'Hoy' : t === 'fin' ? 'OK' : '';
    const deco = esTema ? (t === 'compara' ? '' : picto(h.seccion)) : '<span class="circ1"></span><span class="circ2"></span>';
    const segs = Array.from({length: total - 1}, (_, j) => `<span class="${j <= st.pos ? 'ya' : ''}"></span>`).join('');
    const cuerpo = {apertura: slApertura, servicios: slServicios, tema: slTema, compara: slCompara, semana: slSemana, poco: slPoco, fin: slFin}[t](sl, e);
    base().innerHTML = `<div class="pant hist" style="${vars(e)}" data-slide="${t}">
      <div class="deco" aria-hidden="true">${deco}${grande ? `<span class="p-grande anton">${grande}</span>` : ''}</div>
      <div class="segs${total > 20 ? ' muchos' : ''}" aria-hidden="true">${segs}</div>
      <div class="p-arriba"><span class="logo anton">Informado</span><div class="cab-der"><span class="eti fg2">${esc(etiqueta)}</span>
        <button class="p-ib" data-acc="ir" data-a="#todos" aria-label="Ver todos los temas de hoy">${I.menu}</button></div></div>
      <div class="escena"><button class="tap atras" data-acc="atras" aria-label="Anterior"></button><button class="tap adelante" data-acc="adelante" aria-label="Siguiente"></button>
        ${cuerpo}</div></div>`;
    pintarBarraDelSistema(e.bg);
    st.pintado = 'hoy'; st.sucio = false;
  }
  function slApertura(sl, e) {
    const ag = agendaHoy().length, min = minutos();
    const ops = OPCIONES.map(([m, nom]) => `<button class="p-opcion" data-acc="min" data-min="${m}" aria-pressed="${m === min}">
        <span class="p-tx"><span class="eti">${nom}</span><span>${m === 20 ? `${Math.min(12, ag)} + cómo los cuentan` : plural(Math.min(CANT[m], ag), 'tema', 'temas')}</span></span><span class="min anton">${m}'</span></button>`).join('');
    return `<div class="cont abajo">
      <span class="chip">${esc(fechaLarga(D.hoy.fecha))}</span>
      <h1 class="titular anton">Lo que<br>importa<br><span class="p-marca">hoy</span></h1>
      <div><span class="preg">¿Cuánto tiempo tenés?</span><div class="opciones" role="group" aria-label="Tiempo de lectura">${ops}</div></div>
      <span class="eti fg2 empezar">${ag ? 'Tocá para empezar →' : 'Todavía no hay temas de hoy'}</span></div>`;
  }
  function slServicios() {
    const zs = zonasTiempo(), caba = zs.find(z => z.id === 'caba') || zs[0], otra = zs.find(z => z !== caba);
    const nombreZ = z => ({caba: 'Ciudad', gba: 'Gran Buenos Aires'})[z.id] || z.nombre;
    const temp = caba ? `<div class="p-temp"><span class="g anton">${grados(caba.temp)}</span><span class="p-z"><span class="eti">${esc(nombreZ(caba))}</span>
        <span>${esc(caba.estado)}${caba.max != null ? `<br>máxima ${grados(caba.max)}` : ''}</span></span></div>`
      : `<p class="bajada">No pudimos obtener el tiempo. <a href="https://www.smn.gob.ar" target="_blank" rel="noopener" style="text-decoration:underline">Consultalo en el SMN ↗</a></p>`;
    const z2 = otra ? `<div class="zona2"><span class="g anton">${grados(otra.temp)}</span><span><b>${esc(nombreZ(otra))}</b> <span class="fg2">· ${esc(String(otra.estado).toLowerCase())}</span></span></div>` : '';
    const nums = indicadores().slice(0, 3).map(x => {
      const nom = x.n === 'Inflación' ? `Inflación ${String(x.fecha || '').slice(0, 3)}${x.fecha ? '.' : ''}` : x.n;
      const v = x.n === 'Dólar BNA' && IND && IND.dolar ? '$' + Math.round(IND.dolar.venta).toLocaleString('es-AR') : x.v;
      const prov = x.n === 'Inflación' && IND && IND.inflacion && IND.inflacion.provisorio;
      return `<a href="${esc(x.u)}" target="_blank" rel="noopener"><span class="eti fg2">${esc(nom)}</span><b>${esc(v)}</b>${prov ? '<small>Provisorio</small>' : x.viejo ? '<small>Sin actualizar</small>' : ''}</a>`;
    }).join('');
    // Alerta oficial del SMN, si hay; si no, «Antes de salir» con los avisos de hoy y mañana.
    let sticker;
    const a = SMN && SMN.ok && SMN.amba && SMN.amba[0];
    if (a) {
      const fen = a.evento.split(' - ')[0].toLowerCase().replace('temperaturas extremas calor', 'calor extremo').replace('temperaturas extremas frio', 'frío extremo');
      sticker = `<button class="sticker p-alerta" data-acc="ir" data-a="#antes"><span class="st anton">Alerta ${esc(a.nivel || '')}</span>
        <span class="p-av">${I.viento}<span><b>${esc(fen.charAt(0).toUpperCase() + fen.slice(1))} en el AMBA.</b>${a.hasta ? ` Hasta las ${esc(horaCorta(a.hasta))}.` : ''}</span></span><span class="ver">Ver más →</span></button>`;
    } else {
      const c = avisosCerca().slice(0, 2);
      const icono = p => { const q = norm(p.quien + ' ' + tituloAviso(p)); return /vuelo|aero/.test(q) ? I.avion : /colectiv|tren|subte|transporte/.test(q) ? I.bus : I.cono; };
      sticker = `<button class="sticker" data-acc="ir" data-a="#antes"><span class="st anton">Antes de salir</span>${c.length
        ? c.map(p => `<span class="p-av">${icono(p)}<span><b>${esc(p.estado)} · ${esc(p.quien)}.</b> ${esc(tituloAviso(p))}</span></span>`).join('')
        : '<span class="p-av">' + I.cono + '<span>No hay cortes ni problemas en el transporte anunciados para hoy y mañana.</span></span>'}<span class="ver">Ver más →</span></button>`;
    }
    return `<div class="cont centro servicios">${temp}${z2}${nums ? `<div class="p-nums">${nums}</div>` : ''}${sticker}</div>`;
  }
  function slTema(sl) {
    const h = sl.h, nom = nombre(h), g = guardado(h.id);
    return `<div class="cont"><div class="medio">
      <span class="chip">${iconoSec(h.seccion)}${esc(h.seccion_nombre)}</span>
      <h1 class="tit anton" style="font-size:${tamTitulo(nom)}">${marcas(nom)}</h1>
      <p class="bajada">${esc(ultimoDeHoy(h))}</p>
      <span class="cuentan">Lo cuentan ${diarios(h.n_diarios)}${h.tapas ? ` · en la tapa de ${h.tapas}` : ''}</span></div>
      <div class="p-acciones"><button class="p-leer" data-acc="ir" data-a="#tema/${h.id}">Leer más ↑</button>
        <button class="cuad" data-acc="guardar" data-id="${h.id}" aria-pressed="${g}" aria-label="${g ? 'Quitar de Guardadas' : 'Guardar el tema'}">${I.guardar}</button>
        <button class="cuad" data-acc="compartir" data-id="${h.id}" aria-label="Compartir el tema">${I.compartir}</button></div></div>`;
  }
  function slCompara(sl) {
    const h = sl.h, l = porDiario(h).slice(0, 4);
    return `<div class="cont centro" style="gap:24px"><div style="display:flex;flex-direction:column;gap:8px"><span class="eti fg2">${esc(nombre(h))}</span>
      <h1 class="grueso anton">Cómo lo titula cada diario</h1></div>
      <div class="compara">${l.map(n => `<a href="${esc(n.url)}" target="_blank" rel="noopener"><span><span class="p-d eti">${esc(nombreDiario(n.diario))}</span><span class="p-t">${esc(n.titulo)}</span></span>${I.sale}</a>`).join('')}</div></div>`;
  }
  function slSemana(sl, e) {
    const h = sl.h, s = semanaDe(h, 100), alto = 'min(200px,22dvh)';
    const hilo = h.feed.slice(0, 2).map(d => `<div><span class="p-dia eti">${esc(diaCorto(d.dia))}</span><span class="p-t">${esc(d.eventos[0].titulo)}</span></div>`).join('');
    return `<div class="cont centro"><span class="eti fg2">${esc(nombre(h))}</span><h1 class="grueso anton">Su semana</h1>
      <div class="gbarras" role="img" aria-label="${esc(s.frase)}" style="height:${alto}">${s.barras.map(b => `<span style="height:${b.v ? b.h : 2}%;background:${b.hoy ? e.fg : e.fg2}"></span>`).join('')}</div>
      <div class="gletras anton" style="font-size:18px">${s.barras.map(b => `<span>${b.l}</span>`).join('')}</div>
      <span class="frase">${esc(s.frase)}</span><div class="hilo">${hilo}</div></div>`;
  }
  function itemPoco(t) {
    const h = DE_TEMA[t.id];
    const cab = `<span class="eti fg2">${esc(D.secciones[t.seccion] || t.seccion_nombre || '')} · solo ${esc(y(t.diarios.map(nombreDiario)))}</span><span class="p-t">${esc(t.titulo)}</span>`;
    return h ? `<li><button data-acc="ir" data-a="#tema/${h.id}">${cab}</button></li>`
      : `<li><a href="${esc((t.notas[0] || {}).url || '#')}" target="_blank" rel="noopener">${cab}</a></li>`;
  }
  function slPoco() {
    return `<div class="cont centro"><h1 class="grueso anton">Lo que casi nadie contó</h1>
      <p style="font-size:16px;color:var(--fg2)">Temas de hoy que publicaron solo 2 de los ${activos()} diarios.</p>
      <ul class="poco">${pocoHoy().slice(0, 4).map(itemPoco).join('')}</ul></div>`;
  }
  function slFin(sl) {
    const min = minutos(), prox = new Date(new Date(D.generado).getTime() + 2 * 3600e3);
    const cuando = prox > Date.now() ? `La próxima actualización llega cerca de las ${horaCorta(prox.toISOString())}.` : 'La próxima actualización está por llegar.';
    const txt = sl.n ? `Viste ${sl.n === 1 ? 'el tema' : `los ${sl.n} temas`} de hoy${min === 20 ? ', con cómo los cuenta cada diario,' : ''} en unos ${min} minutos. ${cuando}` : `Todavía no hay temas de hoy. ${cuando}`;
    return `<div class="cont abajo" style="gap:16px"><h1 class="fin-t anton">Ya estás<br>al día.</h1><p class="fin-p">${esc(txt)}</p>
      <button class="mas" data-acc="ir" data-a="#todos"><span><b>Quiero más</b><span class="fg2">Los temas del día, la semana y más</span></span>${I.sigue}</button>
      <button class="subr" data-acc="inicio">Volver al inicio</button></div>`;
  }
  function mover(d) { st.pos += d; pintarHistorias(); }

  /* ---------- panel y vistas de lista ---------- */
  function filaTema(h, n) {
    const e = estilo(h.seccion);
    return `<li><button class="p-fila${n ? '' : ' sin-n'}" data-acc="ir" data-a="#tema/${h.id}">${n ? `<span class="n anton">${n}</span>` : ''}
      <span class="c"><span class="s eti">${iconoSec(h.seccion)}${esc(h.seccion_nombre)}</span>
      <span class="r" style="--marca:${e.marca}">${marcas(nombre(h)).replace(/class="m"/g, 'class="m" style="background:var(--marca)"')}</span>
      <span class="p-d">${diarios(h.n_diarios)}${h.hoy ? ` · ${plural(h.hoy, 'nota', 'notas')} hoy` : ''}</span></span></button></li>`;
  }
  function cabPanel(titulo, conAtras) {
    return `<div class="p-cab"><span class="izq">${conAtras ? `<button class="p-ib" data-acc="volver" aria-label="Volver">${I.atras}</button>` : ''}<span class="logo anton">${esc(titulo)}</span></span>
      <button class="p-ib x" data-acc="ir" data-a="#hoy" aria-label="Volver a las historias">${I.x}</button></div>`;
  }
  function pantallaPanel(titulo, conAtras, html) {
    base().innerHTML = `<div class="pant p-panel" style="${vars(PANEL)}">${cabPanel(titulo, conAtras)}<div class="p-scroll">${html}</div></div>`;
    pintarBarraDelSistema(PAPEL);
  }
  function pintarTodos() {
    const ag = agendaHoy(), secs = Object.keys(D.secciones).filter(s => ag.some(h => h.seccion === s));
    if (st.filtro && !secs.includes(st.filtro)) st.filtro = null;
    const l = ag.filter(h => !st.filtro || h.seccion === st.filtro), poco = pocoHoy().slice(0, 6);
    const filtros = [['', 'Todo'], ...secs.map(s => [s, D.secciones[s]])].map(([k, n]) => `<button data-acc="filtro" data-f="${k}" aria-pressed="${(st.filtro || '') === k}">${esc(n)}</button>`).join('');
    const reps = esNico() ? recibidos().filter(r => r.estado === 'nuevo').length + pendientes().length : pendientes().length;
    pantallaPanel('Informado', false, `
      <section class="p-sec"><div class="p-tit"><h1 class="anton">Hoy</h1><span>${plural(l.length, 'tema', 'temas')} · ${esc(horaCorta(D.generado))}</span></div>
        ${secs.length > 1 ? `<div class="filtros" role="group" aria-label="Filtrar por sección">${filtros}</div>` : ''}
        ${l.length ? `<ol class="lista">${l.map(h => filaTema(h, String(ag.indexOf(h) + 1).padStart(2, '0'))).join('')}</ol>` : '<p class="vacio-p">Todavía no hay temas cubiertos por dos o más diarios hoy.</p>'}</section>
      ${poco.length ? `<section class="p-sec"><h2 class="anton">Lo que casi nadie contó</h2><p class="p-expl">Temas de hoy que publicaron solo 2 de los ${activos()} diarios.</p>
        <ul class="poco" style="--fg:${TINTA}">${poco.map(itemPoco).join('')}</ul></section>` : ''}
      <nav class="accesos" aria-label="Más secciones">${[
        ['#antes', 'Antes de salir', `${plural(avisosCerca().length, 'aviso', 'avisos')} para hoy y mañana`],
        ['#semana', 'La semana', 'Los temas de los últimos 7 días'],
        ['#guardadas', 'Guardadas', 'Temas y notas que guardaste'],
        ['#buscar', 'Buscar', 'Un tema, una persona, un lugar'],
        ['#ajustes', 'Ajustes', `Tiempo por defecto${reps ? `, ${plural(reps, 'reporte', 'reportes')} sin enviar` : ''} y diseño`],
      ].map(([a, n, d]) => `<a href="${a}" data-acc="ir" data-a="${a}"><span><b>${n}</b><small>${esc(d)}</small></span>${I.chevron}</a>`).join('')}</nav>`);
  }
  function pintarSemana() {
    const c = cur(), l = HS.filter(h => enSemana(h, c)).sort((a, b) => a.puesto - b.puesto);
    pantallaPanel('La semana', true, `<section class="p-sec"><div class="p-tit"><h1 class="anton">Semana</h1><span>${esc(diaSemana(D.semana.desde))} al ${esc(diaSemana(D.semana.hasta))}</span></div>
      <p class="p-expl" style="margin-top:0">${ordenSemana() === 'variedad' ? 'Hasta dos temas por sección' : 'Los 12 temas que más diarios cubrieron y que más veces fueron tapa'}${c.sumados.length || c.quitados.length ? ', con los cambios que hiciste' : ''}.</p>
      ${l.length ? `<ol class="lista">${l.map(h => filaTema(h, String(h.puesto).padStart(2, '0'))).join('')}</ol>` : '<p class="vacio-p">No hay temas en la semana.</p>'}</section>`);
  }
  function pintarGuardadas() {
    const g = guardadas(), temas = Object.values(g.temas).sort((a, b) => b.guardado.localeCompare(a.guardado)), notas = Object.values(g.notas);
    const fila = t => { const h = tema(t.id); return h ? filaTema(h, '') : `<li><button class="p-fila sin-n" data-acc="ir" data-a="#tema/${esc(t.id)}"><span class="c"><span class="s eti">${iconoSec(t.seccion)}${esc(t.seccion_nombre || '')}</span><span class="r">${esc(t.titulo)}</span><span class="p-d">Ya no está en la semana actual</span></span></button></li>`; };
    pantallaPanel('Guardadas', true, `<section class="p-sec"><div class="p-tit"><h1 class="anton">Guardadas</h1><span>${plural(temas.length, 'tema', 'temas')}</span></div>
      ${temas.length ? `<ol class="lista">${temas.map(fila).join('')}</ol>` : '<p class="vacio-p">Todavía no guardaste temas. Tocá el marcador en un tema o «Guardar» en «Leer más».</p>'}</section>
      ${notas.length ? `<section class="p-sec"><h2 class="anton">Notas guardadas</h2><div style="border-top:3px solid var(--fg)">${notas.map(n => `<a class="nota-f" href="${esc(n.url)}" target="_blank" rel="noopener"><span><span class="eti">${esc(nombreDiario(n.diario))}</span><span class="p-t">${esc(n.titulo)}</span></span>${I.sale}</a>`).join('')}</div></section>` : ''}
      <p class="p-expl" style="margin-top:0">Todo se guarda en este celular, igual que en el diseño actual.</p>`);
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
    return `<h2 class="anton" style="font-size:28px">${plural(hits.length, 'nota', 'notas')}</h2>` + (hits.length
      ? `<div style="border-top:3px solid var(--fg)">${hits.map(n => `<a class="nota-f" href="${esc(n.u)}" target="_blank" rel="noopener"><span><span class="eti">${esc(nombreDiario(n.d))} · ${esc(n.f.slice(8, 10) + '/' + n.f.slice(5, 7))}</span><span class="p-t">${esc(n.t)}</span></span>${I.sale}</a>`).join('')}</div>`
      : '<p class="vacio-p">No hay notas con esas palabras. Probá con menos palabras.</p>');
  }
  function pintarBuscar() {
    pantallaPanel('Buscar', true, `<section class="p-sec"><h1 class="anton" style="font-size:52px;line-height:1">Buscar</h1>
      <label class="buscador">${I.lupa}<input id="p-buscar" type="search" value="${esc(st.busqueda)}" placeholder="Un tema, una persona, un lugar" autocomplete="off" enterkeyhint="search" aria-label="Buscar"></label>
      <div id="p-res-temas">${resultadosTemas(st.busqueda)}</div>
      <button class="boton-p" data-acc="buscar-notas">Buscar en todas las notas de la semana</button>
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
    const ops = OPCIONES.map(([k, nom]) => `<button class="p-opcion" data-acc="min-def" data-min="${k}" aria-pressed="${k === m}"><span class="p-tx"><span class="eti">${nom}</span><span>${k === 20 ? '12 + cómo los cuentan' : plural(CANT[k], 'tema', 'temas')}</span></span><span class="min anton">${k}'</span></button>`).join('');
    pantallaPanel('Ajustes', true, `<section class="p-sec"><h1 class="anton" style="font-size:52px;line-height:1">Ajustes</h1>
      <div class="ajuste"><b class="eti">Tiempo por defecto</b><p>Con cuánto tiempo arrancan las historias cada vez que abrís Informado.</p><div class="opciones" role="group" aria-label="Tiempo por defecto">${ops}</div></div>
      <div class="ajuste"><b class="eti">Reportes de errores</b>${nico
        ? `<p>Modo Nico: la banderita abre GitHub con el error ya escrito.${np + nr ? ` Tenés ${plural(np + nr, 'reporte', 'reportes')} para revisar.` : ''}</p><button class="boton-p" data-acc="ir" data-a="#reportes">Cargar reportes recibidos</button>`
        : `<p>${np ? `Tenés ${plural(np, 'reporte', 'reportes')} sin enviar.` : 'Usá la banderita de «Leer más» para avisar de un error. Los reportes quedan guardados acá hasta que se los mandes a Nico.'}</p>${np ? '<button class="boton-p" data-acc="enviar-reportes">Enviar reportes</button>' : ''}`}</div>
      <div class="ajuste"><b class="eti">Diseño</b><p>Estás probando el diseño <b>Póster · Tinta y papel</b>. Lo que guardaste, tus reportes y tu semana son los mismos en los dos diseños.</p>
        <button class="boton-p lleno" data-acc="diseno-actual">Volver al diseño actual</button></div></section>`);
  }

  /* ---------- hojas ---------- */
  function hojaHTML(e, etiqueta, cab, titulo, cuerpo) {
    return `<div class="capa"><button class="velo-p" data-acc="volver" aria-label="Cerrar" tabindex="-1"></button>
      <div class="hoja-p" role="dialog" aria-modal="true" aria-label="${esc(etiqueta)}" style="--deco:${e.deco}">
      <div class="h-cab"><div><span class="eti">${cab}</span><h2 class="anton">${esc(titulo)}</h2></div><button class="p-ib" data-acc="volver" aria-label="Cerrar">${I.x}</button></div>
      <div class="h-scroll">${cuerpo}</div></div></div>`;
  }
  function hojaTema(id) {
    const h = tema(id);
    if (!h) return hojaGuardada(id);
    const e = estilo(h.seccion), s = semanaDe(h, 92), g = guardado(h.id);
    const notas = porDiario(h), faltan = Object.keys(D.diarios).filter(k => D.diarios[k].activo !== false && !notas.some(n => n.diario === k));
    const sigue = h.feed.map(d => {
      const ns = [...new Set(d.eventos.flatMap(x => x.notas))].map(i => NOTA[i]).filter(Boolean);
      const ds = [...new Set(ns.map(n => nombreDiario(n.diario)))];
      return `<div class="sigue"><span class="p-dia eti">${esc(diaCorto(d.dia))}</span><span><span class="p-t">${esc(d.eventos[0].titulo)}</span><small>${esc(y(ds))}</small></span></div>`;
    }).join('');
    return hojaHTML(e, 'Leer más', `${esc(h.seccion_nombre)} · ${diarios(h.n_diarios)}`, nombre(h), `
      <div class="h-acc"><button data-acc="guardar" data-id="${h.id}" aria-pressed="${g}">${I.guardar}${g ? 'Guardado' : 'Guardar'}</button>
        <button data-acc="compartir" data-id="${h.id}">${I.compartir}Compartir</button>
        <button data-acc="reportar-tema" data-id="${h.id}">${I.bandera}Reportar</button></div>
      <section class="h-sec"><h3 class="eti">La semana del tema</h3>
        <div class="hbarras" role="img" aria-label="${esc(s.frase)}">${s.barras.map(b => `<span style="height:${b.h}px;background:${b.hoy ? e.deco : TINTA}"></span>`).join('')}</div>
        <div class="hletras">${s.barras.map(b => `<span style="color:${b.hoy ? TINTA : TINTA2}">${b.hoy ? 'Hoy' : b.l}</span>`).join('')}</div>
        <span class="hfrase">${esc(s.frase)}</span></section>
      <section class="h-sec"><h3 class="eti">Leé la nota en cada diario</h3>
        ${notas.map(n => `<div class="lee"><a href="${esc(n.url)}" target="_blank" rel="noopener"><span><span class="eti">${esc(nombreDiario(n.diario))} · ${esc(diaCorto(diaAR(n.fecha)))} ${esc(horaCorta(n.fecha))}</span><span class="p-t">${esc(n.titulo)}</span></span>${I.sale}</a>
          <button class="p-flag" data-acc="reportar-nota" data-id="${esc(n.id)}" aria-label="Reportar un error con esta nota">${I.bandera}</button></div>`).join('')}
        ${faltan.length ? `<p class="faltan">No lo cubrieron: ${esc(y(faltan.map(nombreDiario)))}.</p>` : ''}</section>
      <section class="h-sec"><h3 class="eti">Cómo siguió</h3>${sigue}</section>`);
  }
  function hojaGuardada(id) {
    const t = guardadas().temas[id];
    if (!t) return hojaHTML(estilo('otros'), 'Tema', 'Informado', 'Este tema ya no está', '<p class="vacio-p">Este tema ya no está en la semana actual.</p>');
    return hojaHTML(estilo(t.seccion), 'Tema guardado', `${esc(t.seccion_nombre || '')} · guardado`, t.titulo, `
      <div class="h-acc" style="grid-template-columns:1fr"><button data-acc="quitar-guardado" data-id="${esc(t.id)}" aria-pressed="true">${I.guardar}Quitar de Guardadas</button></div>
      <section class="h-sec"><h3 class="eti">Ya no está en la semana actual. Estas son las notas que tenía cuando lo guardaste</h3>
        ${(t.notas || []).map(n => `<div class="lee"><a href="${esc(n.url)}" target="_blank" rel="noopener"><span><span class="eti">${esc(nombreDiario(n.diario))}</span><span class="p-t">${esc(n.titulo)}</span></span>${I.sale}</a><span></span></div>`).join('')}</section>`);
  }
  function hojaAvisos() {
    const c = avisosCerca(), hoyL = c.filter(p => CERCA[p.estado] === 'hoy'), man = c.filter(p => CERCA[p.estado] === 'manana'), lej = avisosLejos();
    const aviso = p => {
      const vistos = new Set(), ns = p.notas.filter(n => !vistos.has(n.diario) && vistos.add(n.diario)), h = p.tema_id && DE_TEMA[p.tema_id];
      return `<div class="aviso-p"><span class="p-tipo"><span class="p-est eti${p.estado === 'Sin paro' ? ' p-ok' : ''}">${esc(p.estado)}</span><span class="eti">${esc(p.quien)}</span>
        ${p.notas[0] ? `<button class="p-flag" data-acc="reportar-aviso" data-id="${esc(p.notas[0].id)}" aria-label="Reportar un error con este aviso">${I.bandera}</button>` : ''}</span>
        <p>${esc(tituloAviso(p))}</p><span class="p-links">${ns.map(n => `<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(nombreDiario(n.diario))} ↗</a>`).join('')}${h ? `<a href="#tema/${h.id}" data-acc="ir" data-a="#tema/${h.id}">Ver el tema →</a>` : ''}</span></div>`;
    };
    const bloque = (tit, l, vacio) => `<section class="h-sec"><h3 class="eti">${tit}</h3>${l.length ? l.map(aviso).join('') : `<p class="vacio-p">${vacio}</p>`}</section>`;
    const a = SMN && SMN.ok && SMN.amba && SMN.amba[0];
    const alerta = a ? `<div class="alerta-p"><b class="eti">Alerta oficial del SMN</b><span>${esc(a.evento)}${a.hasta ? ` · hasta las ${esc(horaCorta(a.hasta))} del ${esc(fechaCorta(a.hasta.slice(0, 10)))}` : ''}</span><span>${esc(a.zonas.slice(0, 6).join(', '))}${a.zonas.length > 6 ? ` y ${a.zonas.length - 6} zonas más` : ''}. <a href="${esc(SMN.url)}" target="_blank" rel="noopener">Ver en el SMN ↗</a></span></div>` : '';
    const ind = indicadores();
    return hojaHTML(estilo('apertura'), 'Antes de salir', 'Tránsito y transporte', 'Antes de salir', `${alerta}
      <p style="font-size:16px;line-height:1.45;color:var(--fg2)">Lo que afecta el tránsito y el transporte (cortes, paros de transporte, desvíos), según lo que publicaron los diarios.</p>
      ${bloque('Hoy', hoyL, 'Nada anunciado para hoy.')}${bloque('Mañana', man, 'Nada anunciado para mañana.')}${bloque('Lo que viene', lej, 'Nada anunciado para los próximos días.')}
      ${ind.length ? `<section class="h-sec"><h3 class="eti">Los números</h3>${ind.map(x => `<a class="ind-p" href="${esc(x.u)}" target="_blank" rel="noopener"><span><span class="eti">${esc(x.n)}</span><small>${esc(x.f)} · ${esc(x.fecha)}${x.viejo ? ' · sin actualizar' : ''} ↗</small></span><b>${esc(x.v)}</b></a>`).join('')}</section>` : ''}`);
  }

  /* ---------- armado ---------- */
  function asegurarRaiz() {
    if (raiz && document.body.contains(raiz)) return raiz;
    raiz = document.getElementById('poster');
    if (!raiz) { raiz = document.createElement('div'); raiz.id = 'poster'; document.body.appendChild(raiz); }
    raiz.innerHTML = '<div class="p-base"></div><div class="p-capa"></div>';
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
  function fuentes() {
    if (document.getElementById('p-fuentes')) return;
    const l = document.createElement('link'); l.id = 'p-fuentes'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Space+Grotesk:wght@400;500;700&display=swap';
    document.head.appendChild(l);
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
      fuentes(); asegurarRaiz();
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
    if (acc === 'min') { st.min = +el.dataset.min; sessionStorage.setItem('poster_min_sesion', st.min); pintarHistorias(); return; }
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
    base().innerHTML = `<div class="pant p-panel" style="${vars(PANEL)}">${'<div class="p-cab"><span class="izq"><span class="logo anton">Informado</span></span></div>'}<div class="p-scroll"><p class="vacio-p">No se pudieron cargar los datos. Revisá la conexión y volvé a abrir la app.</p></div></div>`;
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
    fuentes(); asegurarRaiz(); base().innerHTML = '<div class="cargando-p anton">Informado</div>';
    setTimeout(levantarEntrada, 8000); // por las dudas: nunca queda tapada más de 8 s
  }
  // Si el diseño Póster no está prendido, la animación no se muestra (index.html solo la prende con el Póster).
  else document.documentElement.classList.remove('entrada');
})();
