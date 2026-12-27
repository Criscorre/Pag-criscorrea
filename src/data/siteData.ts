export type ProjectCategory =
  | 'Ecommerce'
  | 'Automatizaciones'
  | 'Dashboards y análisis'
  | 'Inteligencia artificial'
  | 'Personales y colaborativos';

export type ProjectVisualType =
  | 'storefront'
  | 'dashboard'
  | 'automation'
  | 'assistant'
  | 'webapp'
  | 'marketplace';

export type ContentTopic =
  | 'Ecommerce'
  | 'Transformación digital'
  | 'Operaciones'
  | 'Inteligencia artificial'
  | 'Automatización'
  | 'Desarrollo profesional';

export interface ProjectMetrics {
  investment: string;
  sales: string;
  roas: string;
  period?: string;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  visualType: ProjectVisualType;
  clientType: string;
  name: string;
  problem: string;
  solution: string;
  tools: string[];
  result: string;
  highlights: string[];
  metrics?: ProjectMetrics;
}

export interface ContentPost {
  id: string;
  platform: 'LinkedIn' | 'Instagram';
  topic: ContentTopic;
  title: string;
  excerpt: string;
  url: string;
  formatLabel: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  period: string;
  roleLabel: string;
  description: string;
  current?: boolean;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
  topics: string[];
}

export interface MethodologyStage {
  number: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: 'Cris Correa',
  positioning:
    'Ecommerce · Desarrollo Comercial Digital · Operaciones · Datos · Tecnología',
  centralConcept:
    'Entender el negocio. Detectar oportunidades. Transformar procesos.',
  valueProposition:
    'Ayudo a profesionales, emprendedores y empresas a mejorar sus procesos, desarrollar sus canales digitales y aprovechar la tecnología para crecer.',
  yearRange: '2026 — 2027',
  locationLabel: 'Argentina',
  contact: {
    email: 'Cristianlocu1995@gmail.com',
    whatsappNumber: '5491156913265',
    whatsappDisplay: '+54 9 11 5691-3265',
    whatsappPrefill:
      'Hola Cris, vi tu web y me gustaría conversar sobre un proyecto o mejora de procesos.',
    instagramUrl: 'https://www.instagram.com/criscorrea.ok/',
    instagramHandle: '@criscorrea.ok',
    linkedinUrl: 'https://www.linkedin.com/in/cristian-correa-48520a184',
    linkedinHandle: 'linkedin.com/in/cristian-correa-48520a184',
    formEndpoint: 'https://formspree.io/f/xvkrkpeq',
  },
};

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio', id: 'inicio' },
  { label: 'Sobre mí', href: '#sobre-mi', id: 'sobre-mi' },
  { label: 'Experiencia', href: '#experiencia', id: 'experiencia' },
  { label: 'Áreas de trabajo', href: '#areas-de-trabajo', id: 'areas-de-trabajo' },
  { label: 'Proyectos', href: '#proyectos', id: 'proyectos' },
  { label: 'Contacto', href: '#contacto', id: 'contacto' },
];

export const HERO_CONTENT = {
  eyebrow: 'Consultoría Ecommerce · Tiendanube · Páginas Web · Datos',
  title: 'Transformo procesos. Desarrollo oportunidades.',
  subtitle:
    'Consultoría en comercio electrónico y ecommerce, armado de páginas web y tiendas online en Tiendanube, operaciones y datos aplicados al crecimiento real de tu negocio.',
  primaryCta: 'Hablemos de tu proyecto',
  secondaryCta: 'Conocé mi experiencia',
};

export const ABOUT_CONTENT = {
  eyebrow: 'Sobre mí',
  title: 'Detrás de cada proceso, hay una oportunidad de mejora.',
  paragraphs: [
    'Soy Cris Correa, profesional de Comercio Electrónico, con experiencia en retail, ecommerce y desarrollo comercial digital.',
    'A lo largo de mi recorrido profesional trabajé en entornos de operación y comercio digital, conectando necesidades comerciales, procesos, tecnología y análisis de información.',
    'Me interesa entender cómo funcionan los negocios, identificar oportunidades y encontrar soluciones que permitan trabajar mejor.',
    'Actualmente enfoco mi desarrollo profesional en ecommerce, operaciones digitales, inteligencia artificial, automatización y análisis de datos.',
  ],
  highlights: [
    { label: 'Enfoque', value: 'Negocio, Procesos y Tecnología' },
    { label: 'Ámbito', value: 'Retail y Comercio Digital' },
    { label: 'Ejes actuales', value: 'Ecommerce, Datos y Automatización' },
  ],
};

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'cencosud',
    company: 'Cencosud Argentina',
    period: '2020 – Actualidad',
    roleLabel: 'Referente comercial · Desarrollo Comercial Digital',
    description:
      'Experiencia en ecommerce y retail. Desarrollo en operaciones digitales, coordinación operativa y desarrollo comercial digital. Actualmente, referente comercial para Desarrollo Comercial Digital.',
    current: true,
  },
  {
    id: 'walmart',
    company: 'Walmart Argentina',
    period: '2018 – 2020',
    roleLabel: 'Comercio Electrónico · Área Mercado Libre',
    description:
      'Experiencia en el área de Mercado Libre, vinculada al comercio electrónico.',
  },
];

