from pathlib import Path

import yaml

from informado.clasificar import Clasificador
from informado.recolectar import leer_rss, leer_sitemap, seccion_de_url
from informado.texto import coincidencias, normalizar

RAIZ = Path(__file__).resolve().parent.parent
C = Clasificador(yaml.safe_load((RAIZ / "config/temas.yaml").read_text(encoding="utf-8")))


def tema(titulo, seccion="", bajada="", pc=None, defecto=None):
    return C.clasificar({"titulo": titulo, "bajada": bajada, "seccion": seccion,
                         "palabras_clave": pc or []}, defecto)[0]


def test_palabras_completas():
    t = normalizar("La provincia y el proyecto")
    assert coincidencias(t, ["pro"]) == []
    assert coincidencias(normalizar("Reunión del PRO"), ["pro"]) == ["pro"]
    assert coincidencias(normalizar("Paritaria docente"), ["paritaria"]) == ["paritaria"]


def test_seccion_directa():
    assert tema("Sesión por el Presupuesto 2027", "politica") == "politica"
    assert tema("El dólar superó los $1.600", "economia") == "economia"
    assert tema("Elecciones en Chile", "el-mundo") == "internacionales"


def test_sindicales_gana_sobre_seccion():
    assert tema("La CGT anunció un paro general para el jueves", "economia") == "sindicales"


def test_ciudad_por_palabras_en_sociedad():
    assert tema("Cambios en la frecuencia del subte en CABA", "sociedad") == "ciudad"


def test_otros_gana_primero():
    assert tema("Horóscopo de hoy", "horoscopo") == "otros"
    assert tema("Murió un actor del subte", "espectaculos") == "otros"


def test_deportes_condicional():
    assert tema("River ganó el clásico con un gol agónico", "deportes") == "futbol"
    assert tema("Murió la apneísta Jeanine Grasmeijer", "deportes") == "otros"


def test_ole_por_defecto_y_pagina12_sin_seccion():
    assert tema("La historia que compartió Ponzio", "river-plate") == "futbol"
    assert tema("Algo de Olé sin sección", "", defecto="futbol") == "futbol"
    assert tema("El Senado debate el Presupuesto del gobierno nacional", "") == "politica"


def test_seccion_de_url():
    assert seccion_de_url("https://www.clarin.com/politica/nota_0_abc.html") == "politica"
    assert seccion_de_url("https://www.pagina12.com.ar/2026/11/24/nota/") == ""
    assert seccion_de_url("https://www.ambito.com/el-papa-francisco-tuvo-visiones-del-diablo-n6348485") == ""


def test_lectores():
    rss = b"""<rss><channel><item><title>T&#237;tulo</title><link>https://x.com/politica/a</link>
    <description><![CDATA[<p>Bajada <b>breve</b></p>]]></description><pubDate>Tue, 24 Nov 2026 12:00:00 -0300</pubDate>
    <category>Pol\xc3\xadtica</category></item></channel></rss>"""
    it = next(leer_rss(rss))
    assert it["titulo"] == "Título" and it["bajada"] == "Bajada breve" and it["categorias"] == ["Política"]
    assert it["fecha"].isoformat() == "2026-11-24T15:00:00+00:00"
    sm = b"""<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
    <url><loc>https://x.com/2026/11/24/a/</loc><news:news><news:publication_date>2026-11-24T18:00:00Z</news:publication_date>
    <news:title>Nota</news:title><news:keywords>Edici\xc3\xb3n Impresa, CGT</news:keywords></news:news></url></urlset>"""
    it = next(leer_sitemap(sm))
    assert it["palabras_clave"] == ["Edición Impresa", "CGT"]


def test_calibracion_1():
    assert tema("Grêmio venció 2-0 a Santos", "deportes") == "otros"
    assert tema("Cerúndolo, el tenista porteño, sigue en el Top 20", "deportes") == "otros"
    assert tema("Kicillof exigirá información salarial a las empresas", "politica") == "politica"
    assert tema("Ciro cantó en una bicicletería de Haedo", "zonales") == "ciudad"
    assert tema("Elecciones en España: quiénes podrán votar", "informacion-general") in ("internacionales", "politica")
    assert C.conoce("politica") and not C.conoce("honduras")


def test_ciudad_no_pisa_politica():
    assert tema("Karina Milei y la interna del PRO en CABA", "politica") == "politica"
    assert tema("Piñas en el andén de la línea D del subte", "sociedad") == "ciudad"
    assert tema("La CGT marcha en CABA", "politica") == "sindicales"


