export interface ProblemItem {
  number: string;
  title: string;
  detail: string;
  /** Oportunidad de mejora que se abre al resolver el problema. */
  opportunity: string;
}

export interface ValuePillar {
  number: string;
  id: 'diagnostico' | 'eficiencia' | 'inteligencia' | 'transformacion';
  title: string;
  description: string;
}

export interface MethodologyStage {
  number: string;
  title: string;
  description: string;
}

export interface ServiceLine {
  code: string;
  title: string;
  summary: string;
  solves: string;
  includes: string[];
  outcome: string;
}

/**
 * Caso real de trabajo. Completar solo con casos verificables.
 * Mientras CASES_CONTENT.cases esté vacío, la sección y su link del menú no se muestran.
 */
export interface CaseStudy {
  /** Rubro o tipo de negocio (puede ser anónimo, ej. "Retail de indumentaria"). */
  sector: string;
  /** Qué estaba frenando al negocio. */
  challenge: string;
  /** Qué se hizo, en términos del método. */
  intervention: string;
  /** Resultado concreto, idealmente con un indicador. */
  result: string;
}

export const SITE_CONFIG = {
  brandName: 'Cris Correa',
  fullName: 'Cristian Correa',
  liveUrl: 'https://www.criscorreadigital.com.ar',
  category: 'Desarrollo Comercial Digital',
  specialization: 'Transformación y eficiencia de negocios digitales',
  /** Categoría propia que Cris Correa representa. */
  signatureCategory: 'Ecommerce Efficiency',
  /** Metodología propia: el corazón de la propuesta. */
  methodologyName: 'CC Ecommerce Efficiency',
  positioning: 'Cara visible de Ecommerce Efficiency',
  centralIdea:
    'Entiendo tu negocio, identifico qué está frenando su crecimiento y te ayudo a transformarlo.',
  guidingConcept:
    'Digitalizar es el comienzo. Transformar cómo funciona tu negocio es el verdadero desafío.',
  valueProposition:
    'Conectamos estrategia comercial, operaciones y tecnología para transformar la manera en que los negocios venden, gestionan y crecen.',
  locationLabel: 'Argentina',
  portrait: {
    src: '/images/cristian-correa.jpg',
    alt: 'Cristian Correa — Consultor en Desarrollo Comercial Digital y Operaciones Ecommerce',
    caption: 'Cristian Correa · Desarrollo Comercial Digital',
    slotNote: 'Espacio reservado para fotografía profesional personal (public/images/cristian-correa.jpg).',
  },
  contact: {
    email: 'Cristianlocu1995@gmail.com',
    whatsappNumber: '5491156913265',
    whatsappDisplay: '+54 9 11 5691-3265',
    whatsappPrefill:
      'Hola Cristian, vi tu web y quiero solicitar un diagnóstico para optimizar mi ecommerce.',
    instagramUrl: 'https://www.instagram.com/criscorrea.ok/',
    instagramHandle: '@criscorrea.ok',
    linkedinUrl: 'https://www.linkedin.com/in/cristian-correa-48520a184',
    linkedinHandle: 'linkedin.com/in/cristian-correa-48520a184',
    formEndpoint: 'https://formspree.io/f/xvkrkpeq',
  },
  /**
   * Completar únicamente con tus IDs reales de Google Analytics 4 (ej. 'G-XXXXXXXXXX')
   * y Meta Pixel (ej. '123456789012345'). Mientras queden vacíos no se inyectan scripts.
   */
  analytics: {
    gaMeasurementId: '',
    metaPixelId: '',
  },
};

export const CASES_CONTENT = {
  eyebrow: 'Casos y resultados',
  title: 'Transformaciones medidas, no promesas',
  lead: 'Cada caso sigue el mismo recorrido del método: qué frenaba al negocio, qué se transformó y qué cambió en los indicadores.',
  /** Agregar acá casos reales. Vacío = sección oculta. */
  cases: [] as CaseStudy[],
};

const NAV_LINKS_ALL = [
  { label: 'El problema', href: '#problema', id: 'problema' },
  { label: 'Ecommerce Efficiency', href: '#propuesta', id: 'propuesta' },
  { label: 'Método', href: '#metodologia', id: 'metodologia' },
  { label: 'Cómo trabajamos', href: '#servicios', id: 'servicios' },
  { label: 'Casos', href: '#casos', id: 'casos' },
  { label: 'Sobre mí', href: '#sobre-mi', id: 'sobre-mi' },
  { label: 'Contacto', href: '#contacto', id: 'contacto' },
];

export const NAV_LINKS = NAV_LINKS_ALL.filter(
  (link) => link.id !== 'casos' || CASES_CONTENT.cases.length > 0,
);