export const EDUCATION_ITEMS = [
  {
    title: 'Técnico Universitario en Comercio Electrónico — UNPAZ',
    category: 'Formación Universitaria',
  },
  {
    title: 'Google AI Professional Certificate',
    category: 'Certificación',
  },
  {
    title:
      'Formación en inteligencia artificial, automatización, análisis de datos y soluciones digitales',
    category: 'Formación Continua',
  },
];

export const TOOLS_AND_SKILLS = [
  'Tiendanube (Afiliado)',
  'VTEX',
  'Janis',
  'Power BI',
  'Looker Studio',
  'Excel',
  'MicroStrategy',
  'Power Automate',
  'Inteligencia artificial',
  'Analítica digital',
];

export const WORK_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Consultoría Ecommerce, Páginas Web y Tiendas Online',
    description:
      'Consultoría estratégica de comercio electrónico, desarrollo de páginas web y armado de tiendas online en Tiendanube (afiliado oficial) para mejorar la experiencia de compra y las ventas.',
    topics: [
      'Consultoría de ecommerce y comercio electrónico',
      'Desarrollo de páginas web y sitios comerciales',
      'Armado y optimización de tiendas en Tiendanube',
      'Catalogación, experiencia de usuario y diseño responsive',
      'Canales digitales, conversión y desarrollo comercial',
    ],
  },
  {
    number: '02',
    title: 'Operaciones y Procesos',
    description:
      'Análisis y mejora de procesos para lograr operaciones más organizadas, eficientes y sostenibles.',
    topics: [
      'Diagnóstico operativo',
      'Optimización de procesos',
      'Procedimientos',
      'Organización de tareas',
      'Experiencia del cliente',
    ],
  },
  {
    number: '03',
    title: 'Inteligencia Artificial y Automatización',
    description:
      'Aplicación de nuevas tecnologías para simplificar tareas, automatizar procesos y desarrollar nuevas soluciones.',
    topics: [
      'Inteligencia artificial aplicada',
      'Automatización de tareas',
      'Flujos de trabajo',
      'Herramientas digitales',
      'Soluciones personalizadas',
    ],
  },
  {
    number: '04',
    title: 'Datos y Toma de Decisiones',
    description:
      'Transformación de información en conocimiento útil para entender el negocio y detectar oportunidades.',
    topics: [
      'Indicadores comerciales',
      'Dashboards',
      'Análisis de información',
      'Seguimiento de resultados',
      'Inteligencia de negocios',
    ],
  },
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    number: '01',
    title: 'Diagnóstico',
    description:
      'Entendemos el negocio, escuchamos necesidades e identificamos oportunidades de mejora.',
  },
  {
    number: '02',
    title: 'Estrategia',
    description:
      'Definimos objetivos, prioridades y soluciones adecuadas.',
  },
  {
    number: '03',
    title: 'Implementación',
    description:
      'Llevamos las ideas a la práctica utilizando procesos, herramientas y tecnología.',
  },
  {
    number: '04',
    title: 'Medición y Mejora',
    description:
      'Analizamos resultados, detectamos nuevas oportunidades y optimizamos continuamente.',
  },
];

export const PROJECT_CATEGORIES: Array<'Todos' | ProjectCategory> = [
  'Todos',
  'Ecommerce',
  'Automatizaciones',
  'Dashboards y análisis',
  'Inteligencia artificial',
  'Personales y colaborativos',
];

