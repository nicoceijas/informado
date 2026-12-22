"""Lámina B5: «informado» en minúsculas, con la «i» del símbolo como primera letra."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from simbolos import version, I_GRANDE, PAPEL, TINTA, GRIS, ROSA, AZUL, PROFUNDO  # noqa

RAIZ = sys.argv[1]
P = os.path.join(RAIZ, 'project')
FUENTES = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,600'
           '&amp;family=Public+Sans:wght@400;600&amp;family=UnifrakturMaguntia&amp;display=swap">')

K = 534 / 63          # unidades de la «i» propia → unidades de 1000 em (el arranque del fuste cae en la altura de la x)
SX = 0.80             # ancho de la «i» en la palabra: pesa como las otras letras
LSB, RSB = 20, 22
ADV_I = 41.5 * K * SX + LSB + RSB
ADV_RESTO = 3562      # «nformado» en UnifrakturMaguntia, medido con PIL
Y0, Y1 = -770, 200    # caja vertical en unidades de em (punto de la «i» y bajada de la «f»)


def i_t(dx=0.0, dy=0.0):
    return f'translate({LSB + dx:.1f} {dy:.1f}) scale({K * SX:.4f} {K:.4f}) translate(-30 {-95 + 21 / K:.4f})'


def i_g(fill, dx=0.0, dy=0.0, extra=''):
    return f'<g transform="{i_t(dx, dy)}" fill="{fill}"{extra}><path d="{I_GRANDE[0]}"/><path d="{I_GRANDE[1]}"/></g>'


def i_dos_tintas(suf, corr):
    dx, dy = corr, corr * .6
    clip = (f'<clipPath id="km{suf}"><path transform="{i_t(dx, -dy)}" d="{I_GRANDE[0]}"/>'
            f'<path transform="{i_t(dx, -dy)}" d="{I_GRANDE[1]}"/></clipPath>')
    return (f'<defs>{clip}</defs>' + i_g(AZUL, -dx, dy) + i_g(ROSA, dx, -dy)
            + f'<g clip-path="url(#km{suf})">{i_g(PROFUNDO, -dx, dy)}</g>')


def resto(fill, corrida=0):
    t = lambda c, x, y, extra='': (f'<text x="{ADV_I + x:.1f}" y="{y:.1f}" fill="{c}" font-family="UnifrakturMaguntia" '
                                   f'font-size="1000"{extra}>nformado</text>')
    if not corrida:
        return t(fill, 0, 0)
    return t(AZUL, -corrida, corrida * .6) + t(ROSA, corrida, -corrida * .6, ' style="mix-blend-mode:multiply"') + t(fill, 0, 0)


def marca(modo, alto_px, suf):
    """alto_px = cuerpo de la letra (64 en la apertura, 24 en los paneles). A 32 px o menos, una sola tinta."""
    chico = alto_px <= 32
    corr = 0 if chico else 1.6 / alto_px * 1000  # 1,6 px de corrimiento, como el símbolo
    if chico and modo == 'i-tinta':
        i, r = i_g(PROFUNDO), resto(TINTA)
    elif modo == 'una' or chico:
        i, r = i_g(PROFUNDO), resto(PROFUNDO)
    elif modo == 'i-azul':
        i, r = i_dos_tintas(suf, corr), resto(PROFUNDO)
    elif modo == 'i-tinta':
        i, r = i_dos_tintas(suf, corr), resto(TINTA)
    elif modo == 'toda':
        i, r = i_dos_tintas(suf, corr), resto(PROFUNDO, corr)
    w_em = ADV_I + ADV_RESTO + 40
    s = alto_px / 1000
    return (f'<svg role="img" aria-label="informado" width="{w_em * s:.1f}" height="{(Y1 - Y0) * s:.1f}" '
            f'viewBox="0 {Y0} {w_em:.0f} {Y1 - Y0}" style="display:block;overflow:visible">{i}{r}</svg>')


def simbolo(tam, suf):
    s = re.sub(r'(id="|url\(#)([gk][a-zA-Z0-9]+)', lambda m: m.group(1) + m.group(2) + suf, version('B', 'entrada'))
    s = s.replace(' xmlns="http://www.w3.org/2000/svg"', '')
    s = re.sub(r'width="[\d.]+" height="[\d.]+"', f'width="{tam}" height="{tam}"', s, count=1)
    return s.replace('<svg ', '<svg aria-hidden="true" ', 1)


OPCIONES = [
    ('una', 'M1 · Una tinta', 'Toda la palabra en azul profundo, con la «i» del símbolo como primera letra.'),
    ('i-azul', 'M2 · La «i» en dos tintas', 'La primera letra es el símbolo, tal cual. El resto, en azul profundo.'),
    ('i-tinta', 'M3 · La «i» en dos tintas, el resto en tinta', 'El símbolo se despega más de la palabra; la palabra queda como hoy.'),
    ('toda', 'M4 · Toda en dos tintas', 'Toda la palabra impresa como el símbolo, de 52 px para arriba.'),
]


def columna(n, modo, tit, sub):
    cab = (f'<div style="width:390px;height:540px;box-sizing:border-box;position:relative;overflow:hidden;background:{PAPEL};'
           f'padding:16px 24px;display:flex;flex-direction:column;gap:8px;box-shadow:0 0 0 1px #D9D1C1">'
           f'<div class="eti" style="display:flex;justify-content:space-between;gap:12px;padding-bottom:8px;border-bottom:1px solid {TINTA}">'
           f'<span>Martes 22 de diciembre</span><span>9:40</span></div>'
           f'<div style="height:70px;display:flex;align-items:center;justify-content:center">{marca(modo, 64, "a" + str(n))}</div>'
           f'<div style="height:6px;box-sizing:border-box;border-top:3px solid {TINTA};border-bottom:1px solid {TINTA}"></div>'
           f'<p style="margin:0;font:400 16px/1.4 \'Newsreader\',serif;text-align:center;color:{GRIS}">El día, en el tiempo que tengas</p>'
           f'<div style="position:absolute;left:0;right:0;top:338px;display:flex;justify-content:center">{simbolo(136, "m" + str(n))}</div></div>')
    chico = (f'<div style="display:flex;flex-direction:column;gap:8px"><span class="eti" style="color:{GRIS}">24 px · cabecera de los paneles</span>'
             f'<div style="display:flex;align-items:center;height:44px;padding:0 12px;background:{PAPEL};box-shadow:0 0 0 1px #D9D1C1">'
             f'{marca(modo, 24, "b" + str(n))}</div></div>')
    return (f'<div style="width:390px;display:flex;flex-direction:column;gap:16px">'
            f'<div style="display:flex;flex-direction:column;gap:4px;min-height:92px"><span class="eti">{tit}</span>'
            f'<span style="font-size:14px;line-height:1.4;color:{GRIS}">{sub}</span></div>{cab}{chico}</div>')


W, H = 1744, 808
cuerpo = (f'<div style="width:{W}px;height:{H}px;box-sizing:border-box;padding:32px;background:#EDE7DA;color:{TINTA};'
          f'font:400 16px/1.5 \'Public Sans\',sans-serif;display:flex;gap:40px">'
          + ''.join(columna(n, *o) for n, o in enumerate(OPCIONES)) + '</div>')
html = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>La palabra en minúsculas</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FUENTES}
<style>
body{{margin:0}}
.eti{{font:600 12px/1.4 'Public Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;font-variant-numeric:tabular-nums}}
</style>
</helmet>
{cuerpo}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{W},"height":{H}}}}}'>
class Component extends DCLogic {{
  renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
open(os.path.join(P, 'B-minusculas.dc.html'), 'w').write(html)
if len(sys.argv) > 2:  # solo el archivo, sin tocar el índice
    sys.exit()
c = json.load(open(os.path.join(P, 'canvas.json')))
c['boards']['B-minusculas.dc.html'] = {'x': 0, 'y': 5000, 'w': W, 'h': H, 'title': 'B5 · «informado» en minúsculas: la primera letra es el símbolo'}
if 'B-minusculas.dc.html' not in c['order']:
    c['order'].append('B-minusculas.dc.html')
c['notes']['tM'] = {'x': 0, 'y': 4700, 'text': 'En minúsculas · la «i» de la palabra es el símbolo', 'kind': 'title1', 'maxW': 1744}
open(os.path.join(P, 'canvas.json'), 'w').write(json.dumps(c, ensure_ascii=False, indent=1))
print('ok')
