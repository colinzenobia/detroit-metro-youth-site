// The photo pile: drag or tap the top print, or use the button
{
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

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
