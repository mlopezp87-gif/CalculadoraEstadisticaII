import math
from scipy.stats import norm, t


def prueba_media_sigma_conocida(media_muestral, media_hipotetica, desviacion, n, cola="bilateral", alpha=0.05):
    z = (media_muestral - media_hipotetica) / (desviacion / math.sqrt(n))
    if cola == "bilateral":
        p_valor = 2 * (1 - norm.cdf(abs(z)))
        zona_rechazo = f"|Z| > {round(norm.ppf(1 - alpha / 2), 4)}"
        decision = "Rechazar H₀" if abs(z) > norm.ppf(1 - alpha / 2) else "No rechazar H₀"
    elif cola == "unilateral_izq":
        p_valor = norm.cdf(z)
        zona_rechazo = f"Z < {round(norm.ppf(alpha), 4)}"
        decision = "Rechazar H₀" if z < norm.ppf(alpha) else "No rechazar H₀"
    else:
        p_valor = 1 - norm.cdf(z)
        zona_rechazo = f"Z > {round(norm.ppf(1 - alpha), 4)}"
        decision = "Rechazar H₀" if z > norm.ppf(1 - alpha) else "No rechazar H₀"
    return {
        "estadistico_prueba": round(z, 6),
        "p_valor": round(p_valor, 6),
        "media_muestral": media_muestral,
        "media_hipotetica": media_hipotetica,
        "n": n,
        "alpha": alpha,
        "cola": cola,
        "zona_rechazo": zona_rechazo,
        "decision": decision,
        "interpretacion": f"Z = {round(z,4)}, p-valor = {round(p_valor,4)}, {decision}"
    }


def prueba_proporcion(exitos, n, proporcion_hipotetica, cola="bilateral", alpha=0.05):
    p_hat = exitos / n
    if n * proporcion_hipotetica < 10 or n * (1 - proporcion_hipotetica) < 10:
        return {"error": "La muestra no es suficientemente grande (np < 10 o n(1-p) < 10)"}
    z = (p_hat - proporcion_hipotetica) / math.sqrt(proporcion_hipotetica * (1 - proporcion_hipotetica) / n)
    if cola == "bilateral":
        p_valor = 2 * (1 - norm.cdf(abs(z)))
        zona_rechazo = f"|Z| > {round(norm.ppf(1 - alpha / 2), 4)}"
        decision = "Rechazar H₀" if abs(z) > norm.ppf(1 - alpha / 2) else "No rechazar H₀"
    elif cola == "unilateral_izq":
        p_valor = norm.cdf(z)
        zona_rechazo = f"Z < {round(norm.ppf(alpha), 4)}"
        decision = "Rechazar H₀" if z < norm.ppf(alpha) else "No rechazar H₀"
    else:
        p_valor = 1 - norm.cdf(z)
        zona_rechazo = f"Z > {round(norm.ppf(1 - alpha), 4)}"
        decision = "Rechazar H₀" if z > norm.ppf(1 - alpha) else "No rechazar H₀"
    return {
        "estadistico_prueba": round(z, 6),
        "p_valor": round(p_valor, 6),
        "proporcion_muestral": round(p_hat, 6),
        "proporcion_hipotetica": proporcion_hipotetica,
        "n": n,
        "exitos": exitos,
        "alpha": alpha,
        "cola": cola,
        "zona_rechazo": zona_rechazo,
        "decision": decision,
        "interpretacion": f"Z = {round(z,4)}, p-valor = {round(p_valor,4)}, {decision}"
    }


def prueba_media_sigma_desconocida(media_muestral, media_hipotetica, desviacion_muestral, n, cola="bilateral", alpha=0.05):
    t_val = (media_muestral - media_hipotetica) / (desviacion_muestral / math.sqrt(n))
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
        "media_muestral": media_muestral,
        "media_hipotetica": media_hipotetica,
        "gl": gl,
        "n": n,
        "alpha": alpha,
        "cola": cola,
        "zona_rechazo": zona_rechazo,
        "t_critico": round(t_critico, 4),
        "decision": decision,
        "interpretacion": f"t({gl}) = {round(t_val,4)}, p-valor = {round(p_valor,4)}, {decision}"
    }
