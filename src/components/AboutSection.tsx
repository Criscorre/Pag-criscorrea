import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, SITE_CONFIG } from '../data/siteData';
import { Reveal } from './Reveal';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="sobre-mi" className="section-light section-pad">
      <div className="container">
        <Reveal>
          <div className="about-asymmetric-grid">
            <div>
              <span className="section-eyebrow">{ABOUT_CONTENT.eyebrow}</span>
              <h2 className="section-title" style={{ marginBottom: 24 }}>
                {ABOUT_CONTENT.title}
              </h2>

              <div className="about-copy">
                {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'about-lead-name' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="about-axes-row" aria-label="Ámbitos de experiencia">
                {ABOUT_CONTENT.axes.map((axis) => (
                  <span key={axis} className="about-axis-tag">
                    {axis}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: 28 }}>
                <a href="#contacto" className="inline-cta-dark">
                  <span>Conversemos sobre tu operación</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <figure className="about-portrait-frame" style={{ margin: 0 }}>
              <div className="about-portrait-media">
                {!imgError ? (
                  <img
                    src={SITE_CONFIG.portrait.src}
                    alt={SITE_CONFIG.portrait.alt}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="about-portrait-placeholder">
                    <span className="about-portrait-monogram" aria-hidden="true">
                      CC
                    </span>
                    <div className="about-portrait-name">{SITE_CONFIG.fullName}</div>
                    <p className="about-portrait-note">{SITE_CONFIG.portrait.slotNote}</p>
                  </div>
                )}
              </div>
              <figcaption className="about-portrait-caption">
                <span>{SITE_CONFIG.portrait.caption}</span>
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
