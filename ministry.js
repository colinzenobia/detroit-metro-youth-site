// The hands-on parts of the inner pages. Each block runs only where its page has it.
{
  const $ = s => document.querySelector(s);

  // New here: "Pick a night" shows the first event that isn't over
  const nights = [...document.querySelectorAll('.night')];
  if (nights.length) {
    const d = new Date();
    const today = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
    const next = nights.find(n => !n.dataset.end || n.dataset.end >= today);
    nights.forEach(n => { n.hidden = n !== next; });
  }

  // Student Evangelism: a tab tears off when you take it
  document.querySelectorAll('.tabs a').forEach(a => a.addEventListener('click', () => {
    a.classList.add('torn');
    setTimeout(() => { if (!$('.tabs a:not(.torn)')) document.querySelectorAll('.tabs a').forEach(t => t.classList.remove('torn')); }, 700);
  }));

  // Move the Mission: the raise slider
  const raise = $('#raise');
  if (raise) {
    const money = n => '$' + n.toLocaleString('en-US');
    const show = () => {
      const n = +raise.value;
      $('#amt').textContent = money(n);
      raise.style.setProperty('--p', n / raise.max * 100 + '%');
      $('#mover').textContent = n < 1000 ? `${money(1000 - n)} more and you’re a Mission Mover.` : n < 1500 ? 'You’re a Mission Mover.' : 'You’re a Mission Mover, Hyphen included.';
      $('#local').textContent = n ? `About ${money(Math.round(n * .4))} of that stays in local districts.` : 'Every dollar counts.';
    };
    $('.meter').hidden = false;
    raise.addEventListener('input', show);
    show();
  }

  // Bible Quizzing: finish the verse (King James Version)
  const buzz = $('#buzz');
  if (buzz) {
    const qs = [
      ['Thy word have I hid in mine heart, that I might not _ against thee.', 'Psalm 119:11', 'sin', ['speak', 'stand']],
      ['Let no man despise thy _; but be thou an example of the believers.', '1 Timothy 4:12', 'youth', ['faith', 'name']],
      ['Thy word is a _ unto my feet, and a light unto my path.', 'Psalm 119:105', 'lamp', ['guide', 'rock']],
      ['I can do all things through Christ which _ me.', 'Philippians 4:13', 'strengtheneth', ['loveth', 'leadeth']],
      ['But ye shall receive _, after that the Holy Ghost is come upon you.', 'Acts 1:8', 'power', ['peace', 'joy']],
    ];
    const lights = [...document.querySelectorAll('.lights i')], picks = $('#picks'), say = $('#say'), verse = $('#verse');
    let at = 0, right = 0, clock = 0, state = 'wait';
    $('.box').hidden = false;

    const ask = word => {
      const [text] = qs[at], [before, after] = text.split('_');
      verse.innerHTML = `“${before}<b>${word || '_____'}</b>${after}”`;
      $('#ref').textContent = qs[at][1];
    };
    const start = () => {
      state = 'wait'; ask(); picks.hidden = true;
      lights[at].className = 'now';
      buzz.textContent = 'Buzz';
    };
    const settle = (ok, why) => {
      clearInterval(clock);
      if (ok) right++;
      ask(qs[at][2]);
      lights[at].className = ok ? 'yes' : 'no';
      picks.hidden = true;
      at++;
      const done = at === qs.length;
      say.textContent = why + (done ? ` That’s ${right} out of ${qs.length}. ${right === qs.length ? 'You should be on a team.' : 'Quizzers learn hundreds of these.'}` : '');
      state = done ? 'done' : 'next';
      buzz.textContent = done ? 'Again' : 'Next';
      buzz.focus({ preventScroll: true });
    };
    const answer = () => {
      state = 'answer';
      const word = qs[at][2];
      const words = [word, ...qs[at][3]].sort(() => Math.random() - .5);
      picks.replaceChildren(...words.map(w => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = w;
        b.addEventListener('click', () => settle(w === word, w === word ? 'Correct!' : `It’s “${word}.”`));
        return b;
      }));
      picks.hidden = false;
      picks.firstChild.focus({ preventScroll: true });
      buzz.textContent = '30';
      say.textContent = 'You’re in. Pick the missing word.';
      let left = 30;
      clock = setInterval(() => {
        buzz.textContent = --left;
        if (!left) settle(false, `Time! It’s “${word}.”`);
      }, 1000);
    };
    buzz.addEventListener('click', () => {
      if (state === 'wait') answer();
      else if (state === 'next') { start(); say.textContent = 'Know it? Hit the buzzer.'; }
      else if (state === 'done') {
        at = right = 0;
        lights.forEach(l => { l.className = ''; });
        start(); say.textContent = 'Know it? Hit the buzzer.';
      }
    });
    lights[0].className = 'now';
  }
}
