import math
from scipy.stats import t, norm


def regresion_lineal(x_vals, y_vals):
    n = len(x_vals)
    if n < 2:
        return {"error": "Se necesitan al menos 2 pares de datos"}
    sum_x = sum(x_vals)
    sum_y = sum(y_vals)
    sum_xy = sum(x * y for x, y in zip(x_vals, y_vals))
    sum_x2 = sum(x ** 2 for x in x_vals)
    sum_y2 = sum(y ** 2 for y in y_vals)
    b1 = (n * sum_xy - sum_x * sum_y) / (n * sum_x2 - sum_x ** 2)
    b0 = (sum_y - b1 * sum_x) / n
    y_pred = [b0 + b1 * x for x in x_vals]
    residuos = [yi - ypi for yi, ypi in zip(y_vals, y_pred)]
    sc_residual = sum(r ** 2 for r in residuos)
    sc_total = sum((y - sum_y / n) ** 2 for y in y_vals)
    sc_regresion = sc_total - sc_residual
    r2 = sc_regresion / sc_total if sc_total > 0 else 0
    r = math.copysign(math.sqrt(r2), b1)
    error_estandar = math.sqrt(sc_residual / (n - 2))
    return {
        "b0": round(b0, 6),
        "b1": round(b1, 6),
        "r2": round(r2, 6),
        "r": round(r, 6),
        "error_estandar": round(error_estandar, 6),
        "sc_total": round(sc_total, 6),
        "sc_regresion": round(sc_regresion, 6),
        "sc_residual": round(sc_residual, 6),
        "n": n,
        "ecuacion": f"ŷ = {round(b0,4)} + {round(b1,4)}x",
        "x_vals": x_vals,
        "y_vals": y_vals,
        "y_predichos": [round(v, 6) for v in y_pred],
        "residuos": [round(v, 6) for v in residuos]
    }


def correlacion_pearson(x_vals, y_vals):
    n = len(x_vals)
    if n < 2:
        return {"error": "Se necesitan al menos 2 pares de datos"}
    sum_x = sum(x_vals)
    sum_y = sum(y_vals)
    sum_xy = sum(x * y for x, y in zip(x_vals, y_vals))
    sum_x2 = sum(x ** 2 for x in x_vals)
    sum_y2 = sum(y ** 2 for y in y_vals)
    numerador = n * sum_xy - sum_x * sum_y
    denominador = math.sqrt((n * sum_x2 - sum_x ** 2) * (n * sum_y2 - sum_y ** 2))
    if denominador == 0:
        return {"error": "Denominador cero - datos constantes"}
    r = numerador / denominador
    t_val = r * math.sqrt((n - 2) / (1 - r ** 2))
    p_valor = 2 * (1 - t.cdf(abs(t_val), n - 2))
    return {
        "r": round(r, 6),
        "r2": round(r ** 2, 6),
        "t_statistic": round(t_val, 6),
        "p_valor": round(p_valor, 6),
        "n": n,
        "gl": n - 2,
        "interpretacion": f"r = {round(r,4)}, r² = {round(r**2,4)}, t({n-2}) = {round(t_val,4)}, p = {round(p_valor,4)}"
    }


def inferencia_pendiente(x_vals, y_vals, nivel_confianza=0.95, beta_hip=0):
    n = len(x_vals)
    if n < 3:
        return {"error": "Se necesitan al menos 3 pares de datos"}
    resultado_reg = regresion_lineal(x_vals, y_vals)
    if "error" in resultado_reg:
        return resultado_reg
    b1 = resultado_reg["b1"]
    error_estandar = resultado_reg["error_estandar"]
    sum_x = sum(x_vals)
    sum_x2 = sum(x ** 2 for x in x_vals)
    sc_x = sum_x2 - (sum_x ** 2) / n
    ee_b1 = error_estandar / math.sqrt(sc_x)
    gl = n - 2
    alpha = 1 - nivel_confianza
    t_critico = t.ppf(1 - alpha / 2, gl)
    t_val = (b1 - beta_hip) / ee_b1
    p_valor = 2 * (1 - t.cdf(abs(t_val), gl))
    inferior = b1 - t_critico * ee_b1
    superior = b1 + t_critico * ee_b1
    decision = "Rechazar H₀" if abs(t_val) > t_critico else "No rechazar H₀"
    return {
        "pendiente": round(b1, 6),
        "ee_pendiente": round(ee_b1, 6),
        "t_statistic": round(t_val, 6),
        "p_valor": round(p_valor, 6),
        "gl": gl,
        "ic_inferior": round(inferior, 6),
        "ic_superior": round(superior, 6),
        "nivel_confianza": nivel_confianza,
        "decision": decision,
        "interpretacion": f"β₁ = {round(b1,4)}, IC({int(nivel_confianza*100)}%) = [{round(inferior,4)}, {round(superior,4)}], t({gl}) = {round(t_val,4)}, {decision}"
    }


def prediccion_nuevo(x_vals, y_vals, x_nuevo, nivel_confianza=0.95):
    n = len(x_vals)
    resultado_reg = regresion_lineal(x_vals, y_vals)
    if "error" in resultado_reg:
        return resultado_reg
    b0 = resultado_reg["b0"]
    b1 = resultado_reg["b1"]
    error_estandar = resultado_reg["error_estandar"]
    y_pred = b0 + b1 * x_nuevo
    x_media = sum(x_vals) / n
    sc_x_val = sum((x - x_media) ** 2 for x in x_vals)
    gl = n - 2
    alpha = 1 - nivel_confianza
    t_critico = t.ppf(1 - alpha / 2, gl)
    ee_pred = error_estandar * math.sqrt(1 + 1 / n + (x_nuevo - x_media) ** 2 / sc_x_val)
    ee_media = error_estandar * math.sqrt(1 / n + (x_nuevo - x_media) ** 2 / sc_x_val)
    inferior_pred = y_pred - t_critico * ee_pred
    superior_pred = y_pred + t_critico * ee_pred
    inferior_media = y_pred - t_critico * ee_media
    superior_media = y_pred + t_critico * ee_media
    return {
        "x_nuevo": x_nuevo,
        "y_predicho": round(y_pred, 6),
        "ic_prediccion": [round(inferior_pred, 6), round(superior_pred, 6)],
        "ic_media": [round(inferior_media, 6), round(superior_media, 6)],
        "nivel_confianza": nivel_confianza,
        "interpretacion": f"Para x={x_nuevo}, ŷ={round(y_pred,4)}, IC predicción=[{round(inferior_pred,4)},{round(superior_pred,4)}]"
    }