def test_espectaculos_a_otros():
    assert tema("Jennifer Barreto, de Puerto Rico, ganó Miss Universo 2026", "internacional") == "otros"
    assert tema("Elecciones en Chile", "el-mundo") == "internacionales"


def test_actualizar_titulo():
    from informado.recolectar import actualizar_titulo
    n = {"titulo": "El Indec publica hoy el dato", "bajada": "", "fuentes": ["popular/rss:ultimo"]}
    assert actualizar_titulo(n, "La economía entró en recesión", "Dos trimestres de caída", "rss")
    assert n["titulo"] == "La economía entró en recesión" and n["bajada"] == "Dos trimestres de caída"
    assert n["titulos_anteriores"] == ["El Indec publica hoy el dato"]
    # El sitemap no pisa un título que vino del RSS.
    assert not actualizar_titulo(n, "Recesión técnica", "", "sitemap")
    assert n["titulo"] == "La economía entró en recesión"
    # Sin cambios no se toca nada.
    assert not actualizar_titulo(n, "La economía entró en recesión", "", "rss")


def test_indicadores_sin_red(monkeypatch, tmp_path):
    import informado.indicadores as I
    html = '<table><tr><td class="tit">Dolar U.S.A</td><td>1.440,00</td><td>1.490,00</td></tr></table> 25/11/2026'
    monkeypatch.setattr(I, "bajar", lambda url, **k: html if "bna" in url else (_ for _ in ()).throw(OSError("sin red")))
    assert I.dolar_bna() == {"compra": 1440.0, "venta": 1490.0, "fecha": "2026-11-25", "fuente": "Banco Nación",
                             "url": "https://www.bna.com.ar/Personas"}
    # Si la fuente falla, queda el último valor conocido, marcado como no actualizado.
    previo = {"valor": 650, "fecha": "2026-11-24", "fuente": "x", "url": "y"}
    reg = {}
    assert I.obtener("riesgo_pais", I.riesgo_pais, previo=previo, registro=reg) == {**previo, "actualizado": False}
    assert reg["riesgo_pais"]


def test_inflacion_mes_mas_nuevo(monkeypatch):
    import json
    import informado.indicadores as I
    respuestas = {
        "datos.gob.ar": {"data": [["2026-09-01", 0.019]]},  # atrasada
        "bcra.gob.ar/estadisticas/v4.0": {"results": [{"idVariable": 27, "detalle": [
            {"fecha": "2026-10-31", "valor": 2.2}, {"fecha": "2026-09-30", "valor": 1.9}]}]},
        "argentinadatos": [{"fecha": "2026-09-30", "valor": 1.9}, {"fecha": "2026-10-31", "valor": 2.2}],
    }

    def bajar(url, **k):
        for clave, r in respuestas.items():
            if clave in url:
                return json.dumps(r)
        raise OSError("sin red")

    monkeypatch.setattr(I, "bajar", bajar)
    fuentes = (I.inflacion, I.inflacion_respaldo, I.inflacion_argentinadatos)
    d = I.obtener_mas_nuevo("inflacion", *fuentes)
    # Gana octubre; ante el empate entre BCRA y ArgentinaDatos, la fuente que figura primero.
    assert (d["mes"], d["valor"], d["fuente"], d["actualizado"]) == ("2026-10", 2.2, "INDEC, vía BCRA", True)
    # La v3.0 del BCRA (filas sueltas en «results») también se entiende.
    del respuestas["bcra.gob.ar/estadisticas/v4.0"]
    respuestas["bcra.gob.ar/estadisticas/v3.0"] = {"results": [{"idVariable": 27, "fecha": "2026-10-31", "valor": 2.2}]}
    assert I.inflacion_respaldo()["mes"] == "2026-10"
    # Si fallan todas, queda el valor anterior, marcado como no actualizado.
    respuestas.clear()
    previo = {"valor": 1.9, "mes": "2026-09", "fuente": "x", "url": "y"}
    reg = {}
    assert I.obtener_mas_nuevo("inflacion", *fuentes, previo=previo, registro=reg) == {**previo, "actualizado": False}
    assert len(reg["inflacion"]) == 3


