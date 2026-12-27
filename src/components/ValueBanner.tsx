import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

export function ValueBanner() {
  return (
    <section className="value-banner" aria-label="Propuesta de valor">
      <div className="container value-banner-inner">
        <div className="value-banner-copy">
          <span className="value-banner-kicker">{SITE_CONFIG.centralConcept}</span>
          <p className="value-banner-statement">{SITE_CONFIG.valueProposition}</p>
        </div>
        <a href="#proyectos" className="value-banner-link">
          <span>Ver casos y soluciones</span>
          <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
