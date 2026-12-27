import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_CONTENT, SITE_CONFIG } from '../data/siteData';
import { CyanPulseCanvas } from './CyanPulseCanvas';
import { HeroShowcase } from './HeroShowcase';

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
              <span className="hero-value-label">Propuesta de valor</span>
              <p className="hero-value-text">{SITE_CONFIG.valueProposition}</p>
            </div>

            <div className="hero-actions">
              <a href="#contacto" className="btn btn-cyan">
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight size={17} />
              </a>
              <a href="#experiencia" className="btn btn-outline-dark">
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowDownRight size={17} />
              </a>
            </div>
          </div>

          <div>
            <HeroShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