def test_decisiones_27_11():
    """Fútbol del exterior, básquet y notas automáticas de La Nación (27/11)."""
    import re
    import yaml
    from informado.clasificar import Clasificador
    from informado.texto import normalizar
    c = Clasificador(yaml.safe_load((RAIZ / "config/temas.yaml").read_text(encoding="utf-8")))
    nota = lambda t, sec="futbol-internacional": {"titulo": t, "bajada": "", "seccion": sec}
    assert c.clasificar(nota("Resumen de Atalanta 4 - 4 Inter"))[0] == "otros"
    assert c.clasificar(nota("Liverpool se consagró campeón de la Premier League"))[0] == "futbol"
    assert c.clasificar(nota("Murió un jugador alcanzado por un rayo en un partido en Perú"))[0] == "futbol"
    assert c.clasificar(nota("La Selección Sub 20 viaja al Mundial de Chile", "seleccion"))[0] == "futbol"
    assert c.clasificar(nota("Boca le ganó a River en el Monumental", "boca-juniors"))[0] == "futbol"
    assert c.clasificar(nota("La Selección de básquet recibe a Bahamas", "deportes"))[0] == "otros"
    f = yaml.safe_load((RAIZ / "config/fuentes.yaml").read_text(encoding="utf-8"))
    pat = [re.compile(p) for p in f["excluir_titulos_patrones"]]
    assert any(p.search(normalizar("Monza venció por 3-0 a Fiorentina, por la Liga de Italia 2026")) for p in pat)
    assert not any(p.search(normalizar("Boca venció a River y es puntero")) for p in pat)
    assert "como seguir online" in f["excluir_titulos"]
    # Rótulos y orden por impacto: se prueban en informado-procesamiento (tests/test_agrupador.py).


def test_alertas_smn_poligono():
    import xml.etree.ElementTree as ET
    from informado.alertas import leer_cap, zonas_por_poligono
    amba = "-34.2,-58.2 -34.2,-59.2 -35.2,-59.2 -35.2,-57.8"
    assert "Ciudad de Buenos Aires" in zonas_por_poligono(amba)
    assert zonas_por_poligono("-26.86,-58.38 -26.88,-58.38 -27.5,-59 -26.6,-58.7") == []   # Formosa/Chaco
    cap = ('<alert xmlns="urn:oasis:names:tc:emergency:cap:1.2"><info><language>es-AR</language><event>Tormentas</event>'
           f'<severity>Severe</severity><area><areaDesc></areaDesc><polygon>{amba}</polygon></area></info></alert>')
    av = leer_cap(ET.fromstring(cap))[0]
    assert av["nivel"] == "naranja" and "Ciudad de Buenos Aires" in av["amba_poligono"]


def test_excluir_en_vivo():
    import re
    import yaml
    f = yaml.safe_load((RAIZ / "config/fuentes.yaml").read_text(encoding="utf-8"))
    pat = [re.compile(p, re.I) for p in f["excluir_titulos_vivo"]]
    fuera = lambda t: any(p.search(t) for p in pat)
    assert fuera("Milei, EN VIVO: tras el escándalo del Ueno Bank, el Presidente está reunido en Paraguay")
    assert fuera("Diputados, en vivo: con fuertes cuestionamientos de la oposición, se debate el Presupuesto 2027")
    assert fuera("Dólar hoy y dólar blue hoy minuto a minuto: a cuánto opera este jueves")
    assert not fuera("El Canal de la Ciudad dejó de emitir programas en vivo y definen qué hacen con los empleados")
    assert not fuera("Boca cierra los octavos del Clausura frente a Independiente Rivadavia: seguí el partido en vivo")


def test_tiempo_lectura_y_respaldo():
    from datetime import date, datetime
    from informado import tiempo as t
    # formato esperado del SMN, todavía sin verificar contra el archivo real
    tp = "Buenos Aires;1-Diciembre-2026;14:00;Algo nublado;15 km;25.3;26;55;Norte  12;1015.2 /\n"
    smn = t.leer_tiepre(tp, "buenos aires")
    assert smn["temp"] == 25.3 and smn["hora"].startswith("2026-12-01T14:00")
    pr = "BUENOS_AIRES\n====\n" + "".join(f" 01/DIC/2026 {h:02d}Hs.   {v}   90 | 11   0.0\n" for h, v in ((3, 17.0), (9, 20.0), (15, 27.5), (21, 22.0)))
    assert t.leer_pron5d(pr, "buenos aires", date(2026, 12, 1)) == {"min": 17.0, "max": 27.5}
    assert t.leer_pron5d(pr.replace("BUENOS_AIRES", "EZEIZA_AERO"), "ezeiza", date(2026, 12, 1)) == {"min": 17.0, "max": 27.5}
    assert t.leer_pron5d(pr.replace(" 03Hs", " 12Hs").replace(" 09Hs", " 18Hs"), "buenos aires", date(2026, 12, 1)) is None
    om = {"temp": 24.0, "estado": "Nublado", "hora": "2026-12-01T14:15:00-03:00", "min": 16.0, "max": 28.0}
    ahora, zona = datetime.fromisoformat("2026-12-01T14:30:00-03:00"), t.ZONAS[0]
    fuentes = lambda o, s: [("openmeteo", o), ("smn_horario", s)]
    d = t.elegir(zona, fuentes(om, smn), [("SMN", None), ("Open-Meteo", om)], None, ahora)
    assert d["fuente"] == "Open-Meteo" and d["temp"] == 24.0 and d["fuente_minmax"] == "Open-Meteo"
    d = t.elegir(zona, fuentes(None, smn), [("SMN", {"min": 17.0, "max": 27.5}), ("Open-Meteo", None)], None, ahora)
    assert d["fuente"] == "SMN" and d["max"] == 27.5
    viejo = {**om, "hora": "2026-12-01T13:30:00-03:00"}   # Open-Meteo de hace 1 h: pasa al SMN horario
    assert t.elegir(zona, fuentes(viejo, smn), [], None, ahora)["fuente"] == "SMN"
    assert t.elegir(zona, fuentes(None, None), [], om, ahora) == om
    assert t.elegir(zona, fuentes(None, None), [], om, datetime.fromisoformat("2026-12-01T18:00:00-03:00")) is None


