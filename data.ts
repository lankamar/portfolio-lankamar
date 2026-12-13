export const site = {
  firstName: "Marcelo",
  lastName: "Lancry Kamycki",
  fullName: "Marcelo Omar Lancry Kamycki",
  affiliation: "Hospital de Clínicas José de San Martín (UBA) · CITEP-UBA",
  location: "Ciudad Evita, Buenos Aires, Argentina",
  email: "lankamar@gmail.com",
  orcid: "0009-0008-8196-6291",
  started: 1990,
  years: 35,
  credentials: 318,
  license: "73.519",
  links: {
    email: "mailto:lankamar@gmail.com",
    github: "https://github.com/lankamar",
    linkedin: "https://www.linkedin.com/in/lankamar",
    youtube: "https://www.youtube.com/channel/UCCAwJvdIwLrrf7Fx2QCl4yA",
    orcid: "https://orcid.org/0009-0008-8196-6291",
    spotify: "https://open.spotify.com/user/lankamar",
    tiktok: "https://www.tiktok.com/@marceloomarlancrykamycki",
    instagram: "https://www.instagram.com/lankamar/",
    instagramReel: "https://www.instagram.com/reel/DUd44NdCSiu/",
    linkedinArticles: "https://www.linkedin.com/in/lankamar/recent-activity/articles/",
  },
};

export type NewsItem = { date: string; text: string; href?: string };

export const news: NewsItem[] = [
  {
    date: "2026",
    text: "Pre-print sobre alineamiento pragmático de modelos de lenguaje publicado en Zenodo (DOI 10.5281/zenodo.24268720).",
    href: "https://doi.org/10.5281/zenodo.24268720",
  },
  {
    date: "2026",
    text: "Diplomatura en Inteligencia Artificial y Prácticas de Enseñanza (CITEP-UBA): certificado oficial emitido, 120 horas, Registro N.º 43, Libro 1.",
    href: "/credenciales/diplomatura-ia-citep-2026/",
  },
  {
    date: "2026",
    text: "Certificación del curso VibeCoding en la enseñanza (CITEP-UBA), con registro público.",
    href: "/credenciales/vibecoding-citep-2026/",
  },
  {
    date: "2026",
    text: "Nueva versión del portfolio, con verificación pública de credenciales.",
  },
  {
    date: "2026",
    text: "Máster Ejecutivo en Inteligencia Artificial (IIA): Trabajo Final de Máster entregado, en espera de calificación.",
  },
  {
    date: "2025",
    text: "Simulador de ECG y simulador de bombas de infusión publicados para práctica de enfermería.",
    href: "https://ecg-simulator2.vercel.app",
  },
];

export type Publication = {
  title: string;
  type: string;
  date: string;
  detail: string;
  href?: string;
};

export const publications: Publication[] = [
  {
    title:
      "Pragmatic Alignment of Large Language Models through Intensity-Weighted Feedback Markers: An Empirical Field Study",
    type: "Pre-print",
    date: "noviembre 2026 (versión 2.0.0; primera versión: marzo 2026)",
    detail: "Zenodo · DOI 10.5281/zenodo.24268720 · CC BY 4.0",
    href: "https://doi.org/10.5281/zenodo.24268720",
  },
  {
    title: "Simulador ECG: Codiseño Agéntico para la Educación en Salud",
    type: "Documento de investigación",
    date: "2025",
    detail: "Instituto de Inteligencia Artificial (IIA).",
  },
  {
    title: "Trabajo Final Integrador — EDET / CITEP-UBA",
    type: "Trabajo final de especialización",
    date: "2026",
    detail: "Rediseño pedagógico con IA en salud.",
  },
];

export type Project = {
  name: string;
  desc: string;
  stack: string[];
  href?: string;
  linkLabel?: string;
  group: string;
  image?: string;
};

