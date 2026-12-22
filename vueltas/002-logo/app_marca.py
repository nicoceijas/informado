"""Piezas de la marca para la app (vuelta 002): la palabra M2 en contornos y el símbolo B de la entrada.
Salida: JSON con los trazos, para pegar en poster.js e index.html."""
import json, os, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from simbolos import I_GRANDE, GRANO, tr, i_path, ubicar, AZUL, ROSA, PROFUNDO

ns = {'__file__': os.path.join(AQUI, 'minusculas.py')}
src = open(os.path.join(AQUI, 'minusculas.py')).read().split('\nOPCIONES =')[0].replace("RAIZ = sys.argv[1]", "RAIZ = '.'")
exec(src, ns)
ADV_I, Y0, Y1, K, SX, LSB = ns['ADV_I'], ns['Y0'], ns['Y1'], ns['K'], ns['SX'], ns['LSB']

f = TTFont(sys.argv[1])
gs, cmap, hm = f.getGlyphSet(), f.getBestCmap(), f['hmtx']
esc = 1000 / f['head'].unitsPerEm
pen = SVGPathPen(gs, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.'))
x = 0
for ch in 'nformado':
    g = cmap[ord(ch)]
    # unidades de 1000 em, y hacia abajo (como el <text> del lienzo, con la línea de base en 0)
    gs[g].draw(TransformPen(pen, (esc, 0, 0, -esc, ADV_I + x * esc, 0)))
    x += hm[g][0]
RESTO = pen.getCommands()
W_EM = ADV_I + x * esc + 40
I_T = ns['i_t']()  # transformación de la «i» propia dentro de la palabra
# caja de la «i» sin corrimiento, en unidades de la palabra (para medir el viaje)
CAJA_I = (LSB, (7 - 95) * K + 21, LSB + 41.5 * K * SX, 21)

# símbolo grande de la entrada: viewBox 168, como en el lienzo (viaje.py)
S = 168
alto, cx, cy, d = S * 0.92 * 0.97, S / 2, S / 2, S * 0.014
dx, dy = d, d * .6
s = alto / 93
gx0 = cx + (30 - 51.5) * s
gy0 = cy + (7 - 49.5) * s
print(json.dumps({
    'resto': RESTO, 'i_t': I_T, 'w_em': round(W_EM), 'y0': Y0, 'y1': Y1, 'caja_i': [round(v, 1) for v in CAJA_I],
    'i_a': I_GRANDE[0], 'i_b': I_GRANDE[1],
    'g_az': tr(cx - dx, cy + dy, alto), 'g_ro': tr(cx + dx, cy - dy, alto),
    'caja_g': [round(gx0, 2), round(gy0, 2), round(41.5 * s, 2), round(88 * s, 2)],
}, ensure_ascii=False))
