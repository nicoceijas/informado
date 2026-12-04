"""Trae el JSON de temas que publica informado-procesamiento y lo deja listo para la app.

Informado no arma los temas (desde el 4/12, a pedido de Nico): solo consume el JSON que publica
nicoceijas/informado-procesamiento en su rama `publicado`. Este módulo no procesa nada; revisa que
el archivo sirva y lo copia a datos/temas/.

Revisa que:
  - actual.json y notas_semana.json se puedan leer y tengan lo que la app necesita;
  - sea de una recolección igual o más nueva que la que ya está publicada (nunca vuelve atrás).
Si algo falla, no toca nada: la app sigue con el último JSON bueno.

Uso: python -m informado.consumir CARPETA_CON_LO_PUBLICADO
Escribe «nuevo», «igual» o «rechazado: motivo» en la salida estándar.
"""
import json
import shutil
import sys
from datetime import datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
TEMAS = RAIZ / "datos" / "temas"
CLAVES = ("generado", "semana", "hoy", "historias", "temas", "secciones", "diarios", "afecta", "tu_dia")


def revisar(carpeta):
    """Devuelve (actual, origen) si el JSON sirve; si no, levanta ValueError con el motivo."""
    try:
        actual = json.loads((carpeta / "actual.json").read_text(encoding="utf-8"))
        notas = json.loads((carpeta / "notas_semana.json").read_text(encoding="utf-8"))
        origen = json.loads((carpeta / "origen.json").read_text(encoding="utf-8"))
    except (OSError, ValueError) as e:
        raise ValueError(f"no se pudo leer: {e}") from e
    faltan = [c for c in CLAVES if c not in actual]
    if faltan:
        raise ValueError(f"faltan claves: {faltan}")
    if not actual["temas"] or not actual["historias"] or not actual["semana"].get("propuestos"):
        raise ValueError("vienen sin temas, sin historias o sin semana")
    if not isinstance(notas, list) or not notas:
        raise ValueError("notas_semana.json vacío")
    return actual, origen


def main():
    carpeta = Path(sys.argv[1])
    try:
        actual, origen = revisar(carpeta)
    except ValueError as e:
        print(f"rechazado: {e}")
        return
    previo = TEMAS / "actual.json"
    # Sin origen.json, lo publicado lo armó Informado antes del 4/12: cualquier JSON bueno lo reemplaza.
    if previo.exists() and (TEMAS / "origen.json").exists():
        try:
            gen_previo = datetime.fromisoformat(json.loads(previo.read_text(encoding="utf-8"))["generado"])
            gen_nuevo = datetime.fromisoformat(actual["generado"])
            if gen_nuevo < gen_previo:
                print(f"rechazado: es más viejo ({actual['generado']}) que el publicado ({gen_previo.isoformat()})")
                return
            if gen_nuevo == gen_previo:
                print("igual")
                return
        except (OSError, ValueError, KeyError):
            pass  # si el publicado está roto, cualquier JSON bueno lo reemplaza
    TEMAS.mkdir(parents=True, exist_ok=True)
    for f in ("actual.json", "notas_semana.json", "origen.json"):
        shutil.copyfile(carpeta / f, TEMAS / f)
    # Ids que heredó la corrida (4/12, continuidad de ids): la verificación de procesamiento los usa
    # para repetirla. Si la corrida no los trae, se borra el viejo para no repetirla con otros.
    if (carpeta / "ids_anterior.json").exists():
        shutil.copyfile(carpeta / "ids_anterior.json", TEMAS / "ids_anterior.json")
    elif (TEMAS / "ids_anterior.json").exists():
        (TEMAS / "ids_anterior.json").unlink()
    print("nuevo")


if __name__ == "__main__":
    main()