export const projects: Project[] = [
  {
    name: "Una Salud — Portfolio Hub",
    desc: "Artefacto pedagógico biforme sobre deforestación, Chagas y leishmaniasis en el Gran Chaco y las Yungas: cinco estaciones interactivas, laboratorio de simulación, fuentes indexadas y tutor socrático. Trabajo en equipo del Atelier CITEP-UBA; la arquitectura tecnopedagógica y el desarrollo web estuvieron a mi cargo.",
    stack: ["React", "Tailwind", "Google AI Studio", "NotebookLM", "Chatbot socrático"],
    href: "https://una-salud.ai.studio/",
    linkLabel: "Ver sitio",
    group: "Salud y educación",
    image: "/capturas/una-salud.png",
  },
  {
    name: "Cardiac ECG Simulator",
    desc: "Motor de simulación electrocardiográfica en Python: 54 arritmias en 12 derivaciones sobre tres capas fisiológicas (tablas morfológicas, modelos paramétricos y ecuaciones de Hodgkin y Huxley), con guía de prebriefing y debriefing según los estándares INACSL. Publicado en Zenodo (DOI 10.5281/zenodo.24326145).",
    stack: ["Python", "NumPy", "Hodgkin-Huxley", "INACSL", "Zenodo"],
    href: "https://lankamar.github.io/cardiac-ecg-simulator/",
    linkLabel: "Ver demo",
    group: "Salud y educación",
    image: "/capturas/cardiac-ecg-simulator.webp",
  },
  {
    name: "ECG Simulator",
    desc: "Simulador de arritmias con doce derivaciones y ECG en tiempo real para formación de enfermería. Demo pública.",
    stack: ["TypeScript", "React", "IA"],
    href: "https://ecg-simulator2.vercel.app",
    linkLabel: "Ver demo",
    group: "Salud y educación",
    image: "/capturas/ecg-simulator.webp",
  },
  {
    name: "SiBIC — Simulador de bombas de infusión",
    desc: "Entrenamiento en el uso de bombas de infusión continua para estudiantes de enfermería.",
    stack: ["Flutter", "Dart"],
    href: "https://github.com/lankamar/simulador-bic",
    linkLabel: "Ver repositorio",
    group: "Salud y educación",
  },
  {
    name: "Generador de Partes Diarios",
    desc: "Automatiza el informe diario de enfermería por turno, con plantillas y consolidación de datos. En uso en el servicio.",
    stack: ["Google Workspace", "Apps Script", "IA generativa"],
    group: "Gestión hospitalaria",
  },
  {
    name: "Shock Room Simulator",
    desc: "Monitor multiparamétrico para entrenamiento en shock room: escenarios de terapia intensiva con signos vitales en tiempo real.",
    stack: ["TypeScript"],
    href: "https://lankamar.github.io/shock-room-simulator/",
    linkLabel: "Ver demo",
    group: "Salud y educación",
    image: "/capturas/shock-room-simulator.webp",
  },
  {
    name: "Lector Alonso",
    desc: "Extensión de Chrome más backend en FastAPI que lee en voz alta la selección, un documento completo o texto capturado por OCR. La voz se sintetiza con edge-tts, sin clave de API.",
    stack: ["Python", "FastAPI", "Chrome MV3", "OCR"],
    href: "https://github.com/lankamar/lector-alonso",
    linkLabel: "Ver repositorio",
    group: "Herramientas",
  },
  {
    name: "Anonimizador clínico",
    desc: "Anonimizador clínico local sin IA: motor de reglas en Python con pruebas y app web que procesa todo en el navegador (Ley 25.326 y Resolución 1480/2011). Prototipo.",
    stack: ["Python", "React"],
    href: "https://lankamar.github.io/anonimizador-clinico/",
    linkLabel: "Ver demo",
    group: "Privacidad y datos",
  },
  {
    name: "Nurse Eval AI",
    desc: "Prototipo de evaluación de desempeño de enfermería guiada por un chatbot, con rúbrica de 25 ítems y PDF verificable.",
    stack: ["Python", "LLM"],
    href: "https://github.com/lankamar/nurse-eval-ai",
    linkLabel: "Ver repositorio",
    group: "Salud y educación",
  },
  {
    name: "Pragmatic LLM Alignment",
    desc: "Framework de agentes y material del pre-print sobre alineamiento pragmático mediante marcadores de retroalimentación.",
    stack: ["Python", "LLM"],
    href: "https://github.com/lankamar/pragmatic-llm-alignment",
    linkLabel: "Ver repositorio",
    group: "Investigación",
  },
  {
    name: "Aprende Google Cloud",
    desc: "Storybook interactivo para aprender Google Cloud desde cero: diez capítulos con narración y datos verificados en la documentación oficial.",
    stack: ["HTML", "Narración"],
    href: "https://lankamar.github.io/aprende-que-es-google-cloud/",
    linkLabel: "Ver demo",
    group: "Educación",
    image: "/capturas/aprende-google-cloud.webp",
  },
  {
    name: "Lankamar Link",
    desc: "Puente entre Telegram y la máquina local: salas persistentes por modelo, consultas a agentes, ejecución de comandos y respuestas en audio con voz neural.",
    stack: ["Python", "Telegram Bot API", "systemd", "Ollama"],
    linkLabel: "Demo a pedido",
    group: "Herramientas",
  },
];

export type Job = {
  role: string;
  place: string;
  from: string;
  to: string;
  bullets: string[];
};

