import { ArrowRight } from 'lucide-react';
import { METHODOLOGY_STAGES, SITE_CONFIG } from '../data/siteData';
import { Reveal } from './Reveal';

export function MethodologySection() {
  return (
    <section id="como-trabajamos" className="section-dark tech-grid-bg section-pad">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow dark">Cómo trabajamos</span>
            <h2 className="section-title">De la oportunidad a la implementación.</h2>
            <p className="section-lead" style={{ color: '#cdd6df' }}>
              {SITE_CONFIG.valueProposition}
            </p>
          </div>

          <div className="methodology-grid">
            {METHODOLOGY_STAGES.map((stage) => (
              <article key={stage.number} className="stage-card">
                <div className="stage-number">{stage.number}</div>
                <h3 className="stage-title">{stage.title}</h3>
                <p className="stage-desc">{stage.description}</p>
              </article>
            ))}
          </div>

          <div className="methodology-note">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="accent-dot" aria-hidden="true" />
              <p style={{ fontSize: '0.98rem', color: '#ffffff', fontWeight: 500 }}>
                Cada proyecto se aborda de acuerdo con sus necesidades y objetivos.
              </p>
            </div>
            <a href="#contacto" className="btn btn-outline-dark" style={{ padding: '10px 18px' }}>
              <span>Conversar sobre tu caso</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
