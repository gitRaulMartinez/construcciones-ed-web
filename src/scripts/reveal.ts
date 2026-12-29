// Animaciones al hacer scroll: títulos y textos aparecen de izquierda a derecha
// (ver [data-reveal] en styles/motion.css); tarjetas y láminas se deslizan levemente.
import { animate } from 'motion/mini';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const settle: [number, number, number, number] = [0.16, 1, 0.3, 1];
const revealSelector = [
  '.section h2, .contact h2',
  '.section-head > p, .section-lead, .work-copy > p:not(.eyebrow), .professional-copy > p:not(.eyebrow), .colleagues-copy > p:not(.eyebrow), .contact-inner p:not(.eyebrow)',
  '.work-copy .text-link, .contact .button',
].join(', ');

if (typeof Element.prototype.animate === 'function' && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const target = entry.target as HTMLElement;
      observer.unobserve(target);
      // Dibujos de plano: se trazan al aparecer (ver [data-draw] en motion.css)
      if (target.dataset.draw === 'pending') {
        target.dataset.draw = 'active';
        continue;
      }
      if (target.dataset.reveal === 'pending') {
        if (reducedMotion.matches) delete target.dataset.reveal;
        else target.dataset.reveal = 'active';
        continue;
      }
      if (reducedMotion.matches) continue;

      animate(target, {
        translate: ['0 18px', '0 0'],
      }, { duration: 0.65, delay: 0.12, ease: settle });
    }
  }, { threshold: 0.15 });

  const targets = document.querySelectorAll<HTMLElement>(
    `${revealSelector}, .services .card, .professional-sheet, .credentials`,
  );
  if (!reducedMotion.matches) {
    for (const drawing of document.querySelectorAll<HTMLElement>('[data-draw]')) {
      drawing.dataset.draw = 'pending';
      observer.observe(drawing);
    }
  }
  for (const target of targets) {
    if (target.matches(revealSelector)) target.dataset.reveal = 'pending';
    observer.observe(target);
  }
}
