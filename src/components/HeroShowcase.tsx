import { useEffect, useState } from 'react';
import { BarChart3, Check, Globe, Workflow } from 'lucide-react';

type ShowcaseTab = 'storefront' | 'dashboard' | 'automation';

const SHOWCASE_TABS: Array<{
  id: ShowcaseTab;
  label: string;
  title: string;
  caption: string;
  icon: typeof Globe;
}> = [
  {
    id: 'dashboard',
    label: 'Tablero Comercial',
    title: 'Visibilidad comercial y operativa diaria',
    caption: 'Indicadores claros para detectar oportunidades y decidir a tiempo.',
    icon: BarChart3,
  },
  {
    id: 'storefront',
    label: 'Tienda Online',
    title: 'Tiendas en Tiendanube pensadas para celular y escritorio',
    caption: 'Armado integral, diseño responsive y consultoría ecommerce para vender mejor.',
    icon: Globe,
  },
  {
    id: 'automation',
    label: 'Flujo Operativo',
    title: 'Operación conectada y sin fricción manual',
    caption: 'Circuitos automatizados que reducen errores y ahorran tiempo.',
    icon: Workflow,
  },
];

export function HeroShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('dashboard');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveTab((prev) => {
        const idx = SHOWCASE_TABS.findIndex((t) => t.id === prev);
        return SHOWCASE_TABS[(idx + 1) % SHOWCASE_TABS.length].id;
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = SHOWCASE_TABS.find((t) => t.id === activeTab) ?? SHOWCASE_TABS[0];

  return (
    <div
      className="showcase-window"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="showcase-header">
        <div className="showcase-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="showcase-tab-bar" role="tablist" aria-label="Ejemplos de soluciones">
          {SHOWCASE_TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tab.id === activeTab}
                className={`showcase-tab${tab.id === activeTab ? ' is-active' : ''}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  setPaused(true);
                }}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="showcase-body">
        <div className="showcase-title-block">
          <h3>{current.title}</h3>
          <p>{current.caption}</p>
        </div>

        {activeTab === 'dashboard' && (
          <div className="mini-ui-dashboard">
            <div className="mini-kpi-row">
              <div className="mini-kpi">
                <span className="mini-kpi-label">Inversión</span>
                <strong className="mini-kpi-value">$ 650k</strong>
                <span className="mini-kpi-delta">Pauta mensual</span>
              </div>
              <div className="mini-kpi">
                <span className="mini-kpi-label">Ventas</span>
                <strong className="mini-kpi-value">$ 2.99M</strong>
                <span className="mini-kpi-delta">+28% vs mes ant.</span>
              </div>
              <div className="mini-kpi">
                <span className="mini-kpi-label">ROAS</span>
                <strong className="mini-kpi-value">4.6x</strong>
                <span className="mini-kpi-delta">Retorno saludable</span>
              </div>
            </div>

            <div className="mini-chart-box">
              <div className="mini-chart-top">
                <span>Evolución de ventas y retorno sobre inversión</span>
                <span className="mini-chart-pill">Tiempo real</span>
              </div>
              <svg viewBox="0 0 360 110" className="mini-chart-svg" aria-hidden="true">
                <defs>
                  <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(219, 254, 1, 0.34)" />
                    <stop offset="65%" stopColor="rgba(255, 40, 1, 0.08)" />
                    <stop offset="100%" stopColor="rgba(17, 30, 38, 0.0)" />
                  </linearGradient>
                  <linearGradient id="heroLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#DBFE01" />
                    <stop offset="58%" stopColor="#FF2801" />
                    <stop offset="100%" stopColor="#DBFE01" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="28" x2="360" y2="28" stroke="rgba(237,242,246,0.06)" />
                <line x1="0" y1="58" x2="360" y2="58" stroke="rgba(237,242,246,0.06)" />
                <line x1="0" y1="88" x2="360" y2="88" stroke="rgba(237,242,246,0.06)" />
                <path
                  d="M0 90 C45 86, 65 72, 110 68 C155 64, 185 45, 225 48 C265 51, 300 24, 360 16 L360 110 L0 110 Z"
                  fill="url(#heroAreaGrad)"
                />
                <path
                  d="M0 90 C45 86, 65 72, 110 68 C155 64, 185 45, 225 48 C265 51, 300 24, 360 16"
                  fill="none"
                  stroke="url(#heroLineGrad)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx="225" cy="48" r="4" fill="#FF2801" />
                <circle cx="360" cy="16" r="4.5" fill="#EDF2F6" stroke="#DBFE01" strokeWidth="2" />
              </svg>
            </div>
          </div>
        )}

        {activeTab === 'storefront' && (
          <div className="mini-ui-store">
            <div className="mini-store-nav">
              <span className="mini-store-logo">Tiendanube</span>
              <div className="mini-store-search">Buscar producto, categoría o marca...</div>
            </div>
            <div className="mini-store-hero">
              <div>
                <span className="mini-store-badge">Diseño 100% responsive</span>
                <h4>Catálogo ordenado y compra sin fricción</h4>
                <p>Estructura clara en mobile, medios de pago conectados y gestión simple.</p>
              </div>
              <div className="mini-store-cards">
                <div className="mini-product-card">
                  <div className="mini-product-thumb" />
                  <div className="mini-product-line" />
                  <div className="mini-product-tag">En stock</div>
                </div>
                <div className="mini-product-card">
                  <div className="mini-product-thumb accent" />
                  <div className="mini-product-line" />
                  <div className="mini-product-tag">Destacado</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'automation' && (
          <div className="mini-ui-flow">
            <div className="mini-flow-step">
              <span className="mini-flow-check">
                <Check size={14} />
              </span>
              <div>
                <strong>1. Captura automática de pedidos y stock</strong>
                <span>Sincronización entre tienda online, sistema operativo y planillas</span>
              </div>
            </div>
            <div className="mini-flow-connector" aria-hidden="true" />
            <div className="mini-flow-step">
              <span className="mini-flow-check">
                <Check size={14} />
              </span>
              <div>
                <strong>2. Validación de desvíos y alertas tempranas</strong>
                <span>Aviso inmediato al equipo cuando un pedido excede su ventana</span>
              </div>
            </div>
            <div className="mini-flow-connector" aria-hidden="true" />
            <div className="mini-flow-step">
              <span className="mini-flow-check">
                <Check size={14} />
              </span>
              <div>
                <strong>3. Reporte ejecutivo actualizado al instante</strong>
                <span>Información lista para analizar resultados y tomar decisiones</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
