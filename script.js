// Detroit Metro Youth home page
{
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  // Events: a card drops off the day after its data-end date, and the ticker follows.
  const now = new Date();
  const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  const cards = $$('.card');
  cards.forEach(c => { if (c.dataset.end < today) c.remove(); });
  const live = cards.filter(c => c.isConnected);
  if (live.length) {
    live[0].classList.add('lead');
    $$('.ticker-run span').forEach(s => {
      s.textContent = live.map(c => `${c.dataset.short} ${$('time', c).textContent}   +   `).join('').repeat(live.length < 4 ? 3 : 1);
    });
  } else {
    $('.ticker').remove();
    $('.cards').innerHTML = '<p>New dates are on the way. Check Instagram @detmetyouth.</p>';
  }

  // Scrolling dates: click to pause
  $('.ticker')?.addEventListener('click', e => {
    const b = e.currentTarget;
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  });

  // Event cards: arrow buttons
  const strip = $('.cards');
  const smooth = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';
  $$('.arrow').forEach(b => b.addEventListener('click', () =>
    strip.scrollBy({ left: b.dataset.dir * 396, behavior: smooth })));

  const arrows = () => $$('.arrow').forEach(b => { b.hidden = strip.scrollWidth <= strip.clientWidth + 4; });
  arrows();
  addEventListener('resize', arrows);

  // Email signup: put your email tool's address in the form's action="" and it sends there.
  const form = $('.flyer form');
  form.addEventListener('submit', e => {
    if (form.getAttribute('action')) return;
    e.preventDefault();
    $('.note').textContent = 'Email signup isn’t open yet. For now, follow @detmetyouth on Instagram for dates.';
  });
}
