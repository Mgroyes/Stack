// Contenido de la página de experiencia.
// Para agregar un trabajo o un proyecto, copia un bloque y cambia los textos.

export const JOBS = [
  {
    company: 'Bridgetech',
    year: '2026',
    logo: 'images/b_tech.png',
    tasks: [
      'Soporte funcional para plataformas institucionales.',
      'Capacitación a usuarios sobre sistemas documentales.',
      'Acompañamiento en procesos de adopción tecnológica.',
      'Comunicación entre usuarios finales y equipos técnicos.',
      'Resolución de incidencias funcionales.',
    ],
  },
  {
    company: 'Ciber Nación',
    year: '2025',
    logo: 'images/cibernación.png',
    tasks: [
      'Diseño de interfaces en Figma.',
      'Interpretación de historias de usuario.',
      'Creación de wireframes y prototipos.',
      'Diseño de flujos de navegación (User Flows).',
      'Colaboración con equipos de desarrollo.',
    ],
  },
  {
    company: 'Triidy',
    year: '2025',
    logo: 'images/triidy.png',
    tasks: [
      'Desarrollo de interfaces frontend.',
      'Implementación de componentes utilizando Angular.',
      'Maquetación responsive.',
      'Validación funcional de nuevas características.',
      'Pruebas de experiencia de usuario.',
      'Colaboración con equipos de producto.',
    ],
  },
  {
    company: 'MCAD',
    year: '2021',
    logo: 'images/mcad2.png',
    tasks: [
      'Optimización de experiencia de usuario.',
      'Implementación de sitios corporativos.',
      'Integración de contenido.',
      'Trabajo con HTML, CSS y JavaScript.',
      'Mantenimiento de plataformas digitales.',
    ],
  },
  {
    company: 'Microcad',
    year: '2020',
    logo: 'images/microcad.png',
    tasks: [
      'Diseño de interfaces web.',
      'Desarrollo y mantenimiento de sitios en WordPress.',
      'Personalización con Divi y Elementor.',
      'Adaptación responsive.',
      'Diseño de landing pages.',
      'Administración de contenido.',
    ],
  },
  {
    company: 'Nediar SAS',
    year: '2019',
    logo: 'images/nediar_logo.png',
    tasks: [
      'Diseño de interfaces digitales.',
      'Creación de wireframes.',
      'Diseño centrado en usuario.',
      'Producción de contenido multimedia.',
      'Colaboración con equipos de comunicación.',
    ],
  },
];

export interface Project {
  id: string;
  name: string;
  summary: string;
  points: string[];
  technologies: string[];
  url?: string; // sitio publicado: muestra el botón "Ver proyecto"
  repo?: string; // repositorio: muestra el botón "Ver código"
}

