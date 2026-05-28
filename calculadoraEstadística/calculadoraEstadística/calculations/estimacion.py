import math
from scipy.stats import norm, t


def estimacion_puntual(datos, tipo="media"):
    n = len(datos)
    if n == 0:
        return {"error": "No hay datos"}
    media = sum(datos) / n
    if tipo == "media":
        return {"estimador": "Media muestral (x̄)", "valor": round(media, 6), "n": n}
    elif tipo == "varianza":
        varianza = sum((x - media) ** 2 for x in datos) / (n - 1)
        return {"estimador": "Varianza muestral (s²)", "valor": round(varianza, 6), "n": n}
    elif tipo == "proporcion":
        exitos = sum(1 for x in datos if x == 1)
        prop = exitos / n if n > 0 else 0
        return {"estimador": "Proporción muestral (p̂)", "valor": round(prop, 6), "n": n, "exitos": exitos}
    return {"estimador": "Media muestral (x̄)", "valor": round(media, 6), "n": n}


def intervalo_media(media_muestral, desviacion, n, nivel_confianza=0.95, desviacion_poblacional=True):
    alpha = 1 - nivel_confianza
    if desviacion_poblacional:
        z = norm.ppf(1 - alpha / 2)
        error = z * (desviacion / math.sqrt(n))
        distribucion = "Z (σ conocida)"
    else:
        z = norm.ppf(1 - alpha / 2)
        error = z * (desviacion / math.sqrt(n))
        distribucion = "Z (muestra grande)"
    inferior = media_muestral - error
    superior = media_muestral + error
    return {
        "media_muestral": media_muestral,
        "error": round(error, 6),
        "inferior": round(inferior, 6),
        "superior": round(superior, 6),
        "nivel_confianza": nivel_confianza,
        "distribucion": distribucion,
        "interpretacion": f"IC({int(nivel_confianza*100)}%) = [{round(inferior,4)}, {round(superior,4)}]"
    }


def intervalo_proporcion(exitos, n, nivel_confianza=0.95):
    alpha = 1 - nivel_confianza
    z = norm.ppf(1 - alpha / 2)
    p_hat = exitos / n
    error = z * math.sqrt(p_hat * (1 - p_hat) / n)
    inferior = p_hat - error
    superior = p_hat + error
    return {
        "proporcion_muestral": round(p_hat, 6),
        "error": round(error, 6),
        "inferior": round(max(0, inferior), 6),
        "superior": round(min(1, superior), 6),
        "nivel_confianza": nivel_confianza,
        "n": n,
        "interpretacion": f"IC({int(nivel_confianza*100)}%) = [{round(max(0,inferior),4)}, {round(min(1,superior),4)}]"
    }


def intervalo_t(media_muestral, desviacion_muestral, n, nivel_confianza=0.95):
    alpha = 1 - nivel_confianza
    t_val = t.ppf(1 - alpha / 2, n - 1)
    error = t_val * (desviacion_muestral / math.sqrt(n))
    inferior = media_muestral - error
    superior = media_muestral + error
    return {
        "media_muestral": media_muestral,
        "desviacion_muestral": desviacion_muestral,
        "error": round(error, 6),
        "inferior": round(inferior, 6),
        "superior": round(superior, 6),
        "nivel_confianza": nivel_confianza,
        "gl": n - 1,
        "t_valor": round(t_val, 4),
        "interpretacion": f"IC({int(nivel_confianza*100)}%) con t({n-1}) = [{round(inferior,4)}, {round(superior,4)}]"
    }


def tamano_muestra_media(desviacion, error_maximo, nivel_confianza=0.95):
    alpha = 1 - nivel_confianza
    z = norm.ppf(1 - alpha / 2)
    n = math.ceil((z * desviacion / error_maximo) ** 2)
    return {
        "tamano_minimo": n,
        "desviacion": desviacion,
        "error_maximo": error_maximo,
        "nivel_confianza": nivel_confianza,
        "z_valor": round(z, 4),
        "interpretacion": f"Se requiere n ≥ {n} para un error máximo de {error_maximo}"
    }


def tamano_muestra_proporcion(error_maximo, nivel_confianza=0.95, proporcion_esperada=0.5):
    alpha = 1 - nivel_confianza
    z = norm.ppf(1 - alpha / 2)
    n = math.ceil((z ** 2 * proporcion_esperada * (1 - proporcion_esperada)) / (error_maximo ** 2))
    return {
        "tamano_minimo": n,
        "error_maximo": error_maximo,
        "nivel_confianza": nivel_confianza,
        "proporcion_esperada": proporcion_esperada,
        "z_valor": round(z, 4),
        "interpretacion": f"Se requiere n ≥ {n} para un error máximo de {error_maximo}"
    }
