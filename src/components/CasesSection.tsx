import { CASES_CONTENT } from '../data/siteData';
import { Reveal } from './Reveal';

/** Se muestra solo cuando hay casos reales cargados en CASES_CONTENT.cases. */
export function CasesSection() {
  if (CASES_CONTENT.cases.length === 0) return null;

  return (
    <section id="casos" className="section-light section-pad">
      <div className="container">
        <Reveal>
          <div className="section-header-split">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-eyebrow">{CASES_CONTENT.eyebrow}</span>
              <h2 className="section-title">{CASES_CONTENT.title}</h2>
            </div>
            <p className="section-lead text-graphite">{CASES_CONTENT.lead}</p>
          </div>

          <div className="cases-grid">
            {CASES_CONTENT.cases.map((item) => (
              <article key={`${item.sector}-${item.result}`} className="case-card">
                <span className="case-sector">{item.sector}</span>
                <dl className="case-steps">
                  <div>
                    <dt>Desafío</dt>
                    <dd>{item.challenge}</dd>
                  </div>
                  <div>
                    <dt>Transformación</dt>
                    <dd>{item.intervention}</dd>
                  </div>
                </dl>
                <p className="case-result">{item.result}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
