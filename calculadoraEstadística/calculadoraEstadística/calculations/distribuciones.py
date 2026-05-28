import math
import numpy as np
from scipy.stats import binom, poisson, norm


def variable_aleatoria(valores, probabilidades):
    n = len(valores)
    esperanza = sum(v * p for v, p in zip(valores, probabilidades))
    varianza = sum((v - esperanza) ** 2 * p for v, p in zip(valores, probabilidades))
    desviacion = math.sqrt(varianza)
    return {
        "esperanza": round(esperanza, 6),
        "varianza": round(varianza, 6),
        "desviacion_estandar": round(desviacion, 6),
        "valores": valores,
        "probabilidades": probabilidades
    }


def distribucion_binomial(n, p, k=None, tipo="probabilidad"):
    if tipo == "probabilidad" and k is not None:
        prob = binom.pmf(k, n, p)
        return {"resultado": round(prob, 6), "n": n, "p": p, "k": k, "tipo": "P(X = k)"}
    elif tipo == "acumulada" and k is not None:
        prob = binom.cdf(k, n, p)
        return {"resultado": round(prob, 6), "n": n, "p": p, "k": k, "tipo": "P(X ≤ k)"}
    elif tipo == "mayor_que" and k is not None:
        prob = 1 - binom.cdf(k - 1, n, p)
        return {"resultado": round(prob, 6), "n": n, "p": p, "k": k, "tipo": "P(X > k)"}
    elif tipo == "entre" and k is not None:
        k1, k2 = k
        prob = binom.cdf(k2, n, p) - binom.cdf(k1 - 1, n, p)
        return {"resultado": round(prob, 6), "n": n, "p": p, "k": (k1, k2), "tipo": f"P({k1} ≤ X ≤ {k2})"}
    media = n * p
    varianza = n * p * (1 - p)
    return {
        "media": round(media, 6),
        "varianza": round(varianza, 6),
        "desviacion": round(math.sqrt(varianza), 6)
    }


def distribucion_poisson(lam, k=None, tipo="probabilidad"):
    if tipo == "probabilidad" and k is not None:
        prob = poisson.pmf(k, lam)
        return {"resultado": round(prob, 6), "lambda": lam, "k": k, "tipo": "P(X = k)"}
    elif tipo == "acumulada" and k is not None:
        prob = poisson.cdf(k, lam)
        return {"resultado": round(prob, 6), "lambda": lam, "k": k, "tipo": "P(X ≤ k)"}
    elif tipo == "mayor_que" and k is not None:
        prob = 1 - poisson.cdf(k - 1, lam)
        return {"resultado": round(prob, 6), "lambda": lam, "k": k, "tipo": "P(X > k)"}
    elif tipo == "entre" and k is not None:
        k1, k2 = k
        prob = poisson.cdf(k2, lam) - poisson.cdf(k1 - 1, lam)
        return {"resultado": round(prob, 6), "lambda": lam, "k": (k1, k2), "tipo": f"P({k1} ≤ X ≤ {k2})"}
    media = lam
    varianza = lam
    desviacion = math.sqrt(lam)
    return {
        "media": round(media, 6),
        "varianza": round(varianza, 6),
        "desviacion": round(desviacion, 6)
    }


def distribucion_normal(media=0, desviacion=1, x=None, tipo="probabilidad"):
    if x is not None:
        if tipo == "menor_que":
            prob = norm.cdf(x, media, desviacion)
            return {"resultado": round(prob, 6), "media": media, "desviacion": desviacion, "x": x, "tipo": "P(X < x)"}
        elif tipo == "mayor_que":
            prob = 1 - norm.cdf(x, media, desviacion)
            return {"resultado": round(prob, 6), "media": media, "desviacion": desviacion, "x": x, "tipo": "P(X > x)"}
        elif tipo == "entre":
            prob = norm.cdf(x[1], media, desviacion) - norm.cdf(x[0], media, desviacion)
            return {"resultado": round(prob, 6), "media": media, "desviacion": desviacion, "x": x, "tipo": f"P({x[0]} < X < {x[1]})"}
        elif tipo == "percentil":
            valor = norm.ppf(x, media, desviacion)
            return {"resultado": round(valor, 6), "media": media, "desviacion": desviacion, "percentil": x, "tipo": f"Percentil {x*100}%"}
        elif tipo == "densidad":
            valor = norm.pdf(x, media, desviacion)
            return {"resultado": round(valor, 6), "media": media, "desviacion": desviacion, "x": x, "tipo": "f(x)"}
    return {
        "media": media,
        "desviacion": desviacion,
        "varianza": round(desviacion ** 2, 6),
        "informacion": "Distribución normal con media μ y desviación σ"
    }
