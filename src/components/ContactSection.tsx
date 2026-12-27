import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Send,
} from 'lucide-react';
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from './SocialIcons';
import { SITE_CONFIG } from '../data/siteData';
import { Reveal } from './Reveal';

interface FormState {
  name: string;
  email: string;
  company: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  company: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill,
  )}`;

  const buildMailtoHref = () => {
    const subject = `Contacto web — ${form.name || 'Consulta'}${
      form.company ? ` (${form.company})` : ''
    }`;
    const body = [
      `Nombre: ${form.name}`,
      `Email: ${form.email}`,
      `Empresa / Proyecto: ${form.company || 'No especificada'}`,
      '',
      'Mensaje:',
      form.message,
    ].join('\n');
    return `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg('Por favor completá tu nombre, email y mensaje.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Por favor ingresá un email válido para poder responderte.');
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
            ...form,
            _subject: `Nueva consulta web — ${form.name.trim()}`,
          }),
        });
        if (!res.ok) throw new Error('Error al enviar');
        setSubmitted(true);
        setForm(INITIAL_FORM);
      } catch {
        setErrorMsg(
          'No se pudo enviar automáticamente. Podés escribir directo por email o WhatsApp.',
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
              <span className="section-eyebrow dark">Contacto</span>

              <h2 className="section-title" style={{ marginBottom: 18 }}>
                ¿Tenés un proceso que necesitás mejorar?
              </h2>

              <p className="section-lead" style={{ color: '#e2ebf3', marginBottom: 14 }}>
                {SITE_CONFIG.valueProposition}
              </p>

              <p className="section-lead" style={{ color: '#b4c2d0', marginBottom: 28, fontSize: '0.97rem' }}>
                Cada negocio tiene oportunidades que todavía no está aprovechando. Si querés mejorar
                tus procesos, desarrollar tu canal digital o incorporar tecnología a tu operación,
                podemos conversar.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cyan"
              >
                <WhatsAppIcon size={18} color="#111E26" />
                <span>Escribir por WhatsApp</span>
              </a>

              <div className="contact-channels" aria-label="Canales de contacto directos">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-card"
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge" aria-hidden="true">
                      <WhatsAppIcon size={18} color="#DBFE01" />
                    </span>
                    <div>
                      <div className="channel-label">WhatsApp</div>
                      <div className="channel-value">{SITE_CONFIG.contact.whatsappDisplay}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} color="#8c9aa8" />
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="channel-card"
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge" aria-hidden="true">
                      <Mail size={18} color="#DBFE01" />
                    </span>
                    <div>
                      <div className="channel-label">Email profesional</div>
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
              <h3 style={{ fontSize: '1.35rem', fontWeight: 600, marginBottom: 6 }}>
                Enviame tu consulta
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#a8b7c6', marginBottom: 22 }}>
                Contame sobre tu proyecto, canal digital o proceso y te respondo a la brevedad.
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
                    <label htmlFor="contact-email" className="form-label">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      className="form-input"
                      placeholder="nombre@empresa.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-company" className="form-label">
                    Empresa o proyecto
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    className="form-input"
                    placeholder="Nombre de tu empresa o emprendimiento"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="form-label">
                    Mensaje *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    className="form-textarea"
                    placeholder="Contame brevemente qué proceso, canal digital o desafío querés trabajar."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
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
                      <strong>
                        {SITE_CONFIG.contact.formEndpoint
                          ? '¡Consulta enviada correctamente!'
                          : 'Consulta preparada correctamente.'}
                      </strong>
                    </div>
                    <p style={{ color: '#d0d8e0', fontSize: '0.85rem' }}>
                      {SITE_CONFIG.contact.formEndpoint
                        ? 'Gracias por escribir. Recibí tu mensaje y te respondo a la brevedad.'
                        : `Si no se abrió tu aplicación de correo, podés enviar el mensaje directo por WhatsApp o escribir a ${SITE_CONFIG.contact.email}.`}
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
                  <span>{submitting ? 'Enviando...' : 'Enviar consulta'}</span>
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
