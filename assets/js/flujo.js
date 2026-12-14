/**
 * Mapas de flujo de los proyectos (proyectos/*.html).
 *
 * Cada <svg data-flujo="clave"> se dibuja con los datos de FLUJOS[clave]: columnas, cajas
 * (columna, fila, título, subtítulo, tipo) y flechas. Al pasar el mouse (o tocar) una caja
 * se resalta todo lo que la alimenta y todo lo que ella alimenta.
 */
(function() {
  "use strict";

  const FLUJOS = {
    // Balance diario del BCH: mismo esquema que la ventana «Ver flujo» de la aplicación.
    balance: {
      cols: ["Origen", "Archivos del día", "Se guarda en", "Insumos del libro", "Hoja puente",
                "Formulario FED", "DE-1SF", "Cuadros", "Salidas y control"],
      types: {
    origen:    { name: "Correo",                  fill: "#d9a24a", bar: "#a8731f", text: "#2a1d07" },
    archivo:   { name: "Archivo del día",         fill: "#ffffff", bar: "#8f8682", text: "#2b2523" },
    manual:    { name: "Fuera del correo",        fill: "#fbf0dc", bar: "#c58a2b", text: "#2b2523", dashed: true },
    datos:     { name: "Se guarda en el sistema", fill: "#e3ebf5", bar: "#5b7fae", text: "#1f2a38" },
    insumo:    { name: "Insumo del libro",        fill: "#e8f1ea", bar: "#5f8c6a", text: "#1f2c22" },
    calculo:   { name: "Hoja de cálculo",         fill: "#e9e3e0", bar: "#7c6f6a", text: "#2b2523" },
    consulta:  { name: "Consulta",                fill: "#f3efed", bar: "#b8aeaa", text: "#4a423f" },
    cuadro:    { name: "Cuadro",                  fill: "#5f5552", bar: "#3d3533", text: "#ffffff" },
    salida:    { name: "Salida",                  fill: "#e6f2ea", bar: "#4f8a62", text: "#1f2c22" },
    control:   { name: "Control",                 fill: "#f8e3e3", bar: "#b04a4a", text: "#3a1d1d" },
    pendiente: { name: "Por confirmar",           fill: "#ffffff", bar: "#c9c2bf", text: "#6b6360", dashed: true }
  },
      legend: ["origen", "archivo", "manual", "datos", "insumo", "calculo", "cuadro", "salida", "control"],
      nodes: {
    correo:    [0, 5.0, "Correo (Outlook)", "«Extraer correo» baja los adjuntos", "origen"],
    f_pre:     [1, 0.0, "PREBALANCE", "Balance de prueba contable", "archivo"],
    f_saldo:   [1, 1.0, "SALDO", "Depósitos del Gobierno por cliente", "archivo"],
    f_emi:     [1, 2.0, "Emisión de bonos", "Bonos por emisión · TC de control", "archivo"],
    f_sub:     [1, 3.0, "Resultados de la subasta", "Subasta diaria de letras", "archivo"],
    f_ten:     [1, 4.0, "Tenencia de letras y bonos", "Hojas semanales por tenedor", "archivo"],
    f_rep:     [1, 5.0, "Estadísticas de reportos", "Garantías y reporto inverso", "archivo"],
    f_fpi:     [1, 6.0, "Estadísticas FPI-FPC", "Créditos de la facilidad colocados", "archivo"],
    f_repoinv: [1, 7.0, "Subasta de repo inverso", "Solo en días con subasta", "archivo"],
    f_esteco:  [1, 8.0, "Informe de operaciones", "Por confirmar", "pendiente"],
    m_deg:     [1, 9.6, "DEG del FMI", "No viene en el correo", "manual"],
    m_tc:      [1, 10.6, "Tipo de cambio · API BCH", "Serie fija + indicador del API", "manual"],
    m_repo:    [1, 11.6, "Repo inverso → bono", "Qué bono respalda cada subasta", "manual"],
    m_cal:     [1, 12.6, "Calendario de amortizaciones", "FMI, BCIE y otros acreedores", "manual"],
    d_plan:    [2, 0.0, "Plan analítico", "Histórico · columna del día", "datos"],
    d_dep:     [2, 1.0, "Depósitos del Gobierno", "Tabla diaria por cuenta", "datos"],
    d_bon:     [2, 2.0, "Bonos del Gobierno", "Insumos diarios", "datos"],
    d_ten:     [2, 3.5, "Motor de tenencias", "Tenencias por tenedor y título", "datos"],
    d_ent:     [2, 5.5, "Entradas diarias", "Derivadas de los correos + manuales", "datos"],
    d_deg:     [2, 9.6, "Serie del DEG", "Histórico procesado", "datos"],
    d_tc:      [2, 10.6, "Tipo de cambio", "Histórico diario", "datos"],
    i_cred:    [3, 0.0, "Crédito bruto GC", "Inversiones y préstamos", "insumo"],
    i_datos:   [3, 2.0, "Datos del día", "Depósitos, bonos y DEG vigente", "insumo"],
    i_lbch:    [3, 4.0, "Letras y bonos", "Tenencias + reportos + repo inverso", "insumo"],
    i_fmi:     [3, 9.0, "Préstamos FMI en DEG", "Saldos en DEG × TC del DEG", "insumo"],
    b_int:     [4, 0.0, "Intereses sobre inversiones", "Hoja de consulta", "consulta"],
    b_bridge:  [4, 2.5, "1SR Bridge", "Del balance al formato 1SR", "calculo"],
    b_oaen:    [4, 5.5, "Activos y pasivos externos", "Hoja de consulta", "consulta"],
    c_fed:     [5, 2.5, "FED", "Formulario 1SR del banco central", "calculo"],
    c_de:      [6, 2.5, "DE-1SF", "Panorama del banco central", "calculo"],
    q_c1:      [7, 0.5, "Cuadro 1", "Balance del BCH", "cuadro"],
    q_c2:      [7, 2.0, "Cuadro 2", "Reservas internacionales", "cuadro"],
    q_c3:      [7, 3.5, "Cuadro 3", "Crédito neto al SPNF", "cuadro"],
    q_c4:      [7, 5.0, "Cuadro 4", "Mercado abierto y de dinero", "cuadro"],
    q_rin:     [7, 7.4, "RIN", "Contraste de reservas con el FMI", "control"],
    q_cal:     [7, 8.8, "Calendario de pagos", "Amortizaciones · parte de RIN", "consulta"],
    s_xls:     [8, 0.5, "Excel formato oficial", "Exportar el libro del día", "salida"],
    s_txt:     [8, 2.0, "Texto del balance", "Redactado desde los cuadros", "salida"],
    s_sem:     [8, 3.5, "Cuadros semanales", "Libro semanal (jueves)", "salida"],
    k_bal:     [8, 5.2, "Validar balance", "Activos = pasivos + patrimonio", "control"],
    k_ccgob:   [8, 6.4, "Validar depósitos", "Detalle vs. cuentas contables", "control"],
    k_alert:   [8, 7.6, "Alertas y diferencias", "Archivos, cuentas nuevas, oficial", "control"]
  },
      edges: [
    ["correo", "f_pre"], ["correo", "f_saldo"], ["correo", "f_emi"], ["correo", "f_sub"], ["correo", "f_ten"],
    ["correo", "f_rep"], ["correo", "f_fpi"], ["correo", "f_repoinv"], ["correo", "f_esteco"],
    ["f_pre", "d_plan"], ["f_saldo", "d_dep"], ["f_emi", "d_bon"], ["f_emi", "d_tc"],
    ["f_sub", "d_ten"], ["f_ten", "d_ten"],
    ["f_rep", "d_ent"], ["f_fpi", "d_ent"], ["f_repoinv", "d_ent"], ["m_repo", "d_ent"],
    ["m_deg", "d_deg"], ["m_tc", "d_tc"], ["m_cal", "q_cal"],
    ["d_plan", "i_cred"], ["d_plan", "b_int"], ["d_tc", "b_int"],
    ["d_dep", "i_datos"], ["d_bon", "i_datos"],
    ["d_ten", "i_lbch"], ["d_ent", "i_lbch"],
    ["d_deg", "i_fmi"], ["d_tc", "i_fmi"], ["i_fmi", "i_datos"],
    ["d_plan", "b_bridge"], ["i_cred", "b_bridge"], ["i_datos", "b_bridge"], ["i_lbch", "b_bridge"],
    ["i_datos", "b_oaen"], ["i_lbch", "b_oaen"], ["d_plan", "b_oaen"],
    ["b_bridge", "c_fed"], ["c_fed", "c_de"],
    ["c_de", "q_c1"], ["c_de", "q_c2"], ["c_de", "q_c3"], ["c_de", "q_c4"],
    ["d_ent", "q_c4"], ["i_fmi", "q_c2"],
    ["d_plan", "q_rin"], ["i_fmi", "q_rin"], ["d_tc", "q_rin"], ["q_rin", "q_c2"],
    ["q_c1", "s_xls"], ["q_c2", "s_xls"], ["q_c3", "s_xls"], ["q_c4", "s_xls"],
    ["q_c1", "s_txt"], ["q_c2", "s_txt"], ["q_c3", "s_txt"], ["q_c4", "s_txt"],
    ["c_de", "s_sem"], ["d_dep", "s_sem"], ["q_c1", "s_sem"], ["q_c3", "s_sem"],
    ["d_plan", "k_bal"], ["d_dep", "k_ccgob"], ["q_c1", "k_alert"]
  ],
      layout: { W: 204, H: 60, DX: 236, DY: 74 }
    },
    // Sistema de Consultas: generado desde dash_bch/flujo_trabajo.py (COLUMNAS y FLECHAS).
    consultas: {"cols": ["Origen", "Preparación", "Se guarda en (servidor)", "Copia local del ejecutable", "Metodología", "Módulos del Dash", "Salidas y control"], "types": {"origen": {"name": "Fuente institucional", "fill": "#F6EBD6", "bar": "#B8955A", "text": "#5C4520"}, "externo": {"name": "Fuente externa", "fill": "#FBF3E4", "bar": "#D9BE8C", "text": "#6B5530"}, "proceso": {"name": "Proceso de preparación", "fill": "#E6EEF6", "bar": "#4F6D8F", "text": "#24384F"}, "guardado": {"name": "Guardado en el servidor", "fill": "#E4F1EC", "bar": "#2E8B6F", "text": "#1D5745"}, "local": {"name": "Copia local del programa", "fill": "#EDF5F1", "bar": "#6FAE97", "text": "#2C6050"}, "metodo": {"name": "Metodología", "fill": "#F1ECF3", "bar": "#8E5F7E", "text": "#563A4C"}, "modulo": {"name": "Módulo del sistema", "fill": "#5E5452", "bar": "#3E3736", "text": "#FFFFFF"}, "salida": {"name": "Salida", "fill": "#F8E7EA", "bar": "#B23A48", "text": "#7A2330"}, "control": {"name": "Control", "fill": "#FBEFF1", "bar": "#D58A95", "text": "#7A2330"}}, "legend": ["origen", "externo", "proceso", "guardado", "local", "metodo", "modulo", "salida", "control"], "nodes": {"monetaria": [0, 0.0, "Balances de Monetaria", "Excel mensuales por banco", "origen"], "niif": [0, 1.0, "Balance NIIF 2015-2016", "carpeta de Estabilidad", "origen"], "dicc": [0, 2.0, "Diccionarios", "bancos, cuentas y catálogos CIC", "origen"], "iac": [0, 3.0, "Libros del IAC", "Base Componentes IAC · hoja BANCOS", "origen"], "calces": [0, 4.0, "Libros de calces", "Calces de Moneda NIIF · Resumen", "origen"], "cic_origen": [0, 5.0, "Central de Información Crediticia", "Oracle · cartera por deudor", "origen"], "api": [0, 6.0, "API de cifras del BCH", "series macroeconómicas", "externo"], "wb": [0, 7.0, "Banco Mundial · Pink Sheet", "commodities mensuales", "externo"], "cnbs": [0, 8.0, "CNBS · datos abiertos", "portal CKAN, sin token", "externo"], "publicar": [1, 2.5, "publicar_balances.py", "administrador · valida antes de publicar", "proceso"], "lectura_ef": [1, 3.5, "Lectura de libros EF", "IAC, apalancamiento y calce", "proceso"], "consolidar_cic": [1, 4.5, "consolidar_cic.py", "consolida y homologa la CIC", "proceso"], "descarga": [1, 5.5, "Descarga de series", "con copia local si no hay internet", "proceso"], "pq_balances": [2, 3.0, "Base_balances_mensuales.parquet", "Estabilidad, Monetaria y Finanzas Púb.", "guardado"], "pq_anterior": [2, 4.0, "…_anterior.parquet", "respaldo de la publicación previa", "guardado"], "pq_cic": [2, 5.0, "BD_CIC_2020_2026.parquet", "≈ 292 millones de filas", "guardado"], "cache": [3, 2.5, "Base maestra consolidada", "AppData · botón Actualizar fuentes", "local"], "externos": [3, 3.5, "Indicadores externos", "IAC, apalancamiento y calce", "local"], "alertas_pq": [3, 4.5, "Alertas de cumplimiento", "alertas_cumplimiento.parquet", "local"], "macro_local": [3, 5.5, "Series macro", "catálogo y copia local", "local"], "formulas": [4, 2.5, "Principales indicadores", "fórmulas oficiales por vigencia", "metodo"], "versiones": [4, 3.5, "Versiones propias", "fórmulas editadas por el usuario", "metodo"], "categorias": [4, 4.5, "Categorías", "solvencia, liquidez, crédito…", "metodo"], "umbrales": [4, 5.5, "Umbrales de alerta", "IAC ≥12.5 · apalanc. ≥4 · calce −5 a 20", "metodo"], "m_ind": [5, 1.0, "Indicadores", "evolución, radar y estadísticas", "modulo"], "m_alertas": [5, 2.0, "Alertas", "cumplimiento por banco", "modulo"], "m_bal": [5, 3.0, "Balances", "cuentas y saldos", "modulo"], "m_macro": [5, 4.0, "Variables macro", "BCH, Banco Mundial y CNBS", "modulo"], "m_cic": [5, 5.0, "CIC", "cartera y catálogos", "modulo"], "m_panel": [5, 6.0, "Panel mensual", "CIC + macro + indicadores", "modulo"], "m_sql": [5, 7.0, "SQL libre", "cruces propios", "modulo"], "s_graf": [6, 2.0, "Gráficos PNG", "con valores escritos y formato propio", "salida"], "s_excel": [6, 3.0, "Excel · CSV · Parquet", "datos y hoja Estadísticas", "salida"], "s_ppt": [6, 4.0, "Presentación PowerPoint", "indicadores financieros al corte", "salida"], "s_resumen": [6, 5.0, "Resumen estadístico", "dispersión y desvíos", "control"], "s_alertas": [6, 6.0, "Alertas y límites", "líneas de límite en los gráficos", "control"]}, "edges": [["monetaria", "publicar"], ["niif", "publicar"], ["dicc", "publicar"], ["dicc", "consolidar_cic"], ["iac", "lectura_ef"], ["calces", "lectura_ef"], ["cic_origen", "consolidar_cic"], ["api", "descarga"], ["wb", "descarga"], ["cnbs", "descarga"], ["publicar", "pq_balances"], ["publicar", "pq_anterior"], ["consolidar_cic", "pq_cic"], ["pq_balances", "cache"], ["lectura_ef", "externos"], ["lectura_ef", "alertas_pq"], ["descarga", "macro_local"], ["cache", "formulas"], ["externos", "formulas"], ["alertas_pq", "umbrales"], ["formulas", "m_ind"], ["versiones", "m_ind"], ["categorias", "m_ind"], ["umbrales", "m_alertas"], ["umbrales", "m_ind"], ["cache", "m_bal"], ["macro_local", "m_macro"], ["pq_cic", "m_cic"], ["pq_cic", "m_panel"], ["macro_local", "m_panel"], ["formulas", "m_panel"], ["cache", "m_sql"], ["pq_cic", "m_sql"], ["m_ind", "s_graf"], ["m_ind", "s_ppt"], ["m_ind", "s_resumen"], ["m_ind", "s_excel"], ["m_alertas", "s_alertas"], ["m_alertas", "s_excel"], ["m_bal", "s_excel"], ["m_macro", "s_graf"], ["m_macro", "s_excel"], ["m_cic", "s_excel"], ["m_panel", "s_excel"], ["m_sql", "s_excel"], ["m_ind", "s_alertas"]], "layout": {"W": 226, "H": 56, "DX": 280, "DY": 68}}
  };

  document.querySelectorAll("svg[data-flujo]").forEach(svg => {
    const clave = svg.dataset.flujo, F = FLUJOS[clave];
    if (!F) return;
    const NS = "http://www.w3.org/2000/svg";
    const { W, H, DX, DY } = F.layout, TOP = 50, LEFT = 14;
    const COLS = F.cols, TYPES = F.types, N = F.nodes, E = F.edges;
    const width = LEFT + (COLS.length - 1) * DX + W + LEFT;
    const height = TOP + Math.max(...Object.values(N).map(n => n[1])) * DY + H + 24;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const el = (tag, attrs, parent) => {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      (parent || svg).appendChild(e);
      return e;
    };
    const pos = id => [LEFT + N[id][0] * DX, TOP + N[id][1] * DY];

    const defs = el("defs", {});
    const mk = el("marker", { id: "flujo-flecha-" + clave, viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: "auto" }, defs);
    el("path", { d: "M0,0 L8,4 L0,8 z", fill: "#a79f9c" }, mk);

    COLS.forEach((c, i) => {
      const x = LEFT + i * DX;
      el("text", { x: x + W / 2, y: 22, class: "mf-col" }).textContent = c;
      el("line", { x1: x, x2: x + W, y1: 31, y2: 31, class: "mf-colline" });
    });

    const edges = E.map(([a, b]) => {
      let [x1, y1] = pos(a), [x2, y2] = pos(b);
      x1 += W; y1 += H / 2; y2 += H / 2;
      const dx = Math.max(40, (x2 - x1) * 0.5);
      const p = el("path", { class: "mf-edge", d: `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`, "marker-end": "url(#flujo-flecha-" + clave + ")" });
      return { a, b, p };
    });

    const nodes = {};
    Object.entries(N).forEach(([id, [, , title, sub, type]]) => {
      const [x, y] = pos(id), st = TYPES[type];
      const g = el("g", { class: "mf-node" + (st.dashed ? " dashed" : ""), tabindex: 0 });
      el("rect", { class: "box", x, y, width: W, height: H, rx: 6, fill: st.fill, stroke: st.bar }, g);
      el("rect", { x, y, width: 4, height: H, rx: 2, fill: st.bar }, g);
      el("text", { class: "t", x: x + 12, y: y + 25, fill: st.text }, g).textContent = title;
      el("text", { class: "s", x: x + 12, y: y + 45, fill: st.text, "fill-opacity": 0.78 }, g).textContent = sub;
      el("title", {}, g).textContent = `${title} — ${sub}`;
      nodes[id] = g;
    });

    // Recorta con «…» el texto que no quepa en la caja (cuando ya cargaron las fuentes).
    const fit = (t, max) => {
      let s = t.textContent;
      while (s.length > 3 && t.getComputedTextLength() > max) { s = s.slice(0, -1); t.textContent = s.trimEnd() + "…"; }
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() =>
      Object.values(nodes).forEach(g => g.querySelectorAll("text").forEach(t => fit(t, W - 20))));

    // Resaltado: aguas arriba (lo que alimenta) y aguas abajo (lo que alimenta él).
    const walk = (start, forward) => {
      const seen = new Set([start]), stack = [start];
      while (stack.length) {
        const cur = stack.pop();
        edges.forEach(e => {
          const from = forward ? e.a : e.b, to = forward ? e.b : e.a;
          if (from === cur && !seen.has(to)) { seen.add(to); stack.push(to); }
        });
      }
      return seen;
    };
    let pinned = null;
    const show = id => {
      if (!id) { svg.classList.remove("hl"); return; }
      const up = walk(id, false), down = walk(id, true);
      svg.classList.add("hl");
      Object.entries(nodes).forEach(([k, g]) => {
        g.classList.toggle("on", up.has(k) || down.has(k));
        g.classList.toggle("focus", k === id);
      });
      edges.forEach(e => e.p.classList.toggle("on", (up.has(e.a) && up.has(e.b)) || (down.has(e.a) && down.has(e.b))));
    };
    Object.entries(nodes).forEach(([id, g]) => {
      g.addEventListener("mouseenter", () => { if (!pinned) show(id); });
      g.addEventListener("mouseleave", () => { if (!pinned) show(null); });
      g.addEventListener("focus", () => { if (!pinned) show(id); });
      g.addEventListener("blur", () => { if (!pinned) show(null); });
      g.addEventListener("click", ev => {
        ev.stopPropagation();
        pinned = pinned === id ? null : id;
        show(pinned);
      });
    });
    document.addEventListener("click", () => { if (pinned) { pinned = null; show(null); } });

    // Leyenda
    const legend = document.getElementById(svg.dataset.leyenda || "flujo-leyenda");
    if (legend) {
      (F.legend).forEach(k => {
        const s = document.createElement("span");
        const i = document.createElement("i");
        i.style.background = TYPES[k].fill;
        i.style.borderColor = TYPES[k].bar;
        s.append(i, TYPES[k].name);
        legend.appendChild(s);
      });
    }
  });
})();