// Sección "Ver proyectos"
export const PROJECTS: Project[] = [
  {
    id: 'asoagroturi',
    name: 'Asoagroturí',
    summary:
      'Sitio web y escuela virtual para una asociación agropecuaria y turística de productores del campo de Ariguaní, Magdalena.',
    points: [
      'Landing con la asociación, su territorio y el proyecto Fincas que Rinden.',
      'Escuela virtual con 180 lecciones organizadas en 6 meses.',
      '20 calculadoras, juegos, listas de chequeo y preguntas.',
      'Avance guardado en el navegador.',
      'Certificados descargables por lección, por mes y del programa completo.',
      'Diseño adaptable a celular, tablet y computador.',
    ],
    technologies: ['Angular', 'TypeScript', 'HTML', 'CSS', 'Vitest', 'Vercel'],
    url: 'https://asoagroturi-landing-qx9f.vercel.app/',
    repo: 'https://github.com/Mgroyes/asoagroturi-landing',
  },
  {
    id: 'kuota',
    name: 'Kuota Business',
    summary:
      'Propuesta de MVP para una fintech colombiana: landing y prototipo navegable para solicitar crédito empresarial de forma digital.',
    points: [
      'Landing con etapas, requisitos y preguntas frecuentes.',
      'Prototipo con tres roles: representante legal, contadora y asesor.',
      'Recorrido completo de la solicitud, desde los datos de la empresa hasta la oferta.',
      'Seguimiento de documentos, estados y responsables.',
      'Cálculo de la cuota según el plazo.',
      'Diseño responsive con tema claro y oscuro.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'UX/UI', 'Vercel'],
    url: 'https://kuota-business.vercel.app',
    repo: 'https://github.com/Mgroyes/kuota-business',
  },
  {
    id: 'fractal',
    name: 'Fractal Estudio Digital',
    summary:
      'Landing page para un estudio de diseño UX/UI, desarrollo web y soluciones digitales.',
    points: [
      'Desarrollo de SPA.',
      'Secciones de servicios, proyectos, nosotros y proceso.',
      'Formulario de contacto que abre WhatsApp con el mensaje redactado.',
      'Diseño responsive con menú desplegable en móvil.',
      'Optimización SEO.',
      'Implementación y despliegue.',
    ],
    technologies: ['Angular', 'TypeScript', 'CSS', 'Font Awesome', 'Vercel'],
    url: 'https://fractal-estudio-digital-v2.vercel.app/',
    repo: 'https://github.com/Mgroyes/fractal-estudio-digital-v2',
  },
];

// Sección "Proyectos prácticos"
export const PRACTICE_PROJECTS: Project[] = [
  {
    id: 'freelancers',
    name: 'APP Freelancers',
    summary:
      'Aplicación web para la administración de clientes, proyectos y procesos de trabajo para profesionales independientes.',
    points: [
      'Arquitectura Frontend basada en componentes.',
      'Componentes reutilizables.',
      'Gestión de formularios.',
      'Modelado de datos.',
      'Manejo de estados de la interfaz.',
      'Desarrollo de interfaces responsivas.',
      'Organización de flujos de trabajo.',
      'Buenas prácticas de estructura en Angular.',
    ],
    technologies: ['Angular', 'TypeScript', 'MySQL', 'Node.js + Express', 'Tailwind CSS'],
  },
  {
    id: 'geolocation',
    name: 'Geolocalización Front',
    summary:
      'Interfaz web orientada a la visualización y gestión de información mediante geolocalización.',
    points: [
      'Integración de mapas interactivos.',
      'Visualización de marcadores.',
      'Componentes reutilizables.',
      'Diseño responsive.',
      'Gestión de interacción con el mapa.',
    ],
    technologies: ['Angular', 'TypeScript', 'HTML', 'SCSS'],
  },
  {
    id: 'api',
    name: 'Consumo de API Externa',
    summary:
      'Aplicación frontend enfocada en el consumo, procesamiento y visualización de información proveniente de una API externa.',
    points: [
      'Consumo de servicios REST.',
      'Manejo de respuestas HTTP.',
      'Renderizado dinámico de información.',
      'Componentización de la interfaz.',
      'Diseño responsive.',
    ],
    technologies: ['React', 'Next.js', 'JavaScript', 'API REST'],
  },
  {
    id: 'chatbot',
    name: 'Chatbot',
    summary:
      'Aplicación web de chatbot con frontend, backend y persistencia de información.',
    points: [
      'Desarrollo de interfaz chat.',
      'Comunicación frontend/backend.',
      'Manejo de servicios.',
      'Persistencia de datos.',
      'Arquitectura separada por capas.',
    ],
    technologies: ['React', 'Node.js', 'MySQL', 'JavaScript'],
  },
  {
    id: 'landing',
    name: 'Landing Page Corporativa',
    summary:
      'Landing page corporativa enfocada en presencia digital y comunicación de marca.',
    points: [
      'Diseño de interfaz.',
      'Maquetación responsive.',
      'Estructuración de contenido.',
      'Optimización visual.',
      'Implementación frontend.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
  },
];
