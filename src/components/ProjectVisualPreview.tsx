import type { ProjectVisualType } from '../data/siteData';

interface ProjectVisualPreviewProps {
  type: ProjectVisualType;
  expanded?: boolean;
}

export function ProjectVisualPreview({ type, expanded = false }: ProjectVisualPreviewProps) {
  const heightClass = expanded ? 'preview-frame preview-frame-lg' : 'preview-frame';

  if (type === 'storefront') {
    return (
      <div className={heightClass} aria-hidden="true">
        <div className="pv-topbar">
          <span className="pv-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-url">mitienda.tiendanube.com</span>
        </div>
        <div className="pv-store-layout">
          <div className="pv-sidebar">
            <div className="pv-bar w-70" />
            <div className="pv-bar w-50 muted" />
            <div className="pv-bar w-60 muted" />
            <div className="pv-bar w-45 muted" />
          </div>
          <div className="pv-grid-2">
            <div className="pv-card-box">
              <div className="pv-thumb" />
              <div className="pv-bar w-80" />
              <div className="pv-price">Disponible</div>
            </div>
            <div className="pv-card-box">
              <div className="pv-thumb cyan" />
              <div className="pv-bar w-70" />
              <div className="pv-price">Destacado</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'dashboard') {
    return (
      <div className={heightClass} aria-hidden="true">
        <div className="pv-topbar">
          <span className="pv-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-url">Power BI · Inversión, Ventas y ROAS</span>
        </div>
        <div className="pv-dash-layout">
          <div className="pv-kpi-strip">
            <div className="pv-kpi-chip">
              <span>Inversión</span>
              <strong>$ 950k</strong>
            </div>
            <div className="pv-kpi-chip">
              <span>Ventas</span>
              <strong>$ 4.85M</strong>
            </div>
            <div className="pv-kpi-chip">
              <span>ROAS</span>
              <strong>5.1x</strong>
            </div>
          </div>
          <svg viewBox="0 0 280 72" className="pv-svg-chart">
            <rect x="14" y="42" width="18" height="24" rx="3" fill="rgba(219,254,1,0.24)" />
            <rect x="44" y="32" width="18" height="34" rx="3" fill="rgba(219,254,1,0.42)" />
            <rect x="74" y="36" width="18" height="30" rx="3" fill="rgba(219,254,1,0.34)" />
            <rect x="104" y="20" width="18" height="46" rx="3" fill="rgba(255,40,1,0.72)" />
            <rect x="134" y="25" width="18" height="41" rx="3" fill="rgba(219,254,1,0.68)" />
            <rect x="164" y="12" width="18" height="54" rx="3" fill="#DBFE01" />
            <path
              d="M200 50 L220 38 L242 42 L268 16"
              fill="none"
              stroke="#EDF2F6"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="268" cy="16" r="3.5" fill="#FF2801" />
          </svg>
        </div>
      </div>
    );
  }

  if (type === 'automation') {
    return (
      <div className={heightClass} aria-hidden="true">
        <div className="pv-topbar">
          <span className="pv-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-url">Flujo Automatizado · OMS</span>
        </div>
        <div className="pv-flow-layout">
          <div className="pv-flow-pill">Pedido recibido</div>
          <span className="pv-arrow">→</span>
          <div className="pv-flow-pill active">Control horario</div>
          <span className="pv-arrow">→</span>
          <div className="pv-flow-pill">Alerta & Cierre</div>
        </div>
      </div>
    );
  }

  if (type === 'marketplace') {
    return (
      <div className={heightClass} aria-hidden="true">
        <div className="pv-topbar">
          <span className="pv-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-url">Looker Studio · Canales (ROAS 4.6x)</span>
        </div>
        <div className="pv-dash-layout">
          <div className="pv-split-bars">
            <div>
              <div className="pv-split-label">
                <span>Tienda Propia ($ 1.73M)</span>
                <span>58%</span>
              </div>
              <div className="pv-track">
                <div className="pv-fill" style={{ width: '58%' }} />
              </div>
            </div>
            <div>
              <div className="pv-split-label">
                <span>Mercado Libre ($ 1.26M)</span>
                <span>42%</span>
              </div>
              <div className="pv-track">
                <div className="pv-fill secondary" style={{ width: '42%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'assistant') {
    return (
      <div className={heightClass} aria-hidden="true">
        <div className="pv-topbar">
          <span className="pv-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-url">Mesa de Soporte · Clasificación</span>
        </div>
        <div className="pv-triage-layout">
          <div className="pv-triage-row">
            <span className="pv-tag-ok">Envío</span>
            <div className="pv-bar w-70" />
          </div>
          <div className="pv-triage-row">
            <span className="pv-tag-ok">Cambio</span>
            <div className="pv-bar w-60" />
          </div>
          <div className="pv-triage-row">
            <span className="pv-tag-ok">Factura</span>
            <div className="pv-bar w-50" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={heightClass} aria-hidden="true">
      <div className="pv-topbar">
        <span className="pv-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pv-url">app.gestioncomercial.ar</span>
      </div>
      <div className="pv-webapp-layout">
        <div className="pv-web-row">
          <div className="pv-bar w-60" />
          <span className="pv-badge-sm">Confirmado</span>
        </div>
        <div className="pv-web-row">
          <div className="pv-bar w-50" />
          <span className="pv-badge-sm cyan">En proceso</span>
        </div>
        <div className="pv-web-row">
          <div className="pv-bar w-70" />
          <span className="pv-badge-sm">Entregado</span>
        </div>
      </div>
    </div>
  );
}