export const experience: Job[] = [
  {
    role: "Jefe de Enfermería — Clínica Médica, 5ª Cátedra de Medicina Interna",
    place: "Hospital de Clínicas José de San Martín, UBA",
    from: "2015",
    to: "actualidad",
    bullets: [
      "Conducción de equipos clínicos y académicos en un hospital universitario de alta complejidad.",
      "Gestión de recursos humanos y materiales; coordinación de estudiantes de enfermería.",
      "Implementación de herramientas digitales propias para partes diarios, turnos y documentación.",
      "Análisis de datos asistido por IA para procesos operativos y cumplimiento normativo.",
    ],
  },
  {
    role: "Supervisor de Área — Dirección de Enfermería",
    place: "Hospital de Clínicas José de San Martín, UBA",
    from: "2005",
    to: "2015",
    bullets: [
      "Coordinación de múltiples servicios de enfermería.",
      "Planificación de turnos, gestión de personal y estandarización de circuitos asistenciales.",
    ],
  },
  {
    role: "Trayectoria asistencial",
    place: "Hospital de Clínicas José de San Martín, UBA",
    from: "1990",
    to: "2005",
    bullets: [
      "Unidad Coronaria y Cuidados Intensivos cardiovasculares (1992-1999).",
      "Encargado de Urgencias / Guardia (2004-2005).",
      "Enfermero volante del Departamento de Enfermería (2000-2003).",
    ],
  },
  {
    role: "Residente de Enfermería General Integral y Comunitaria",
    place: "CESAC N° 15 — Área Programática Hospital Argerich",
    from: "1999",
    to: "2002",
    bullets: ["Formación de posgrado en atención primaria y comunitaria."],
  },
  {
    role: "Enfermero de móvil sanitario",
    place: "Médicos del Mundo",
    from: "2004",
    to: "2005",
    bullets: ["Atención comunitaria en terreno."],
  },
];

export type Study = {
  title: string;
  place: string;
  status: string;
  year: string;
  detail?: string;
  credential?: string;
  credentialLabel?: string;
};

export const education: Study[] = [
  {
    title: "Especialización en Diseño de la Enseñanza con Tecnologías (EDET)",
    place: "CITEP — Secretaría de Asuntos Académicos, UBA",
    status: "concluida · esperando certificación",
    year: "2026",
    detail:
      "Siete seminarios y talleres aprobados (7 de 7), 384 horas, promedio 9,43. Solo resta la emisión del certificado por trámite administrativo de la UBA.",
    credential: "/credenciales/edet-uba-2026/",
    credentialLabel: "Ver constancia de materias aprobadas",
  },
  {
    title: "Diplomatura en Inteligencia Artificial y Prácticas de Enseñanza",
    place: "CITEP, UBA",
    status: "acreditada",
    year: "2026",
    detail:
      "Certificado emitido el 5 de octubre de 2026 · 120 horas · Reg. N.º 43, Libro 1 · Expediente EX-2025-06104597- -UBA-DME#REC.",
    credential: "/credenciales/diplomatura-ia-citep-2026/",
    credentialLabel: "Ver ficha de verificación",
  },
  {
    title:
      "VibeCoding en la enseñanza. Artesanías didácticas en escenarios algoritmizados",
    place: "CITEP-UBA · Programa de Formación Docente",
    status: "acreditado",
    year: "2026",
    detail:
      "40 horas · Resolución REREC-2026-290-E-UBA-REC · Registro N° 594, Libro 1.",
    credential: "/credenciales/vibecoding-citep-2026/",
    credentialLabel: "Ver certificación",
  },
  {
    title: "Máster Ejecutivo en Inteligencia Artificial",
    place: "Instituto de Inteligencia Artificial (IIA), España",
    status: "en espera de calificación del TFM",
    year: "2025-2026",
    detail: "Trabajo Final de Máster entregado; solo resta la calificación.",
  },
  {
    title: "Licenciatura en Enfermería",
    place: "Universidad Nacional de Lanús (UNLa)",
    status: "graduado",
    year: "2013",
  },
  {
    title: "Especialista en Enfermería General Integral y Comunitaria",
    place: "Residencia — CESAC N° 15 / Hospital Argerich",
    status: "graduado",
    year: "2002",
  },
  {
    title: "Enfermería Profesional",
    place: "Escuela de Enfermería HIGA Pedro Fiorito, Avellaneda",
    status: "graduado",
    year: "1995",
  },
];

