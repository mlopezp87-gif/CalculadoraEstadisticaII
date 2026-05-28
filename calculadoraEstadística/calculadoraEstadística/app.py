from flask import Flask, render_template, request, jsonify
from calculations.distribuciones import (
    variable_aleatoria,
    distribucion_binomial,
    distribucion_poisson,
    distribucion_normal
)
from calculations.muestreo import muestreo_aleatorio, relacion_error_estandar
from calculations.estimacion import (
    estimacion_puntual,
    intervalo_media,
    intervalo_proporcion,
    intervalo_t,
    tamano_muestra_media,
    tamano_muestra_proporcion
)
from calculations.prueba_hipotesis_una import (
    prueba_media_sigma_conocida,
    prueba_proporcion,
    prueba_media_sigma_desconocida
)
from calculations.prueba_hipotesis_dos import (
    diferencia_medias_grandes,
    diferencia_medias_pequenas,
    medias_dependientes
)
from calculations.regresion import (
    regresion_lineal,
    correlacion_pearson,
    inferencia_pendiente,
    prediccion_nuevo
)

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/calcular", methods=["POST"])
def calcular():
    try:
        data = request.get_json()
        modulo = data.get("modulo")
        operacion = data.get("operacion")
        params = data.get("params", {})

        if modulo == "distribuciones":
            return jsonify(calcular_distribuciones(operacion, params))
        elif modulo == "muestreo":
            return jsonify(calcular_muestreo(operacion, params))
        elif modulo == "estimacion":
            return jsonify(calcular_estimacion(operacion, params))
        elif modulo == "hipotesis_una":
            return jsonify(calcular_hipotesis_una(operacion, params))
        elif modulo == "hipotesis_dos":
            return jsonify(calcular_hipotesis_dos(operacion, params))
        elif modulo == "regresion":
            return jsonify(calcular_regresion(operacion, params))
        else:
            return jsonify({"error": f"Módulo desconocido: {modulo}"})
    except Exception as e:
        return jsonify({"error": str(e)})


def calcular_distribuciones(operacion, params):
    if operacion == "variable_aleatoria":
        valores = params.get("valores", [])
        probabilidades = params.get("probabilidades", [])
        return variable_aleatoria(valores, probabilidades)
    elif operacion == "binomial":
        n = params.get("n")
        p = params.get("p")
        k = params.get("k")
        tipo = params.get("tipo", "probabilidad")
        return distribucion_binomial(n, p, k, tipo)
    elif operacion == "poisson":
        lam = params.get("lambda")
        k = params.get("k")
        tipo = params.get("tipo", "probabilidad")
        return distribucion_poisson(lam, k, tipo)
    elif operacion == "normal":
        media = params.get("media", 0)
        desviacion = params.get("desviacion", 1)
        x = params.get("x")
        tipo = params.get("tipo", "probabilidad")
        return distribucion_normal(media, desviacion, x, tipo)
    return {"error": "Operación desconocida"}


def calcular_muestreo(operacion, params):
    if operacion == "aleatorio":
        return muestreo_aleatorio(params.get("poblacion"), params.get("muestra"), params.get("tipo", "simple"))
    elif operacion == "error_estandar":
        return relacion_error_estandar(
            desviacion_poblacion=params.get("desviacion_poblacion"),
            tamano_muestra=params.get("tamano_muestra"),
            tipo=params.get("tipo", "media"),
            proporcion=params.get("proporcion")
        )
    return {"error": "Operación desconocida"}


def calcular_estimacion(operacion, params):
    if operacion == "puntual":
        return estimacion_puntual(params.get("datos", []), params.get("tipo", "media"))
    elif operacion == "intervalo_media":
        return intervalo_media(
            params.get("media_muestral"), params.get("desviacion"),
            params.get("n"), params.get("nivel_confianza", 0.95),
            params.get("desviacion_poblacional", True)
        )
    elif operacion == "intervalo_proporcion":
        return intervalo_proporcion(params.get("exitos"), params.get("n"), params.get("nivel_confianza", 0.95))
    elif operacion == "intervalo_t":
        return intervalo_t(
            params.get("media_muestral"), params.get("desviacion_muestral"),
            params.get("n"), params.get("nivel_confianza", 0.95)
        )
    elif operacion == "tamano_muestra_media":
        return tamano_muestra_media(params.get("desviacion"), params.get("error_maximo"), params.get("nivel_confianza", 0.95))
    elif operacion == "tamano_muestra_proporcion":
        return tamano_muestra_proporcion(params.get("error_maximo"), params.get("nivel_confianza", 0.95), params.get("proporcion_esperada", 0.5))
    return {"error": "Operación desconocida"}


def calcular_hipotesis_una(operacion, params):
    if operacion == "media_sigma_conocida":
        return prueba_media_sigma_conocida(
            params.get("media_muestral"), params.get("media_hipotetica"),
            params.get("desviacion"), params.get("n"),
            params.get("cola", "bilateral"), params.get("alpha", 0.05)
        )
    elif operacion == "proporcion":
        return prueba_proporcion(
            params.get("exitos"), params.get("n"),
            params.get("proporcion_hipotetica"),
            params.get("cola", "bilateral"), params.get("alpha", 0.05)
        )
    elif operacion == "media_sigma_desconocida":
        return prueba_media_sigma_desconocida(
            params.get("media_muestral"), params.get("media_hipotetica"),
            params.get("desviacion_muestral"), params.get("n"),
            params.get("cola", "bilateral"), params.get("alpha", 0.05)
        )
    return {"error": "Operación desconocida"}


def calcular_hipotesis_dos(operacion, params):
    if operacion == "dif_medias_grandes":
        return diferencia_medias_grandes(
            params.get("x1"), params.get("s1"), params.get("n1"),
            params.get("x2"), params.get("s2"), params.get("n2"),
            params.get("cola", "bilateral"), params.get("alpha", 0.05),
            params.get("diferencia_hip", 0)
        )
    elif operacion == "dif_medias_pequenas":
        return diferencia_medias_pequenas(
            params.get("x1"), params.get("s1"), params.get("n1"),
            params.get("x2"), params.get("s2"), params.get("n2"),
            params.get("cola", "bilateral"), params.get("alpha", 0.05),
            params.get("diferencia_hip", 0)
        )
    elif operacion == "medias_dependientes":
        return medias_dependientes(
            params.get("diferencias", []),
            params.get("cola", "bilateral"), params.get("alpha", 0.05),
            params.get("diferencia_hip", 0)
        )
    return {"error": "Operación desconocida"}


def calcular_regresion(operacion, params):
    if operacion == "regresion":
        return regresion_lineal(params.get("x_vals", []), params.get("y_vals", []))
    elif operacion == "correlacion":
        return correlacion_pearson(params.get("x_vals", []), params.get("y_vals", []))
    elif operacion == "inferencia_pendiente":
        return inferencia_pendiente(params.get("x_vals", []), params.get("y_vals", []), params.get("nivel_confianza", 0.95))
    elif operacion == "prediccion":
        return prediccion_nuevo(params.get("x_vals", []), params.get("y_vals", []), params.get("x_nuevo"), params.get("nivel_confianza", 0.95))
    return {"error": "Operación desconocida"}


if __name__ == "__main__":
    import os
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
