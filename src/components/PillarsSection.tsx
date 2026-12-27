import { BarChart3, Bot, ShoppingBag, Workflow } from 'lucide-react';
import { WORK_PILLARS } from '../data/siteData';
import { Reveal } from './Reveal';

const PILLAR_ICONS = [ShoppingBag, Workflow, Bot, BarChart3];

export function PillarsSection() {
  return (
    <section id="areas-de-trabajo" className="section-light section-pad">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Áreas de trabajo</span>
            <h2 className="section-title">Cuatro pilares para ordenar y hacer crecer el negocio.</h2>
            <p className="section-lead text-graphite">
              Combinación de visión comercial, estructura operativa, automatización e información
              para abordar desafíos digitales de forma integral.
            </p>
          </div>

          <div className="pillars-grid">
            {WORK_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] ?? Workflow;
              return (
                <article key={pillar.number} className="pillar-card">
                  <div>
                    <div className="pillar-top">
                      <span className="pillar-code">Pilar {pillar.number}</span>
                      <div className="pillar-icon-box" aria-hidden="true">
                        <Icon size={19} strokeWidth={1.8} />
                      </div>
                    </div>

                    <h3 className="pillar-title">{pillar.title}</h3>
                    <p className="pillar-desc">{pillar.description}</p>
                  </div>

                  <ul className="pillar-topics">
                    {pillar.topics.map((topic) => (
                      <li key={topic} className="pillar-topic-item">
                        <span className="pillar-topic-bullet" aria-hidden="true" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
