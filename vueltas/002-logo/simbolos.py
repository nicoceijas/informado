"""Símbolos de Informado · vuelta 002. Tres direcciones (A capitular, B dos tintas, C taco) y una versión
dibujada para cada tamaño. Todo sale de acá: el lienzo, los PNG y, si se elige, la app."""

PAPEL, TINTA, GRIS = '#F4EFE4', '#1C1813', '#5F574B'
ROSA, AZUL, PROFUNDO = '#FF48B0', '#0078BF', '#0A1F4D'

# La «i» gótica, grilla de 100. Dibujo propio (no es el contorno de la letra), en el espíritu de UnifrakturMaguntia.
# Grande: espolón a la izquierda, fuste, pie que remata a la derecha con un pelo, punto en gota.
I_GRANDE = ('M30 49Q36 46 41 41L50 32Q55 37 61 40L61 77Q61 80 64 78L68 74L71.5 77.5L52 95Q47 90 41 86L41 53Q36 51 30 49Z',
            'M52 7Q60 9 61 16Q59 24 50 28Q43 25 43 19Q45 10 52 7Z')
# Chica (24 y 32 px): fuste más grueso, espolón y pie más cortos, punto en rombo.
I_CHICA = ('M29 51L39 43L50 31L64 41L64 75L69 71L74 76L52 96L37 85L37 55Z',
           'M51 3L64 15L51 27L38 15Z')
CAJA = (29, 3, 74, 96)  # caja común aproximada (x0, y0, x1, y1)


def i_path(forma, fill, extra=''):
    a, b = forma
    return f'<path d="{a}" fill="{fill}"{extra}/><path d="{b}" fill="{fill}"{extra}/>'


def tr(cx, cy, alto):
    """Transformación que pone la «i» (caja 29..74 × 3..96) centrada en cx, cy con la altura pedida."""
    s = alto / (CAJA[3] - CAJA[1])
    mx, my = (CAJA[0] + CAJA[2]) / 2, (CAJA[1] + CAJA[3]) / 2
    return f'translate({cx:.2f} {cy:.2f}) scale({s:.4f}) translate({-mx} {-my})'


def ubicar(contenido, cx, cy, alto):
    return f'<g transform="{tr(cx, cy, alto)}">{contenido}</g>'


GRANO = ('<filter id="{id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="{f}" '
         'numOctaves="2" seed="3"/><feComponentTransfer><feFuncA type="discrete" tableValues="0 1 1 1"/>'
         '</feComponentTransfer><feComposite in="SourceGraphic" operator="in"/></filter>')


# ---------------------------------------------------------------- A · Capitular
def capitular(S, forma, alto, cx=None, cy=None, grano=True, uid='a'):
    cx = S / 2 if cx is None else cx
    cy = S / 2 if cy is None else cy
    r = alto * 0.40
    f = f' filter="url(#g{uid})"' if grano else ''
    defs = f'<defs>{GRANO.format(id="g" + uid, f=round(110 / S, 3) if S > 64 else 1)}</defs>' if grano else ''
    disco = f'<circle cx="{cx - alto * .07:.2f}" cy="{cy + alto * .08:.2f}" r="{r:.2f}" fill="{ROSA}"{f}/>'
    return defs + disco + ubicar(i_path(forma, TINTA), cx, cy, alto)


# ---------------------------------------------------------------- B · Dos tintas
def dos_tintas(S, forma, alto, corr, cx=None, cy=None, grano=True, uid='b'):
    """Dos pasadas de la misma «i»: azul corrida abajo a la izquierda, rosa arriba a la derecha; donde se pisan, azul profundo."""
    cx = S / 2 if cx is None else cx
    cy = S / 2 if cy is None else cy
    dx, dy = corr, corr * 0.6
    f = f' filter="url(#g{uid})"' if grano else ''
    az = ubicar(i_path(forma, AZUL), cx - dx, cy + dy, alto)
    ro = ubicar(i_path(forma, ROSA), cx + dx, cy - dy, alto)
    clip = f'<clipPath id="k{uid}">{i_path(forma, "#000", f' transform="{tr(cx + dx, cy - dy, alto)}"')}</clipPath>'
    pisado = f'<g clip-path="url(#k{uid})">{ubicar(i_path(forma, PROFUNDO), cx - dx, cy + dy, alto)}</g>'
    defs = f'<defs>{clip}{GRANO.format(id="g" + uid, f=round(110 / S, 3) if S > 64 else 1) if grano else ""}</defs>'
    if corr == 0:
        return ubicar(i_path(forma, PROFUNDO), cx, cy, alto)
    return defs + f'<g{f}>{az}{ro}</g>' + pisado


# ---------------------------------------------------------------- C · Taco
def taco(S, forma, lado, sombra, cx=None, cy=None, uid='c'):
    """Bloque de tinta con la «i» calada en papel y sombra sólida rosa abajo a la derecha."""
    cx = S / 2 if cx is None else cx
    cy = S / 2 if cy is None else cy
    x, y = cx - lado / 2 - sombra / 2, cy - lado / 2 - sombra / 2
    return (f'<rect x="{x + sombra:.2f}" y="{y + sombra:.2f}" width="{lado:.2f}" height="{lado:.2f}" fill="{ROSA}"/>'
            f'<rect x="{x:.2f}" y="{y:.2f}" width="{lado:.2f}" height="{lado:.2f}" fill="{TINTA}"/>'
            + ubicar(i_path(forma, PAPEL), x + lado / 2, y + lado / 2, lado * 0.74))