def test_tiempo_pronostico():
    # Opción C de Nico (3/12): los 3 días siguientes, desde Open-Meteo.
    from datetime import date
    from informado.tiempo import leer_pronostico
    d = {"daily": {"time": ["2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"],
                   "weather_code": [0, 63, 95, 2], "temperature_2m_min": [14.1, 15.0, 16.2, 17.0],
                   "temperature_2m_max": [24.0, 21.5, 26.3, 28.0],
                   "precipitation_probability_max": [0, 80, 60, 10]}}
    p = leer_pronostico(d, date(2026, 12, 3))
    assert [x["fecha"] for x in p] == ["2026-12-04", "2026-12-05", "2026-12-06"]
    assert p[0] == {"fecha": "2026-12-04", "estado": "Lluvia", "min": 15.0, "max": 21.5, "lluvia": 80}
    assert p[1]["estado"] == "Tormentas"


def test_consumir_rechaza_json_roto(tmp_path):
    # 4/12: Informado solo consume el JSON de informado-procesamiento y no publica uno que no sirva.
    import json
    import pytest
    from informado.consumir import revisar
    (tmp_path / "actual.json").write_text(json.dumps({"generado": "2026-12-04T13:00:00+00:00"}), encoding="utf-8")
    (tmp_path / "notas_semana.json").write_text("[]", encoding="utf-8")
    (tmp_path / "origen.json").write_text("{}", encoding="utf-8")
    with pytest.raises(ValueError):
        revisar(tmp_path)


def test_cadena_visibilidad_y_alarmas(monkeypatch, tmp_path):
    # 4/12: la cadena deja registro de sí misma y la alarma se calcula en el workflow.
    import json
    from datetime import datetime, timezone
    from informado import cadena as c
    (tmp_path / "temas").mkdir()
    monkeypatch.setattr(c, "DATOS", tmp_path)
    monkeypatch.setattr(c, "REGISTRO", tmp_path / "cadena.jsonl")
    actual = {"temas": [{"id": "t1", "notas": [{"id": "n1", "diario": "clarin"}, {"id": "n2", "diario": "lanacion"}]},
                        {"id": "t2", "notas": [{"id": "n3", "diario": "clarin"}]}],
              "historias": [{"id": "t1", "temas": ["t1"], "hoy": 2, "puesto": 1}, {"id": "t2", "temas": ["t2"], "hoy": 0, "puesto": 2}],
              "hoy": {"historias": ["t1"]}, "semana": {"propuestos": ["t1", "t2"]}}
    semana = [{"i": "n1", "d": "clarin"}, {"i": "n2", "d": "lanacion"}, {"i": "n3", "d": "clarin"}, {"i": "n4", "d": "perfil"}]
    v = c.visibilidad(actual, semana)
    assert (v["notas_semana"], v["en_temas"], v["en_hoy"], v["en_semana"]) == (4, 3, 2, 3)
    assert v["por_diario"]["clarin"] == {"semana": 2, "temas": 2, "hoy": 1, "propuesta": 2}
    assert v["por_diario"]["perfil"]["temas"] == 0
    ahora = datetime(2026, 12, 4, 18, 0, tzinfo=timezone.utc)
    origen = {"recoleccion_fin": "2026-12-04T17:00:00+00:00", "procesado": "2026-12-04T17:01:00+00:00", "disparo": "aviso"}
    (tmp_path / "temas/origen.json").write_text(json.dumps(origen), encoding="utf-8")
    (tmp_path / "temas/actual.json").write_text(json.dumps(actual), encoding="utf-8")
    (tmp_path / "temas/notas_semana.json").write_text(json.dumps(semana), encoding="utf-8")
    (tmp_path / "ultima_recoleccion.json").write_text(json.dumps({"fin": origen["recoleccion_fin"], "fuentes": {
        "clarin/rss:politica": {"nuevas": 3}, "clarin/home": {"enlaces": 9}, "perfil/rss:x": {"nuevas": 1}}, "totales": {"errores": []}}), encoding="utf-8")
    linea = c.registrar("nuevo", "workflow_dispatch", ahora)
    assert linea["notas_nuevas"] == {"clarin": 3, "perfil": 1} and linea["demora_min"] == 60 and linea["pages"] == "pendiente"
    assert c.pages("ok", ahora) and c.lineas()[-1]["pages"] == "ok"
    serv = tmp_path / "estado.json"
    serv.write_text(json.dumps({"actualizado": "2026-12-04T17:55:00+00:00"}), encoding="utf-8")
    assert c.alarmas(ahora, serv) == []
    # Tres horas después, sin recolección ni temas nuevos y con servicios parado: alarma.
    tarde = datetime(2026, 12, 4, 20, 0, tzinfo=timezone.utc)
    assert {a["clave"] for a in c.alarmas(tarde, serv)} == {"recoleccion", "temas", "servicios"}
    assert "rechazado" in {a["clave"] for a in c.alarmas(ahora, serv, "rechazado: vienen sin temas")}
    # El mismo rechazo no se registra dos veces seguidas.
    assert c.registrar("rechazado: x", "schedule", ahora) and c.registrar("rechazado: x", "schedule", ahora) is None


