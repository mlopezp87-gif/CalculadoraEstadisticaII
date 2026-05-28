import math


def muestreo_aleatorio(poblacion, muestra, tipo="simple"):
    fraccion = muestra / poblacion if poblacion > 0 else 0
    return {
        "tamano_poblacion": poblacion,
        "tamano_muestra": muestra,
        "fraccion_muestreo": round(fraccion, 6),
        "tipo_muestreo": tipo,
        "descripcion": f"Muestreo aleatorio {tipo} - se seleccionan {muestra} elementos de {poblacion}"
    }


def relacion_error_estandar(desviacion_poblacion=None, desviacion_muestra=None, tamano_muestra=None,
                            tipo="media", proporcion=None):
    if tipo == "media" and desviacion_poblacion is not None and tamano_muestra is not None:
        error_estandar = desviacion_poblacion / math.sqrt(tamano_muestra)
        return {
            "error_estandar": round(error_estandar, 6),
            "desviacion_poblacion": desviacion_poblacion,
            "tamano_muestra": tamano_muestra,
            "tipo": "Media",
            "interpretacion": f"El error estándar de la media es σ/√n = {desviacion_poblacion}/√{tamano_muestra} = {round(error_estandar, 6)}"
        }
    elif tipo == "proporcion" and proporcion is not None and tamano_muestra is not None:
        error_estandar = math.sqrt(proporcion * (1 - proporcion) / tamano_muestra)
        return {
            "error_estandar": round(error_estandar, 6),
            "proporcion": proporcion,
            "tamano_muestra": tamano_muestra,
            "tipo": "Proporción",
            "interpretacion": f"El error estándar de la proporción es √(p(1-p)/n) = √({proporcion}·{1-proporcion}/{tamano_muestra}) = {round(error_estandar, 6)}"
        }
    return {"error": "Parámetros insuficientes para calcular el error estándar"}
