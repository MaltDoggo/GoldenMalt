// Contenido editable del portafolio (ES/EN). Cambia aquí textos, proyectos y enlaces.
// Ambos idiomas deben tener la misma forma; TypeScript lo verifica.

export type Lang = "es" | "en";
export type EstadoId = "propuesta" | "desarrollo" | "interes";

// Enlaces profesionales (iguales en ambos idiomas).
export const enlaces = {
  email: "Juanticonacoaguila@gmail.com",
  linkedin: "https://www.linkedin.com/in/juan-de-dios-ticona-coaguila-2a7537367",
  ctiVitae: "https://share.google/WiBl6uZiprYZfHR8E",
  orcidId: "0009-0006-7224-6749",
  orcid: "https://orcid.org/0009-0006-7224-6749",
};

export const nombre = "Juan de Dios Ticona Coaguila";
export const alias = "GoldenMalt";

const es = {
  meta: {
    title: "Juan de Dios Ticona Coaguila | Ciencia y bioprocesos",
    description:
      "Juan de Dios Ticona Coaguila: estudiante de Ingeniería Agroindustrial (Universidad Nacional de Moquegua) e investigador en formación en biotecnología y bioprocesos.",
  },
  ui: {
    skip: "Saltar al contenido",
    navMain: "Principal",
    navMobile: "Menú móvil",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    toDark: "Activar modo oscuro",
    toLight: "Activar modo claro",
    langLabel: "Idioma",
    tagline: "Ciencia y bioprocesos",
    ctaResearch: "Ver investigación",
    ctaAbout: "Conocer más",
    mascotCaption: "Malt, mi personaje",
    mascotLink: "Comunidad furry →",
    mascotAlt: "Ilustración de Malt, golden retriever con bata de laboratorio y cuaderno",
    interestsTitle: "Intereses de investigación",
    researchNote: "Experiencias de formación científica y proyectos propios en etapa de propuesta o desarrollo.",
    filterLabel: "Filtrar proyectos por estado",
    filterAll: "Todos",
    shown: (n: number) => `${n} proyecto(s) mostrados`,
    participationTitle: "Participación",
    contactIntro: "Enlaces profesionales y académicos.",
    newTab: "(se abre en una pestaña nueva)",
    footerArt: "Malt es un personaje original ilustrado; no es una fotografía.",
    signature: "Firma personal",
  },
  persona: {
    subtitulo: "Ingeniería agroindustrial · Biotecnología · Bioprocesos",
    rol: "Estudiante de Ingeniería Agroindustrial · Investigador en formación",
    lema: "La curiosidad es el inicio de toda transformación",
    contexto: "Universidad Nacional de Moquegua · Cuarto semestre · 2026-II",
  },
  nav: [
    { id: "inicio", label: "Inicio" },
    { id: "sobre-mi", label: "Sobre mí" },
    { id: "investigacion", label: "Investigación" },
    { id: "trayectoria", label: "Trayectoria" },
    { id: "publicaciones", label: "Publicaciones" },
    { id: "comunidad", label: "Comunidad furry" },
    { id: "contacto", label: "Contacto" },
  ],
  secciones: {
    sobreMi: { kicker: "Perfil", title: "Sobre mí" },
    investigacion: { kicker: "Líneas y propuestas", title: "Investigación" },
    trayectoria: { kicker: "Formación", title: "Trayectoria" },
    publicaciones: { kicker: "Producción científica", title: "Publicaciones" },
    comunidad: { kicker: "Creatividad", title: "Comunidad furry" },
    contacto: { kicker: "Enlaces", title: "Contacto" },
  },
  estados: { propuesta: "Propuesta", desarrollo: "En desarrollo", interes: "Interés de investigación" } as Record<EstadoId, string>,
  sobreMi: {
    parrafos: [
      "Soy estudiante de Ingeniería Agroindustrial en la Universidad Nacional de Moquegua y curso el cuarto semestre (2026-II). Me estoy formando como investigador con una pregunta de fondo: cómo transformar materias primas y residuos en productos de valor mediante procesos biológicos.",
      "Integro el semillero de investigación Andean Golden Seeds, en la línea de ciencia sensorial y del consumidor para el desarrollo de nuevos alimentos, donde aprendo a plantear problemas, revisar literatura y diseñar propuestas con rigor.",
    ],
    intereses: [
      { titulo: "Biotecnología microbiana", texto: "Microorganismos como herramientas para producir, conservar y transformar." },
      { titulo: "Fermentación", texto: "Procesos fermentativos aplicados a alimentos y subproductos." },
      { titulo: "Biorreactores", texto: "Diseño y control de sistemas para bioprocesos." },
      { titulo: "Valorización de residuos", texto: "Economía circular a partir de subproductos agroindustriales y pesqueros." },
    ],
  },
  proyectos: [
    {
      id: "legado",
      titulo: "Proyecto Legado",
      resumen: "Propuesta para evaluar la maduración de palta Fuerte mediante bioimpedancia, como método no destructivo de seguimiento poscosecha.",
      estado: "propuesta" as EstadoId,
      area: "Poscosecha",
      etiquetas: ["Palta Fuerte", "Bioimpedancia", "Poscosecha"],
    },
    {
      id: "bioregen",
      titulo: "BIOREGEN",
      resumen: "Iniciativa en desarrollo para valorizar residuos pesqueros mediante fermentación, orientada a obtener subproductos útiles y reducir desperdicio.",
      estado: "desarrollo" as EstadoId,
      area: "Fermentación",
      etiquetas: ["Residuos pesqueros", "Fermentación", "Economía circular"],
    },
    {
      id: "pacay",
      titulo: "Extracción verde de fenólicos de pacay",
      resumen: "Interés de investigación: explorar técnicas de extracción verde de compuestos fenólicos a partir del pacay.",
      estado: "interes" as EstadoId,
      area: "Extracción",
      etiquetas: ["Pacay", "Compuestos fenólicos", "Química verde"],
    },
  ],
  trayectoria: [
    { periodo: "2026-II", titulo: "Cuarto semestre de Ingeniería Agroindustrial", texto: "Universidad Nacional de Moquegua.", estado: "En curso" },
    { periodo: "Actual", titulo: "Semillero Andean Golden Seeds", texto: "Ciencia sensorial y del consumidor para el desarrollo de nuevos alimentos.", estado: "En curso" },
    { periodo: "2027", titulo: "Movilidad estudiantil CRISCOS", texto: "Estancia adjudicada en la Universidad Técnica de Oruro (Bolivia). Prevista, aún no realizada.", estado: "Prevista" },
    { periodo: "Meta", titulo: "Primera publicación científica", texto: "Objetivo de formación: preparar y someter un primer manuscrito.", estado: "Objetivo" },
  ],
  participacion: [
    { titulo: "Liderazgo estudiantil", texto: "Participación en espacios de organización y representación estudiantil." },
    { titulo: "Voluntariado", texto: "Colaboración en actividades voluntarias de la comunidad universitaria y local." },
  ],
  publicaciones: {
    estado: "Aún sin publicaciones registradas",
    notas: [
      "Esta sección se actualizará cuando exista producción revisada por pares.",
      "Las propuestas en curso podrían dar lugar a resúmenes de congreso o artículos en el futuro.",
      "Cada entrada incluirá su referencia completa y DOI verificable.",
    ],
  },
  comunidad: {
    parrafos: [
      "Malt —GoldenMalt— es mi personaje: un golden retriever con bata de laboratorio y cuaderno. Forma parte de mi participación en la comunidad furry, un espacio creativo donde el arte, la identidad y la colaboración conviven.",
      "Para mí, Malt representa tres cosas que también guían mi trabajo científico: creatividad para imaginar soluciones, curiosidad para hacer preguntas y autenticidad para presentarme tal como soy.",
    ],
    valores: ["Creatividad", "Curiosidad", "Autenticidad"],
  },
  contacto: {
    email: "Correo electrónico",
    linkedin: "LinkedIn",
    cti: "CTI Vitae (CONCYTEC)",
    ctiAction: "Ver perfil",
    orcid: "ORCID",
  },
};

