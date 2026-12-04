"""Copia de los servicios para la página (respaldo de la app).

Desde el 4/12 el tiempo, las alertas del SMN y los indicadores los publica nicoceijas/informado-servicios
en su rama `publicado`, y la app los lee de ahí. La página lleva una copia de respaldo: para cada
archivo, «Publicar» se queda con el más nuevo que sirva entre lo de servicios y lo que todavía guarda
este repositorio (datos/, mientras siga midiéndose acá como respaldo).

Uso: python -m informado.servicios CARPETA_DE_SERVICIOS CARPETA_DE_SALIDA
"""
import json
import shutil
import sys
from datetime import datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ARCHIVOS = {"tiempo.json": "actualizado", "alertas_smn.json": "actualizado", "indicadores.json": "generado"}


def hora(ruta, clave):
    try:
        return datetime.fromisoformat(json.loads(Path(ruta).read_text(encoding="utf-8"))[clave])
    except (OSError, ValueError, KeyError, TypeError):
        return None


def elegir(nombre, candidatos):
    """La ruta más nueva que se pueda leer, o None."""
    validos = [(hora(c, ARCHIVOS[nombre]), c) for c in candidatos]
    validos = [(h, c) for h, c in validos if h is not None]
    return max(validos, key=lambda x: x[0])[1] if validos else None


def main():
    servicios, salida = Path(sys.argv[1]), Path(sys.argv[2])
    salida.mkdir(parents=True, exist_ok=True)
    for nombre in ARCHIVOS:
        mejor = elegir(nombre, [servicios / nombre, RAIZ / "datos" / nombre])
        if mejor:
            shutil.copyfile(mejor, salida / nombre)
            print(f"{nombre}: {'informado-servicios' if mejor.parent == servicios else 'Informado (respaldo)'}")
    if (servicios / "estado.json").exists():
        shutil.copyfile(servicios / "estado.json", salida / "servicios_estado.json")


if __name__ == "__main__":
    main()
