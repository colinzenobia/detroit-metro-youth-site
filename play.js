// Spray paint on the home page wall
{
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // ---- Spray paint on the wall ----
  const wall = $('.wall-sec'), canvas = $('.paint'), ctx = canvas.getContext('2d');
  const go = $('.can-go'), set = $('.can-set'), cans = $$('.can');
  let color = '', last = null, drips = [], timer = 0, scale = 1;
  $('.cans').hidden = false;

  const size = () => {
    const w = wall.clientWidth, h = wall.clientHeight;
    scale = Math.min(devicePixelRatio || 1, 1.5);
    if (canvas.width === Math.round(w * scale) && canvas.height === Math.round(h * scale)) return;
    const old = document.createElement('canvas');
    old.width = canvas.width; old.height = canvas.height;
    old.getContext('2d').drawImage(canvas, 0, 0);
    canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale);
    if (old.width) ctx.drawImage(old, 0, 0, canvas.width, canvas.height);
  };
  const pick = b => {
    cans.forEach(c => c.setAttribute('aria-pressed', c === b));
    color = getComputedStyle(b).backgroundColor;
  };
  const paintMode = on => {
    if (on) { size(); pick(cans.find(c => c.getAttribute('aria-pressed') === 'true')); }
    wall.classList.toggle('painting', on);
    go.hidden = on; set.hidden = !on;
    go.setAttribute('aria-expanded', on);
    (on ? cans[0] : go).focus({ preventScroll: true });
  };
  go.addEventListener('click', () => paintMode(true));
  $('.can-done').addEventListener('click', () => paintMode(false));
  $('.can-clear').addEventListener('click', () => { drips = []; ctx.clearRect(0, 0, canvas.width, canvas.height); });
  cans.forEach(b => b.addEventListener('click', () => pick(b)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !set.hidden) paintMode(false); });
  addEventListener('resize', () => { if (canvas.width && wall.classList.contains('painting')) size(); });

  const puff = (x, y) => {
    const r = Math.max(15, wall.clientWidth * .015) * scale;
    ctx.fillStyle = color;
    ctx.globalAlpha = .5;
    ctx.beginPath(); ctx.arc(x, y, r * .62, 0, 7); ctx.fill();
    ctx.globalAlpha = .75;
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * 6.283, d = r * (.5 + Math.random() * Math.random() * 1.7);
      const s = (Math.random() * 1.5 + .5) * scale;
      ctx.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d, s, s);
    }
    ctx.globalAlpha = 1;
  };
  // The logo stencil: one tap sprays the whole logo
  const stencil = $('.stencil'), logo = new Image();
  let stamping = false;
  stencil.addEventListener('click', e => {
    stencil.setAttribute('aria-pressed', stamping = !stamping);
    logo.src ||= 'images/dmy.svg';
    // From the keyboard there is no wall to tap, so spray one in the middle
    if (stamping && !e.detail) logo.decode().then(() => stamp(canvas.width / 2, canvas.height / 2));
  });
  const stamp = (x, y) => {
    if (!logo.complete || !logo.naturalWidth) return;
    const w = Math.max(170, wall.clientWidth * .24) * scale, h = w * 1137 / 1175, pad = w * .12;
    const cut = document.createElement('canvas'), c = cut.getContext('2d');
    cut.width = w + pad * 2; cut.height = h + pad * 2;
    c.drawImage(logo, pad, pad, w, h);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = color; c.fillRect(0, 0, cut.width, cut.height);
    ctx.save();
    ctx.translate(x, y); ctx.rotate((Math.random() - .5) * .28);
    ctx.shadowColor = color; ctx.shadowBlur = 9 * scale;
    ctx.drawImage(cut, -cut.width / 2, -cut.height / 2);
    ctx.shadowBlur = 0; ctx.fillStyle = color;
    for (let i = 0; i < 170; i++) {
      const a = Math.random() * 6.283, d = w * (.36 + Math.random() * .3), s = (Math.random() * 2 + .5) * scale;
      ctx.globalAlpha = .3 + Math.random() * .6;
      ctx.fillRect(Math.cos(a) * d, Math.sin(a) * d, s, s);
    }
    ctx.restore();
    for (const dx of [-.2, .02, .17]) drip(x + w * dx, y + h * .46);
  };
  const at = e => { const b = canvas.getBoundingClientRect(); return [(e.clientX - b.left) * scale, (e.clientY - b.top) * scale]; };
  const stroke = e => {
    const [x, y] = at(e), [px, py] = last || [x, y];
    const n = Math.max(1, Math.ceil(Math.hypot(x - px, y - py) / (6 * scale)));
    for (let i = 1; i <= n; i++) puff(px + (x - px) * i / n, py + (y - py) * i / n);
    if (Math.random() < .07) drip(x, y);
    last = [x, y];
  };
  const drip = (x, y) => {
    drips.push({ x, y, left: (40 + Math.random() * 110) * scale, w: (2 + Math.random() * 3) * scale, c: color });
    if (!timer) timer = requestAnimationFrame(run);
  };
  const run = () => {
    drips = drips.filter(d => {
      const step = calm ? d.left : Math.min(d.left, 1.6 * scale);
      ctx.strokeStyle = d.c; ctx.lineWidth = d.w; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x, d.y += step); ctx.stroke();
      return (d.left -= step) > 0;
    });
    timer = drips.length ? requestAnimationFrame(run) : 0;
  };
  canvas.addEventListener('pointerdown', e => {
    if (e.button) return;
    if (stamping) return stamp(...at(e));
    canvas.setPointerCapture(e.pointerId);
    last = null; stroke(e); drip(...at(e));
  });
  canvas.addEventListener('pointermove', e => { if (last) (e.getCoalescedEvents?.() || [e]).forEach(stroke); });
  ['pointerup', 'pointercancel'].forEach(t => canvas.addEventListener(t, () => { last = null; }));
}
