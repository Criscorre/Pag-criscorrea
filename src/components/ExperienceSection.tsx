import { GraduationCap, Wrench } from 'lucide-react';
import {
  EDUCATION_ITEMS,
  EXPERIENCE_TIMELINE,
  TOOLS_AND_SKILLS,
} from '../data/siteData';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section id="experiencia" className="section-dark tech-grid-bg section-pad">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow dark">Experiencia profesional</span>
            <h2 className="section-title">Recorrido, formación y herramientas.</h2>
            <p className="section-lead" style={{ color: '#cdd6df' }}>
              Trayectoria en retail, ecommerce y operaciones digitales, complementada con formación
              técnica, análisis de datos e inteligencia artificial aplicada.
            </p>
          </div>

          <div className="experience-layout">
            <div className="timeline" aria-label="Línea de tiempo profesional">
              {EXPERIENCE_TIMELINE.map((item) => (
                <article
                  key={item.id}
                  className={`timeline-item${item.current ? ' is-current' : ''}`}
                >
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-meta">
                    <span className="timeline-period">{item.period}</span>
                    {item.current && <span className="timeline-badge">Actualidad</span>}
                  </div>
                  <h3 className="timeline-company">{item.company}</h3>
                  <div className="timeline-role">{item.roleLabel}</div>
                  <p className="timeline-desc">{item.description}</p>
                </article>
              ))}
            </div>

            <aside className="exp-side-stack">
              <div className="panel-dark">
                <div className="panel-heading">
                  <GraduationCap size={17} />
                  <span>Formación y certificaciones</span>
                </div>
                <div className="edu-list">
                  {EDUCATION_ITEMS.map((edu) => (
                    <div key={edu.title} className="edu-item">
                      <div className="edu-cat">{edu.category}</div>
                      <div className="edu-title">{edu.title}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel-dark">
                <div className="panel-heading">
                  <Wrench size={17} />
                  <span>Herramientas y conocimientos</span>
                </div>
                <div className="tools-cloud">
                  {TOOLS_AND_SKILLS.map((tool) => (
                    <span key={tool} className="tool-chip">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
