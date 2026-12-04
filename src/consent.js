// Consentimento de cookies (LGPD) + carregamento condicional do Google Analytics 4.
// O GA só é inicializado depois de um "aceitar" explícito do visitante.

export const CONSENT_KEY = 'celantunes.consent.v1';
const runtimeEnv = (typeof window !== 'undefined' && window.__ENV__) || {};
export const GA_MEASUREMENT_ID = (
  runtimeEnv.GA_MEASUREMENT_ID ||
  process.env.REACT_APP_GA_MEASUREMENT_ID ||
  ''
).trim();
// O consentimento é renovado a cada 12 meses.
const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

const GA_DISABLE_KEY = GA_MEASUREMENT_ID ? `ga-disable-${GA_MEASUREMENT_ID}` : null;

export function readConsent() {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || (parsed.status !== 'granted' && parsed.status !== 'denied')) {
      return null;
    }
    const savedAt = parsed.date ? new Date(parsed.date).getTime() : 0;
    if (!savedAt || Number.isNaN(savedAt) || Date.now() - savedAt > CONSENT_MAX_AGE_MS) {
      return null;
    }
    return parsed;
  } catch (error) {
    return null;
  }
}

export function saveConsent(status) {
  const payload = { status, date: new Date().toISOString(), version: 1 };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
  } catch (error) {
    // Armazenamento indisponível (modo privado/restrito): segue sem persistir.
  }
  return payload;
}

let analyticsLoaded = false;

export function hasAnalyticsConfigured() {
  return Boolean(GA_MEASUREMENT_ID);
}

export function loadAnalytics() {
  if (analyticsLoaded || !GA_MEASUREMENT_ID || typeof window === 'undefined') return;
  analyticsLoaded = true;

  window[GA_DISABLE_KEY] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    anonymize_ip: true,
    send_page_view: true
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.onerror = () => {
    analyticsLoaded = false;
  };
  document.head.appendChild(script);
}

// Revoga a medição sem recarregar a página e remove os cookies do GA.
export function revokeAnalytics() {
  if (!GA_MEASUREMENT_ID) return;
  window[GA_DISABLE_KEY] = true;

  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid') {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${window.location.hostname}; SameSite=Lax`;
    }
  });
}

// Eventos só são enviados se o GA estiver carregado (ou seja, com consentimento).
export function trackEvent(name, params = {}) {
  if (!analyticsLoaded || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

// Registra navegação entre rotas da SPA após o carregamento inicial.
export function trackPageView(pagePath, pageTitle) {
  if (!analyticsLoaded || !GA_MEASUREMENT_ID || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle || document.title
  });
}
