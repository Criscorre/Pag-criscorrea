import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS_PORTFOLIO,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteData';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import { Reveal } from './Reveal';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProjectCategory>('Todos');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS_PORTFOLIO
      : PROJECTS_PORTFOLIO.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section id="proyectos" className="section-light section-pad">
      <div className="container">
        <Reveal>
          <div className="section-header-row">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-eyebrow">Proyectos y experiencia aplicada</span>
              <h2 className="section-title">Soluciones concretas en tiendas, tableros y procesos.</h2>
              <p className="section-lead text-graphite">
                Ejemplos reales de sitios ecommerce, tableros de gestión, automatizaciones y
                aplicaciones web pensadas para resolver problemas concretos del negocio.
              </p>
            </div>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filtrar proyectos por categoría">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill${selectedCategory === category ? ' active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div>
                  <ProjectVisualPreview type={project.visualType} />

                  <div className="project-header" style={{ marginTop: 20 }}>
                    <span className="project-cat-badge">{project.category}</span>
                    <span className="project-client-tag">{project.clientType}</span>
                  </div>

                  <h3 className="project-title">{project.name}</h3>

                  {project.metrics && (
                    <div className="project-metrics-bar" aria-label="Métricas de resultado">
                      <div className="project-metric-item">
                        <span className="project-metric-label">Inversión</span>
                        <strong className="project-metric-value">{project.metrics.investment}</strong>
                      </div>
                      <div className="project-metric-item">
                        <span className="project-metric-label">Ventas</span>
                        <strong className="project-metric-value">{project.metrics.sales}</strong>
                      </div>
                      <div className="project-metric-item highlight">
                        <span className="project-metric-label">ROAS</span>
                        <strong className="project-metric-value">{project.metrics.roas}</strong>
                      </div>
                    </div>
                  )}

                  <div className="project-fields" style={{ marginTop: 16 }}>
                    <div>
                      <div className="project-field-label">Problema o necesidad</div>
                      <p className="project-field-text">{project.problem}</p>
                    </div>
                    <div>
                      <div className="project-field-label">Solución desarrollada</div>
                      <p className="project-field-text">{project.solution}</p>
                    </div>
                    <div className="project-result-box">
                      <div className="project-field-label" style={{ color: '#111E26' }}>
                        Resultado
                      </div>
                      <p className="project-field-text" style={{ fontWeight: 500 }}>
                        {project.result}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="project-footer">
                  <div className="project-tools">
                    {project.tools.map((tool) => (
                      <span key={tool} className="project-tool-tag">
                        {tool}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="project-detail-btn"
                    onClick={() => setActiveProject(project)}
                  >
                    <span>Ver caso completo</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 18,
              }}
            >
              <span className="project-cat-badge">{activeProject.category}</span>
              <button
                type="button"
                aria-label="Cerrar detalle del proyecto"
                onClick={() => setActiveProject(null)}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(17,30,38,0.2)',
                  borderRadius: 8,
                  width: 36,
                  height: 36,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#111E26',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <ProjectVisualPreview type={activeProject.visualType} expanded />

            <h3 id="project-modal-title" style={{ fontSize: '1.5rem', marginTop: 22, marginBottom: 6 }}>
              {activeProject.name}
            </h3>
            <p style={{ fontSize: '0.875rem', color: '#5b6672', marginBottom: 18 }}>
              {activeProject.clientType}
              {activeProject.metrics?.period ? ` · ${activeProject.metrics.period}` : ''}
            </p>

            {activeProject.metrics && (
              <div className="project-metrics-bar" style={{ marginBottom: 20 }}>
                <div className="project-metric-item">
                  <span className="project-metric-label">Inversión</span>
                  <strong className="project-metric-value">{activeProject.metrics.investment}</strong>
                </div>
                <div className="project-metric-item">
                  <span className="project-metric-label">Ventas</span>
                  <strong className="project-metric-value">{activeProject.metrics.sales}</strong>
                </div>
                <div className="project-metric-item highlight">
                  <span className="project-metric-label">ROAS</span>
                  <strong className="project-metric-value">{activeProject.metrics.roas}</strong>
                </div>
              </div>
            )}

            <div className="project-fields" style={{ gap: 16 }}>
              <div>
                <div className="project-field-label">Problema o necesidad</div>
                <p className="project-field-text">{activeProject.problem}</p>
              </div>
              <div>
                <div className="project-field-label">Solución desarrollada</div>
                <p className="project-field-text">{activeProject.solution}</p>
              </div>
              <div>
                <div className="project-field-label">Puntos clave de implementación</div>
                <ul style={{ display: 'grid', gap: 8, marginTop: 6 }}>
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: '0.9125rem',
                        color: '#2e2e2e',
                      }}
                    >
                      <CheckCircle2 size={15} color="#FF2801" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="project-field-label">Herramientas utilizadas</div>
                <div className="project-tools" style={{ marginTop: 6 }}>
                  {activeProject.tools.map((tool) => (
                    <span key={tool} className="project-tool-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="project-result-box">
                <div className="project-field-label" style={{ color: '#111E26' }}>
                  Resultado obtenido
                </div>
                <p className="project-field-text" style={{ fontWeight: 500 }}>
                  {activeProject.result}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
