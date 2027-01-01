import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { CONTACT_CONTENT, SITE_CONFIG } from '../data/siteData';
import { trackConversionEvent } from '../utils/analytics';
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from './SocialIcons';
import { Reveal } from './Reveal';

interface DiagnosticFormState {
  name: string;
  company: string;
  website: string;
  challenge: string;
  contactInfo: string;
}

const INITIAL_FORM: DiagnosticFormState = {
  name: '',
  company: '',
  website: '',
  challenge: '',
  contactInfo: '',
};

export function ContactSection() {
  const [form, setForm] = useState<DiagnosticFormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill,
  )}`;

  const buildMailtoHref = () => {
    const subject = `Solicitud de diagnóstico — ${form.name || 'Ecommerce'}${
      form.company ? ` (${form.company})` : ''
    }`;
    const body = [
      `Nombre: ${form.name}`,
      `Empresa o negocio: ${form.company}`,
      `Sitio web o ecommerce: ${form.website || 'No informado'}`,
      `Email o WhatsApp: ${form.contactInfo}`,
      '',
      'Principal desafío:',
      form.challenge,
    ].join('\n');
    return `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    if (
      !form.name.trim() ||
      !form.company.trim() ||
      !form.challenge.trim() ||
      !form.contactInfo.trim()
    ) {
      setErrorMsg(
        'Por favor completá tu nombre, empresa o negocio, principal desafío y email o WhatsApp.',
      );
      return;
    }

    setSubmitted(false);

    if (SITE_CONFIG.contact.formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(SITE_CONFIG.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            nombre: form.name.trim(),
            empresa: form.company.trim(),
            sitio_web: form.website.trim() || 'No informado',
            principal_desafio: form.challenge.trim(),
            email_o_whatsapp: form.contactInfo.trim(),
            _subject: `Solicitud de diagnóstico — ${form.name.trim()} (${form.company.trim()})`,
          }),
        });
        if (!res.ok) throw new Error('Error al enviar');
        trackConversionEvent('diagnostic_form_submitted', {
          company: form.company.trim(),
        });
        setSubmitted(true);
        setForm(INITIAL_FORM);
      } catch {
        setErrorMsg(
          'No se pudo enviar automáticamente. Podés escribir directo por WhatsApp o por correo.',
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    window.location.href = buildMailtoHref();
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="section-graphite section-pad">
      <div className="container">
        <Reveal>
          <div className="contact-grid">
            <div>
              <span className="section-eyebrow dark">{CONTACT_CONTENT.eyebrow}</span>

              <h2 className="section-title" style={{ marginBottom: 18 }}>
                {CONTACT_CONTENT.title}
              </h2>

              <p className="section-lead" style={{ color: '#dbe5ec', marginBottom: 28 }}>
                {CONTACT_CONTENT.lead}
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cyan"
                onClick={() => trackConversionEvent('whatsapp_cta_click')}
              >
                <WhatsAppIcon size={18} color="#111E26" />
                <span>Escribir por WhatsApp</span>
              </a>

              <div className="contact-channels" aria-label="Canales de contacto directos">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="channel-card"
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge" aria-hidden="true">
                      <Mail size={18} color="#DBFE01" />
                    </span>
                    <div>
                      <div className="channel-label">Email</div>
                      <div className="channel-value">{SITE_CONFIG.contact.email}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} color="#8c9aa8" />
                </a>

                <a
                  href={SITE_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-card"
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge" aria-hidden="true">
                      <LinkedinIcon size={18} color="#DBFE01" />
                    </span>
                    <div>
                      <div className="channel-label">LinkedIn</div>
                      <div className="channel-value">{SITE_CONFIG.contact.linkedinHandle}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} color="#8c9aa8" />
                </a>

                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-card"
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge" aria-hidden="true">
                      <InstagramIcon size={18} color="#DBFE01" />
                    </span>
                    <div>
                      <div className="channel-label">Instagram</div>
                      <div className="channel-value">{SITE_CONFIG.contact.instagramHandle}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} color="#8c9aa8" />
                </a>
              </div>
            </div>

            <div className="contact-form-card">
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: 6 }}>
                Diagnóstico inicial
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#a8b7c6', marginBottom: 22 }}>
                Completá estos datos y revisamos dónde están las principales oportunidades de mejora.
              </p>

              <form onSubmit={handleSubmit} className="form-grid" noValidate>
                <div className="form-row-2">
                  <div>
                    <label htmlFor="contact-name" className="form-label">
                      Nombre *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Tu nombre y apellido"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="form-label">
                      Empresa o negocio *
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Nombre de tu marca o empresa"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div>
                    <label htmlFor="contact-website" className="form-label">
                      Sitio web o ecommerce
                    </label>
                    <input
                      id="contact-website"
                      type="text"
                      className="form-input"
                      placeholder="https://tutienda.com"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-info" className="form-label">
                      Email o WhatsApp *
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      className="form-input"
                      placeholder="tu@email.com o 11 5555-5555"
                      value={form.contactInfo}
                      onChange={(e) => setForm({ ...form, contactInfo: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-challenge" className="form-label">
                    Principal desafío *
                  </label>
                  <textarea
                    id="contact-challenge"
                    required
                    className="form-textarea"
                    placeholder="Contame qué te está frenando hoy: procesos manuales, canales desconectados, catálogo, indicadores..."
                    value={form.challenge}
                    onChange={(e) => setForm({ ...form, challenge: e.target.value })}
                  />
                </div>

                {errorMsg && (
                  <p style={{ color: '#ffb4a2', fontSize: '0.875rem' }} role="alert">
                    {errorMsg}
                  </p>
                )}

                {submitted && (
                  <div className="form-feedback" role="status">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <CheckCircle2 size={18} color="#DBFE01" />
                      <strong>¡Solicitud de diagnóstico enviada!</strong>
                    </div>
                    <p style={{ color: '#d0d8e0', fontSize: '0.85rem' }}>
                      Gracias por escribir. Recibí tus datos y me contacto a la brevedad para analizar tu operación.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-cyan"
                  disabled={submitting}
                  style={{ width: '100%' }}
                >
                  <Send size={16} />
                  <span>{submitting ? 'Enviando solicitud...' : CONTACT_CONTENT.submitLabel}</span>
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
