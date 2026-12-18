import { useEffect } from 'react';

/**
 * Adds the `visible` class to every [data-animate] element once it scrolls
 * into view. Uses IntersectionObserver instead of a raw scroll listener —
 * same visual effect as the original script.js, less work on every scroll tick.
 */
export function useScrollReveal(deps: unknown[] = []): void {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-animate]');
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
