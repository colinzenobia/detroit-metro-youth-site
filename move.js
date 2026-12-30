// Photos you can grab and move, on any page: add class="grab"
{
  document.querySelectorAll('.pola, .snap, .grab').forEach(el => {
    let from = null, x = 0, y = 0;
    el.draggable = false;
    el.addEventListener('pointerdown', e => {
      if (e.button) return;
      el.setPointerCapture(e.pointerId);
      from = [e.clientX - x, e.clientY - y]; el.classList.add('drag');
    });
    el.addEventListener('pointermove', e => {
      if (!from) return;
      x = e.clientX - from[0]; y = e.clientY - from[1];
      el.style.translate = `${x}px ${y}px`;
    });
    ['pointerup', 'pointercancel'].forEach(t => el.addEventListener(t, () => { from = null; el.classList.remove('drag'); }));
  });
}
