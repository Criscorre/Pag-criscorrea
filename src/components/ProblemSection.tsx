import { ArrowRight } from 'lucide-react';
import { PROBLEM_CONTENT } from '../data/siteData';
import { Reveal } from './Reveal';

export function ProblemSection() {
  return (
    <section id="problema" className="section-light section-pad">
      <div className="container">
        <Reveal>
          <div className="asymmetric-grid">
            <div className="sticky-col">
              <span className="section-eyebrow">{PROBLEM_CONTENT.eyebrow}</span>
              <h2 className="section-title" style={{ marginBottom: 18 }}>
                {PROBLEM_CONTENT.title}
              </h2>
              <p className="section-lead text-graphite" style={{ marginBottom: 28 }}>
                {PROBLEM_CONTENT.lead}
              </p>

              <a href="#contacto" className="inline-cta-dark">
                <span>{PROBLEM_CONTENT.cta}</span>
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="problem-list" role="list">
              {PROBLEM_CONTENT.items.map((item) => (
                <article key={item.number} className="problem-row" role="listitem">
                  <div className="problem-num-col">
                    <span className="problem-dot" aria-hidden="true" />
                    <span className="problem-num">{item.number}</span>
                  </div>
                  <div>
                    <h3 className="problem-row-title">{item.title}</h3>
                    <p className="problem-row-detail">{item.detail}</p>
                    <p className="problem-row-opportunity">
                      <span className="problem-opportunity-label">Oportunidad</span>
                      <span>{item.opportunity}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
