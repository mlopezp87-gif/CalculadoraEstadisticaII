const modules = [
  {
    id: "distribuciones",
    title: "Distribuciones de Probabilidad",
    icon: "\u{1F4CA}",
    desc: "Variables aleatorias, binomial, Poisson, normal",
    operations: [
      { id: "variable_aleatoria", title: "Variables Aleatorias", desc: "Esperanza, varianza y desviación estándar de una variable aleatoria discreta", icon: "\u{1F3AF}" },
      { id: "binomial", title: "Distribución Binomial", desc: "Probabilidades binomiales: P(X=k), P(X\u2264k), media y varianza", icon: "B" },
      { id: "poisson", title: "Distribución de Poisson", desc: "Probabilidades de Poisson: P(X=k), P(X\u2264k), media y varianza", icon: "\u{03BB}" },
      { id: "normal", title: "Distribución Normal", desc: "Probabilidades normales, percentiles y densidad f(x)", icon: "\u{03C6}" }
    ]
  },
  {
    id: "muestreo",
    title: "Muestreo y Distribuciones de Muestreo",
    icon: "\u{1F3AF}",
    desc: "Muestreo aleatorio, error estándar",
    operations: [
      { id: "aleatorio", title: "Muestreo Aleatorio", desc: "Calcula fracción de muestreo y describe el tipo de muestreo", icon: "\u{1F3F7}" },
      { id: "error_estandar", title: "Error Estándar", desc: "Relación entre tamaño de muestra y error estándar (media y proporción)", icon: "\u{03C3}" }
    ]
  },
  {
    id: "estimacion",
    title: "Estimación",
    icon: "\u{1F4CF}",
    desc: "Estimaciones puntuales, de intervalo y tamaño de muestra",
    operations: [
      { id: "puntual", title: "Estimaciones Puntuales", desc: "Media, varianza y proporción muestral", icon: "x\u0304" },
      { id: "intervalo_media", title: "Intervalo para la Media", desc: "IC para la media con \u03C3 conocida (muestras grandes)", icon: "CI" },
      { id: "intervalo_proporcion", title: "Intervalo para Proporción", desc: "IC para proporción con muestras grandes", icon: "p\u0302" },
      { id: "intervalo_t", title: "Intervalo con distribución t", desc: "IC para la media con \u03C3 desconocida (distribución t)", icon: "t" },
      { id: "tamano_muestra_media", title: "Tamaño de Muestra (Media)", desc: "Determina n necesario para estimar la media", icon: "n" },
      { id: "tamano_muestra_proporcion", title: "Tamaño de Muestra (Proporción)", desc: "Determina n necesario para estimar una proporción", icon: "n\u2082" }
    ]
  },
  {
    id: "hipotesis_una",
    title: "Prueba de Hipótesis (Una Muestra)",
    icon: "\u{1F52C}",
    desc: "Pruebas de medias y proporciones para una muestra",
    operations: [
      { id: "media_sigma_conocida", title: "Prueba de Media con \u03C3 conocida", desc: "Prueba Z para la media poblacional", icon: "Z" },
      { id: "proporcion", title: "Prueba de Proporciones", desc: "Prueba Z para proporción (muestras grandes)", icon: "p" },
      { id: "media_sigma_desconocida", title: "Prueba de Media con \u03C3 desconocida", desc: "Prueba t para la media poblacional", icon: "t" }
    ]
  },
  {
    id: "hipotesis_dos",
    title: "Prueba de Hipótesis (Dos Muestras)",
    icon: "\u{2696}\u{FE0F}",
    desc: "Diferencias entre medias para dos muestras",
    operations: [
      { id: "dif_medias_grandes", title: "Diferencias entre Medias (Muestras Grandes)", desc: "Prueba Z para dos muestras independientes", icon: "Z\u2082" },
      { id: "dif_medias_pequenas", title: "Diferencias entre Medias (Muestras Pequeñas)", desc: "Prueba t para dos muestras independientes", icon: "t\u2082" },
      { id: "medias_dependientes", title: "Diferencias con Muestras Dependientes", desc: "Prueba t pareada para muestras relacionadas", icon: "d" }
    ]
  },
  {
    id: "regresion",
    title: "Regresión Simple y Correlación",
    icon: "\u{1F4C8}",
    desc: "Regresión lineal, correlación e inferencias",
    operations: [
      { id: "regresion", title: "Estimación por Recta de Regresión", desc: "Calcula pendiente, intercepto, R\u00B2 y predicciones", icon: "\u0177" },
      { id: "correlacion", title: "Análisis de Correlación", desc: "Coeficiente de correlación de Pearson y prueba de significancia", icon: "r" },
      { id: "inferencia_pendiente", title: "Inferencias sobre la Pendiente", desc: "IC y prueba de hipótesis para \u03B2\u2081", icon: "\u03B2" },
      { id: "prediccion", title: "Predicción con Regresión", desc: "Predice nuevos valores y calcula intervalos", icon: "\u{1F3AF}" }
    ]
  }
];

let currentModule = "distribuciones";
let currentOperation = null;

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initModal();
  showModule("distribuciones");
  document.getElementById("menuToggle").addEventListener("click", toggleSidebar);
});

function initNav() {
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
      item.classList.add("active");
      const modId = item.dataset.module;
      showModule(modId);
      if (window.innerWidth <= 768) toggleSidebar();
    });
  });
}

