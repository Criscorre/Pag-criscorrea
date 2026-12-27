import { Compass, Cpu, Database, GitMerge } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

const MATRIX_NODES = [
  {
    label: 'Negocio y Canal Digital',
    detail: 'Propuesta comercial, catálogo y conversión',
    icon: Compass,
  },
  {
    label: 'Operaciones y Procesos',
    detail: 'Procedimientos claros, orden y coordinación',
    icon: GitMerge,
  },
  {
    label: 'Datos y Seguimiento',
    detail: 'Indicadores útiles para detectar oportunidades',
    icon: Database,
  },
  {
    label: 'Tecnología y Automatización',
    detail: 'Flujos digitales e implementación práctica',
    icon: Cpu,
  },
];

export function AboutTopology() {
  return (
    <div className="about-topology-card">
      <div className="about-topology-header">
        <span className="about-topology-kicker">Propuesta de valor</span>
        <p className="about-topology-quote">{SITE_CONFIG.valueProposition}</p>
      </div>

      <div className="about-topology-grid">
        {MATRIX_NODES.map((node) => {
          const Icon = node.icon;
          return (
            <div key={node.label} className="about-node">
              <div className="about-node-icon">
                <Icon size={17} color="#DBFE01" />
              </div>
              <div className="about-node-title">{node.label}</div>
              <div className="about-node-detail">{node.detail}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