export type Content = typeof es;

const en: Content = {
  meta: {
    title: "Juan de Dios Ticona Coaguila | Science and bioprocesses",
    description:
      "Juan de Dios Ticona Coaguila: Agroindustrial Engineering student (Universidad Nacional de Moquegua) and researcher in training in biotechnology and bioprocesses.",
  },
  ui: {
    skip: "Skip to content",
    navMain: "Main",
    navMobile: "Mobile menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    langLabel: "Language",
    tagline: "Science and bioprocesses",
    ctaResearch: "View research",
    ctaAbout: "Learn more",
    mascotCaption: "Malt, my character",
    mascotLink: "Furry community →",
    mascotAlt: "Illustration of Malt, a golden retriever wearing a lab coat and holding a notebook",
    interestsTitle: "Research interests",
    researchNote: "Scientific training experiences and personal projects at the proposal or development stage.",
    filterLabel: "Filter projects by status",
    filterAll: "All",
    shown: (n: number) => `${n} project(s) shown`,
    participationTitle: "Involvement",
    contactIntro: "Professional and academic links.",
    newTab: "(opens in a new tab)",
    footerArt: "Malt is an original illustrated character, not a photograph.",
    signature: "Personal signature",
  },
  persona: {
    subtitulo: "Agroindustrial engineering · Biotechnology · Bioprocesses",
    rol: "Agroindustrial Engineering student · Researcher in training",
    lema: "Curiosity is the beginning of every transformation",
    contexto: "Universidad Nacional de Moquegua · Fourth semester · 2026-II",
  },
  nav: [
    { id: "inicio", label: "Home" },
    { id: "sobre-mi", label: "About" },
    { id: "investigacion", label: "Research" },
    { id: "trayectoria", label: "Path" },
    { id: "publicaciones", label: "Publications" },
    { id: "comunidad", label: "Furry community" },
    { id: "contacto", label: "Contact" },
  ],
  secciones: {
    sobreMi: { kicker: "Profile", title: "About me" },
    investigacion: { kicker: "Lines and proposals", title: "Research" },
    trayectoria: { kicker: "Training", title: "Academic path" },
    publicaciones: { kicker: "Scientific output", title: "Publications" },
    comunidad: { kicker: "Creativity", title: "Furry community" },
    contacto: { kicker: "Links", title: "Contact" },
  },
  estados: { propuesta: "Proposal", desarrollo: "In development", interes: "Research interest" },
  sobreMi: {
    parrafos: [
      "I am an Agroindustrial Engineering student at Universidad Nacional de Moquegua, currently in my fourth semester (2026-II). I am training as a researcher around one core question: how to turn raw materials and waste into valuable products through biological processes.",
      "I am a member of the Andean Golden Seeds research group, in its sensory and consumer science research line for the development of new foods, where I am learning to frame problems, review the literature and design rigorous proposals.",
    ],
    intereses: [
      { titulo: "Microbial biotechnology", texto: "Microorganisms as tools to produce, preserve and transform." },
      { titulo: "Fermentation", texto: "Fermentation processes applied to foods and by-products." },
      { titulo: "Bioreactors", texto: "Design and control of systems for bioprocesses." },
      { titulo: "Waste valorization", texto: "Circular economy from agroindustrial and fishery by-products." },
    ],
  },
  proyectos: [
    {
      id: "legado",
      titulo: "Proyecto Legado",
      resumen: "Proposal to assess the ripening of Fuerte avocados using bioimpedance as a non-destructive postharvest monitoring method.",
      estado: "propuesta",
      area: "Postharvest",
      etiquetas: ["Fuerte avocado", "Bioimpedance", "Postharvest"],
    },
    {
      id: "bioregen",
      titulo: "BIOREGEN",
      resumen: "Initiative in development to valorize fishery waste through fermentation, aiming to obtain useful by-products and reduce waste.",
      estado: "desarrollo",
      area: "Fermentation",
      etiquetas: ["Fishery waste", "Fermentation", "Circular economy"],
    },
    {
      id: "pacay",
      titulo: "Green extraction of phenolics from pacay",
      resumen: "Research interest: exploring green extraction techniques for phenolic compounds from pacay (ice-cream bean).",
      estado: "interes",
      area: "Extraction",
      etiquetas: ["Pacay", "Phenolic compounds", "Green chemistry"],
    },
  ],
  trayectoria: [
    { periodo: "2026-II", titulo: "Fourth semester, Agroindustrial Engineering", texto: "Universidad Nacional de Moquegua.", estado: "Ongoing" },
    { periodo: "Current", titulo: "Andean Golden Seeds research group", texto: "Sensory and consumer science for the development of new foods.", estado: "Ongoing" },
    { periodo: "2027", titulo: "CRISCOS student exchange", texto: "Awarded exchange at Universidad Técnica de Oruro (Bolivia). Planned, not yet completed.", estado: "Planned" },
    { periodo: "Goal", titulo: "First scientific publication", texto: "Training goal: prepare and submit a first manuscript.", estado: "Goal" },
  ],
  participacion: [
    { titulo: "Student leadership", texto: "Involvement in student organization and representation spaces." },
    { titulo: "Volunteering", texto: "Taking part in volunteer activities within the university and local community." },
  ],
  publicaciones: {
    estado: "No publications recorded yet",
    notas: [
      "This section will be updated once peer-reviewed work exists.",
      "Ongoing proposals may lead to conference abstracts or articles in the future.",
      "Each entry will include its full reference and a verifiable DOI.",
    ],
  },
  comunidad: {
    parrafos: [
      "Malt —GoldenMalt— is my character: a golden retriever in a lab coat with a notebook. He is part of how I take part in the furry community, a creative space where art, identity and collaboration come together.",
      "To me, Malt stands for three things that also guide my scientific work: creativity to imagine solutions, curiosity to ask questions and authenticity to present myself as I am.",
    ],
    valores: ["Creativity", "Curiosity", "Authenticity"],
  },
  contacto: {
    email: "Email",
    linkedin: "LinkedIn",
    cti: "CTI Vitae (CONCYTEC)",
    ctiAction: "View profile",
    orcid: "ORCID",
  },
};

export const content: Record<Lang, Content> = { es, en };