import { ArrowRight } from 'lucide-react';
import { SERVICES_CONTENT } from '../data/siteData';
import { trackConversionEvent } from '../utils/analytics';
import { Reveal } from './Reveal';

export function ServicesSection() {
  const handleSelectService = (serviceTitle: string) => {
    trackConversionEvent('cta_service_selected', { service: serviceTitle });
    const challengeField = document.getElementById('contact-challenge') as HTMLTextAreaElement | null;
    if (challengeField && !challengeField.value.trim()) {
      challengeField.value = `Me interesa evaluar: ${serviceTitle}.`;
      challengeField.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  return (
    <section id="servicios" className="section-dark tech-grid-bg section-pad">
      <div className="container">
        <Reveal>
          <div className="section-header-split">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-eyebrow dark">{SERVICES_CONTENT.eyebrow}</span>
              <h2 className="section-title">{SERVICES_CONTENT.title}</h2>
            </div>
            <p className="section-lead" style={{ color: '#cfdbe3' }}>
              {SERVICES_CONTENT.lead}
            </p>
          </div>

          <div className="services-stack">
            {SERVICES_CONTENT.lines.map((line) => (
              <article key={line.code} className="service-row">
                <div className="service-left">
                  <span className="service-code">Opción {line.code}</span>
                  <h3 className="service-title">{line.title}</h3>
                  <p className="service-summary">{line.summary}</p>
                  <a
                    href="#contacto"
                    className="service-cta"
                    onClick={() => handleSelectService(line.title)}
                  >
                    <span>Solicitar diagnóstico</span>
                    <ArrowRight size={15} />
                  </a>
                </div>

                <div className="service-right">
                  <div className="service-detail-block">
                    <span className="service-detail-label">Qué problema resuelve</span>
                    <p>{line.solves}</p>
                  </div>

                  <div className="service-detail-block">
                    <span className="service-detail-label">Qué incluye</span>
                    <ul className="service-include-list">
                      {line.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-outcome-block">
                    <span className="service-detail-label" style={{ color: '#DBFE01' }}>
                      Qué obtiene el cliente
                    </span>
                    <p>{line.outcome}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
