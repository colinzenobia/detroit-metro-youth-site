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

  const text = document.querySelector('#next-text'), link = document.querySelector('#next-link');
  const next = events.find(e => !over.includes(e));
  if (next) {
    const name = next.dataset.short, days = Math.round((day(next.dataset.start) - today) / 864e5);
    text.textContent = days > 1 ? `${name} is next, in ${days} days.` : days === 1 ? `${name} is tomorrow.` : `${name} is happening now.`;
    link.textContent = `See ${name}`;
    link.href = '#' + next.id;
    document.querySelector(`.dates a[href="#${next.id}"]`).classList.add('next');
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
