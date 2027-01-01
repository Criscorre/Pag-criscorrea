import {
  ABOUT_CONTENT,
  HERO_CONTENT,
  METHODOLOGY_CONTENT,
  PROBLEM_CONTENT,
  SERVICES_CONTENT,
  SITE_CONFIG,
  VALUE_CONTENT,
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
 */
function buildDynamicKnowledgeBase(): KnowledgeEntry[] {
  const pillarEntries: KnowledgeEntry[] = VALUE_CONTENT.pillars.map((pillar) => ({
    id: `pillar-${pillar.id}`,
    keywords: [normalizeText(pillar.title), normalizeText(pillar.id)],
    searchableText: normalizeText(`${pillar.title} ${pillar.description}`),
    answer: () => `${pillar.title}:\n${pillar.description}`,
    suggestions: ['Metodología de trabajo', 'Líneas de servicio', 'Solicitar diagnóstico'],
  }));

  const serviceEntries: KnowledgeEntry[] = SERVICES_CONTENT.lines.map((line) => ({
    id: `service-${line.code}`,
    keywords: [normalizeText(line.title), normalizeText(line.summary)],
    searchableText: normalizeText(
      `${line.title} ${line.summary} ${line.solves} ${line.includes.join(' ')} ${line.outcome}`,
    ),
    answer: () =>
      `${line.code}. ${line.title}\n${line.summary}\n\n• Problema que resuelve: ${line.solves}\n• Qué incluye:\n  - ${line.includes.join('\n  - ')}\n• Qué obtenés: ${line.outcome}`,
    suggestions: ['Metodología de trabajo', '¿Cómo solicito diagnóstico?'],
  }));

  const problemEntries: KnowledgeEntry[] = PROBLEM_CONTENT.items.map((prob) => ({
    id: `problem-${prob.number}`,
    keywords: [normalizeText(prob.title)],
    searchableText: normalizeText(`${prob.title} ${prob.detail}`),
    answer: () =>
      `${prob.title}: ${prob.detail}\n\nTrabajamos este punto dentro de nuestra metodología ${METHODOLOGY_CONTENT.brandCode}.`,
    suggestions: ['Propuesta de valor', 'Líneas de servicio'],
  }));

  return [...pillarEntries, ...serviceEntries, ...problemEntries];
}

export function getWelcomeMessage(): ChatResponse {
  return {
    text: `¡Hola! Soy el asistente de ${SITE_CONFIG.brandName}. ${SITE_CONFIG.valueProposition}\n\nPodés consultarme sobre los problemas operativos que resolvemos, la metodología ${METHODOLOGY_CONTENT.brandCode}, nuestras líneas de servicio o mi perfil profesional. Abajo tenés acceso directo al formulario de diagnóstico y al correo.`,
    suggestions: [
      '¿Qué problemas resolvés?',
      '¿Cómo es la metodología?',
      'Líneas de servicio',
      '¿Quién es Cristian Correa?',
    ],
  };
}

export function generateChatbotReply(rawInput: string): ChatResponse {
  const text = normalizeText(rawInput);

  if (!text) {
    return getWelcomeMessage();
  }

  // 1. Saludos
  if (
    /^(hola|holis|buenas|buen dia|buenos dias|buenas tardes|buenas noches|que tal|como estas|como va|hey|saludos)\b/.test(
      text,
    )
  ) {
    return {
      text: `¡Hola! ${HERO_CONTENT.subtitle}\n\n${SITE_CONFIG.centralIdea} ¿Qué te gustaría conocer: qué problemas resolvemos, la metodología, los servicios o solicitar un diagnóstico?`,
      suggestions: [
        '¿Qué problemas resolvés?',
        '¿Cómo es la metodología?',
        'Líneas de servicio',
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
      text: `¡De nada! Cuando quieras analizar cómo está funcionando tu ecommerce y detectar oportunidades de mejora, podés solicitar un diagnóstico directo desde el formulario o por correo.`,
      suggestions: ['Líneas de servicio', '¿Cómo es la metodología?'],
    };
  }

  // 3. Precios / Presupuesto (sin tarifas genéricas)
  if (/\b(precio|precios|costo|costos|cuanto sale|valor|presupuesto|cotizacion|tarifa|arancel|cobras)\b/.test(text)) {
    return {
      text: `No trabajamos con paquetes genéricos ni competimos por precio: cada ecommerce tiene una operación distinta.\n\nPor eso el primer paso es un Diagnóstico Ecommerce para entender cómo funciona tu negocio hoy y definir un roadmap concreto. Podés solicitarlo desde el formulario o escribiendo por correo.`,
      suggestions: ['Líneas de servicio', '¿Cómo es la metodología?'],
    };
  }

  // 4. Contacto / Diagnóstico / Redes
  if (/\b(contacto|contactar|mail|email|correo|whatsapp|wsp|telefono|instagram|linkedin|hablar|diagnostico|solicitar|contratar)\b/.test(text)) {
    return {
      text: `Podés solicitar un diagnóstico completando el formulario en la sección Contacto, escribiendo por correo a ${SITE_CONFIG.contact.email}, o por WhatsApp (${SITE_CONFIG.contact.whatsappDisplay}). También podés conectar en LinkedIn (${SITE_CONFIG.contact.linkedinHandle}) e Instagram (${SITE_CONFIG.contact.instagramHandle}).`,
      suggestions: ['Líneas de servicio', '¿Cómo es la metodología?'],
    };
  }

  // 5. Sobre Cristian Correa
  if (/\b(quien sos|quien es|sobre mi|sobre vos|cris|cristian|perfil|experiencia|recorrido|trayectoria)\b/.test(text)) {
    return {
      text: `${ABOUT_CONTENT.paragraphs.join('\n\n')}`,
      suggestions: ['¿Cómo es la metodología?', 'Líneas de servicio'],
    };
  }

  // 6. El Problema
  if (/\b(problema|problemas|manual|manuales|desconectado|desconectados|catalogo|escala|inconsistente|friccion)\b/.test(text)) {
    const list = PROBLEM_CONTENT.items.map((p) => `• ${p.title}`).join('\n');
    return {
      text: `${PROBLEM_CONTENT.title}.\n\nAlgunas señales frecuentes:\n${list}`,
      suggestions: ['Propuesta de valor', '¿Cómo es la metodología?'],
    };
  }

  // 7. Propuesta de Valor / 4 Pilares
  if (/\b(propuesta|pilar|pilares|estrategia|eficiencia|datos|indicadores|dashboard|tecnologia|automatizacion|ia|inteligencia artificial|que haces)\b/.test(text)) {
    const pillars = VALUE_CONTENT.pillars
      .map((p) => `• ${p.title}: ${p.description}`)
      .join('\n');
    return {
      text: `${VALUE_CONTENT.title}:\n${pillars}`,
      suggestions: ['¿Cómo es la metodología?', 'Líneas de servicio'],
    };
  }

  // 8. Metodología propia
  if (/\b(metodologia|proceso|etapa|etapas|pasos|diagnosticar|detectar|optimizar|medir|como trabajas|como trabajan)\b/.test(text)) {
    const stages = METHODOLOGY_CONTENT.stages
      .map((s) => `${s.number}. ${s.title}: ${s.description}`)
      .join('\n');
    return {
      text: `${METHODOLOGY_CONTENT.brandCode}\n${METHODOLOGY_CONTENT.lead}\n\n${stages}`,
      suggestions: ['Líneas de servicio', '¿Quién es Cristian Correa?'],
    };
  }

  // 9. Servicios / 3 Líneas comerciales
  if (/\b(servicio|servicios|linea|lineas|asesoramiento|implementacion|ofreces|ofrecen|ayudas)\b/.test(text)) {
    const lines = SERVICES_CONTENT.lines
      .map((l) => `• ${l.code}. ${l.title}: ${l.summary}`)
      .join('\n');
    return {
      text: `Trabajamos a través de tres líneas comerciales:\n${lines}`,
      suggestions: ['¿Cómo es la metodología?', '¿Quién es Cristian Correa?'],
    };
  }

  // 10. Búsqueda dinámica sobre siteData.ts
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

  // 11. Respaldo general
  return {
    text: `${SITE_CONFIG.guidingConcept}\n\nPuedo orientarte sobre los problemas operativos que abordamos, nuestra propuesta de valor, la metodología ${METHODOLOGY_CONTENT.brandCode}, las 3 líneas de servicio o el perfil de Cristian Correa.`,
    suggestions: [
      '¿Qué problemas resolvés?',
      '¿Cómo es la metodología?',
      'Líneas de servicio',
      '¿Quién es Cristian Correa?',
    ],
  };
}
