import { ABOUT_CONTENT } from '../data/siteData';
import { AboutTopology } from './AboutTopology';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="sobre-mi" className="section-light section-pad">
      <div className="container">
        <Reveal>
          <div className="about-grid">
            <div>
              <AboutTopology />
            </div>

            <div>
              <span className="section-eyebrow">{ABOUT_CONTENT.eyebrow}</span>

              <h2 className="section-title" style={{ marginBottom: 24 }}>
                {ABOUT_CONTENT.title}
              </h2>

              <div className="about-copy">
                {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="about-profile-grid">
                {ABOUT_CONTENT.highlights.map((item) => (
                  <div key={item.label} className="about-stat-card">
                    <div className="about-stat-label">{item.label}</div>
                    <div className="about-stat-value">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
