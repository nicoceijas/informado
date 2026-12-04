"""Registro de la cadena y alarma (pedido de Nico, 4/12).

La cadena deja registro de sí misma: «Publicar» agrega una línea a datos/cadena.jsonl por cada JSON de
temas que consume (o rechaza). Cada línea dice de qué recolección salió, cuándo lo procesó
procesamiento, si los avisos llegaron o actuó el respaldo, cuánto tardó en llegar a la app, si Pages
publicó bien y qué parte de lo recolectado llega a verse. Se guardan 30 días.

La alarma la calcula el workflow en el momento, sin esperar a la revisión diaria de Claude: temas o
recolección atrasados (más de 2 h 30), JSON rechazado, aviso que no llegó, o la cadena de servicios
(informado-servicios) sin publicar hace más de 30 minutos.

Uso (desde «Publicar»):
  python -m informado.cadena registrar --resultado "nuevo" --disparo workflow_dispatch
  python -m informado.cadena pages --estado ok
  python -m informado.cadena alarmas --servicios RUTA/estado.json --resultado "..." > alarmas.json
  python -m informado.cadena sitio --salida _sitio/datos     (últimas 50 líneas para el panel de la app)
"""
import argparse
import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DATOS = RAIZ / "datos"
REGISTRO = DATOS / "cadena.jsonl"
DIAS = 30
ATRASO_TEMAS = timedelta(minutes=150)
ATRASO_SERVICIOS = timedelta(minutes=30)
AVISO_TARDE = timedelta(minutes=10)   # con aviso, «Publicar» corre a los pocos minutos de procesar
AR = timezone(timedelta(hours=-3))


def leer(ruta):
    try:
        return json.loads(Path(ruta).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None


def lineas():
    try:
        return [json.loads(x) for x in REGISTRO.read_text(encoding="utf-8").splitlines() if x.strip()]
    except OSError:
        return []


def guardar(registros, ahora):
    limite = (ahora - timedelta(days=DIAS)).isoformat()
    registros = [r for r in registros if r.get("registrado", "") >= limite]
    REGISTRO.write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in registros), encoding="utf-8")


def hora(iso):
    return datetime.fromisoformat(iso) if iso else None


def visibilidad(actual, notas_semana):
    """Qué parte de las notas de la semana llega a verse: en algún tema, en las 12 historias de Hoy y
    en las 12 propuestas de la Semana. Total y por diario."""
    temas = {t["id"]: t for t in actual.get("temas", [])}
    historias = {h["id"]: h for h in actual.get("historias", [])}

    def notas_de(ids_historias):
        out = {}
        for hid in ids_historias:
            for tid in (historias.get(hid) or {}).get("temas", []):
                for n in (temas.get(tid) or {}).get("notas", []):
                    out[n["id"]] = n["diario"]
        return out

    en_temas = {n["id"]: n["diario"] for t in temas.values() for n in t.get("notas", [])}
    # Hoy muestra las 12 historias con más notas de hoy (desempate por puesto), igual que la app.
    hoy = sorted((historias[h] for h in actual.get("hoy", {}).get("historias", []) if h in historias),
                 key=lambda h: (-h.get("hoy", 0), h.get("puesto", 9999)))[:12]
    en_hoy = notas_de([h["id"] for h in hoy])
    en_semana = notas_de(actual.get("semana", {}).get("propuestos", [])[:12])
    por_diario = {}
    for n in notas_semana or []:
        por_diario.setdefault(n.get("d", "?"), {"semana": 0, "temas": 0, "hoy": 0, "propuesta": 0})["semana"] += 1
    for conjunto, clave in ((en_temas, "temas"), (en_hoy, "hoy"), (en_semana, "propuesta")):
        for diario in conjunto.values():
            por_diario.setdefault(diario, {"semana": 0, "temas": 0, "hoy": 0, "propuesta": 0})[clave] += 1
    return {"notas_semana": len(notas_semana or []), "en_temas": len(en_temas), "en_hoy": len(en_hoy),
            "en_semana": len(en_semana), "por_diario": dict(sorted(por_diario.items()))}


