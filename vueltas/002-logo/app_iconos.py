"""Íconos de la app (vuelta 002, símbolo B): HTML por tamaño para capturar con Chrome sin ventana."""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from simbolos import version
OUT = sys.argv[1]
def html(svg, px):
    svg = re.sub(r'width="[\d.]+" height="[\d.]+"', f'width="{px}" height="{px}"', svg, count=1)
    return f'<!doctype html><html><body style="margin:0;background:transparent">{svg}</body></html>'
for nombre, uso, px in [('icono-512', 'any512', 512), ('icono-192', 'any512', 192), ('icono-mask-512', 'mask512', 512),
                        ('icono-mask-192', 'mask512', 192), ('icono-180', 'apple180', 180), ('icono-32', 'f32', 32), ('icono-16', 'f16', 16)]:
    open(os.path.join(OUT, nombre + '.html'), 'w').write(html(version('B', uso), px))
print('ok')
