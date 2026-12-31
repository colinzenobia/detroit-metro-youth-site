// Shared by every page: the phone menu, and the sun on the footer logo
{
  const $ = s => document.querySelector(s);

  const menuBtn = $('.menu-btn'), links = $('.links');
  const setMenu = open => {
    links.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
}
{
  const foot = document.querySelector('.foot'), spirit = document.querySelector('.spirit');
  if (spirit) {
    const sun = document.createElement('button'), tag = document.createElement('span');
    sun.type = 'button'; sun.className = 'sun';
    sun.setAttribute('aria-label', 'Light up the sun'); sun.setAttribute('aria-pressed', 'false');
    tag.className = 'tag sun-tag'; tag.textContent = 'tap the sun'; tag.setAttribute('aria-hidden', 'true');
    sun.addEventListener('click', () => sun.setAttribute('aria-pressed', foot.classList.toggle('lit')));
    spirit.append(sun, tag);
  }
}