export const HERO_CONTENT = {
  eyebrow: 'CRIS CORREA · DESARROLLO COMERCIAL DIGITAL',
  title: 'Tu negocio digital puede funcionar mejor',
  subtitle: SITE_CONFIG.valueProposition,
  valueLabel: SITE_CONFIG.signatureCategory,
  primaryCta: 'Quiero diagnosticar mi negocio',
  secondaryCta: `Conocé el método ${SITE_CONFIG.methodologyName}`,
};

export const PROBLEM_CONTENT = {
  eyebrow: 'Empecemos por el problema',
  title: '¿Qué está frenando el crecimiento de tu negocio?',
  lead: 'No importa qué herramienta o servicio contratar. Importa entender dónde se traba tu negocio hoy. Cuando el canal digital crece sin estructura, cada venta nueva multiplica el desgaste.',
  cta: 'Quiero detectar qué frena mi negocio',
  items: [
    {
      number: '01',
      title: 'Procesos manuales y tareas repetitivas',
      detail: 'Equipos resolviendo a mano controles, planillas, cargas y seguimientos que consumen horas clave cada semana.',
      opportunity: 'Liberar horas del equipo para vender y atender mejor.',
    },
    {
      number: '02',
      title: 'Canales comerciales desconectados',
      detail: 'Tienda online, marketplaces y operación diaria trabajando por separado, sin coordinación comercial ni operativa.',
      opportunity: 'Una sola operación que sostiene todos los canales.',
    },
    {
      number: '03',
      title: 'Decisiones sin indicadores',
      detail: 'Datos dispersos que impiden ver con claridad dónde se gana, dónde se pierde tiempo y qué acciones priorizar.',
      opportunity: 'Decidir con información clara y prioridades definidas.',
    },
    {
      number: '04',
      title: 'Catálogo y disponibilidad desordenados',
      detail: 'Publicaciones incompletas, desfasajes de stock y criterios desordenados que frenan la conversión del cliente.',
      opportunity: 'Un catálogo confiable que convierte más.',
    },
    {
      number: '05',
      title: 'Operaciones que no escalan',
      detail: 'Circuitos que funcionan con bajo volumen, pero colapsan en fechas comerciales o ante un aumento de demanda.',
      opportunity: 'Crecer en volumen sin crecer en caos.',
    },
    {
      number: '06',
      title: 'Experiencias de compra inconsistentes',
      detail: 'Fricciones desde que el usuario navega el catálogo hasta que recibe su pedido, afectando la recompra.',
      opportunity: 'Clientes que vuelven a comprar.',
    },
  ] as ProblemItem[],
};

export const VALUE_CONTENT = {
  eyebrow: 'Una categoría propia',
  title: 'No es otra consultora de ecommerce. Es Ecommerce Efficiency.',
  lead: 'No vendemos servicios sueltos. Diagnosticamos el negocio completo y transformamos cómo funciona, integrando estrategia, operación, datos y tecnología en una sola propuesta.',
  contrast: {
    before: {
      label: 'Enfoque tradicional',
      title: 'Servicios sueltos',
      items: ['Diseño web', 'Marketing digital', 'Automatizaciones', 'Dashboards', 'Gestión de ecommerce'],
      note: 'Cada pieza por separado. El negocio sigue funcionando igual.',
    },
    after: {
      label: 'Ecommerce Efficiency',
      title: 'Transformación integral del negocio',
      statement: 'Entender el negocio, detectar qué frena su crecimiento y transformar cómo vende, gestiona y crece.',
    },
  },
  solutionsTitle: 'Cuatro áreas, una sola transformación',
  pillars: [
    {
      number: '01',
      id: 'diagnostico',
      title: 'Diagnóstico',
      description:
        'Entender cómo funciona hoy el negocio y detectar las oportunidades con mayor impacto comercial y operativo.',
    },
    {
      number: '02',
      id: 'eficiencia',
      title: 'Eficiencia',
      description:
        'Optimizar los procesos comerciales y operativos para lograr circuitos ordenados, predecibles y escalables.',
    },
    {
      number: '03',
      id: 'inteligencia',
      title: 'Inteligencia',
      description:
        'Transformar los datos del negocio en indicadores claros y decisiones concretas.',
    },
    {
      number: '04',
      id: 'transformacion',
      title: 'Transformación',
      description:
        'Integrar tecnología, automatización e inteligencia artificial con un propósito operativo real.',
    },
  ] as ValuePillar[],
  cta: '¿Querés saber qué área necesita tu negocio primero?',
  ctaButton: 'Quiero un diagnóstico',
};