function toggleSidebar() {
  document.querySelector(".sidebar").classList.toggle("open");
}

function showModule(modId) {
  currentModule = modId;
  currentOperation = null;
  const mod = modules.find(m => m.id === modId);
  if (!mod) return;
  document.getElementById("pageTitle").textContent = mod.title;
  document.getElementById("moduleBanner").innerHTML = `
    <div class="banner-icon">${mod.icon}</div>
    <div class="banner-text">
      <h3>${mod.title}</h3>
      <p>${mod.desc} — Selecciona una operación para comenzar</p>
    </div>
  `;
  const grid = document.getElementById("operationsGrid");
  grid.innerHTML = "";
  mod.operations.forEach(op => {
    const card = document.createElement("div");
    card.className = "op-card";
    card.innerHTML = `
      <div class="op-card-header">
        <div class="op-card-icon">${op.icon}</div>
        <div class="op-card-title">${op.title}</div>
      </div>
      <div class="op-card-desc">${op.desc}</div>
    `;
    card.addEventListener("click", () => showForm(modId, op.id));
    grid.appendChild(card);
  });
}

function showForm(modId, opId) {
  currentOperation = opId;
  document.getElementById("operationsGrid").innerHTML = "";
  const formHtml = buildForm(modId, opId);
  const panel = document.createElement("div");
  panel.className = "form-panel";
  panel.innerHTML = formHtml;
  document.getElementById("operationsGrid").appendChild(panel);

  const form = panel.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => e.preventDefault());
    form.addEventListener("keydown", (e) => {
      if (e.key === "Enter") e.preventDefault();
    });
  }

  panel.querySelectorAll(".btn-primary, button[type='submit']").forEach(btn => {
    btn.setAttribute("type", "button");
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      submitForm(modId, opId);
    });
  });

  const backBtn = panel.querySelector(".btn-back");
  if (backBtn) backBtn.addEventListener("click", () => showModule(modId));
  initDataEntries(panel, modId, opId);
}

function initDataEntries(panel) {
  panel.querySelectorAll(".data-entry-group").forEach(group => {
    const addBtn = group.querySelector(".add-btn");
    if (addBtn) {
      const isPaired = group.querySelector(".entry-row input + input") !== null;
      addBtn.addEventListener("click", () => {
        const entryRow = document.createElement("div");
        entryRow.className = "entry-row";
        if (isPaired) {
          entryRow.innerHTML = `
            <input type="number" class="form-control" step="any" required>
            <input type="number" class="form-control" step="any" required>
            <button type="button" class="remove-btn" title="Eliminar">&times;</button>
          `;
        } else {
          entryRow.innerHTML = `
            <input type="number" class="form-control" step="any" required>
            <button type="button" class="remove-btn" title="Eliminar">&times;</button>
          `;
        }
        entryRow.querySelector(".remove-btn").addEventListener("click", () => {
          entryRow.remove();
        });
        group.insertBefore(entryRow, addBtn);
      });
    }
    group.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.closest(".entry-row").remove();
      });
    });
  });
}

function collectFormData(modId, opId) {
  const form = document.querySelector(".form-panel form");
  if (!form) return {};
  const data = {};

  form.querySelectorAll("input, select, button").forEach(el => {
    if (el.closest(".data-entry-group")) return;
    if (!el.name) return;
    if (el.name === "k2" || el.name === "x2") return;
    if (el.tagName === "BUTTON") return;
    const val = parseFloat(el.value);
    data[el.name] = isNaN(val) ? el.value : val;
  });

  const getRows = () => form.querySelectorAll(".data-entry-group .entry-row");

  if (opId === "variable_aleatoria") {
    data.valores = []; data.probabilidades = [];
    getRows().forEach(row => {
      const ins = row.querySelectorAll("input");
      if (ins.length >= 2) {
        data.valores.push(parseFloat(ins[0].value));
        data.probabilidades.push(parseFloat(ins[1].value));
      }
    });
  } else if (opId === "puntual") {
    data.datos = [];
    getRows().forEach(row => {
      const inp = row.querySelector("input");
      if (inp) data.datos.push(parseFloat(inp.value));
    });
  } else if (opId === "medias_dependientes") {
    data.diferencias = [];
    getRows().forEach(row => {
      const inp = row.querySelector("input");
      if (inp) data.diferencias.push(parseFloat(inp.value));
    });
  } else if (["regresion", "correlacion", "inferencia_pendiente", "prediccion"].includes(opId)) {
    data.x_vals = []; data.y_vals = [];
    getRows().forEach(row => {
      const ins = row.querySelectorAll("input");
      if (ins.length >= 2) {
        data.x_vals.push(parseFloat(ins[0].value));
        data.y_vals.push(parseFloat(ins[1].value));
      }
    });
  }

  if (data.tipo === "entre") {
    const k2 = form.querySelector("[name='k2']");
    const x2 = form.querySelector("[name='x2']");
    if (k2 && k2.value !== "") {
      data.k = [Number(data.k) || 0, Number(k2.value)];
    }
    if (x2 && x2.value !== "") {
      data.x = [Number(data.x) || 0, Number(x2.value)];
    }
  }

  return data;
}

