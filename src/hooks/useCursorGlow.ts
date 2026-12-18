import { useEffect, type RefObject } from 'react';

/** Attaches the smooth mouse-follow glow effect to the given element ref. */
export function useCursorGlow(ref: RefObject<HTMLDivElement>): void {
  useEffect(() => {
    const glowEl = ref.current;
    if (!glowEl) return;

    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;
    let frameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      glowEl.classList.add('active');
    };
    const handleMouseLeave = () => glowEl.classList.remove('active');

    const animate = () => {
      glowX += (mouseX - glowX) * 0.12;
      glowY += (mouseY - glowY) * 0.12;
      glowEl.style.left = `${glowX}px`;
      glowEl.style.top = `${glowY}px`;
      frameId = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    frameId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(frameId);
    };
  }, [ref]);
}
