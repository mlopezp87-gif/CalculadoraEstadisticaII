import math
from scipy.stats import norm, t


def diferencia_medias_grandes(x1, s1, n1, x2, s2, n2, cola="bilateral", alpha=0.05, diferencia_hip=0):
    z = (x1 - x2 - diferencia_hip) / math.sqrt((s1 ** 2 / n1) + (s2 ** 2 / n2))
    if cola == "bilateral":
        p_valor = 2 * (1 - norm.cdf(abs(z)))
        z_critico = norm.ppf(1 - alpha / 2)
        zona_rechazo = f"|Z| > {round(z_critico, 4)}"
        decision = "Rechazar H₀" if abs(z) > z_critico else "No rechazar H₀"
    elif cola == "unilateral_izq":
        p_valor = norm.cdf(z)
        z_critico = norm.ppf(alpha)
        zona_rechazo = f"Z < {round(z_critico, 4)}"
        decision = "Rechazar H₀" if z < z_critico else "No rechazar H₀"
    else:
        p_valor = 1 - norm.cdf(z)
        z_critico = norm.ppf(1 - alpha)
        zona_rechazo = f"Z > {round(z_critico, 4)}"
        decision = "Rechazar H₀" if z > z_critico else "No rechazar H₀"
    return {
        "estadistico_prueba": round(z, 6),
        "p_valor": round(p_valor, 6),
        "media1": x1, "media2": x2,
        "desviacion1": s1, "desviacion2": s2,
        "n1": n1, "n2": n2,
        "diferencia_observada": round(x1 - x2, 6),
        "diferencia_hipotetica": diferencia_hip,
        "alpha": alpha, "cola": cola,
        "zona_rechazo": zona_rechazo,
        "decision": decision,
        "interpretacion": f"Z = {round(z,4)}, p-valor = {round(p_valor,4)}, {decision}"
    }


def diferencia_medias_pequenas(x1, s1, n1, x2, s2, n2, cola="bilateral", alpha=0.05, diferencia_hip=0):
    gl = n1 + n2 - 2
    s_p = math.sqrt(((n1 - 1) * s1 ** 2 + (n2 - 1) * s2 ** 2) / gl)
    t_val = (x1 - x2 - diferencia_hip) / (s_p * math.sqrt(1 / n1 + 1 / n2))
    if cola == "bilateral":
        p_valor = 2 * (1 - t.cdf(abs(t_val), gl))
        t_critico = t.ppf(1 - alpha / 2, gl)
        zona_rechazo = f"|t| > {round(t_critico, 4)}"
        decision = "Rechazar H₀" if abs(t_val) > t_critico else "No rechazar H₀"
    elif cola == "unilateral_izq":
        p_valor = t.cdf(t_val, gl)
        t_critico = t.ppf(alpha, gl)
        zona_rechazo = f"t < {round(t_critico, 4)}"
        decision = "Rechazar H₀" if t_val < t_critico else "No rechazar H₀"
    else:
        p_valor = 1 - t.cdf(t_val, gl)
        t_critico = t.ppf(1 - alpha, gl)
        zona_rechazo = f"t > {round(t_critico, 4)}"
        decision = "Rechazar H₀" if t_val > t_critico else "No rechazar H₀"
    return {
        "estadistico_prueba": round(t_val, 6),
        "p_valor": round(p_valor, 6),
        "media1": x1, "media2": x2,
        "desviacion1": s1, "desviacion2": s2,
        "n1": n1, "n2": n2,
        "gl": gl,
        "desviacion_pooled": round(s_p, 6),
        "diferencia_observada": round(x1 - x2, 6),
        "diferencia_hipotetica": diferencia_hip,
        "alpha": alpha, "cola": cola,
        "zona_rechazo": zona_rechazo,
        "decision": decision,
        "interpretacion": f"t({gl}) = {round(t_val,4)}, p-valor = {round(p_valor,4)}, {decision}"
    }


def medias_dependientes(diferencias, cola="bilateral", alpha=0.05, diferencia_hip=0):
    from scipy.stats import t
    n = len(diferencias)
    if n < 2:
        return {"error": "Se necesitan al menos 2 pares de datos"}
    d_bar = sum(diferencias) / n
    s_d = math.sqrt(sum((d - d_bar) ** 2 for d in diferencias) / (n - 1))
    t_val = (d_bar - diferencia_hip) / (s_d / math.sqrt(n))
    gl = n - 1
    if cola == "bilateral":
        p_valor = 2 * (1 - t.cdf(abs(t_val), gl))
        t_critico = t.ppf(1 - alpha / 2, gl)
        zona_rechazo = f"|t| > {round(t_critico, 4)}"
        decision = "Rechazar H₀" if abs(t_val) > t_critico else "No rechazar H₀"
    elif cola == "unilateral_izq":
        p_valor = t.cdf(t_val, gl)
        t_critico = t.ppf(alpha, gl)
        zona_rechazo = f"t < {round(t_critico, 4)}"
        decision = "Rechazar H₀" if t_val < t_critico else "No rechazar H₀"
    else:
        p_valor = 1 - t.cdf(t_val, gl)
        t_critico = t.ppf(1 - alpha, gl)
        zona_rechazo = f"t > {round(t_critico, 4)}"
        decision = "Rechazar H₀" if t_val > t_critico else "No rechazar H₀"
    return {
        "estadistico_prueba": round(t_val, 6),
        "p_valor": round(p_valor, 6),
        "d_media": round(d_bar, 6),
        "desviacion_diferencias": round(s_d, 6),
        "n": n, "gl": gl,
        "alpha": alpha, "cola": cola,
        "zona_rechazo": zona_rechazo,
        "decision": decision,
        "interpretacion": f"t({gl}) = {round(t_val,4)}, p-valor = {round(p_valor,4)}, d̄ = {round(d_bar,4)}, {decision}"
    }