async function submitForm(modId, opId) {
  const panel = document.querySelector(".form-panel");
  if (!panel) return;
  const params = collectFormData(modId, opId);
  const payload = { modulo: modId, operacion: opId, params };
  let btn;
  try {
    btn = panel.querySelector(".btn-primary");
    if (btn) { btn.disabled = true; btn.textContent = "Calculando..."; }
    const res = await fetch("/calcular", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await res.json();
    if (btn) { btn.disabled = false; btn.textContent = "Calcular"; }
    if (result && result.error) {
      showToast(result.error, "error");
    } else {
      showResultModal(modId, opId, result);
    }
  } catch (err) {
    showToast("Error: " + (err.message || "conexión fallida"), "error");
    if (btn) { btn.disabled = false; btn.textContent = "Calcular"; }
  }
}

function showToast(msg, type) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 4000);
}

function initModal() {
  const modal = document.getElementById("resultModal");
  document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("show"));
  document.getElementById("modalCloseBtn").addEventListener("click", () => modal.classList.remove("show"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("show"); });
}

function showResultModal(modId, opId, result) {
  const modal = document.getElementById("resultModal");
  const op = modules.flatMap(m => m.operations).find(o => o.id === opId);
  document.getElementById("modalTitle").textContent = `Resultados — ${op ? op.title : ""}`;
  document.getElementById("modalBody").innerHTML = buildResultHTML(modId, opId, result);
  modal.classList.add("show");
}

function buildResultHTML(modId, opId, result) {
  let html = "";
  const entries = Object.entries(result);
  const excludeKeys = new Set(["valores", "probabilidades", "x_vals", "y_vals", "y_predichos", "residuos"]);
  const includeKeys = ["resultado", "esperanza", "varianza", "desviacion", "media", "desviacion_estandar",
    "error_estandar", "error", "inferior", "superior", "nivel_confianza", "n", "p", "k", "lambda",
    "estadistico_prueba", "p_valor", "decision", "zona_rechazo", "t_critico", "z_valor", "t_valor",
    "gl", "proporcion_muestral", "media_muestral", "desviacion_muestral", "b0", "b1", "r", "r2",
    "t_statistic", "ee_pendiente", "ic_inferior", "ic_superior", "x_nuevo", "y_predicho",
    "interpretacion", "tipo", "exitos", "fraccion_muestreo", "tamano_muestra", "tamano_minimo",
    "error_maximo", "proporcion_esperada", "diferencia_observada", "diferencia_hipotetica",
    "desviacion_pooled", "d_media", "desviacion_diferencias", "ecuaacion", "alpha", "cola",
    "tamano_poblacion", "estimador", "valor", "informacion", "descripcion", "media_hipotetica",
    "proporcion_hipotetica", "media1", "media2", "desviacion1", "desviacion2", "n1", "n2",
    "desviacion_poblacion", "ic_prediccion", "ic_media", "desviacion", "sc_total", "sc_regresion",
    "sc_residual", "tamano_muestral"];
  const labelMap = {
    resultado: "Resultado", esperanza: "Esperanza E(X)", varianza: "Varianza Var(X)",
    desviacion: "Desviación Estándar", desviacion_estandar: "Desviación Estándar",
    media: "Media \u03BC", error_estandar: "Error Estándar", error: "Error",
    inferior: "Límite Inferior", superior: "Límite Superior",
    nivel_confianza: "Nivel de Confianza", n: "n (tamaño de muestra)",
    p: "p (probabilidad)", k: "k", lambda: "\u03BB (media Poisson)",
    estadistico_prueba: "Estadístico de Prueba", p_valor: "p-valor",
    decision: "Decisión", zona_rechazo: "Zona de Rechazo",
    t_critico: "t crítico", z_valor: "Z crítico", t_valor: "t crítico",
    gl: "Grados de Libertad",
    proporcion_muestral: "Proporción Muestral (p̂)",
    media_muestral: "Media Muestral (x̄)",
    desviacion_muestral: "Desviación Muestral (s)",
    b0: "Intercepto (β₀)", b1: "Pendiente (β₁)",
    r: "Coeficiente r", r2: "R²",
    t_statistic: "Estadístico t", ee_pendiente: "EE de la Pendiente",
    ic_inferior: "IC Inferior", ic_superior: "IC Superior",
    x_nuevo: "Nuevo X", y_predicho: "Ŷ Predicho",
    interpretacion: "Interpretación", tipo: "Tipo",
    exitos: "Éxitos", fraccion_muestreo: "Fracción de Muestreo",
    tamano_muestra: "Tamaño de Muestra", tamano_minimo: "Tamaño Mínimo Necesario",
    error_maximo: "Error Máximo", proporcion_esperada: "Proporción Esperada",
    diferencia_observada: "Diferencia Observada",
    diferencia_hipotetica: "Diferencia Hipotética",
    desviacion_pooled: "Desviación Pooled (sp)",
    d_media: "Media de Diferencias (d̄)",
    desviacion_diferencias: "Desviación de Diferencias (sd)",
    ecuacion: "Ecuación de Regresión",
    alpha: "α (Nivel de Significancia)", cola: "Tipo de Prueba",
    tamano_poblacion: "Tamaño de Población",
    estimador: "Estimador", valor: "Valor",
    informacion: "Información", descripcion: "Descripción",
    media_hipotetica: "Media Hipotética (μ₀)",
    proporcion_hipotetica: "Proporción Hipotética (p₀)",
    media1: "Media Grupo 1 (x̄₁)", media2: "Media Grupo 2 (x̄₂)",
    desviacion1: "Desviación Grupo 1 (s₁)", desviacion2: "Desviación Grupo 2 (s₂)",
    n1: "n₁", n2: "n₂",
    desviacion_poblacion: "Desviación Poblacional (σ)",
    sc_total: "SC Total", sc_regresion: "SC Regresión",
    sc_residual: "SC Residual", tamano_muestral: "Tamaño Muestral",
    tamano_muestra: "Tamaño de Muestra", r: "Coeficiente de Correlación"
  };
  html += '<div class="result-section">';
  html += '<div class="result-grid">';
  for (const [key, value] of entries) {
    if (excludeKeys.has(key)) continue;
    if (key === "resultado" && typeof value === "number") {
      html += `<div class="result-item full"><span class="label">Resultado</span><span class="value highlight">${fmt(value)}</span></div>`;
      continue;
    }
    if (!includeKeys.includes(key) && key !== "interpretacion") continue;
    if (key === "interpretacion") {
      html += `<div class="result-item full"><div class="result-interpretation">${value}</div></div>`;
      continue;
    }
    if (key === "ic_prediccion" || key === "ic_media") {
      const label = key === "ic_prediccion" ? "IC de Predicción" : "IC de la Media";
      if (Array.isArray(value)) {
        html += `<div class="result-item full"><span class="label">${label}</span><span class="value info">[${fmt(value[0])}, ${fmt(value[1])}]</span></div>`;
      }
      continue;
    }
    if (key === "tipo") continue;
    if (typeof value === "object" && !Array.isArray(value)) continue;
    if (Array.isArray(value)) {
      if (key === "k" || key === "x") {
        const lbl = labelMap[key] || key;
        html += `<div class="result-item"><span class="label">${lbl}</span><span class="value info">${fmt(value[0])}, ${fmt(value[1])}</span></div>`;
      }
      continue;
    }
    if (typeof value === "boolean") continue;
    const label = labelMap[key] || key;
    let cls = "value";
    if (key === "resultado" || key === "b0" || key === "b1" || key === "y_predicho") cls += " highlight";
    else if (key === "decision" && typeof value === "string") {
      cls += value.startsWith("Rechazar") ? " danger" : " success";
    } else if (key === "p_valor") cls += " info";
    html += `<div class="result-item"><span class="label">${label}</span><span class="${cls}">${fmt(value)}</span></div>`;
  }
  html += '</div></div>';
  if (result.ic_prediccion && result.ic_media) {
    html += '<div class="result-section"><h4>Intervalos de Confianza</h4>';
    html += '<div class="result-grid">';
    html += `<div class="result-item"><span class="label">IC de Predicción</span><span class="value info">[${fmt(result.ic_prediccion[0])}, ${fmt(result.ic_prediccion[1])}]</span></div>`;
    html += `<div class="result-item"><span class="label">IC de la Media</span><span class="value info">[${fmt(result.ic_media[0])}, ${fmt(result.ic_media[1])}]</span></div>`;
    html += '</div></div>';
  }
  return html;
}

