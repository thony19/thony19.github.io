/**
 * Cambio de idioma español / inglés.
 *
 * La página está escrita en español. Para el inglés se reemplaza cada texto por el
 * de este diccionario; un texto que no esté aquí se queda en español. Si agregas o
 * cambias un texto en index.html, actualiza también su entrada.
 *
 * Enlace directo en inglés: index.html?lang=en
 * Debe cargarse antes de main.js.
 */
(function() {
  "use strict";

  const EN = {
    // Menú y portada
    "Inicio - Anthony Sanchez": "Home - Anthony Sanchez",
    "Anthony Javier Sanchez Romero: ciencia e ingeniería de datos, bases de datos y automatización. Tegucigalpa, Honduras.": "Anthony Javier Sanchez Romero: data science and engineering, databases and automation. Tegucigalpa, Honduras.",
    "Inicio": "Home",
    "Sobre Mí": "About",
    "Sobre mí": "About me",
    "Resumen": "Resume",
    "Portafolio": "Portfolio",
    "Habilidades": "Skills",
    "Contacto": "Contact",
    "Correo": "Email",
    "Soy": "I'm a",
    "Estadístico, Científico de Datos, Ingeniero de Datos, Desarrollador de Bases de Datos, Investigador Económico, Especialista en Automatización, Usuario de Agentes de IA": "Statistician, Data Scientist, Data Engineer, Database Developer, Economic Researcher, Automation Specialist, AI Agent User",
    "Científico de datos Senior en el Banco Central de Honduras. Diseño modelos de datos, bases y las aplicaciones que las usan, y los combino con estadística y economía para medir riesgos y automatizar procesos.": "Senior Data Scientist at the Central Bank of Honduras. I design data models, databases and the applications that use them, and combine them with statistics and economics to measure risk and automate processes.",
    "Ver mi trabajo": "See my work",
    "Contactarme": "Contact me",

    // Sobre mí
    "Ciencia de datos | Bases de datos y aplicaciones | Estadística": "Data science | Databases and applications | Statistics",
    "Científico e ingeniero de datos": "Data scientist and engineer",
    "Soy estadístico y matemático con formación en economía. Trabajo en todo el recorrido del dato: diseño de modelos de datos, procesos ETL, bases de datos, aplicaciones que las consumen y modelos que sirven para decidir.": "I am a statistician and mathematician with training in economics. I work across the whole data journey: data model design, ETL processes, databases, the applications that consume them and models that support decisions.",
    "En el Banco Central de Honduras automatizo el balance diario, construyo un repositorio analítico integrado, participo en la migración a Oracle Exadata y estimo modelos de riesgo bancario. Fuera del banco he desarrollado aplicaciones web con sus bases de datos. En mi trabajo uso agentes de inteligencia artificial.": "At the Central Bank of Honduras I automate the daily balance sheet, build an integrated analytical repository, take part in the migration to Oracle Exadata and estimate banking risk models. Outside the bank I have built web applications and their databases. I use artificial intelligence agents in my work.",
    "Bases": "Databases",
    "Modelado de datos, SQL y PL/SQL": "Data modeling, SQL and PL/SQL",
    "APIs, sistemas web y automatización": "APIs, web systems and automation",
    "Modelos": "Models",
    "Econometría y riesgo financiero": "Econometrics and financial risk",
    "Especialización": "Focus",
    "Ingeniería de datos, bases de datos y econometría": "Data engineering, databases and econometrics",
    "Actualmente": "Currently",
    "Científico de datos Senior, Banco Central de Honduras": "Senior Data Scientist, Central Bank of Honduras",
    "Formación": "Education",
    "Matemáticas, maestría en Estadística Matemática y Economía (en curso)": "Mathematics, master's in Mathematical Statistics, and Economics (in progress)",
    "Descargar CV": "Download CV (Spanish)",
    "Hablemos": "Let's talk",

    // Cifras y habilidades
    "Cargos desempeñados": "Positions held",
    "Programas universitarios": "University programs",
    "Trabajos de investigación": "Research works",
    "Proyectos independientes": "Independent projects",
    "Herramientas y métodos que utilizo en bases de datos, aplicaciones, investigación y automatización.": "Tools and methods I use in databases, applications, research and automation.",
    "Bases e ingeniería de datos": "Databases and data engineering",
    "Modelado de datos": "Data modeling",
    "Arquitectura Medallion": "Medallion architecture",
    "Aplicaciones y programación": "Applications and programming",
    "Aplicaciones de escritorio": "Desktop applications",
    "Agentes de IA": "AI agents",
    "Estadística y econometría": "Statistics and econometrics",
    "Datos de panel": "Panel data",
    "Impulso-respuesta": "Impulse response",
    "Series de tiempo": "Time series",
    "Inferencia causal": "Causal inference",
    "Diferencias en diferencias": "Difference-in-differences",
    "Muestreo complejo": "Complex sampling",
    "Métodos frecuentistas y bayesianos": "Frequentist and Bayesian methods",
    "Análisis, automatización y documentación": "Analysis, automation and documentation",
    "Excel avanzado": "Advanced Excel",

    // Resumen
    "Experiencia, formación, investigación y proyectos.": "Experience, education, research and projects.",
    "Perfil Profesional": "Professional Profile",
    "Estadístico y matemático con formación en economía, que combina la ingeniería de datos, las bases de datos y las aplicaciones con la ciencia de datos y la investigación económica.": "Statistician and mathematician with training in economics, combining data engineering, databases and applications with data science and economic research.",
    "Información de Contacto": "Contact Information",
    "Tecnologías Clave": "Key Technologies",
    "Experiencia": "Experience",
    "Científico de datos Senior": "Senior Data Scientist",
    "Marzo 2026 - Actualidad": "March 2026 - Present",
    "Banco Central de Honduras, Departamento de Estabilidad Financiera": "Central Bank of Honduras, Financial Stability Department",
    "Prueba de estrés de liquidez del sistema bancario con un modelo VECM-X y funciones de impulso-respuesta.": "Liquidity stress test of the banking system with a VECM-X model and impulse response functions.",
    "Sensibilidad de la mora al alza de las tasas de interés con datos de panel y efectos fijos.": "Sensitivity of loan delinquency to interest rate increases using fixed-effects panel data.",
    "Análisis de la rigidez y transmisión de las tasas de interés, con tablero de seguimiento en Power BI.": "Analysis of interest rate stickiness and pass-through, with a Power BI monitoring dashboard.",
    "Proyecto de modernización de las estadísticas monetarias, financieras y fiscales del departamento.": "Modernization project for the department's monetary, financial and fiscal statistics.",
    "Automatización del balance diario del BCH: pipeline ETL en Python, validaciones contables, aplicación web con roles y tablero para las autoridades.": "Automation of the central bank's daily balance sheet: Python ETL pipeline, accounting validations, a role-based web application and a dashboard for senior management.",
    "Repositorio analítico sobre DuckDB y Parquet, y migración a Oracle Exadata con arquitectura Medallion.": "Analytical repository on DuckDB and Parquet, and migration to Oracle Exadata with a Medallion architecture.",
    "Herramientas de apoyo a la supervisión que reducen la revisión manual.": "Supervision support tools that reduce manual review.",
    "Marco muestral de la ENIGH 2028 y técnico encargado del diseño muestral, en conjunto con el INE.": "Sampling frame for the ENIGH 2028 household survey and lead technician for the sample design, together with the national statistics institute (INE).",
    "Curso de bases de datos y SQL para personal no técnico.": "Database and SQL course for non-technical staff.",
    "Analista de Estadística": "Statistics Analyst",
    "Mayo 2024 - Marzo 2026": "May 2024 - March 2026",
    "Administración Aduanera de Honduras": "Honduras Customs Administration",
    "Automatización del informe de recaudación: de unas 6 a 8 horas a unos 20 minutos por edición.": "Automation of the revenue report: from about 6 to 8 hours to about 20 minutes per issue.",
    "Pipelines reproducibles en R y Python con bitácoras, validaciones automáticas y trazabilidad.": "Reproducible R and Python pipelines with logs, automated validations and traceability.",
    "ETL en Oracle: consultas avanzadas, procedimientos PL/SQL y controles de calidad.": "ETL in Oracle: advanced queries, PL/SQL procedures and quality controls.",
    "Proyección de ingresos y análisis de escenarios con enfoques frecuentista y bayesiano.": "Revenue forecasting and scenario analysis with frequentist and Bayesian approaches.",
    "Tableros en Shiny, Power BI y Dash para monitorear la recaudación.": "Shiny, Power BI and Dash dashboards to monitor revenue collection.",
    "Informes oficiales en LaTeX:": "Official LaTeX reports (in Spanish):",
    "recaudación": "revenue",
    "y": "and",
    "comercio": "trade",
    "Instructor de Laboratorio": "Laboratory Instructor",
    "Septiembre 2023 - Mayo 2024": "September 2023 - May 2024",
    "Universidad Nacional Autónoma de Honduras": "National Autonomous University of Honduras",
    "Comparación de modelos estadísticos y redes neuronales para predecir precipitación.": "Comparison of statistical models and neural networks to predict rainfall.",
    "Diseño de actividades prácticas de matemática y programación; administración de Moodle.": "Design of hands-on mathematics and programming activities; Moodle administration.",
    "Desarrollo front-end y back-end (Vue.js, Go, Tailwind CSS) del sistema de gestión de la Escuela de Matemática.": "Front-end and back-end development (Vue.js, Go, Tailwind CSS) of the School of Mathematics management system.",
    "Desarrollador Web": "Web Developer",
    "Marzo 2022 - Marzo 2023": "March 2022 - March 2023",
    "Desarrollo y mantenimiento de sitios en WordPress y páginas a la medida (HTML, CSS, JavaScript, PHP).": "Development and maintenance of WordPress sites and custom pages (HTML, CSS, JavaScript, PHP).",
    "Gestión de dominios, hosting, SSL y SEO (": "Management of domains, hosting, SSL and SEO (",
    "ejemplo": "example",
    "Educación": "Education",
    "Maestría en Matemática con Orientación en Estadística Matemática": "Master's in Mathematics, Mathematical Statistics track",
    "Egreso en 2026, tesis en curso.": "Coursework completed in 2026, thesis in progress.",
    "Licenciatura en Matemáticas con Orientación en Estadística": "B.Sc. in Mathematics, Statistics track",
    "Distinción: Cum Laude.": "Distinction: Cum Laude.",
    "Licenciatura en Economía": "B.Sc. in Economics",
    "2026 - Actualidad": "2026 - Present",
    "Investigación y tesis": "Research and theses",
    "Tesis de maestría: Efectos cuantílicos del tratamiento en diferencias en diferencias universal: teoría y aplicación a la derogación del impuesto mínimo en Honduras": "Master's thesis: Quantile treatment effects in universal difference-in-differences: theory and application to the repeal of the minimum tax in Honduras",
    "En curso, 2026": "In progress, 2026",
    "Inferencia causal más allá del supuesto de tendencias paralelas, con aplicación empírica.": "Causal inference beyond the parallel trends assumption, with an empirical application.",
    "Más allá de tendencias paralelas: un enfoque universal para estimar efectos distribucionales en DID": "Beyond parallel trends: a universal approach to estimating distributional effects in DiD",
    "Octubre 2025": "October 2025",
    "Boletín de la Maestría en Estadística": "Bulletin of the Master's in Statistics (in Spanish)",
    "Análisis prospectivo de la precipitación pluvial en Honduras mediante modelos clásicos y redes neuronales": "Forecasting rainfall in Honduras with classical models and neural networks",
    "Febrero 2024": "February 2024",
    "Tesis de licenciatura, presentada en la": "Undergraduate thesis, presented at the",
    "Conferencia Regional en Ciencias de Centroamérica (CRISCA)": "Central American Regional Science Conference (CRISCA)",
    "Otros proyectos": "Other projects",
    "Consultoría en diseño muestral": "Sample design consulting",
    "Muestreo biotópico en R, con simulaciones y selección de unidades de observación.": "Biotope sampling in R, with simulations and selection of observation units.",
    "Sitio público y sistema interno de gestión para una empresa de audio y eventos.": "Public website and internal management system for an audio and events company.",
    "Facturación fiscal SAR (régimen autoimpresor) con CAI, correlativos, original y copia, anulación y libro de ventas.": "Tax invoicing compliant with Honduras' revenue service (SAR): authorization code (CAI), sequential numbering, original and copy, voiding and sales ledger.",
    "Cotizaciones con estados, PDF y página pública para verificar su autenticidad; una cotización pasa a factura.": "Quotes with status tracking, PDF and a public page to verify authenticity; a quote can become an invoice.",
    "Inventario con reservas, proveedores, clientes, contactos y eventos.": "Inventory with reservations, suppliers, clients, contacts and events.",
    "Finanzas (ingresos y egresos), planilla de empleados y bitácora de auditoría.": "Finance (income and expenses), employee payroll and audit log.",
    "Usuarios, catálogos públicos y tablero de indicadores.": "Users, public catalogs and a KPI dashboard.",
    "Flask, Supabase (PostgreSQL) y Docker; la emisión de facturas se hace con una función en la base de datos.": "Flask, Supabase (PostgreSQL) and Docker; invoices are issued by a database function.",
    "Plataforma web de estilos de aprendizaje e inteligencias múltiples, con Supabase y AWS.": "Web platform for learning styles and multiple intelligences, with Supabase and AWS.",
    "Migración del código de cálculo de Matlab a Python.": "Migration of the computation code from Matlab to Python.",
    "Análisis multivariante: similitud de Sokal y Jaccard, coordenadas principales y puntos ideales.": "Multivariate analysis: Sokal and Jaccard similarity, principal coordinates and ideal points.",
    "Cuestionario Honey-Alonso para estudiantes y resultados individuales y por sección.": "Honey-Alonso questionnaire for students, with individual and class results.",
    "Perfiles de maestro y estudiante, con gestión de secciones.": "Teacher and student profiles, with class management.",

    // Portafolio
    "Una selección de proyectos de bases de datos, aplicaciones, ciencia de datos e investigación económica.": "A selection of projects in databases, applications, data science and economic research.",
    "Todos": "All",
    "Bases de datos": "Databases",
    "Analítica": "Analytics",
    "Automatización": "Automation",
    "Tableros": "Dashboards",
    "Desarrollo": "Development",
    "Investigación": "Research",
    "Repositorio analítico y migración a Exadata": "Analytical repository and Exadata migration",
    "Repositorio sobre DuckDB y Parquet, y migración a Oracle Exadata con arquitectura Medallion.": "Repository on DuckDB and Parquet, and migration to Oracle Exadata with a Medallion architecture.",
    "Tableros de seguimiento": "Monitoring dashboards",
    "Tableros para dar seguimiento a reservas internacionales, tasas de interés y balances bancarios.": "Dashboards to track international reserves, interest rates and bank balance sheets.",
    "Ampliar captura": "Enlarge screenshot",
    "Prueba de estrés de liquidez": "Liquidity stress test",
    "Modelo VECM-X para medir la respuesta de la liquidez bancaria ante choques externos.": "VECM-X model to measure how bank liquidity responds to external shocks.",
    "Sensibilidad de la mora a las tasas": "Delinquency sensitivity to rates",
    "Panel con efectos fijos por actividad económica, tamaño de empresa y hogares.": "Fixed-effects panel by economic activity, firm size and households.",
    "Balance diario del BCH": "Central bank daily balance sheet",
    "Tablero del balance diario del BCH": "Central bank daily balance sheet dashboard",
    "Aplicación web en Python que cada día toma los archivos del correo, arma los cuatro cuadros del balance del banco central, los valida contra el libro oficial, redacta los movimientos del día y los presenta en un tablero para las autoridades.": "Python web application that every day takes the files received by email, builds the central bank's four balance sheet tables, checks them against the official workbook, drafts the day's movements and presents them in a dashboard for senior management.",
    "Ver el proyecto y su flujo": "See the project and its data flow",
    "Ver proyecto": "View project",
    "Ver el proyecto Balance diario del BCH": "View the central bank daily balance sheet project",
    "Ver capturas": "View screenshots",
    "Tablero para las autoridades: resumen del día": "Management dashboard: daily summary",
    "Tablero: reservas internacionales": "Dashboard: international reserves",
    "Modo técnico: revisión de insumos del día": "Technical mode: review of the day's inputs",
    "Modo técnico: cuadro 1 en formato oficial": "Technical mode: table 1 in official format",
    "Redacción automática de los movimientos del día": "Automated write-up of the day's movements",
    "Informe de recaudación": "Revenue report",
    "De unas 6 a 8 horas a unos 20 minutos por edición, con LaTeX y web scraping.": "From about 6 to 8 hours to about 20 minutes per issue, with LaTeX and web scraping.",
    "Marco muestral ENIGH 2028": "ENIGH 2028 sampling frame",
    "Elaboré el marco muestral y participé en el diseño de la muestra, en conjunto con el INE.": "I built the sampling frame and took part in the sample design, together with the national statistics institute (INE).",
    "Efectos cuantílicos en DiD universal": "Quantile effects in universal DiD",
    "Tesis de maestría en curso: inferencia causal más allá de tendencias paralelas.": "Master's thesis in progress: causal inference beyond parallel trends.",
    "Modernización estadística del DEF": "Statistics modernization at the Financial Stability Department",
    "Modelo integrado y trazable para las estadísticas monetarias, financieras y fiscales del BCH.": "Integrated, traceable model for the central bank's monetary, financial and fiscal statistics.",
    "Sistema de consulta de datos": "Data query system",
    "Aplicación de escritorio para consultar información económica y financiera sin programar.": "Desktop application to query economic and financial data without coding.",
    "Sistema de Consultas del BCH": "Central bank query system",
    "Ver el proyecto Sistema de Consultas del BCH": "View the central bank query system project",
    "Aplicación web sobre DuckDB y Parquet para consultar balances bancarios, indicadores financieros, alertas de cumplimiento, la central de riesgos y series macroeconómicas sin programar, con SQL libre para quien lo necesite.": "Web application on DuckDB and Parquet to query bank balance sheets, financial indicators, compliance alerts, the credit registry and macroeconomic series without coding, with free SQL for those who need it.",
    "Indicadores financieros: evolución y perfil por banco": "Financial indicators: trends and bank profile",
    "Inicio: cada módulo responde una pregunta": "Home: each module answers a question",
    "Alertas de cumplimiento por banco": "Compliance alerts by bank",
    "Balances: consulta rápida de cuentas": "Balance sheets: quick account query",
    "SQL libre sobre las tablas del sistema": "Free SQL over the system's tables",
    "Balances diarios del sistema bancario": "Daily banking system balance sheets",
    "Consolidación y estandarización de registros contables, con visualización en Power BI.": "Consolidation and standardization of accounting records, visualized in Power BI.",
    "Sistema de cooperativas de ahorro y crédito": "Savings and credit cooperatives system",
    "Consolidación y estandarización de balances para construir series históricas.": "Consolidation and standardization of balance sheets to build historical series.",
    "Créditos a partes relacionadas": "Related-party loans",
    "Apoyo a la supervisión con revisión automatizada de expedientes. En desarrollo.": "Supervision support with automated review of loan files. In development.",
    "Sitio público de Avvisi Audio": "Avvisi Audio public website",
    "Avvisi Audio: sitio y sistema de gestión empresarial": "Avvisi Audio: website and business management system",
    "Cotizaciones, facturación fiscal SAR con CAI, libro de ventas, inventario, finanzas, planilla y auditoría.": "Quotes, tax invoicing (SAR/CAI), sales ledger, inventory, finance, payroll and audit.",
    "Cuestionario de estilos de aprendizaje de ALTREA": "ALTREA learning styles questionnaire",
    "ALTREA: plataforma de estilos de aprendizaje": "ALTREA: learning styles platform",
    "Encuestas por sección y análisis multivariante que ubica a cada estudiante según su estilo de aprendizaje.": "Class surveys and multivariate analysis that places each student by learning style.",

    // Contacto y pie
    "Puedes escribirme para colaboraciones, proyectos de bases de datos, análisis, automatización, desarrollo de aplicaciones o consultoría técnica.": "Write to me about collaborations, database, analytics, automation or application development projects, or technical consulting.",
    "Estoy disponible para oportunidades profesionales en ingeniería y ciencia de datos, bases de datos, aplicaciones, tableros e investigación aplicada.": "I am open to professional opportunities in data engineering and data science, databases, applications, dashboards and applied research.",
    "Ubicación": "Location",
    "Teléfono": "Phone",
    "Correo Electrónico": "Email",
    "Si deseas ponerte en contacto conmigo, puedes enviarme un mensaje con los detalles de tu proyecto, consulta o propuesta de colaboración.": "To get in touch, send me a message with the details of your project, question or collaboration proposal.",
    "Tu nombre": "Your name",
    "Tu correo": "Your email",
    "Asunto": "Subject",
    "Escribe tu mensaje": "Write your message",
    "Enviar mensaje": "Send message",
    "Se abrirá tu aplicación de correo con el mensaje listo para enviar.": "Your email app will open with the message ready to send."
  };

  const readStored = () => {
    try {
      return localStorage.getItem('lang');
    } catch (e) {
      return null;
    }
  };
  const lang = (new URLSearchParams(location.search).get('lang') || readStored()) === 'en' ? 'en' : 'es';

  // Traduce conservando los espacios que rodean al texto
  const translate = (value) => {
    const key = value.replace(/\s+/g, ' ').trim();
    if (!key || !Object.prototype.hasOwnProperty.call(EN, key)) return value;
    return value.match(/^\s*/)[0] + EN[key] + value.match(/\s*$/)[0];
  };

  if (lang === 'en') {
    document.documentElement.lang = 'en';
    document.title = translate(document.title);

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script, style')) continue;
      node.nodeValue = translate(node.nodeValue);
    }

    const attributes = ['placeholder', 'title', 'alt', 'aria-label', 'data-typed-items'];
    attributes.forEach((name) => {
      document.body.querySelectorAll(`[${name}]`).forEach((el) => {
        el.setAttribute(name, translate(el.getAttribute(name)));
      });
    });

    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = translate(description.content);
  }

  // Botón para cambiar de idioma
  const other = lang === 'en' ? 'es' : 'en';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'lang-toggle';
  button.textContent = other.toUpperCase();
  button.setAttribute('aria-label', other === 'en' ? 'View in English' : 'Ver en español');
  button.addEventListener('click', () => {
    try {
      localStorage.setItem('lang', other);
    } catch (e) {
      // Sin almacenamiento, el idioma viaja solo en la dirección
    }
    const url = new URL(location.href);
    url.searchParams.set('lang', other);
    location.href = url.href;
  });
  document.body.appendChild(button);
})();
