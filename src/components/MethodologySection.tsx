import { ArrowRight } from 'lucide-react';
import { METHODOLOGY_CONTENT } from '../data/siteData';
import { Reveal } from './Reveal';

export function MethodologySection() {
  return (
    <section id="metodologia" className="section-light section-pad">
      <div className="container">
        <Reveal>
          <div className="methodology-header-bar">
            <div>
              <span className="section-eyebrow">{METHODOLOGY_CONTENT.eyebrow}</span>
              <div className="methodology-brand-tag">{METHODOLOGY_CONTENT.brandCode}</div>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                {METHODOLOGY_CONTENT.title}
              </h2>
            </div>
            <p className="section-lead text-graphite">{METHODOLOGY_CONTENT.lead}</p>
          </div>

          <div className="methodology-timeline">
            {METHODOLOGY_CONTENT.stages.map((stage) => (
              <article key={stage.number} className="method-stage">
                <div className="method-stage-head">
                  <span className="method-stage-num">{stage.number}</span>
                  <span className="method-stage-line" aria-hidden="true" />
                </div>
                <h3 className="method-stage-title">{stage.title}</h3>
                <p className="method-stage-desc">{stage.description}</p>
              </article>
            ))}
          </div>

          <div className="methodology-cta-row">
            <a href="#servicios" className="inline-cta-dark">
              <span>{METHODOLOGY_CONTENT.cta}</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