function fmt(v) {
  if (typeof v === "number") {
    return v.toFixed(6).replace(/\.?0+$/, "");
  }
  return String(v);
}

function buildForm(modId, opId) {
  const forms = {
    variable_aleatoria: `
      <h3>\u{1F3AF} Variables Aleatorias</h3>
      <p style="color:var(--text-secondary);margin-bottom:16px;font-size:0.9rem;">Ingresa los valores de la variable X y sus probabilidades. La suma de probabilidades debe ser 1.</p>
      <div class="data-entry-group" id="varEntry">
        <div class="entry-row">
          <input type="number" class="form-control" name="valor_0" placeholder="Valor X" step="any" required>
          <input type="number" class="form-control" name="prob_0" placeholder="P(X)" step="0.01" min="0" max="1" required>
          <button type="button" class="remove-btn" title="Eliminar">&times;</button>
        </div>
        <div class="entry-row">
          <input type="number" class="form-control" name="valor_1" placeholder="Valor X" step="any" required>
          <input type="number" class="form-control" name="prob_1" placeholder="P(X)" step="0.01" min="0" max="1" required>
          <button type="button" class="remove-btn" title="Eliminar">&times;</button>
        </div>
        <button type="button" class="add-btn">+ Agregar valor</button>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    binomial: `
      <h3>B Distribución Binomial</h3>
      <p style="color:var(--text-secondary);margin-bottom:16px;font-size:0.9rem;">Calcula probabilidades binomiales: P(X=k), P(X≤k), P(X>k), o media y varianza.</p>
      <div class="form-row">
        <div class="form-group"><label>Número de ensayos (n)</label><input type="number" class="form-control" name="n" min="1" step="1" required placeholder="Ej: 10"></div>
        <div class="form-group"><label>Probabilidad de éxito (p)</label><input type="number" class="form-control" name="p" min="0" max="1" step="0.01" required placeholder="Ej: 0.3"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Tipo de cálculo</label><select class="form-control" name="tipo"><option value="probabilidad">P(X = k)</option><option value="acumulada">P(X ≤ k)</option><option value="mayor_que">P(X > k)</option><option value="entre">P(k₁ ≤ X ≤ k₂)</option><option value="medidas">Media y Varianza</option></select></div>
        <div class="form-group" id="kGroup"><label>k (opcional, dejar vacío para medidas)</label><input type="number" class="form-control" name="k" min="0" step="1" placeholder="Ej: 3"></div>
      </div>
      <div class="form-group" id="kRangeGroup" style="display:none;">
        <label>k₂ (para P(k₁ ≤ X ≤ k₂))</label>
        <input type="number" class="form-control" name="k2" min="0" step="1" placeholder="Ej: 7">
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    poisson: `
      <h3>λ Distribución de Poisson</h3>
      <p style="color:var(--text-secondary);margin-bottom:16px;font-size:0.9rem;">Calcula probabilidades de Poisson: P(X=k), P(X≤k), P(X>k), o media y varianza.</p>
      <div class="form-row">
        <div class="form-group"><label>λ (media)</label><input type="number" class="form-control" name="lambda" min="0" step="0.1" required placeholder="Ej: 3.5"></div>
        <div class="form-group"><label>Tipo de cálculo</label><select class="form-control" name="tipo"><option value="probabilidad">P(X = k)</option><option value="acumulada">P(X ≤ k)</option><option value="mayor_que">P(X > k)</option><option value="entre">P(k₁ ≤ X ≤ k₂)</option><option value="medidas">Media y Varianza</option></select></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>k (opcional)</label><input type="number" class="form-control" name="k" min="0" step="1" placeholder="Ej: 2"></div>
        <div class="form-group" id="k2GroupP" style="display:none;"><label>k₂</label><input type="number" class="form-control" name="k2" min="0" step="1" placeholder="Ej: 5"></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    normal: `
      <h3>φ Distribución Normal</h3>
      <p style="color:var(--text-secondary);margin-bottom:16px;font-size:0.9rem;">Calcula probabilidades, percentiles o densidad de la distribución normal.</p>
      <div class="form-row">
        <div class="form-group"><label>Media (μ)</label><input type="number" class="form-control" name="media" value="0" step="any" required></div>
        <div class="form-group"><label>Desviación Estándar (σ)</label><input type="number" class="form-control" name="desviacion" value="1" min="0.01" step="any" required></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Tipo de cálculo</label><select class="form-control" name="tipo"><option value="menor_que">P(X &lt; x)</option><option value="mayor_que">P(X &gt; x)</option><option value="entre">P(x₁ &lt; X &lt; x₂)</option><option value="percentil">Percentil (dado el área)</option><option value="densidad">Densidad f(x)</option></select></div>
        <div class="form-group" id="xGroupN"><label>x</label><input type="number" class="form-control" name="x" step="any" placeholder="Ej: 1.5"></div>
      </div>
      <div class="form-group" id="x2GroupN" style="display:none;"><label>x₂ (para P(x₁ &lt; X &lt; x₂))</label><input type="number" class="form-control" name="x2" step="any" placeholder="Ej: 2.5"></div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    aleatorio: `
      <h3>🎯 Muestreo Aleatorio</h3>
      <div class="form-row">
        <div class="form-group"><label>Tamaño de la Población (N)</label><input type="number" class="form-control" name="poblacion" min="1" step="1" required placeholder="Ej: 1000"></div>
        <div class="form-group"><label>Tamaño de la Muestra (n)</label><input type="number" class="form-control" name="muestra" min="1" step="1" required placeholder="Ej: 100"></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    error_estandar: `
      <h3>σ Error Estándar</h3>
      <div class="form-row">
        <div class="form-group"><label>Tipo</label><select class="form-control" name="tipo"><option value="media">Media (σ/√n)</option><option value="proporcion">Proporción (√(p(1-p)/n))</option></select></div>
        <div class="form-group"><label>Tamaño de Muestra (n)</label><input type="number" class="form-control" name="tamano_muestra" min="1" step="1" required placeholder="Ej: 50"></div>
      </div>
      <div class="form-group" id="desvGroupEE"><label>Desviación Poblacional (σ)</label><input type="number" class="form-control" name="desviacion_poblacion" min="0.01" step="any" required placeholder="Ej: 15"></div>
      <div class="form-group" id="propGroupEE" style="display:none;"><label>Proporción (p)</label><input type="number" class="form-control" name="proporcion" min="0" max="1" step="0.01" placeholder="Ej: 0.5"></div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    puntual: `
      <h3>x̄ Estimaciones Puntuales</h3>
      <p style="color:var(--text-secondary);margin-bottom:16px;font-size:0.9rem;">Ingresa los datos de la muestra para calcular media, varianza o proporción.</p>
      <div class="form-group"><label>Tipo</label><select class="form-control" name="tipo"><option value="media">Media muestral</option><option value="varianza">Varianza muestral (s²)</option><option value="proporcion">Proporción (1 = éxito, 0 = fracaso)</option></select></div>
      <div class="data-entry-group" id="dataEntryPuntual">
        <div class="entry-row">
          <input type="number" class="form-control" name="dato_0" placeholder="Dato" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <div class="entry-row">
          <input type="number" class="form-control" name="dato_1" placeholder="Dato" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <button type="button" class="add-btn">+ Agregar dato</button>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    intervalo_media: `
      <h3>CI Intervalo de Confianza para la Media</h3>
      <div class="form-row">
        <div class="form-group"><label>Media Muestral (x̄)</label><input type="number" class="form-control" name="media_muestral" step="any" required placeholder="Ej: 75"></div>
        <div class="form-group"><label>Desviación (σ)</label><input type="number" class="form-control" name="desviacion" min="0.01" step="any" required placeholder="Ej: 12"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Tamaño de Muestra (n)</label><input type="number" class="form-control" name="n" min="1" step="1" required placeholder="Ej: 50"></div>
        <div class="form-group"><label>Nivel de Confianza</label><select class="form-control" name="nivel_confianza"><option value="0.90">90%</option><option value="0.95" selected>95%</option><option value="0.99">99%</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    intervalo_proporcion: `
      <h3>p̂ Intervalo de Confianza para Proporción</h3>
      <div class="form-row">
        <div class="form-group"><label>Éxitos (x)</label><input type="number" class="form-control" name="exitos" min="0" step="1" required placeholder="Ej: 45"></div>
        <div class="form-group"><label>Tamaño de Muestra (n)</label><input type="number" class="form-control" name="n" min="1" step="1" required placeholder="Ej: 200"></div>
      </div>
      <div class="form-group"><label>Nivel de Confianza</label><select class="form-control" name="nivel_confianza"><option value="0.90">90%</option><option value="0.95" selected>95%</option><option value="0.99">99%</option></select></div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    intervalo_t: `
      <h3>t Intervalo con distribución t</h3>
      <div class="form-row">
        <div class="form-group"><label>Media Muestral (x̄)</label><input type="number" class="form-control" name="media_muestral" step="any" required placeholder="Ej: 72"></div>
        <div class="form-group"><label>Desviación Muestral (s)</label><input type="number" class="form-control" name="desviacion_muestral" min="0.01" step="any" required placeholder="Ej: 8"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Tamaño de Muestra (n)</label><input type="number" class="form-control" name="n" min="2" step="1" required placeholder="Ej: 15"></div>
        <div class="form-group"><label>Nivel de Confianza</label><select class="form-control" name="nivel_confianza"><option value="0.90">90%</option><option value="0.95" selected>95%</option><option value="0.99">99%</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    tamano_muestra_media: `
      <h3>n Tamaño de Muestra para Media</h3>
      <div class="form-row">
        <div class="form-group"><label>Desviación (σ)</label><input type="number" class="form-control" name="desviacion" min="0.01" step="any" required placeholder="Ej: 10"></div>
        <div class="form-group"><label>Error Máximo (E)</label><input type="number" class="form-control" name="error_maximo" min="0.01" step="any" required placeholder="Ej: 2"></div>
      </div>
      <div class="form-group"><label>Nivel de Confianza</label><select class="form-control" name="nivel_confianza"><option value="0.90">90%</option><option value="0.95" selected>95%</option><option value="0.99">99%</option></select></div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    tamano_muestra_proporcion: `
      <h3>n Tamaño de Muestra para Proporción</h3>
      <div class="form-row">
        <div class="form-group"><label>Error Máximo (E)</label><input type="number" class="form-control" name="error_maximo" min="0.001" step="0.001" required placeholder="Ej: 0.05"></div>
        <div class="form-group"><label>Proporción Esperada (p*)</label><input type="number" class="form-control" name="proporcion_esperada" min="0" max="1" step="0.01" value="0.5" required></div>
      </div>
      <div class="form-group"><label>Nivel de Confianza</label><select class="form-control" name="nivel_confianza"><option value="0.90">90%</option><option value="0.95" selected>95%</option><option value="0.99">99%</option></select></div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    media_sigma_conocida: `
      <h3>Z Prueba de Media (σ conocida)</h3>
      <div class="form-row">
        <div class="form-group"><label>Media Muestral (x̄)</label><input type="number" class="form-control" name="media_muestral" step="any" required placeholder="Ej: 78"></div>
        <div class="form-group"><label>Media Hipotética (μ₀)</label><input type="number" class="form-control" name="media_hipotetica" step="any" required placeholder="Ej: 75"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Desviación Poblacional (σ)</label><input type="number" class="form-control" name="desviacion" min="0.01" step="any" required placeholder="Ej: 10"></div>
        <div class="form-group"><label>Tamaño de Muestra (n)</label><input type="number" class="form-control" name="n" min="1" step="1" required placeholder="Ej: 40"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Tipo de Prueba</label><select class="form-control" name="cola"><option value="bilateral">Bilateral (H₁: μ ≠ μ₀)</option><option value="unilateral_der">Unilateral derecha (H₁: μ > μ₀)</option><option value="unilateral_izq">Unilateral izquierda (H₁: μ < μ₀)</option></select></div>
        <div class="form-group"><label>α (Significancia)</label><select class="form-control" name="alpha"><option value="0.01">0.01</option><option value="0.05" selected>0.05</option><option value="0.10">0.10</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    proporcion: `
      <h3>p Prueba de Proporciones</h3>
      <div class="form-row">
        <div class="form-group"><label>Éxitos (x)</label><input type="number" class="form-control" name="exitos" min="0" step="1" required placeholder="Ej: 45"></div>
        <div class="form-group"><label>Tamaño de Muestra (n)</label><input type="number" class="form-control" name="n" min="1" step="1" required placeholder="Ej: 200"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Proporción Hipotética (p₀)</label><input type="number" class="form-control" name="proporcion_hipotetica" min="0" max="1" step="0.01" required placeholder="Ej: 0.25"></div>
        <div class="form-group"><label>Tipo de Prueba</label><select class="form-control" name="cola"><option value="bilateral">Bilateral</option><option value="unilateral_der">Unilateral derecha</option><option value="unilateral_izq">Unilateral izquierda</option></select></div>
      </div>
      <div class="form-group"><label>α (Significancia)</label><select class="form-control" name="alpha"><option value="0.01">0.01</option><option value="0.05" selected>0.05</option><option value="0.10">0.10</option></select></div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    media_sigma_desconocida: `
      <h3>t Prueba de Media (σ desconocida)</h3>
      <div class="form-row">
        <div class="form-group"><label>Media Muestral (x̄)</label><input type="number" class="form-control" name="media_muestral" step="any" required placeholder="Ej: 72"></div>
        <div class="form-group"><label>Media Hipotética (μ₀)</label><input type="number" class="form-control" name="media_hipotetica" step="any" required placeholder="Ej: 68"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Desviación Muestral (s)</label><input type="number" class="form-control" name="desviacion_muestral" min="0.01" step="any" required placeholder="Ej: 8.5"></div>
        <div class="form-group"><label>Tamaño de Muestra (n)</label><input type="number" class="form-control" name="n" min="2" step="1" required placeholder="Ej: 18"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Tipo de Prueba</label><select class="form-control" name="cola"><option value="bilateral">Bilateral</option><option value="unilateral_der">Unilateral derecha</option><option value="unilateral_izq">Unilateral izquierda</option></select></div>
        <div class="form-group"><label>α (Significancia)</label><select class="form-control" name="alpha"><option value="0.01">0.01</option><option value="0.05" selected>0.05</option><option value="0.10">0.10</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    dif_medias_grandes: `
      <h3>Z₂ Diferencia de Medias (Muestras Grandes)</h3>
      <div class="form-row">
        <div class="form-group"><label>Media 1 (x̄₁)</label><input type="number" class="form-control" name="x1" step="any" required placeholder="Ej: 82"></div>
        <div class="form-group"><label>Desviación 1 (σ₁)</label><input type="number" class="form-control" name="s1" min="0.01" step="any" required placeholder="Ej: 8"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>n₁</label><input type="number" class="form-control" name="n1" min="1" step="1" required placeholder="Ej: 50"></div>
        <div class="form-group"><label>Media 2 (x̄₂)</label><input type="number" class="form-control" name="x2" step="any" required placeholder="Ej: 78"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Desviación 2 (σ₂)</label><input type="number" class="form-control" name="s2" min="0.01" step="any" required placeholder="Ej: 10"></div>
        <div class="form-group"><label>n₂</label><input type="number" class="form-control" name="n2" min="1" step="1" required placeholder="Ej: 45"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Tipo de Prueba</label><select class="form-control" name="cola"><option value="bilateral">Bilateral</option><option value="unilateral_der">Unilateral derecha</option><option value="unilateral_izq">Unilateral izquierda</option></select></div>
        <div class="form-group"><label>α</label><select class="form-control" name="alpha"><option value="0.01">0.01</option><option value="0.05" selected>0.05</option><option value="0.10">0.10</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    dif_medias_pequenas: `
      <h3>t₂ Diferencia de Medias (Muestras Pequeñas)</h3>
      <div class="form-row">
        <div class="form-group"><label>Media 1 (x̄₁)</label><input type="number" class="form-control" name="x1" step="any" required placeholder="Ej: 75"></div>
        <div class="form-group"><label>Desviación 1 (s₁)</label><input type="number" class="form-control" name="s1" min="0.01" step="any" required placeholder="Ej: 6"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>n₁</label><input type="number" class="form-control" name="n1" min="2" step="1" required placeholder="Ej: 12"></div>
        <div class="form-group"><label>Media 2 (x̄₂)</label><input type="number" class="form-control" name="x2" step="any" required placeholder="Ej: 70"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Desviación 2 (s₂)</label><input type="number" class="form-control" name="s2" min="0.01" step="any" required placeholder="Ej: 5"></div>
        <div class="form-group"><label>n₂</label><input type="number" class="form-control" name="n2" min="2" step="1" required placeholder="Ej: 10"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Tipo de Prueba</label><select class="form-control" name="cola"><option value="bilateral">Bilateral</option><option value="unilateral_der">Unilateral derecha</option><option value="unilateral_izq">Unilateral izquierda</option></select></div>
        <div class="form-group"><label>α</label><select class="form-control" name="alpha"><option value="0.01">0.01</option><option value="0.05" selected>0.05</option><option value="0.10">0.10</option></select></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    medias_dependientes: `
      <h3>d Prueba t para Muestras Dependientes</h3>
      <p style="color:var(--text-secondary);margin-bottom:16px;font-size:0.9rem;">Ingresa las diferencias (d = antes - después, o el par que estés analizando).</p>
      <div class="form-row">
        <div class="form-group"><label>Tipo de Prueba</label><select class="form-control" name="cola"><option value="bilateral">Bilateral</option><option value="unilateral_der">Unilateral derecha</option><option value="unilateral_izq">Unilateral izquierda</option></select></div>
        <div class="form-group"><label>α</label><select class="form-control" name="alpha"><option value="0.01">0.01</option><option value="0.05" selected>0.05</option><option value="0.10">0.10</option></select></div>
      </div>
      <div class="data-entry-group" id="dataEntryDep">
        <div class="entry-row">
          <input type="number" class="form-control" name="diferencia_0" placeholder="Diferencia (d)" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <div class="entry-row">
          <input type="number" class="form-control" name="diferencia_1" placeholder="Diferencia (d)" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <button type="button" class="add-btn">+ Agregar diferencia</button>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    regresion: `
      <h3>ŷ Regresión Lineal Simple</h3>
      <p style="color:var(--text-secondary);margin-bottom:16px;font-size:0.9rem;">Ingresa pares (x, y) para calcular la recta de regresión.</p>
      <div class="data-entry-group" id="regEntry">
        <div class="entry-row">
          <input type="number" class="form-control" name="x_0" placeholder="X" step="any" required>
          <input type="number" class="form-control" name="y_0" placeholder="Y" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <div class="entry-row">
          <input type="number" class="form-control" name="x_1" placeholder="X" step="any" required>
          <input type="number" class="form-control" name="y_1" placeholder="Y" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <button type="button" class="add-btn">+ Agregar par (x, y)</button>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    correlacion: `
      <h3>r Análisis de Correlación</h3>
      <p style="color:var(--text-secondary);margin-bottom:16px;font-size:0.9rem;">Ingresa pares (x, y) para calcular el coeficiente de correlación de Pearson.</p>
      <div class="data-entry-group" id="corrEntry">
        <div class="entry-row">
          <input type="number" class="form-control" name="x_0" placeholder="X" step="any" required>
          <input type="number" class="form-control" name="y_0" placeholder="Y" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <div class="entry-row">
          <input type="number" class="form-control" name="x_1" placeholder="X" step="any" required>
          <input type="number" class="form-control" name="y_1" placeholder="Y" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <button type="button" class="add-btn">+ Agregar par (x, y)</button>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    inferencia_pendiente: `
      <h3>β Inferencias sobre la Pendiente</h3>
      <p style="color:var(--text-secondary);margin-bottom:16px;font-size:0.9rem;">Ingresa pares (x, y) para inferir sobre β₁.</p>
      <div class="form-group"><label>Nivel de Confianza</label><select class="form-control" name="nivel_confianza"><option value="0.90">90%</option><option value="0.95" selected>95%</option><option value="0.99">99%</option></select></div>
      <div class="data-entry-group" id="infRegEntry">
        <div class="entry-row">
          <input type="number" class="form-control" name="x_0" placeholder="X" step="any" required>
          <input type="number" class="form-control" name="y_0" placeholder="Y" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <div class="entry-row">
          <input type="number" class="form-control" name="x_1" placeholder="X" step="any" required>
          <input type="number" class="form-control" name="y_1" placeholder="Y" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <button type="button" class="add-btn">+ Agregar par (x, y)</button>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`,
    prediccion: `
      <h3>🎯 Predicción con Regresión</h3>
      <p style="color:var(--text-secondary);margin-bottom:16px;font-size:0.9rem;">Ingresa pares (x, y) y un nuevo valor X para predecir Ŷ.</p>
      <div class="form-row">
        <div class="form-group"><label>Nuevo valor de X</label><input type="number" class="form-control" name="x_nuevo" step="any" required placeholder="Ej: 7.5"></div>
        <div class="form-group"><label>Nivel de Confianza</label><select class="form-control" name="nivel_confianza"><option value="0.90">90%</option><option value="0.95" selected>95%</option><option value="0.99">99%</option></select></div>
      </div>
      <div class="data-entry-group" id="predEntry">
        <div class="entry-row">
          <input type="number" class="form-control" name="x_0" placeholder="X" step="any" required>
          <input type="number" class="form-control" name="y_0" placeholder="Y" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <div class="entry-row">
          <input type="number" class="form-control" name="x_1" placeholder="X" step="any" required>
          <input type="number" class="form-control" name="y_1" placeholder="Y" step="any" required>
          <button type="button" class="remove-btn">&times;</button>
        </div>
        <button type="button" class="add-btn">+ Agregar par (x, y)</button>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary btn-back">← Volver</button>
        <button type="submit" class="btn btn-primary">Calcular</button>
      </div>`
  };
  return `<form>${forms[opId] || "<p>Formulario no disponible</p>"}</form>`;
}

