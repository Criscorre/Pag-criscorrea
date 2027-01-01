import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_CONTENT, SITE_CONFIG } from '../data/siteData';
import { trackConversionEvent } from '../utils/analytics';
import { CyanPulseCanvas } from './CyanPulseCanvas';
import { HeroOperationsVisual } from './HeroOperationsVisual';

export function HeroSection() {
  return (
    <section id="inicio" className="hero-section">
      <CyanPulseCanvas />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-grid">
          <div>
            <p className="hero-eyebrow">{HERO_CONTENT.eyebrow}</p>

            <h1 className="hero-title">{HERO_CONTENT.title}</h1>
            <p className="hero-subtitle">{HERO_CONTENT.subtitle}</p>

            <div className="hero-value-box">
              <span className="hero-value-label">{HERO_CONTENT.valueLabel}</span>
              <p className="hero-value-text">{SITE_CONFIG.centralIdea}</p>
            </div>

            <div className="hero-actions">
              <a
                href="#contacto"
                className="btn btn-cyan"
                onClick={() => trackConversionEvent('cta_hero_optimize_click')}
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight size={17} />
              </a>
              <a href="#metodologia" className="btn btn-outline-dark">
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowDownRight size={17} />
              </a>
            </div>
          </div>

          <div>
            <HeroOperationsVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
