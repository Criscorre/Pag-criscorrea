import {
  ABOUT_CONTENT,
  EDUCATION_ITEMS,
  EXPERIENCE_TIMELINE,
  HERO_CONTENT,
  KNOWLEDGE_POSTS,
  METHODOLOGY_STAGES,
  PROJECTS_PORTFOLIO,
  SITE_CONFIG,
  TOOLS_AND_SKILLS,
  WORK_PILLARS,
} from '../data/siteData';

export interface ChatResponse {
  text: string;
  suggestions?: string[];
}

interface KnowledgeEntry {
  id: string;
  keywords: string[];
  searchableText: string;
  answer: () => string;
  suggestions: string[];
}

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Construye el índice de conocimiento dinámicamente desde siteData.ts.
 * Cualquier cambio en servicios, experiencia, herramientas o proyectos
 * actualiza automáticamente las respuestas del asistente.
 */
function buildDynamicKnowledgeBase(): KnowledgeEntry[] {
  const pillarEntries: KnowledgeEntry[] = WORK_PILLARS.map((pillar) => ({
    id: `pillar-${pillar.number}`,
    keywords: [
      normalizeText(pillar.title),
      ...pillar.topics.map((t) => normalizeText(t)),
    ],
    searchableText: normalizeText(
      `${pillar.title} ${pillar.description} ${pillar.topics.join(' ')}`,
    ),
    answer: () =>
      `${pillar.title}: ${pillar.description}\n\nIncluye:\n• ${pillar.topics.join('\n• ')}`,
    suggestions: ['Casos y resultados', '¿Cómo trabajan?', 'Quiero consultar'],
  }));

  const projectEntries: KnowledgeEntry[] = PROJECTS_PORTFOLIO.map((project) => ({
    id: `project-${project.id}`,
    keywords: [
      normalizeText(project.name),
      normalizeText(project.category),
      ...project.tools.map((t) => normalizeText(t)),
    ],
    searchableText: normalizeText(
      `${project.name} ${project.category} ${project.clientType} ${project.problem} ${project.solution} ${project.result} ${project.tools.join(' ')}`,
    ),
    answer: () => {
      const metricsLine = project.metrics
        ? `\nMétricas: Inversión ${project.metrics.investment} · Ventas ${project.metrics.sales} · ROAS ${project.metrics.roas}.`
        : '';
      return `${project.name} (${project.category})\n• Problema: ${project.problem}\n• Solución: ${project.solution}\n• Resultado: ${project.result}${metricsLine}\n• Herramientas: ${project.tools.join(', ')}.`;
    },
    suggestions: ['Ver otros proyectos', 'Consultoría y Tiendanube', 'Quiero consultar'],
  }));

  const experienceEntries: KnowledgeEntry[] = EXPERIENCE_TIMELINE.map((exp) => ({
    id: `exp-${exp.id}`,
    keywords: [normalizeText(exp.company), normalizeText(exp.roleLabel)],
    searchableText: normalizeText(
      `${exp.company} ${exp.period} ${exp.roleLabel} ${exp.description}`,
    ),
    answer: () =>
      `${exp.company} (${exp.period}) — ${exp.roleLabel}.\n${exp.description}`,
    suggestions: ['Formación y herramientas', 'Áreas de trabajo', 'Quiero consultar'],
  }));

  return [...pillarEntries, ...projectEntries, ...experienceEntries];
}

function getAllToolsSummary(): string {
  return TOOLS_AND_SKILLS.join(', ');
}

function getPillarsSummary(): string {
  return WORK_PILLARS.map((p) => `• ${p.title}: ${p.description}`).join('\n');
}

function getProjectsSummary(): string {
  return PROJECTS_PORTFOLIO.map((p) => {
    const metrics = p.metrics
      ? ` (Inversión ${p.metrics.investment} · Ventas ${p.metrics.sales} · ROAS ${p.metrics.roas})`
      : '';
    return `• ${p.name} [${p.category}]${metrics}`;
  }).join('\n');
}

function getExperienceSummary(): string {
  const expText = EXPERIENCE_TIMELINE.map(
    (e) => `• ${e.company} (${e.period}): ${e.description}`,
  ).join('\n');
  const eduText = EDUCATION_ITEMS.map((ed) => `• ${ed.title}`).join('\n');
  return `Experiencia:\n${expText}\n\nFormación:\n${eduText}\n\nHerramientas: ${getAllToolsSummary()}.`;
}

function getMethodologySummary(): string {
  return (
    `Metodología de trabajo (${SITE_CONFIG.centralConcept}):\n` +
    METHODOLOGY_STAGES.map((s) => `${s.number}. ${s.title}: ${s.description}`).join('\n') +
    '\n\nCada proyecto se aborda de acuerdo con sus necesidades y objetivos.'
  );
}

