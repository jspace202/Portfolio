const motion = matchMedia('(prefers-reduced-motion: no-preference)');

if ('IntersectionObserver' in window) {
  const visible = new Set<HTMLElement>();
  const timers = new Map<HTMLElement, number>();

  const schedule = (element: HTMLElement, delay: number) => {
    timers.set(element, window.setTimeout(() => {
      const duration = 140 + Math.random() * 120;
      const shift = (Math.random() < 0.5 ? -1 : 1) * (0.055 + Math.random() * 0.065);
      element.style.setProperty('--shift', `${shift}em`);
      element.style.setProperty('--glitch-duration', `${duration}ms`);
      element.classList.add('glitch');
      timers.set(element, window.setTimeout(() => {
        element.classList.remove('glitch');
        schedule(element, 3000 + Math.random() * 5000);
      }, duration));
    }, delay));
  };

  const update = (element: HTMLElement) => {
    if (visible.has(element) && motion.matches && !document.hidden) {
      if (!timers.has(element)) {
        const delay = element.closest('.hero') ? 1500 + Math.random() * 6000 : 750 + Math.random() * 500;
        schedule(element, delay);
      }
      return;
    }

    window.clearTimeout(timers.get(element));
    timers.delete(element);
    element.classList.remove('glitch');
  };

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!(target instanceof HTMLElement)) continue;
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
      update(target);
    }
  });

  document.querySelectorAll('[data-text]').forEach((element) => observer.observe(element));
  motion.addEventListener('change', () => visible.forEach(update));
  document.addEventListener('visibilitychange', () => visible.forEach(update));
}
