// Events page: what's next, and which events are over
{
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const events = [...document.querySelectorAll('.event')];
  const over = events.filter(e => day(e.dataset.end) < today);
  over.forEach(e => {
    e.classList.add('over');
    e.querySelector('.when, .con-date, .train-date').insertAdjacentHTML('beforeend', ' <span class="wrap">that’s a wrap</span>');
    document.querySelector(`.dates a[href="#${e.id}"]`).classList.add('over');
  });

  // The countdown: the logo's sun gains rays day by day, and all 23 are lit when the event starts
  function countdown(name, when, days, WINDOW) {
    const $ = id => document.querySelector('#count-' + id), box = document.querySelector('.count');
    const RAYS = 23, start = when.split('-')[0];
    const litAt = d => d <= 0 ? RAYS : Math.min(RAYS - 1, Math.max(1, Math.round(RAYS * (1 - d / WINDOW))));
    const use = (id, i) => {
      const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      u.setAttribute('href', `images/dmy-sun.svg#${id}${i}`);
      return u;
    };
    const rays = [], beams = [];
    for (let i = 0; i < RAYS; i++) { $('rays').append(rays[i] = use('ray', i)); $('beams').append(beams[i] = use('beam', i)); }
    const show = d => {
      $('num').textContent = d > 0 ? d : 'It’s';
      $('unit').textContent = d > 1 ? 'days' : d === 1 ? 'day' : 'on';
      for (let i = 0; i < RAYS; i++) [rays[i], beams[i]].forEach(u => u.classList.toggle('on', i < litAt(d)));
    };
    $('say').textContent = days > 0 ? `${days} ${days > 1 ? 'days' : 'day'}` : 'It’s on';
    $('text').textContent = days > 1 ? `until ${name}. The sun gains rays as it gets closer, and on ${start} it’s fully lit.`
      : days === 1 ? `until ${name}. Tomorrow the whole sun lights up.` : `${name} is happening now, and the whole sun is lit.`;
    box.hidden = false;
    show(days);
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;

    // Once, when it scrolls into view: count down to today while the rays light one by one
    const from = Math.max(days + 12, Math.min(days + 40, WINDOW));
    show(from);
    new IntersectionObserver((seen, io) => {
      if (!seen.some(s => s.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now(), ms = 1500;
      const tick = t => {
        const p = Math.min(1, Math.max(0, (t - t0) / ms));
        show(Math.round(days + (from - days) * (1 - p) ** 3));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: .35 }).observe(box);
  }

  const text = document.querySelector('#next-text'), link = document.querySelector('#next-link');
  const next = events.find(e => !over.includes(e));
  if (next) {
    const name = next.dataset.short, days = Math.round((day(next.dataset.start) - today) / 864e5);
    const when = next.querySelector('time').textContent;
    text.textContent = days > 1 ? `${name} is next, ${when}.` : days === 1 ? `${name} is tomorrow.` : `${name} is happening now.`;
    link.textContent = `See ${name}`;
    link.href = '#' + next.id;
    document.querySelector(`.dates a[href="#${next.id}"]`).classList.add('next');
    // The sun starts nearly dark after the event before this one (60 days out for the first)
    const before = events[events.indexOf(next) - 1];
    countdown(name, when, days, before ? Math.max(14, Math.round((day(next.dataset.start) - day(before.dataset.end)) / 864e5)) : 60);
  } else {
    text.textContent = 'That’s a wrap on 2027. New dates are on the way.';
    link.textContent = 'Follow for new dates';
    link.href = 'https://www.instagram.com/detmetyouth/';
  }

  // Calendar menus: one open at a time, closed by a click elsewhere or Escape
  const cals = [...document.querySelectorAll('.cal')];
  document.addEventListener('click', e => cals.forEach(c => { if (!c.contains(e.target) || e.target.closest('.cal a')) c.open = false; }));
  document.addEventListener('keydown', e => {
    const c = e.key === 'Escape' && cals.find(x => x.open);
    if (c) { c.open = false; c.querySelector('summary').focus(); }
  });

  // The photos inside "2027" drift with the mouse
  const hero = document.querySelector('.year'), digits = document.querySelector('.digits');
  if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
    hero.addEventListener('pointermove', e => {
      const b = hero.getBoundingClientRect();
      digits.style.setProperty('--mx', ((e.clientX - b.left) / b.width * 2 - 1).toFixed(3));
      digits.style.setProperty('--my', ((e.clientY - b.top) / b.height * 2 - 1).toFixed(3));
    });
  }
}