export const skills = {
  "Desarrollo": [
    "Python y FastAPI",
    "TypeScript y React",
    "Chrome Extensions (MV3)",
    "Git y GitHub",
    "Docker básico",
  ],
  "IA aplicada": [
    "Gemini API",
    "Prompt engineering",
    "RAG y recuperación documental",
    "Orquestación de agentes",
  ],
  "Datos y gestión": [
    "Google Workspace y Apps Script",
    "Excel avanzado",
    "Power BI (básico)",
    "SQL básico",
  ],
  "Salud y docencia": [
    "Conducción de equipos",
    "Mejora de procesos",
    "Simulación clínica",
    "Diseño de materiales",
  ],
};

export const teaching = [
  {
    title: "Coordinación de estudiantes de enfermería",
    place: "Hospital de Clínicas José de San Martín (UBA)",
    text: "Coordinación de estudiantes de grado en la 5ª Cátedra de Medicina Interna: organización de prácticas, acompañamiento en el servicio y evaluación de desempeño.",
  },
  {
    title: "Simulación clínica",
    place: "Herramientas propias",
    text: "Diseño y uso de simuladores para práctica asincrónica: ECG de doce derivaciones, bombas de infusión continua y escenarios de shock room.",
  },
  {
    title: "Formación continua",
    place: "318 credenciales",
    text: "Más de 300 certificaciones en salud, gestión y tecnología. La Especialización en Diseño de la Enseñanza con Tecnologías (EDET, CITEP-UBA) está concluida y aprobada; solo resta la emisión del certificado por trámite administrativo.",
  },
];

export type FeaturedRepo = {
  name: string;
  desc: string;
  language: string | null;
  url: string;
  demo?: string;
};

export const featuredRepos: FeaturedRepo[] = [
  {
    name: "cardiac-ecg-simulator",
    desc: "Motor Python de 54 arritmias en 12 derivaciones con tres capas fisiológicas y marco INACSL de simulación clínica. DOI en Zenodo.",
    language: "Python",
    url: "https://github.com/lankamar/cardiac-ecg-simulator",
    demo: "https://lankamar.github.io/cardiac-ecg-simulator/",
  },
  {
    name: "shock-room-simulator",
    desc: "Monitor multiparamétrico para entrenar reconocimiento de ritmos y respuesta en shock room, sin depender de un equipo físico.",
    language: "TypeScript",
    url: "https://github.com/lankamar/shock-room-simulator",
    demo: "https://lankamar.github.io/shock-room-simulator/",
  },
  {
    name: "ecg-simulator",
    desc: "Simulador de arritmias con 12 derivaciones y ECG en tiempo real para formación de enfermería.",
    language: "TypeScript",
    url: "https://github.com/lankamar/ecg-simulator",
    demo: "https://ecg-simulator2.vercel.app",
  },
  {
    name: "simulador-bic",
    desc: "Simulador de bombas de infusión para enfermería: base de 7 bombas y 101 alarmas, dashboard en Streamlit y app Flutter en desarrollo.",
    language: "Dart",
    url: "https://github.com/lankamar/simulador-bic",
  },
  {
    name: "qr-hospitalario",
    desc: "Extensión de Chrome que genera QR personalizados con logo e historial local, sin conexión, para servicios de salud.",
    language: "JavaScript",
    url: "https://github.com/lankamar/qr-hospitalario",
  },
  {
    name: "anonimizador-clinico",
    desc: "Anonimizador clínico local sin IA: motor de reglas en Python con pruebas y app web que procesa en el navegador.",
    language: "Python",
    url: "https://github.com/lankamar/anonimizador-clinico",
  },
  {
    name: "nurse-eval-ai",
    desc: "Prototipo de evaluación de desempeño de enfermería guiada por un chatbot, con rúbrica de 25 ítems, puntaje automático y PDF verificable.",
    language: "Python",
    url: "https://github.com/lankamar/nurse-eval-ai",
  },
  {
    name: "lector-alonso",
    desc: "Extensión de Chrome y backend TTS propio: lee selecciones, documentos y OCR en español con edge-tts, sin clave de API.",
    language: "Python",
    url: "https://github.com/lankamar/lector-alonso",
  },
  {
    name: "aprende-que-es-google-cloud",
    desc: "Storybook interactivo para aprender Google Cloud desde cero: portada, 10 capítulos y cierre, con narración.",
    language: "HTML",
    url: "https://github.com/lankamar/aprende-que-es-google-cloud",
    demo: "https://lankamar.github.io/aprende-que-es-google-cloud/",
  },
  {
    name: "CodeMindRAG",
    desc: "RAG sobre repositorios con Ollama y ChromaDB: permite consultar el código propio en lenguaje natural.",
    language: "Python",
    url: "https://github.com/lankamar/CodeMindRAG",
  },
];
