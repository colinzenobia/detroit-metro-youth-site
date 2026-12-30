// The hands-on parts of the home page: spray paint and the photo pile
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
    canvas.setPointerCapture(e.pointerId);
    last = null; stroke(e); drip(...at(e));
  });
  canvas.addEventListener('pointermove', e => { if (last) (e.getCoalescedEvents?.() || [e]).forEach(stroke); });
  ['pointerup', 'pointercancel'].forEach(t => canvas.addEventListener(t, () => { last = null; }));

  // ---- The photo pile: drag or tap the top print, or use the button ----
  const pile = $('.pile'), next = $('.toss'), say = $('.seen .sr');
  next.hidden = false;
  let busy = false;
  const order = () => $$('.print', pile).forEach((p, i) => p.style.setProperty('--i', i));
  const toss = dir => {
    if (busy) return;
    const top = $('.print', pile);
    const done = () => {
      pile.append(top); top.style.transform = ''; order(); busy = false;
      say.textContent = $('img', $('.print', pile)).alt;
    };
    if (calm) return done();
    busy = true;
    top.classList.remove('held');
    top.style.transform = `translate(${dir * Math.min(innerWidth * .75, 900)}px,-60px) rotate(${dir * 24}deg)`;
    setTimeout(done, 260);
  };
  next.addEventListener('click', () => toss(1));
  let grab = null, dx = 0, dy = 0;
  pile.addEventListener('pointerdown', e => {
    const p = e.target.closest('.print');
    if (busy || e.button || !p || p !== $('.print', pile)) return;
    p.setPointerCapture(e.pointerId);
    grab = { p, x: e.clientX, y: e.clientY }; dx = dy = 0; p.classList.add('held');
  });
  pile.addEventListener('pointermove', e => {
    if (!grab) return;
    dx = e.clientX - grab.x; dy = e.clientY - grab.y;
    grab.p.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 22 - 3}deg)`;
  });
  const drop = cancelled => {
    if (!grab) return;
    const { p } = grab; grab = null; p.classList.remove('held');
    if (!cancelled && (Math.abs(dx) > 90 || Math.hypot(dx, dy) < 6)) toss(dx < 0 ? -1 : 1);
    else p.style.transform = '';
  };
  pile.addEventListener('pointerup', () => drop(false));
  pile.addEventListener('pointercancel', () => drop(true));
}
