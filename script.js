const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();


// Draw the SVG signature path-by-path, with a small overlap for natural flow.
(() => {
  const strokes = [...document.querySelectorAll('.signature-stroke')];
  if (!strokes.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let startAt = 120;

  strokes.forEach((path) => {
    const length = path.getTotalLength();

    if (reducedMotion) {
      path.style.strokeDasharray = 'none';
      path.style.strokeDashoffset = 0;
      return;
    }

    const duration = Math.max(220, Math.min(1400, length * 3.4));
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;

    path.animate(
      [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
      { duration, delay: startAt, easing: 'linear', fill: 'forwards' }
    );

    startAt += Math.max(85, duration * 0.62);
  });
})();