# ---------------------------------------------------------------- 16 px, a mano, píxel por píxel
# Cada «i» de 16 está dibujada en la grilla de píxeles (crispEdges): fuste de 3, punto de 3, espolón y pie de 1.
I16 = [(6, 2, 3, 3, 'p'),  # punto cuadrado de 3×3
       (6, 6, 3, 7, 'r'), (5, 7, 1, 1, 'r'), (4, 8, 1, 1, 'r'),   # fuste, espolón
       (9, 12, 1, 1, 'r'), (10, 11, 1, 1, 'r'), (7, 13, 2, 1, 'r')]  # pie


def i16(fill, ox=0, oy=0):
    out = []
    for x, y, w, h, k in I16:
        x, y = x + ox, y + oy
        if k == 'p':
            out.append(f'<rect x="{x}" y="{y}" width="3" height="3" fill="{fill}"/>')
        else:
            out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/>')
    return ''.join(out)


def svg(S, cuerpo, fondo=PAPEL, crisp=False, extra=''):
    bg = f'<rect width="{S}" height="{S}" fill="{fondo}"/>' if fondo else ''
    cr = ' shape-rendering="crispEdges"' if crisp else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{S}" height="{S}" viewBox="0 0 {S} {S}"{cr}{extra}>{bg}{cuerpo}</svg>'


# ---------------------------------------------------------------- Las versiones por tamaño
def version(direccion, uso):
    """uso: any512, mask512, apple180, f32, f16, barra24, entrada (168, sin fondo)."""
    D = direccion
    if uso == 'f16':
        if D == 'A':
            c = '<circle cx="7.5" cy="9" r="6" fill="%s"/>' % ROSA + i16(TINTA)
            return svg(16, c, crisp=False)
        if D == 'B':
            return svg(16, i16(PROFUNDO), crisp=True)
        if D == 'C':
            c = f'<rect x="2" y="2" width="14" height="14" fill="{ROSA}"/><rect x="0" y="0" width="14" height="14" fill="{TINTA}"/>' + i16(PAPEL, -1, 0)
            return svg(16, c, fondo=None, crisp=True)
    if uso == 'f32':
        if D == 'A':
            return svg(32, capitular(32, I_CHICA, 27, grano=False, uid='a32'))
        if D == 'B':
            return svg(32, dos_tintas(32, I_CHICA, 26, 1, grano=False, uid='b32'))
        if D == 'C':
            return svg(32, taco(32, I_CHICA, 28, 3, uid='c32'), fondo=None)
    if uso == 'barra24':
        if D == 'A':
            return svg(24, capitular(24, I_CHICA, 22, grano=False, uid='a24'), fondo=None)
        if D == 'B':
            return svg(24, dos_tintas(24, I_CHICA, 21, 0.9, grano=False, uid='b24'), fondo=None)
        if D == 'C':
            return svg(24, taco(24, I_CHICA, 21, 2.5, uid='c24'), fondo=None)
    if uso in ('any512', 'mask512', 'apple180', 'entrada'):
        S = {'any512': 512, 'mask512': 512, 'apple180': 180, 'entrada': 168}[uso]
        # «any»: grande; «mask»: todo dentro del círculo de radio 40 % (W3C); apple: iOS redondea las esquinas.
        k = {'any512': 0.70, 'mask512': 0.56, 'apple180': 0.66, 'entrada': 0.92}[uso]
        fondo = None if uso == 'entrada' else PAPEL
        if D == 'A':
            return svg(S, capitular(S, I_GRANDE, S * k, uid='a' + uso), fondo=fondo)
        if D == 'B':
            return svg(S, dos_tintas(S, I_GRANDE, S * k * 0.97, S * 0.014, uid='b' + uso), fondo=fondo)
        if D == 'C':
            lado = S * {'any512': 0.62, 'mask512': 0.47, 'apple180': 0.60, 'entrada': 0.86}[uso]
            return svg(S, taco(S, I_GRANDE, lado, lado * 0.07, uid='c' + uso), fondo=fondo)
    raise ValueError(uso)


if __name__ == '__main__':
    import sys
    usos = ['any512', 'mask512', 'apple180', 'f32', 'f16', 'barra24']
    filas = []
    for D in 'ABC':
        celdas = []
        for u in usos:
            v = version(D, u)
            S = int(v.split('width="')[1].split('"')[0])
            # lo muestro en tamaño real y, al lado, ampliado para ver los píxeles
            celdas.append(f'<div style="display:flex;flex-direction:column;gap:6px;align-items:center">{v}'
                          f'<div style="font:12px sans-serif">{u}</div></div>')
            if S <= 32:
                big = v.replace(f'width="{S}" height="{S}"', f'width="{S * 6}" height="{S * 6}"', 1)
                big = big.replace('<svg ', '<svg style="image-rendering:pixelated" ', 1)
                celdas.append(f'<div style="display:flex;flex-direction:column;gap:6px;align-items:center">{big}'
                              f'<div style="font:12px sans-serif">{u} ×6</div></div>')
        filas.append(f'<div style="display:flex;gap:20px;align-items:end;padding:16px;border-bottom:1px solid #ccc">'
                     f'<b style="font:24px sans-serif">{D}</b>{"".join(celdas)}</div>')
    html = f'<!doctype html><html><body style="margin:0;background:#fff">{"".join(filas)}</body></html>'
    open(sys.argv[1], 'w').write(html)
