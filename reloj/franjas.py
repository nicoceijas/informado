"""Cuánto espera el reloj hasta la próxima recolección, según la franja horaria (Nico, 17/12/2026).

Hora argentina. De 0:45 a 6, cada 2 horas; de 6 a 9, cada 30 minutos; de 9 a 20, cada 20 minutos los
días hábiles y cada 30 el fin de semana; de 20 a 0:45, cada 30 minutos. La espera nunca saltea el
comienzo de otra franja, y nunca es menor que 10 minutos.

La espera la hace un entorno de GitHub con «Wait timer» (no ocupa máquina): se elige el más largo que
no se pase. Lo que falta lo completa la corrida esperando.

Uso: python reloj/franjas.py [AHORA_ISO]  → imprime espera=MIN y entorno=NOMBRE (formato de GITHUB_OUTPUT)
"""
import sys
from datetime import datetime, timedelta, timezone

AR = timezone(timedelta(hours=-3))
FRANJAS = {
    "habil": [("00:45", 120), ("06:00", 30), ("09:00", 20), ("20:00", 30)],
    "finde": [("00:45", 120), ("06:00", 30), ("20:00", 30)],
}
# Entornos con su espera en minutos (Settings → Environments → Wait timer). «reloj» es el de 120 que ya existía.
ENTORNOS = [(120, "reloj"), (60, "reloj-60"), (30, "reloj-30"), (20, "reloj-20"), (10, "reloj-10")]
MINIMA = 10


def espera(ahora):
    t = ahora.astimezone(AR)
    tabla = FRANJAS["finde" if t.weekday() >= 5 else "habil"]
    cortes = [t.replace(hour=int(h[:2]), minute=int(h[3:]), second=0, microsecond=0) for h, _ in tabla]
    vigentes = [m for c, (_, m) in zip(cortes, tabla) if c <= t]
    cada = vigentes[-1] if vigentes else tabla[-1][1]       # antes de las 0:45 sigue la franja de las 20
    proximo = min(c for c in cortes + [cortes[0] + timedelta(days=1)] if c > t)
    hasta_corte = (proximo - t).total_seconds() / 60
    return max(MINIMA, round(min(cada, hasta_corte)))


def entorno(minutos):
    return next(n for m, n in ENTORNOS if m <= minutos)


if __name__ == "__main__":
    ahora = datetime.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else datetime.now(timezone.utc)
    m = espera(ahora)
    print(f"espera={m}")
    print(f"entorno={entorno(m)}")
