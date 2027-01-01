import { SITE_CONFIG } from '../data/siteData';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Inicializa Google Analytics 4 y/o Meta Pixel únicamente cuando
 * existen identificadores reales configurados en SITE_CONFIG.analytics.
 */
export function initAnalytics(): void {
  const { gaMeasurementId, metaPixelId } = SITE_CONFIG.analytics;

  if (gaMeasurementId && !document.getElementById('ga4-script')) {
    const script = document.createElement('script');
    script.id = 'ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaMeasurementId);
  }

  if (metaPixelId && !window.fbq) {
    const script = document.createElement('script');
    script.id = 'meta-pixel-script';
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    const fbqQueue: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[][];
      loaded?: boolean;
      version?: string;
    } = (...args: unknown[]) => {
      if (fbqQueue.callMethod) {
        fbqQueue.callMethod(...args);
      } else {
        fbqQueue.queue?.push(args);
      }
    };
    fbqQueue.queue = [];
    fbqQueue.loaded = true;
    fbqQueue.version = '2.0';
    window.fbq = fbqQueue;
    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }
}

export function trackConversionEvent(eventName: string, params?: Record<string, string>): void {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, params);
  }
}