export const PROJECTS_PORTFOLIO: ProjectItem[] = [
  {
    id: 'case-ecommerce-tiendanube',
    category: 'Ecommerce',
    visualType: 'storefront',
    clientType: 'Marca Retail · Tiendanube (Afiliado)',
    name: 'Desarrollo de tienda online en Tiendanube y estrategia comercial',
    problem:
      'El negocio vendía únicamente por redes sociales y mensajes directos, con un catálogo desordenado, pauta sin atribución clara y fricción en la compra móvil.',
    solution:
      'Se implementó la tienda completa en Tiendanube con diseño responsive, estructura clara de categorías, catálogo optimizado, medios de pago/envío y seguimiento de campañas.',
    tools: ['Tiendanube', 'Analítica digital', 'Excel'],
    result:
      'Canal online operativo las 24 hs con atribución directa de campañas, mejor conversión móvil y crecimiento sostenido de ventas mensuales.',
    metrics: {
      investment: '$ 400.000',
      sales: '$ 1.680.000',
      roas: '4.2x',
      period: 'Campaña mensual',
    },
    highlights: [
      'Configuración integral de Tiendanube con acompañamiento como afiliado oficial',
      'Arquitectura de catálogo y filtros pensada para navegación en celular',
      'Consultoría de ecommerce y medición de retorno sobre pauta digital',
    ],
  },
  {
    id: 'case-dashboard-powerbi',
    category: 'Dashboards y análisis',
    visualType: 'dashboard',
    clientType: 'Dirección Comercial · PyME',
    name: 'Tablero ejecutivo de inversión, ventas, margen y stock',
    problem:
      'El equipo comercial demoraba más de 6 horas semanales consolidando planillas de inversión publicitaria, facturación y stock sin visibilidad real de rentabilidad.',
    solution:
      'Se modelaron las fuentes comerciales, de pauta y de stock en Power BI con actualización automática, alertas visuales de quiebre y lectura diaria de ROAS por categoría.',
    tools: ['Power BI', 'MicroStrategy', 'Excel'],
    result:
      'Reducción del 80% en tiempo de armado de reportes y reasignación de pauta hacia las líneas de producto con mayor retorno.',
    metrics: {
      investment: '$ 950.000',
      sales: '$ 4.845.000',
      roas: '5.1x',
      period: 'Operación mensual',
    },
    highlights: [
      'Vista diaria por canal, campaña, sucursal y familia de producto',
      'Semáforo automático de cobertura de stock, margen neto y ROAS',
      'Adopción directa en reuniones semanales de seguimiento comercial',
    ],
  },
  {
    id: 'case-automatizacion-pedidos',
    category: 'Automatizaciones',
    visualType: 'automation',
    clientType: 'Operaciones · Omnicanalidad',
    name: 'Automatización de alertas de pedidos demorados y cierre diario',
    problem:
      'Los desvíos en preparación y despacho se detectaban tarde al final del día, impactando la experiencia de entrega y la carga del equipo de soporte.',
    solution:
      'Se implementó un flujo automático que monitorea estados de pedidos, notifica desvíos por umbral horario y genera el resumen operativo al cierre.',
    tools: ['Power Automate', 'Janis', 'Excel'],
    result:
      'Respuesta operativa anticipada ante pedidos trabados y eliminación de controles manuales repetitivos.',
    highlights: [
      'Monitoreo automático por ventanas horarias de despacho',
      'Envío programado de alertas con responsable asignado',
      'Registro histórico de incidencias para mejora continua',
    ],
  },
  {
    id: 'case-marketplace-looker',
    category: 'Dashboards y análisis',
    visualType: 'marketplace',
    clientType: 'Canal Marketplace · Marca Propia',
    name: 'Panel unificado de inversión, ventas y ROAS en canales digitales',
    problem:
      'Faltaba claridad para comparar inversión en anuncios, rentabilidad neta, costos logísticos y retorno entre tienda propia y publicaciones en Mercado Libre.',
    solution:
      'Se integraron métricas de inversión, publicaciones, reputación, tiempos de despacho y comisiones en un tablero interactivo en Looker Studio.',
    tools: ['Looker Studio', 'Analítica digital', 'Excel'],
    result:
      'Visibilidad real del ROAS y del margen neto por canal, optimizando el presupuesto hacia publicaciones de mayor rentabilidad.',
    metrics: {
      investment: '$ 650.000',
      sales: '$ 2.990.000',
      roas: '4.6x',
      period: 'Mix multicanal',
    },
    highlights: [
      'Comparativa en tiempo real de inversión, ventas y ROAS por canal',
      'Seguimiento de preguntas sin responder y tiempos de despacho',
      'Ranking de publicaciones por margen neto y rotación',
    ],
  },
  {
    id: 'case-ia-postventa',
    category: 'Inteligencia artificial',
    visualType: 'assistant',
    clientType: 'Atención & Postventa Digital',
    name: 'Asistente de clasificación de consultas y respuestas operativas',
    problem:
      'El alto volumen de consultas repetitivas sobre estado de envío, cambios y facturación saturaba el canal de atención en fechas comerciales.',
    solution:
      'Se diseñó un flujo asistido que clasifica el motivo del contacto, extrae el número de pedido y sugiere respuestas validadas según políticas vigentes.',
    tools: ['Inteligencia artificial', 'Power Automate', 'Janis'],
    result:
      'Reducción sensible en el tiempo de primera respuesta manteniendo supervisión humana en casos complejos.',
    highlights: [
      'Categorización automática por tipo de incidencia',
      'Borradores claros conectados al estado real del pedido',
      'Base de conocimiento centralizada para el equipo',
    ],
  },
  {
    id: 'case-webapp-emprendedores',
    category: 'Personales y colaborativos',
    visualType: 'webapp',
    clientType: 'Proyecto Web · Emprendedores',
    name: 'Plataforma web de seguimiento de presupuestos y pedidos a medida',
    problem:
      'Un estudio comercial gestionaba presupuestos, señas y fechas de entrega por mensajes sueltos, perdiendo trazabilidad con clientes.',
    solution:
      'Se desarrolló una aplicación web liviana con panel de estados, catálogo configurable, alertas de seguimiento y enlace directo a WhatsApp.',
    tools: ['Desarrollo web', 'React', 'Automatización'],
    result:
      'Orden integral del proceso comercial desde la consulta inicial hasta la entrega final.',
    highlights: [
      'Interfaz rápida pensada para celular y escritorio',
      'Vista clara de estados para el cliente y el equipo',
      'Integración directa con WhatsApp para seguimiento ágil',
    ],
  },
];