export const METHODOLOGY_CONTENT = {
  eyebrow: 'El corazón de la propuesta',
  brandCode: 'CC | ECOMMERCE EFFICIENCY',
  title: 'Un método propio para diagnosticar, optimizar, implementar y medir',
  lead: `${SITE_CONFIG.methodologyName} es el sistema con el que abordo cada negocio: primero entender cómo funciona, después transformar lo que lo frena y, finalmente, medir que el cambio se sostenga.`,
  stages: [
    {
      number: '01',
      title: 'Diagnosticar',
      description: 'Entender cómo funciona hoy el negocio y detectar qué frena su crecimiento.',
    },
    {
      number: '02',
      title: 'Optimizar',
      description: 'Rediseñar procesos comerciales y operativos con foco en el mayor impacto.',
    },
    {
      number: '03',
      title: 'Implementar',
      description: 'Llevar las mejoras a la operación real: equipo, canales, datos y tecnología.',
    },
    {
      number: '04',
      title: 'Medir',
      description: 'Evaluar indicadores, ajustar y acompañar la evolución del negocio.',
    },
  ] as MethodologyStage[],
  cta: 'Ver cómo podemos trabajar juntos',
};

export const SERVICES_CONTENT = {
  eyebrow: 'Cómo trabajamos juntos',
  title: 'Tres formas de aplicar el método a tu negocio',
  lead: 'Sin paquetes cerrados ni servicios genéricos: elegimos el punto de entrada según el momento del negocio.',
  lines: [
    {
      code: 'A',
      title: 'Diagnóstico Ecommerce Efficiency',
      summary:
        'Evaluación integral del negocio digital: qué lo frena, dónde están las oportunidades y qué priorizar.',
      solves:
        'Falta de visibilidad sobre dónde se frena la venta, dónde se pierde tiempo operativo y qué priorizar primero.',
      includes: [
        'Relevamiento punta a punta del negocio: canales, catálogo, operación e indicadores',
        'Mapa de lo que frena el crecimiento y de las oportunidades de mayor impacto',
        'Hoja de ruta priorizada de transformación',
      ],
      outcome:
        'Un plan concreto para decidir con criterio antes de invertir tiempo o recursos.',
    },
    {
      code: 'B',
      title: 'Transformación e Implementación',
      summary:
        'Acompañamiento para llevar el plan a la operación real: procesos, canales, datos y tecnología.',
      solves:
        'Operaciones manuales, canales desconectados, catálogo desordenado y decisiones sin indicadores.',
      includes: [
        'Rediseño de procesos comerciales y operativos',
        'Integración de canales, indicadores y automatizaciones con propósito',
        'Implementación adaptada al equipo y a las herramientas del negocio',
      ],
      outcome:
        'Un negocio más ágil, predecible y preparado para sostener mayor volumen.',
    },
    {
      code: 'C',
      title: 'Acompañamiento Estratégico',
      summary:
        'Seguimiento de indicadores y criterio estratégico para negocios en crecimiento.',
      solves:
        'Decisiones periódicas sin información, desvíos que se detectan tarde y áreas que no se coordinan.',
      includes: [
        'Sesiones periódicas de seguimiento comercial y operativo',
        'Lectura continua de indicadores y detección temprana de desvíos',
        'Criterio para nuevas iniciativas, canales y tecnología',
      ],
      outcome:
        'Eficiencia sostenida en el tiempo, con alguien que conoce tu negocio a fondo.',
    },
  ] as ServiceLine[],
};

export const ABOUT_CONTENT = {
  eyebrow: 'Quién está detrás',
  title: 'La cara visible de Ecommerce Efficiency',
  paragraphs: [
    'Soy Cristian Correa.',
    'Soy profesional de comercio y operaciones digitales, con experiencia en retail, ecommerce, marketplaces, experiencia del cliente, catalogación, indicadores y desarrollo comercial digital.',
    'Mi experiencia combina la mirada comercial con el conocimiento de los procesos que hacen posible una operación digital. De ahí nace CC Ecommerce Efficiency: un método para entender cada negocio, identificar qué frena su crecimiento y transformarlo.',
  ],
  axes: [
    'Retail & Ecommerce',
    'Marketplaces & Canales',
    'Operaciones & Catalogación',
    'Indicadores & Experiencia del Cliente',
  ],
};

export const CONTACT_CONTENT = {
  eyebrow: 'Contacto comercial',
  title: 'Contame qué está frenando tu negocio',
  lead: 'Contame cómo funciona hoy tu negocio y qué desafíos estás enfrentando. El primer paso es un diagnóstico: entender dónde están las oportunidades reales de mejora.',
  submitLabel: 'Solicitar diagnóstico',
};
