const hero = document.querySelector<HTMLElement>('.hero');
const canvas = hero?.querySelector('canvas');
const context = canvas?.getContext('2d');

if (hero && canvas && context) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const turn = Math.PI * 2;
  const layers = Array.from({ length: 280 }, (_, index) => {
    const angle = index * turn / 280;
    return { angle, x: Math.cos(angle), y: Math.sin(angle), a: 0, b: 0, c: 0, d: 0 };
  });
  const ordered = [...layers].sort((a, b) => b.x - a.x);
  const major = 0.337;
  const minor = 0.217;
  let visible = false;
  let frame = 0;
  let previous = 0;
  let time = 0;
  let size = 0;
  let nextGlitch = 1.5 + Math.random() * 2;
  let glitchEnd = 0;
  const textGlitches = Array.from(hero.querySelectorAll<HTMLElement>('[data-text]'), element => ({
    element,
    next: 1.5 + Math.random() * 6,
    end: 0,
    shift: 0,
  }));
  let bands: { top: number; height: number; shift: number }[] = [];

  const glitch = () => {
    if (time >= nextGlitch) {
      glitchEnd = time + 0.14 + Math.random() * 0.12;
      nextGlitch = glitchEnd + 3 + Math.random() * 5;
      const center = 0.2 + Math.random() * 0.6;
      bands = Array.from({ length: 6 }, () => ({
        top: center + (Math.random() - 0.5) * 0.24,
        height: 0.003 + Math.random() ** 2 * 0.025,
        shift: (Math.random() - 0.5) * 0.14,
      }));
    }
    if (time >= glitchEnd) return;

    const recoil = time > glitchEnd - 0.08 ? -0.4 : 1;
    context.resetTransform();
    for (const band of bands) {
      const top = Math.round(band.top * size);
      const height = Math.max(1, Math.round(band.height * size));
      context.save();
      context.beginPath();
      context.rect(0, top, size, height);
      context.clip();
      context.globalCompositeOperation = 'copy';
      context.drawImage(canvas, Math.round(band.shift * size * recoil), 0);
      context.restore();
    }
  };

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const elapsed = now - previous;
    if (elapsed < 1000 / 32) return;
    previous = now;
    time += Math.min(elapsed, 64) / 1000;

    if (size !== canvas.width) canvas.width = canvas.height = size;
    const scale = size / 2;
    const tilt = 0.82 + 0.09 * Math.sin(time * 0.42);
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);
    const rotation = 0.44 + 0.09 * Math.sin(time * 0.31);
    const twist = time * 0.38;
    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.translate(scale, scale);
    context.scale(scale, scale);
    context.rotate(rotation);

    for (const layer of layers) {
      const phase = layer.angle * 1.5 - twist;
      const radial = Math.cos(phase);
      const axial = Math.sin(phase);
      layer.a = major * (radial * layer.x * cosTilt + axial * sinTilt);
      layer.b = major * radial * layer.y;
      layer.c = minor * (radial * sinTilt - axial * layer.x * cosTilt);
      layer.d = -minor * axial * layer.y;
    }

    context.beginPath();
    for (const side of [-1, 1]) {
      for (const { angle, x, y, a, b, c, d } of layers) {
        const u = a * x + b * y * cosTilt;
        const v = c * x + d * y * cosTilt;
        const extent = side * 0.995 / Math.hypot(u, v);
        const px = 0.64 * x * cosTilt + extent * (a * u + c * v);
        const py = 0.64 * y + extent * (b * u + d * v);
        if (angle === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
    }
    context.fillStyle = '#111';
    context.fill('evenodd');

    for (const { angle, x, y, a, b, c, d } of ordered) {
      const phase = angle * 1.5 - twist;
      const radial = Math.cos(phase);
      const axial = Math.sin(phase);
      const light = 0.5 + 0.5 * Math.cos(angle * 3 - twist * 1.6);
      const shine = 58 + 194 * light ** 3;
      context.save();
      context.transform(a, b, c, d, 0.64 * x * cosTilt, 0.64 * y);
      const graphite = context.createLinearGradient(-radial, axial, radial, -axial);
      graphite.addColorStop(0, '#101012');
      graphite.addColorStop(0.32, '#252526');
      graphite.addColorStop(0.62, '#090909');
      graphite.addColorStop(0.9, `hsl(0 0% ${8 + light ** 3 * 26}%)`);
      graphite.addColorStop(1, '#151515');
      context.beginPath();
      context.arc(0, 0, 1, 0, turn);
      context.fillStyle = graphite;
      context.fill();
      context.restore();
      context.lineWidth = 0.0042;
      context.strokeStyle = `rgb(${shine} ${shine} ${shine} / ${0.82 - x * sinTilt * 0.2})`;
      context.stroke();
    }
    glitch();
    for (const text of textGlitches) {
      if (time >= text.next) {
        text.end = time + 0.14 + Math.random() * 0.12;
        text.next = text.end + 3 + Math.random() * 5;
        text.shift = (Math.random() < 0.5 ? -1 : 1) * (0.055 + Math.random() * 0.065);
      }
      if (!text.shift) continue;
      if (time >= text.end) {
        text.element.classList.remove('glitch');
        text.shift = 0;
        continue;
      }
      const recoil = time > text.end - 0.08 ? -0.4 : 1;
      text.element.style.setProperty('--shift', `${text.shift * recoil}em`);
      text.element.classList.add('glitch');
    }
    canvas.hidden = false;
  };

  const update = () => {
    cancelAnimationFrame(frame);
    for (const { element } of textGlitches) element.classList.remove('glitch');
    if (!motion.matches) canvas.hidden = true;
    if (visible && motion.matches && !document.hidden) {
      previous = 0;
      frame = requestAnimationFrame(draw);
    }
  };

  const sculpture = canvas.parentElement!;
  new ResizeObserver(([entry]) => {
    size = Math.round(entry.contentRect.width * Math.min(2.5, Math.max(2, devicePixelRatio)));
  }).observe(sculpture);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(sculpture);
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
}