document.addEventListener("change", (e) => {
  if (e.target.name === "tipo" && e.target.closest(".form-panel")) {
    const form = e.target.closest("form");
    if (form) {
      const tipo = e.target.value;
      const kGroup = form.querySelector("#kGroup");
      const kRange = form.querySelector("#kRangeGroup");
      const k2GroupP = form.querySelector("#k2GroupP");
      const xGroup = form.querySelector("#xGroupN");
      const x2Group = form.querySelector("#x2GroupN");
      const desvGroup = form.querySelector("#desvGroupEE");
      const propGroup = form.querySelector("#propGroupEE");
      if (kGroup) kGroup.style.display = (tipo === "medidas") ? "none" : "block";
      if (kRange) kRange.style.display = (tipo === "entre") ? "block" : "none";
      if (k2GroupP) k2GroupP.style.display = (tipo === "entre") ? "block" : "none";
      if (x2Group) x2Group.style.display = (tipo === "entre") ? "block" : "none";
      if (xGroup) xGroup.style.display = (tipo === "percentil") ? "none" : "block";
      if (desvGroup) desvGroup.style.display = (tipo === "proporcion") ? "none" : "block";
      if (propGroup) propGroup.style.display = (tipo === "proporcion") ? "block" : "none";
    }
  }
});