export const CONTENT_TOPICS: Array<'Todos' | ContentTopic> = [
  'Todos',
  'Ecommerce',
  'Transformación digital',
  'Operaciones',
  'Inteligencia artificial',
  'Automatización',
  'Desarrollo profesional',
];

export const KNOWLEDGE_POSTS: ContentPost[] = [
  {
    id: 'post-ecommerce',
    platform: 'LinkedIn',
    topic: 'Ecommerce',
    title: 'Comercio electrónico más allá del catálogo: operación, datos y experiencia',
    excerpt:
      'Por qué vender online no depende solo del diseño de la tienda, sino de cómo se conectan el stock, los precios y la entrega.',
    url: 'https://www.linkedin.com/in/cristian-correa-48520a184',
    formatLabel: 'Artículo en LinkedIn',
  },
  {
    id: 'post-operaciones',
    platform: 'LinkedIn',
    topic: 'Operaciones',
    title: 'Ordenar los procesos antes de sumar herramientas nuevas',
    excerpt:
      'Cómo un buen diagnóstico operativo evita digitalizar el desorden y permite que la tecnología genere mejoras reales.',
    url: 'https://www.linkedin.com/in/cristian-correa-48520a184',
    formatLabel: 'Publicación en LinkedIn',
  },
  {
    id: 'post-ia',
    platform: 'Instagram',
    topic: 'Inteligencia artificial',
    title: 'Usos concretos de nuevas tecnologías en el día a día del negocio',
    excerpt:
      'Casos simples para ahorrar tiempo operativo, clasificar información y mejorar la toma de decisiones sin exageraciones.',
    url: 'https://www.instagram.com/criscorrea.ok/',
    formatLabel: 'Carrusel en Instagram',
  },
  {
    id: 'post-automatizacion',
    platform: 'LinkedIn',
    topic: 'Automatización',
    title: 'Detectar tareas repetitivas para liberar tiempo de análisis y criterio',
    excerpt:
      'Cómo identificar reportes manuales y circuitos de control que pueden resolverse con flujos automáticos simples.',
    url: 'https://www.linkedin.com/in/cristian-correa-48520a184',
    formatLabel: 'Nota en LinkedIn',
  },
  {
    id: 'post-transformacion',
    platform: 'Instagram',
    topic: 'Transformación digital',
    title: 'Conectar negocio, procesos y tecnología en operaciones reales',
    excerpt:
      'Claves prácticas para implementar mejoras digitales que los equipos puedan adoptar y sostener en el tiempo.',
    url: 'https://www.instagram.com/criscorrea.ok/',
    formatLabel: 'Post en Instagram',
  },
  {
    id: 'post-desarrollo',
    platform: 'LinkedIn',
    topic: 'Desarrollo profesional',
    title: 'Construir un perfil híbrido entre negocio, operación y tecnología',
    excerpt:
      'Aprendizajes de combinar experiencia comercial en retail con herramientas de datos, automatización y desarrollo.',
    url: 'https://www.linkedin.com/in/cristian-correa-48520a184',
    formatLabel: 'Reflexión en LinkedIn',
  },
];
