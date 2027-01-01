import { ArrowRight, Minus } from 'lucide-react';
import { VALUE_CONTENT } from '../data/siteData';
import { trackConversionEvent } from '../utils/analytics';
import { PillarVisual } from './PillarVisual';
import { Reveal } from './Reveal';

export function ValueSection() {
  const { before, after } = VALUE_CONTENT.contrast;

  return (
    <section id="propuesta" className="section-dark tech-grid-bg section-pad">
      <div className="container">
        <Reveal>
          <div className="section-header-split">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-eyebrow dark">{VALUE_CONTENT.eyebrow}</span>
              <h2 className="section-title">{VALUE_CONTENT.title}</h2>
            </div>
            <p className="section-lead" style={{ color: '#cfdbe3' }}>
              {VALUE_CONTENT.lead}
            </p>
          </div>

          <div className="category-contrast">
            <div className="category-card category-card-before">
              <span className="category-card-label">{before.label}</span>
              <h3 className="category-card-title">{before.title}</h3>
              <ul className="category-before-list">
                {before.items.map((item) => (
                  <li key={item}>
                    <Minus size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="category-card-note">{before.note}</p>
            </div>

            <div className="category-arrow" aria-hidden="true">
              <ArrowRight size={22} />
            </div>

            <div className="category-card category-card-after">
              <span className="category-card-label">{after.label}</span>
              <h3 className="category-card-title">{after.title}</h3>
              <p className="category-card-statement">{after.statement}</p>
            </div>
          </div>

          <h3 className="value-solutions-title">{VALUE_CONTENT.solutionsTitle}</h3>

          <div className="value-pillars-grid">
            {VALUE_CONTENT.pillars.map((pillar) => (
              <article key={pillar.id} className="value-pillar-block">
                <div className="value-pillar-visual">
                  <PillarVisual id={pillar.id} />
                </div>
                <div className="value-pillar-meta">
                  <span className="value-pillar-num">{pillar.number}</span>
                  <h4 className="value-pillar-title">{pillar.title}</h4>
                  <p className="value-pillar-desc">{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="section-cta-strip">
            <p>{VALUE_CONTENT.cta}</p>
            <a
              href="#contacto"
              className="btn btn-cyan"
              onClick={() => trackConversionEvent('cta_value_diagnostic_click')}
            >
              <span>{VALUE_CONTENT.ctaButton}</span>
              <ArrowRight size={17} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
