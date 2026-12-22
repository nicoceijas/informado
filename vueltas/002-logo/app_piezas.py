"""Piezas para pegar en la app: constantes de poster.js y el marcado de la entrada de index.html."""
import json, os, re, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
from simbolos import version, I_GRANDE, GRANO, tr, i_path, ubicar, AZUL, ROSA, PROFUNDO
m = json.load(open(sys.argv[1]))
OUT = sys.argv[2]
# símbolo de 24 de la barra
s24 = version('B', 'barra24').replace(' xmlns="http://www.w3.org/2000/svg"', '').replace('<svg ', '<svg aria-hidden="true" ', 1)
js = (f"  const I_A = '{m['i_a']}', I_B = '{m['i_b']}';\n"
      f"  const RESTO = '{m['resto']}';\n"
      f"  const SIMBOLO24 = '{s24}';\n")
open(os.path.join(OUT, 'constantes.js'), 'w').write(js)
# palabra de la entrada (dos tintas, 25 unidades de corrimiento = 1,6 px a 64)
iT = lambda dx, dy: f'translate({20 + dx:.1f} {dy:.1f}) scale(6.781 8.4762) translate(-30 -92.5225)'
iG = lambda fill, dx=0, dy=0: f'<g transform="{iT(dx, dy)}" fill="{fill}"><path d="{m["i_a"]}"/><path d="{m["i_b"]}"/></g>'
c = 25
i = (f'<defs><clipPath id="kmE"><path transform="{iT(c, -c * .6)}" d="{m["i_a"]}"/><path transform="{iT(c, -c * .6)}" d="{m["i_b"]}"/></clipPath></defs>'
     + iG(AZUL, -c, c * .6) + iG(ROSA, c, -c * .6) + f'<g clip-path="url(#kmE)">{iG(PROFUNDO, -c, c * .6)}</g>')
vb = 'viewBox="0 -770 3925 970"'
palabra = (f'<span class="palabra" role="img" aria-label="informado"><svg class="i-chica" {vb} aria-hidden="true">{i}</svg>'
           f'<svg class="resto" {vb} aria-hidden="true"><path fill="{PROFUNDO}" d="{m["resto"]}"/></svg></span>')
# la «i» grande que viaja (viewBox 168, como el lienzo)
S = 168
alto, cx, cy, d = S * 0.92 * 0.97, S / 2, S / 2, S * 0.014
dx, dy = d, d * .6
clip = f'<clipPath id="kV">{i_path(I_GRANDE, "#000", f" transform=\"{tr(cx + dx, cy - dy, alto)}\"")}</clipPath>'
grande = (f'<svg viewBox="0 0 {S} {S}" aria-hidden="true"><defs>{clip}{GRANO.format(id="gV", f=0.65)}</defs>'
          f'<g filter="url(#gV)"><g class="b-az">{ubicar(i_path(I_GRANDE, AZUL), cx - dx, cy + dy, alto)}</g>'
          f'<g class="b-ro">{ubicar(i_path(I_GRANDE, ROSA), cx + dx, cy - dy, alto)}</g></g>'
          f'<g class="b-pis" clip-path="url(#kV)">{ubicar(i_path(I_GRANDE, PROFUNDO), cx - dx, cy + dy, alto)}</g></svg>')
open(os.path.join(OUT, 'entrada.html'), 'w').write(
    '<div class="e-b"><div class="e-pant"><header class="e-cab"><div class="e-linea"><span id="e-fecha"></span><span></span></div>'
    f'<div class="e-marca">{palabra}</div><div class="e-doble"></div><p class="e-bajada">El día, en el tiempo que tengas</p></header></div>'
    f'<div class="e-viaja">{grande}</div><p class="e-espera">Juntando los diarios de hoy</p></div>')
print(m['caja_i'], m['caja_g'])
