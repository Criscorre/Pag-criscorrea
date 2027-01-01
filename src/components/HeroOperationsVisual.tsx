import { useEffect, useState } from 'react';
import { METHODOLOGY_CONTENT, SITE_CONFIG, VALUE_CONTENT } from '../data/siteData';

export function HeroOperationsVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % VALUE_CONTENT.pillars.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activePillar = VALUE_CONTENT.pillars[activeIndex];

  return (
    <div
      className="ops-blueprint"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Arquitectura operativa de eficiencia ecommerce"
    >
      <div className="ops-blueprint-top">
        <span className="ops-blueprint-code">{METHODOLOGY_CONTENT.brandCode}</span>
        <span className="ops-blueprint-status">
          <span className="ops-pulse-dot" aria-hidden="true" />
          <span>SISTEMA INTEGRAL</span>
        </span>
      </div>

      {/* Composición geométrica de operación conectada */}
      <div className="ops-diagram-wrap">
        <svg viewBox="0 0 420 175" className="ops-diagram-svg" aria-hidden="true">
          <defs>
            <linearGradient id="opsGradLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#DBFE01" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#DBFE01" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FF2801" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Grilla geométrica de fondo */}
          <line x1="20" y1="88" x2="400" y2="88" stroke="rgba(237,242,246,0.08)" strokeWidth="1" />
          <line x1="210" y1="16" x2="210" y2="160" stroke="rgba(237,242,246,0.08)" strokeWidth="1" />
          <circle cx="210" cy="88" r="64" fill="none" stroke="rgba(219,254,1,0.14)" strokeDasharray="4 4" />

          {/* Curva de eficiencia y crecimiento */}
          <path
            d="M 28 140 C 100 136, 145 108, 210 88 C 275 68, 325 36, 392 22"
            fill="none"
            stroke="url(#opsGradLine)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Puntos de las 4 etapas */}
          <circle cx="66" cy="133" r="5" fill={activeIndex === 0 ? '#DBFE01' : '#172731'} stroke="#DBFE01" strokeWidth="2" />
          <circle cx="152" cy="108" r="5" fill={activeIndex === 1 ? '#DBFE01' : '#172731'} stroke="#DBFE01" strokeWidth="2" />
          <circle cx="268" cy="66" r="5" fill={activeIndex === 2 ? '#DBFE01' : '#172731'} stroke="#DBFE01" strokeWidth="2" />
          <circle cx="364" cy="30" r="5.5" fill={activeIndex === 3 ? '#FF2801' : '#172731'} stroke="#FF2801" strokeWidth="2" />
        </svg>
      </div>

      {/* Selector de pilares */}
      <div className="ops-pillar-tabs" role="tablist" aria-label="Pilares de operación digital">
        {VALUE_CONTENT.pillars.map((pillar, index) => (
          <button
            key={pillar.id}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            className={`ops-pillar-tab${index === activeIndex ? ' is-active' : ''}`}
            onClick={() => {
              setActiveIndex(index);
              setPaused(true);
            }}
          >
            <span className="ops-pillar-num">{pillar.number}</span>
            <span className="ops-pillar-label">{pillar.title}</span>
          </button>
        ))}
      </div>

      <div className="ops-detail-panel">
        <div className="ops-detail-title">{activePillar.title}</div>
        <p className="ops-detail-desc">{activePillar.description}</p>
      </div>

      <div className="ops-blueprint-footer">
        <p>{SITE_CONFIG.guidingConcept}</p>
      </div>
    </div>
  );
}
