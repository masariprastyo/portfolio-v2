const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Benar kalau animasi dijeda lewat tombol atau pengaturan perangkat.
export const still = () => calm.matches || document.documentElement.dataset.motion === 'off';

// Jalankan `step` berulang selama elemen terlihat di layar dan animasi tidak dijeda.
export const whileVisible = (el: Element, every: number, step: () => void) => {
  let visible = false, resumeAt = 0;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 }).observe(el);
  setInterval(() => {
    if (visible && !document.hidden && !still() && performance.now() > resumeAt) step();
  }, every);
  return { hold: (ms: number) => { resumeAt = performance.now() + ms; } };
};
