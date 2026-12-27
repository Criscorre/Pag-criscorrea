import { Mail } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteData';
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from './SocialIcons';

export function Footer() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill,
  )}`;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className="brand-mark" style={{ fontSize: '1rem' }}>
            <span className="brand-name">{SITE_CONFIG.brandName}</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#9fb0c2' }}>
            {SITE_CONFIG.centralConcept}
          </p>
        </div>

        <nav aria-label="Navegación pie de página" style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              style={{ fontSize: '0.85rem', color: '#b7c3cf' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-socials" aria-label="Redes sociales y contacto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-btn"
            aria-label="WhatsApp"
            title="WhatsApp"
          >
            <WhatsAppIcon size={17} />
          </a>
          <a
            href={SITE_CONFIG.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <LinkedinIcon size={17} />
          </a>
          <a
            href={SITE_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-btn"
            aria-label="Instagram"
            title="Instagram"
          >
            <InstagramIcon size={17} />
          </a>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="footer-social-btn"
            aria-label="Email"
            title="Email"
          >
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
