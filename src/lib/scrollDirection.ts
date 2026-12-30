export type ScrollDirection = 'down' | 'up';

let currentDirection: ScrollDirection = 'down';
let lastY = 0;
let subscribers = 0;

function handleScroll() {
  const y = Math.max(0, window.scrollY);
  const delta = y - lastY;
  // Ignora micro-oscilações (bounce do trackpad, barra elástica do iOS).
  if (Math.abs(delta) > 2) {
    currentDirection = delta > 0 ? 'down' : 'up';
    lastY = y;
  }
}

/**
 * Direção compartilhada do scroll. Um único listener passivo atende todos os
 * reveals; o IntersectionObserver de cada componente só consulta o valor.
 */
export function subscribeScrollDirection(): () => void {
  if (typeof window === 'undefined') return () => {};

  if (subscribers === 0) {
    lastY = Math.max(0, window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
  }
  subscribers += 1;

  let active = true;
  return () => {
    if (!active) return;
    active = false;
    subscribers -= 1;
    if (subscribers === 0) {
      window.removeEventListener('scroll', handleScroll);
    }
  };
}

export function getScrollDirection(): ScrollDirection {
  return currentDirection;
}
