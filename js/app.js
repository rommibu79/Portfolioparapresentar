const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const projectDetails = {
  "fraude-aplicado": {
    kicker: "01 / PROYECTO APLICADO",
    title: "Monitoreo y prevención de fraude",
    summary: "Diseño funcional de un esquema de monitoreo transaccional para una billetera digital, orientado a detectar señales de riesgo, priorizar alertas y documentar la gestión de los casos.",
    sections: [
      ["Objetivo", "Organizar la detección y el análisis de operaciones potencialmente riesgosas, con criterios consistentes y trazabilidad desde la alerta hasta las acciones realizadas."],
      ["Trabajo desarrollado", "Definición funcional de reglas y señales de riesgo; diseño de un motor de scoring para priorizar alertas; estructura de legajo único y seguimiento de casos; trabajo con consultas y tableros para facilitar el análisis."],
      ["Componentes y herramientas", "SQL, Metabase y estructuras de datos para casos, sujetos relacionados, acciones, evidencias e historial. Se trabajó sobre indicadores y tableros identificados como BUS-001, LEG-001, LEG-003, CLI-001 y DASH2-KPI04."],
      ["Alcance y resguardo", "El motor de scoring fue implementado y probado durante un período inicial. La presentación pública se mantiene anonimizada y no incluye datos de clientes ni información interna."]
    ],
    tags: ["Monitoreo transaccional", "Scoring", "SQL", "Metabase", "Trazabilidad"]
  },
  "fraude-academico": {
    kicker: "02 / PROYECTO ACADÉMICO",
    title: "Fraude financiero y digital",
    summary: "Trabajo final de la Diplomatura en Prevención de Fraude Financiero y Digital, desarrollado como propuesta metodológica con escenarios y datos sintéticos.",
    sections: [
      ["Objetivo", "Diseñar una metodología de análisis que conecte la detección de señales de riesgo con la revisión del caso, la documentación de evidencias y el seguimiento de acciones."],
      ["Metodología", "Escenarios sintéticos, tipologías y patrones de comportamiento; criterios de riesgo; motor de alertas; legajo único del caso y trazabilidad de decisiones."],
      ["Modelo de datos y SQL", "Se trabajó en una estructura de migración desde planillas hacia una base SQL Server, con una tabla de staging y tablas de destino. También se corrigió la restricción CK_FraudMigrationValueMap_TipoCampo para contemplar los campos ESTADO_CASO, ESTADO_CUENTA, RESULTADO y ACCION."],
      ["Estado del trabajo", "La corrección del mapeo contempló 19 valores esperados. En la revisión registrada, la tabla de staging todavía estaba vacía y la carga del histórico quedaba pendiente de completar el mapeo de encabezados. Por eso, no se presenta la migración histórica como finalizada."]
    ],
    tags: ["Diplomatura", "Datos sintéticos", "SQL Server", "Riesgo", "Legajo de casos"]
  },
  "ciberseguridad": {
    kicker: "03 / ÁREA DE ESTUDIO",
    title: "Ciberseguridad",
    summary: "Área de interés complementaria a la prevención de fraude, enfocada en comprender amenazas digitales y la importancia de los controles de seguridad.",
    sections: [
      ["Enfoque", "Relación entre seguridad de la información, protección de cuentas y prevención de incidentes en entornos digitales."],
      ["Temas vinculados", "Identificación de amenazas, gestión de riesgos, controles preventivos, protección de accesos y coordinación entre áreas de negocio y tecnología."],
      ["Estado", "Esta sección presenta un área de formación e interés profesional. No se atribuye aquí un proyecto técnico independiente que todavía no esté documentado."]
    ],
    tags: ["Seguridad digital", "Amenazas", "Controles", "Gestión de riesgos"]
  },
  "python": {
    kicker: "04 / APRENDIZAJE TÉCNICO",
    title: "Python",
    summary: "Formación práctica en programación y análisis de datos, con interés en aplicar herramientas de automatización a tareas de análisis y prevención.",
    sections: [
      ["Enfoque de aprendizaje", "Fundamentos del lenguaje, trabajo con entornos virtuales y uso de bibliotecas para manipular y explorar datos."],
      ["Herramientas", "Python, VS Code y Pandas."],
      ["Aplicación", "El objetivo es incorporar programación como complemento de SQL y de las tareas de análisis. Esta sección se ampliará con ejercicios y desarrollos verificables a medida que se consoliden."]
    ],
    tags: ["Python", "Pandas", "VS Code", "Análisis de datos"]
  },
  "powerbi": {
    kicker: "05 / VISUALIZACIÓN",
    title: "Power BI y visualización",
    summary: "Área de desarrollo orientada a comunicar información mediante indicadores, reportes y tableros que faciliten la interpretación de datos.",
    sections: [
      ["Enfoque", "Transformar datos en información visual y comprensible para acompañar el seguimiento de procesos y la toma de decisiones."],
      ["Aplicación en análisis", "Diseño de indicadores, lectura de tendencias, segmentación y seguimiento de métricas operativas o de riesgo."],
      ["Estado", "La tarjeta presenta el área de interés y desarrollo. Los tableros concretos se incorporarán cuando estén disponibles para publicación."]
    ],
    tags: ["Dashboards", "Indicadores", "Visualización", "Análisis"]
  },
  "ux": {
    kicker: "06 / DISEÑO Y DESARROLLO",
    title: "Figma · UX/UI · JavaScript",
    summary: "Exploración de diseño de interfaces y desarrollo web, con atención a la organización visual, la navegación y la experiencia de las personas usuarias.",
    sections: [
      ["Enfoque", "Prototipado de interfaces, jerarquía de contenidos, componentes visuales y adaptación de páginas a distintos tamaños de pantalla."],
      ["Herramientas", "Figma para prototipos y JavaScript para interacciones del lado del navegador."],
      ["Estado", "Esta sección reúne herramientas y áreas de aprendizaje. Se agregarán casos y prototipos específicos cuando estén preparados para mostrarse."]
    ],
    tags: ["Figma", "UX/UI", "JavaScript", "Diseño responsive"]
  }
};

const projectDialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogKicker = document.querySelector("#dialog-kicker");
const dialogSummary = document.querySelector("#dialog-summary");
const dialogContent = document.querySelector("#dialog-content");

function closeProjectDialog() {
  if (projectDialog?.open) projectDialog.close();
}

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    const detail = projectDetails[button.dataset.project];
    if (!detail || !projectDialog) return;

    dialogKicker.textContent = detail.kicker;
    dialogTitle.textContent = detail.title;
    dialogSummary.textContent = detail.summary;
    dialogContent.replaceChildren();

    detail.sections.forEach(([heading, paragraph]) => {
      const section = document.createElement("section");
      section.className = "dialog-section";
      const title = document.createElement("h3");
      title.textContent = heading;
      const copy = document.createElement("p");
      copy.textContent = paragraph;
      section.append(title, copy);
      dialogContent.append(section);
    });

    const tags = document.createElement("div");
    tags.className = "project-tags dialog-tags";
    detail.tags.forEach((tag) => {
      const item = document.createElement("span");
      item.textContent = tag;
      tags.append(item);
    });
    dialogContent.append(tags);
    projectDialog.showModal();
  });
});

document.querySelectorAll(".dialog-close").forEach((button) => {
  button.addEventListener("click", closeProjectDialog);
});

projectDialog?.addEventListener("click", (event) => {
  if (event.target === projectDialog) closeProjectDialog();
});
