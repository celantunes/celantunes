// Roteamento mínimo, sem dependências: o site é uma SPA estática.
// A rota de parceiros usa hash para funcionar em qualquer hospedagem (sem rewrite no servidor).
// Também aceita /parceiros quando o host tiver fallback para index.html.
export const PARTNERS_HREF = '/#/parceiros';
export const PARTNERS_PATH = '/parceiros';

export function getRoute() {
  if (typeof window === 'undefined') return 'home';

  const hash = window.location.hash.replace(/^#/, '').replace(/\/+$/, '');
  if (hash === PARTNERS_PATH) return 'partners';

  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === PARTNERS_PATH) return 'partners';

  return 'home';
}