def test_servicios_elige_el_mas_nuevo(tmp_path):
    import json
    from informado.servicios import elegir
    a, b = tmp_path / "a.json", tmp_path / "b.json"
    a.write_text(json.dumps({"generado": "2026-12-04T15:00:00+00:00"}), encoding="utf-8")
    b.write_text(json.dumps({"generado": "2026-12-04T17:00:00+00:00"}), encoding="utf-8")
    assert elegir("indicadores.json", [a, b]) == b
    b.write_text("roto", encoding="utf-8")
    assert elegir("indicadores.json", [a, b, tmp_path / "no.json"]) == a


def test_consumir_titulos(tmp_path, monkeypatch):
    """Títulos del titulador (4/12): copia el bueno, rechaza el roto y nunca vuelve atrás."""
    import json
    from informado import consumir_titulos as ct
    destino = tmp_path / "datos" / "titulos.json"
    monkeypatch.setattr(ct, "DESTINO", destino)
    pub = tmp_path / "pub"
    pub.mkdir()

    def correr(contenido):
        (pub / "titulos.json").write_text(contenido if isinstance(contenido, str) else json.dumps(contenido))
        monkeypatch.setattr("sys.argv", ["x", str(pub)])
        import io, contextlib
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            ct.main()
        return buf.getvalue().strip()

    bueno = {"generado": "2026-12-04T22:00:00+00:00", "temas_de": "x", "estadisticas": {}, "pendientes": [], "titulos": {"a": {"titulo": "Pasó algo"}}}
    assert correr("{roto").startswith("rechazado")
    assert correr(bueno) == "nuevo" and destino.exists()
    assert correr(bueno) == "igual"
    assert correr({**bueno, "generado": "2026-12-04T21:00:00+00:00"}).startswith("rechazado")
    assert correr({k: v for k, v in bueno.items() if k != "titulos"}).startswith("rechazado")


def test_cadena_toma_las_12_primeras_de_hoy_sin_reordenar():
    # 22/12 (D-079): hoy.historias ya viene ordenado por vigencia; la cadena, como la app, no reordena.
    from informado import cadena as c
    temas = [{"id": f"t{k}", "notas": [{"id": f"n{k}", "diario": "perfil" if k == 12 else "clarin"}]} for k in range(13)]
    # t12 es la 13.ª de hoy.historias, aunque tenga más notas de hoy y mejor puesto que todas.
    historias = [{"id": f"t{k}", "temas": [f"t{k}"], "hoy": k, "puesto": 13 - k} for k in range(13)]
    actual = {"temas": temas, "historias": historias, "hoy": {"historias": [f"t{k}" for k in range(13)]},
              "semana": {"propuestos": []}}
    v = c.visibilidad(actual, [])
    assert v["en_hoy"] == 12 and v["por_diario"]["clarin"]["hoy"] == 12 and v["por_diario"]["perfil"]["hoy"] == 0
