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
export const alias = "La bitácora de Juan";

const es = {
  meta: {
    title: "La bitácora de Juan | Juan de Dios Ticona Coaguila",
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
    tagline: "Ciencia, investigación y trayectoria",
    ctaResearch: "Ver investigación",
    ctaAbout: "Conocer más",
    interestsTitle: "Intereses de investigación",
    researchNote: "Experiencias de formación científica y proyectos propios en etapa de propuesta o desarrollo.",
    filterLabel: "Filtrar proyectos por estado",
    filterAll: "Todos",
    shown: (n: number) => `${n} proyecto(s) mostrados`,
    participationTitle: "Participación",
    contactIntro: "Enlaces profesionales y académicos.",
    newTab: "(se abre en una pestaña nueva)",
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
    { id: "contacto", label: "Contacto" },
  ],
  secciones: {
    sobreMi: { kicker: "Perfil", title: "Sobre mí" },
    investigacion: { kicker: "Líneas y propuestas", title: "Investigación" },
    trayectoria: { kicker: "Formación", title: "Trayectoria" },
    publicaciones: { kicker: "Producción científica", title: "Publicaciones" },
    contacto: { kicker: "Enlaces", title: "Contacto" },
  },
  estados: { propuesta: "Propuesta", desarrollo: "En desarrollo", interes: "Interés de investigación" } as Record<EstadoId, string>,
  sobreMi: {
    parrafos: [
      "Mi nombre es Juan de Dios Ticona Coaguila. Nací el 12 de marzo de 2008 en Mollendo, Arequipa, y crecí en el Valle de Tambo, un lugar que forma parte de mi identidad y de mi manera de observar el mundo.",
      "Actualmente estudio Ingeniería Agroindustrial en la Universidad Nacional de Moquegua. Me considero una persona curiosa, con un profundo interés por comprender el porqué de las cosas. Más que memorizar conocimientos, disfruto cuestionarlos, relacionarlos y descubrir sus posibles aplicaciones.",
      "Tengo una especial fascinación por los microorganismos, la naturaleza, los procesos biológicos y la experimentación científica. Aspiro a convertirme en docente investigador y contribuir al desarrollo de la ciencia desde la ingeniería.",
      "Integro el semillero de investigación Andean Golden Seeds, en la línea de ciencia sensorial y del consumidor para el desarrollo de nuevos alimentos, donde aprendo a plantear problemas, revisar literatura y diseñar propuestas con rigor.",
      "Sin embargo, mi vida no gira exclusivamente alrededor de la universidad. También disfruto de la literatura, la escritura, el dibujo y las plantas. Me gusta pescar y disfrutar de aquellos pequeños momentos de tranquilidad que encuentro en la naturaleza.",
      "Me gusta explorar nuevas ideas, conocer otros lugares y participar en iniciativas que me permitan crecer tanto profesional como personalmente.",
      "Esta bitácora nace del deseo de conservar un registro de mi existencia: de aquello que aprendo, de los lugares que descubro, de mis errores, de mis logros y de la persona en la que poco a poco me estoy convirtiendo.",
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
    title: "La bitácora de Juan | Juan de Dios Ticona Coaguila",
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
    tagline: "Science, research and academic journey",
    ctaResearch: "View research",
    ctaAbout: "Learn more",
    interestsTitle: "Research interests",
    researchNote: "Scientific training experiences and personal projects at the proposal or development stage.",
    filterLabel: "Filter projects by status",
    filterAll: "All",
    shown: (n: number) => `${n} project(s) shown`,
    participationTitle: "Involvement",
    contactIntro: "Professional and academic links.",
    newTab: "(opens in a new tab)",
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
    { id: "contacto", label: "Contact" },
  ],
  secciones: {
    sobreMi: { kicker: "Profile", title: "About me" },
    investigacion: { kicker: "Lines and proposals", title: "Research" },
    trayectoria: { kicker: "Training", title: "Academic path" },
    publicaciones: { kicker: "Scientific output", title: "Publications" },
    contacto: { kicker: "Links", title: "Contact" },
  },
  estados: { propuesta: "Proposal", desarrollo: "In development", interes: "Research interest" },
  sobreMi: {
    parrafos: [
      "My name is Juan de Dios Ticona Coaguila. I was born on March 12, 2008, in Mollendo, Arequipa, and grew up in the Tambo Valley, a place that shapes my identity and the way I see the world.",
      "I currently study Agroindustrial Engineering at Universidad Nacional de Moquegua. I consider myself a curious person, deeply interested in understanding why things happen. Rather than simply memorizing knowledge, I enjoy questioning it, making connections and exploring its possible applications.",
      "I am particularly fascinated by microorganisms, nature, biological processes and scientific experimentation. I aspire to become a research professor and contribute to the advancement of science through engineering.",
      "I am a member of the Andean Golden Seeds research group, in its sensory and consumer science research line for the development of new foods, where I am learning to frame problems, review the literature and design rigorous proposals.",
      "However, my life is not exclusively about university. I also enjoy literature, writing, drawing and plants. I like fishing and enjoying the quiet moments I find in nature.",
      "I enjoy exploring new ideas, discovering new places and taking part in initiatives that help me grow both professionally and personally.",
      "This journal grew out of a desire to keep a record of my existence: what I learn, the places I discover, my mistakes, my achievements and the person I am gradually becoming.",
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
  contacto: {
    email: "Email",
    linkedin: "LinkedIn",
    cti: "CTI Vitae (CONCYTEC)",
    ctiAction: "View profile",
    orcid: "ORCID",
  },
};

export const content: Record<Lang, Content> = { es, en };