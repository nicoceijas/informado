# Generadores de la marca · vuelta 002

Respaldo de cómo se hicieron el símbolo, la palabra y los íconos que usa la app (D-070, D-071 y D-072). La app no ejecuta nada de esto: los resultados ya están pegados en `app/poster.js`, `app/index.html` y los PNG de `app/`.

| Archivo | Qué hace |
|---|---|
| `simbolos.py` | La «i» gótica dibujada a mano y una versión para cada tamaño (16, 24, 32, 180 y 512, y la versión para recorte). |
| `minusculas.py` | La palabra «informado» en minúsculas, con la «i» del símbolo como primera letra (lámina B5 del lienzo). |
| `app_marca.py` | Saca de UnifrakturMaguntia (licencia OFL) los contornos de «nformado» con fontTools, y las cajas que usa el viaje de la «i». |
| `app_piezas.py` | Arma las constantes de `poster.js` (trazos y símbolo de 24) y el marcado de la entrada de `index.html`. |
| `app_iconos.py` | Arma un HTML por ícono para capturarlo con Chrome sin ventana. |

## Cómo se rehacen

Hacen falta Python 3 con `fonttools`, la letra `UnifrakturMaguntia-Book.ttf` (de google/fonts, carpeta `ofl/unifrakturmaguntia`) y Google Chrome.

```
python3 app_marca.py UnifrakturMaguntia-Book.ttf > marca.json
python3 app_piezas.py marca.json SALIDA/
python3 app_iconos.py SALIDA/
# cada SALIDA/icono-N.html se captura con:
google-chrome --headless=new --window-size=N,N --screenshot=icono-N.png file://.../icono-N.html
```

El lienzo con las direcciones, las láminas y el prototipo de la entrada es el artefacto «Informado · Vuelta 002» (claude.ai).
