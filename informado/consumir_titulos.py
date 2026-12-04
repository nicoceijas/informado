"""Trae los títulos que publica informado-titulos y los deja listos para la app (4/12, aprobado por Nico).

El titulador (nicoceijas/informado-titulos) publica titulos.json en su rama `publicado`. Este módulo
no titula nada: revisa que el archivo sirva y lo copia a datos/temas/titulos.json.

Revisa que se pueda leer, que traiga «titulos» y que no sea más viejo que el que ya está (nunca
vuelve atrás). Si algo falla, no toca nada: la app sigue con los últimos títulos buenos, y si no hay
ninguno, con los rótulos automáticos.

Uso: python -m informado.consumir_titulos CARPETA_CON_LO_PUBLICADO
Escribe «nuevo», «igual», «no hay» o «rechazado: motivo» en la salida estándar.
"""
import json
import shutil
import sys
from datetime import datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DESTINO = RAIZ / "datos" / "temas" / "titulos.json"


def revisar(ruta):
    try:
        t = json.loads(ruta.read_text(encoding="utf-8"))
    except (OSError, ValueError) as e:
        raise ValueError(f"no se pudo leer: {e}") from e
    if not isinstance(t.get("titulos"), dict):
        raise ValueError("no trae «titulos»")
    for clave in ("generado", "temas_de", "estadisticas", "pendientes"):
        if clave not in t:
            raise ValueError(f"falta «{clave}»")
    datetime.fromisoformat(t["generado"])
    return t


def main():
    ruta = Path(sys.argv[1]) / "titulos.json"
    if not ruta.exists():
        print("no hay")
        return
    try:
        nuevo = revisar(ruta)
    except ValueError as e:
        print(f"rechazado: {e}")
        return
    if DESTINO.exists():
        try:
            previo = json.loads(DESTINO.read_text(encoding="utf-8"))
            a, b = datetime.fromisoformat(previo["generado"]), datetime.fromisoformat(nuevo["generado"])
            if b < a:
                print(f"rechazado: es más viejo ({nuevo['generado']}) que el publicado ({previo['generado']})")
                return
            if b == a:
                print("igual")
                return
        except (OSError, ValueError, KeyError):
            pass  # si el publicado está roto, cualquiera bueno lo reemplaza
    DESTINO.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(ruta, DESTINO)
    print("nuevo")


if __name__ == "__main__":
    main()