def registrar(resultado, disparo, ahora):
    origen = leer(DATOS / "temas/origen.json") or {}
    recoleccion = leer(DATOS / "ultima_recoleccion.json") or {}
    if resultado.startswith("rechazado"):
        previas = lineas()
        if previas and previas[-1].get("resultado") == resultado:
            return None   # el mismo rechazo de la revisión anterior: no se repite
    linea = {"registrado": ahora.isoformat(), "resultado": resultado, "publicar_disparo": disparo,
             "recoleccion_fin": origen.get("recoleccion_fin"), "procesado": origen.get("procesado"),
             "procesamiento_disparo": origen.get("disparo"), "procesamiento_commit": origen.get("procesamiento_commit"),
             "pages": "pendiente"}
    if recoleccion.get("fin") == origen.get("recoleccion_fin"):
        nuevas = {}
        for fuente, est in recoleccion.get("fuentes", {}).items():
            if isinstance(est, dict) and "nuevas" in est:
                diario = fuente.split("/")[0]
                nuevas[diario] = nuevas.get(diario, 0) + est["nuevas"]
        errores = (recoleccion.get("totales") or {}).get("errores")
        linea.update(recoleccion_inicio=recoleccion.get("inicio"), notas_nuevas=nuevas,
                     errores_recoleccion=len(errores) if isinstance(errores, (list, dict)) else errores)
    if linea["recoleccion_fin"]:
        linea["demora_min"] = round((ahora - hora(linea["recoleccion_fin"])).total_seconds() / 60)
    if resultado == "nuevo":
        actual = leer(DATOS / "temas/actual.json") or {}
        linea["visibilidad"] = visibilidad(actual, leer(DATOS / "temas/notas_semana.json"))
    guardar(lineas() + [linea], ahora)
    return linea


def pages(estado, ahora):
    registros = lineas()
    if registros and registros[-1].get("pages") == "pendiente":
        registros[-1]["pages"] = estado
        registros[-1]["pages_hora"] = ahora.isoformat()
        guardar(registros, ahora)
        return True
    return False


def alarmas(ahora, servicios, resultado=""):
    out = []

    def cuando(t):
        return t.astimezone(AR).strftime("%d/%m %H:%M")

    recoleccion = leer(DATOS / "ultima_recoleccion.json") or {}
    fin = hora(recoleccion.get("fin"))
    if fin is None or ahora - fin > ATRASO_TEMAS:
        out.append({"clave": "recoleccion", "texto": f"No hay recolección nueva desde {cuando(fin) if fin else 'nunca'}."})
    origen = leer(DATOS / "temas/origen.json") or {}
    temas = hora(origen.get("recoleccion_fin"))
    if temas is None or ahora - temas > ATRASO_TEMAS:
        out.append({"clave": "temas", "texto": "Los temas de la app son de una recolección vieja "
                                               f"({cuando(temas) if temas else 'sin dato'}): revisar «Procesar» en informado-procesamiento."})
    if resultado.startswith("rechazado"):
        out.append({"clave": "rechazado", "texto": f"El último JSON de procesamiento fue {resultado}. La app sigue con el último bueno."})
    previas = [r for r in lineas() if r.get("resultado") == "nuevo"]
    if previas:
        u = previas[-1]
        tarde = u.get("procesado") and hora(u["registrado"]) - hora(u["procesado"]) > AVISO_TARDE
        if u.get("procesamiento_disparo") == "respaldo" or (u.get("publicar_disparo") == "schedule" and tarde):
            out.append({"clave": "aviso", "texto": "El último aviso entre Informado y procesamiento no llegó y actuó el "
                                                   "respaldo de 30 minutos: revisar la clave INFORMADO_AVISOS."})
    est = leer(servicios) if servicios else None
    serv = hora((est or {}).get("actualizado"))
    if serv is None:
        out.append({"clave": "servicios", "texto": "No se pudo leer el estado de informado-servicios (rama publicado)."})
    elif ahora - serv > ATRASO_SERVICIOS:
        out.append({"clave": "servicios", "texto": f"La cadena de informado-servicios no publica desde {cuando(serv)}."})
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("accion", choices=["registrar", "pages", "alarmas", "sitio"])
    ap.add_argument("--resultado", default="")
    ap.add_argument("--disparo", default="")
    ap.add_argument("--estado", default="")
    ap.add_argument("--servicios", default="")
    ap.add_argument("--salida", default="")
    a = ap.parse_args()
    ahora = datetime.now(timezone.utc).replace(microsecond=0)
    if a.accion == "registrar":
        linea = registrar(a.resultado, a.disparo, ahora)
        print(json.dumps(linea, ensure_ascii=False) if linea else "sin registro nuevo")
    elif a.accion == "pages":
        print("registrado" if pages(a.estado, ahora) else "nada pendiente")
    elif a.accion == "alarmas":
        json.dump({"alarmas": alarmas(ahora, a.servicios, a.resultado)}, sys.stdout, ensure_ascii=False)
    else:
        Path(a.salida).mkdir(parents=True, exist_ok=True)
        (Path(a.salida) / "cadena.json").write_text(json.dumps(lineas()[-50:], ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()