export function getWelcomeMessage(): ChatResponse {
  return {
    text: `¡Hola! Soy el asistente de ${SITE_CONFIG.brandName}. ${SITE_CONFIG.valueProposition}\n\nPodés consultarme sobre servicios, Tiendanube, páginas web, experiencia, casos reales o cómo trabajamos. Si querés avanzar con tu consulta, podés usar los enlaces de abajo para ir directo al formulario o escribir por correo.`,
    suggestions: [
      '¿Qué servicios ofrecés?',
      'Tiendas en Tiendanube y webs',
      'Experiencia y herramientas',
      'Casos y resultados',
    ],
  };
}

export function generateChatbotReply(rawInput: string): ChatResponse {
  const text = normalizeText(rawInput);

  if (!text) {
    return getWelcomeMessage();
  }

  // 1. Saludos básicos
  if (
    /^(hola|holis|buenas|buen dia|buenos dias|buenas tardes|buenas noches|que tal|como estas|como va|hey|saludos)\b/.test(
      text,
    )
  ) {
    return {
      text: `¡Hola! Qué bueno saludarte. ${HERO_CONTENT.subtitle}\n\n¿Sobre qué te gustaría saber más? Te puedo contar sobre consultoría ecommerce, tiendas en Tiendanube, páginas web, tableros de datos, automatizaciones o mi experiencia.`,
      suggestions: [
        '¿Qué servicios ofrecés?',
        'Experiencia y herramientas',
        'Casos y resultados',
        '¿Cómo te contacto?',
      ],
    };
  }

  // 2. Despedidas y agradecimientos
  if (
    /\b(gracias|muchas gracias|genial|perfecto|excelente|barbaro|chau|hasta luego|nos vemos|listo)\b/.test(
      text,
    ) &&
    text.split(' ').length <= 5
  ) {
    return {
      text: `¡De nada! Cuando quieras conversar sobre tu negocio, tu tienda online o algún proceso para mejorar, dejame tu consulta en el formulario o por correo y la vemos juntos.`,
      suggestions: ['¿Qué servicios ofrecés?', 'Casos y resultados'],
    };
  }

  // 3. Precios / Presupuesto / Cotización (sin inventar precios fijos)
  if (/\b(precio|precios|costo|costos|cuanto sale|valor|presupuesto|cotizacion|tarifa|arancel|cobras)\b/.test(text)) {
    return {
      text: `Cada proyecto se aborda de acuerdo con sus necesidades y objetivos, por eso no trabajamos con tarifas genéricas cerradas.\n\nContame brevemente qué necesitás (tienda en Tiendanube, página web, consultoría ecommerce, tablero de datos o automatización) desde el formulario de consultas o por correo para evaluarlo y pasarte una propuesta a medida.`,
      suggestions: ['¿Cómo trabajan?', 'Tiendas en Tiendanube y webs'],
    };
  }

  // 4. Contacto / Correo / WhatsApp / Redes
  if (/\b(contacto|contactar|mail|email|correo|whatsapp|wsp|telefono|instagram|linkedin|hablar|reunion|consulta)\b/.test(text)) {
    return {
      text: `Podés escribirme directamente por correo a ${SITE_CONFIG.contact.email}, completar el formulario de consultas de la web, o contactarme por WhatsApp (${SITE_CONFIG.contact.whatsappDisplay}), LinkedIn (${SITE_CONFIG.contact.linkedinHandle}) e Instagram (${SITE_CONFIG.contact.instagramHandle}).`,
      suggestions: ['¿Cómo trabajan?', '¿Qué servicios ofrecés?'],
    };
  }

  // 5. Quién es Cris / Sobre mí / Propuesta de valor
  if (/\b(quien sos|quien es|sobre mi|sobre vos|cris|cristian|perfil|presentacion|propuesta de valor)\b/.test(text)) {
    return {
      text: `${ABOUT_CONTENT.paragraphs[0]}\n\n${ABOUT_CONTENT.paragraphs[1]} ${SITE_CONFIG.valueProposition}`,
      suggestions: ['Experiencia y herramientas', '¿Qué servicios ofrecés?', 'Casos y resultados'],
    };
  }

  // 6. Tiendanube / Páginas web / Afiliado
  if (/\b(tiendanube|tienda nube|afiliado|pagina web|paginas web|sitio web|web|tienda online|armar tienda)\b/.test(text)) {
    const ecommercePillar = WORK_PILLARS[0];
    const tnCase = PROJECTS_PORTFOLIO.find((p) => p.id.includes('tiendanube'));
    return {
      text: `Sí, realizo consultoría de ecommerce, armado y optimización de tiendas en Tiendanube (soy afiliado oficial) y desarrollo de páginas web comerciales con diseño responsive.\n\n${ecommercePillar.description}${
        tnCase?.metrics
          ? `\n\nEjemplo de caso aplicado: ${tnCase.name} — Inversión ${tnCase.metrics.investment} · Ventas ${tnCase.metrics.sales} · ROAS ${tnCase.metrics.roas}.`
          : ''
      }`,
      suggestions: ['¿Cómo trabajan?', 'Ver otros proyectos'],
    };
  }

  // 7. Servicios / Áreas de trabajo / Qué hacés
  if (/\b(servicio|servicios|area|areas|pilares|que haces|ofreces|ofrecen|ayudas|consultoria)\b/.test(text)) {
    return {
      text: `Trabajo sobre cuatro pilares principales:\n${getPillarsSummary()}`,
      suggestions: ['Tiendas en Tiendanube y webs', 'Casos y resultados', '¿Cómo trabajan?'],
    };
  }

  // 8. Experiencia / Formación / Herramientas
  if (/\b(experiencia|recorrido|cv|trabajo|trabajaste|cencosud|walmart|formacion|estudio|unpaz|google|herramienta|herramientas|vtex|janis|power bi|looker|microstrategy|power automate|excel)\b/.test(text)) {
    // Si pregunta por un empleador específico, busca en knowledge base o da el resumen completo
    if (text.includes('cencosud') || text.includes('walmart')) {
      const match = EXPERIENCE_TIMELINE.find((e) =>
        text.includes(normalizeText(e.company.split(' ')[0])),
      );
      if (match) {
        return {
          text: `${match.company} (${match.period}) — ${match.roleLabel}.\n${match.description}\n\nTambién podés ver mi formación y herramientas utilizadas en la sección de Experiencia.`,
          suggestions: ['Experiencia y herramientas', 'Casos y resultados'],
        };
      }
    }
    return {
      text: getExperienceSummary(),
      suggestions: ['¿Qué servicios ofrecés?', 'Casos y resultados'],
    };
  }

  // 9. Cómo trabajan / Metodología / Plazos / Demora
  if (/\b(como trabajan|metodologia|proceso|etapa|etapas|pasos|diagnostico|estrategia|implementacion|medicion|tiempo|plazo|demora|tarda)\b/.test(text)) {
    return {
      text: getMethodologySummary(),
      suggestions: ['¿Qué servicios ofrecés?', 'Casos y resultados'],
    };
  }

  // 10. Proyectos / Casos / ROAS / Inversión / Ventas / Tableros / Automatización / IA
  if (/\b(proyecto|proyectos|caso|casos|portfolio|ejemplo|ejemplos|resultado|resultados|roas|inversion|ventas|tablero|tableros|dashboard|automatizacion|ia|inteligencia artificial)\b/.test(text)) {
    return {
      text: `Estos son algunos casos aplicados del portfolio:\n${getProjectsSummary()}\n\nPodés ver el detalle completo (problema, solución, herramientas y métricas) en la sección Proyectos.`,
      suggestions: ['Tiendas en Tiendanube y webs', '¿Cómo trabajan?'],
    };
  }

  // 11. Contenido / Publicaciones / Blog / Artículos
  if (/\b(contenido|articulo|articulos|post|posts|publicacion|publicaciones|notas|compartir)\b/.test(text)) {
    const topics = Array.from(new Set(KNOWLEDGE_POSTS.map((p) => p.topic))).join(', ');
    return {
      text: `Comparto artículos y notas en LinkedIn e Instagram sobre ${topics}.\n\nPodés explorarlos en la sección Contenido y Conocimiento o seguirme en LinkedIn (${SITE_CONFIG.contact.linkedinHandle}) e Instagram (${SITE_CONFIG.contact.instagramHandle}).`,
      suggestions: ['¿Qué servicios ofrecés?', '¿Cómo te contacto?'],
    };
  }

  // 12. Búsqueda dinámica por tokens sobre toda la base autoalimentada de siteData.ts
  const tokens = text.split(' ').filter((w) => w.length >= 3);
  if (tokens.length > 0) {
    const knowledgeBase = buildDynamicKnowledgeBase();
    let bestEntry: KnowledgeEntry | null = null;
    let bestScore = 0;

    for (const entry of knowledgeBase) {
      let score = 0;
      for (const token of tokens) {
        if (entry.keywords.some((kw) => kw.includes(token))) score += 3;
        else if (entry.searchableText.includes(token)) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    }

    if (bestEntry && bestScore >= 2) {
      return {
        text: bestEntry.answer(),
        suggestions: bestEntry.suggestions,
      };
    }
  }

  // 13. Respuesta básica de respaldo cuando la consulta es abierta o fuera de tema
  return {
    text: `Puedo ayudarte con información sobre consultoría de ecommerce, armado de tiendas en Tiendanube, páginas web, optimización de procesos, automatizaciones, tableros de datos y mi trayectoria profesional.\n\nSi tenés una consulta puntual sobre tu proyecto, escribime directo desde el formulario o por correo y la vemos en detalle.`,
    suggestions: [
      '¿Qué servicios ofrecés?',
      'Tiendas en Tiendanube y webs',
      'Experiencia y herramientas',
      'Casos y resultados',
    ],
  };
}
