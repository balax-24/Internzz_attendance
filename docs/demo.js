'use strict';
const $ = (s) => document.querySelector(s);
/* Visitors who prefer reduced motion get a still page until they press Play. */
let calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const allowMotion = () => { calm = false; document.documentElement.classList.add('motion'); };
if (!calm) allowMotion();
const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`;

/* Runs fn only while el is on screen. */
function onScreen(el, change) {
  new IntersectionObserver(([e]) => change(e.isIntersecting), { threshold: 0.15 }).observe(el);
}

/* ---------- Two phones ---------- */
(() => {
  const students = [['Asha R', '24CS101'], ['Farhan K', '24CS108'], ['Kavya M', '24CS114'], ['Rahul S', '24CS121']];
  const steps = [
    'Both phones are in airplane mode. The teacher starts the class.',
    "The teacher's phone sends a class code over Bluetooth.",
    'Asha taps Mark Attendance. Her phone finds the class.',
    'A quick face scan checks that it is Asha.',
    "Her phone answers over Bluetooth, and the teacher sees her name turn Present.",
    "The teacher's phone sends a receipt back, so Asha knows it worked.",
    'More students mark. Still no internet.',
    'When the phones are back online, the server checks each mark and confirms it.',
  ];
  const demo = $('#demo'), lane = $('#lane'), pulse = $('#pulse'), toggle = $('#demo-toggle');
  let paused = calm, visible = false, tapped = null, seconds = 0, live = false;

  $('#ticks').innerHTML = steps.map(() => '<li></li>').join('');
  $('#roster').innerHTML = students.map(([n, r]) => `<li>${icon('person')}<div><b>${n}</b><small>${r}</small></div><em>Not marked</em></li>`).join('');
  const rows = [...$('#roster').children];

  /* Time only passes while the demo is playing and visible. */
  const wait = (ms) => new Promise((done) => {
    let left = ms, last = performance.now();
    const tick = (now) => {
      if (!paused && visible) left -= now - last;
      last = now;
      left <= 0 ? done() : requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  /* Waits for a real tap on btn, or taps it for the visitor after ms. */
  const tap = async (btn, ms) => {
    btn.classList.add('hint');
    await Promise.race([wait(ms), new Promise((r) => { tapped = { btn, r }; })]);
    tapped = null;
    btn.classList.remove('hint');
    btn.classList.add('press');
    setTimeout(() => btn.classList.remove('press'), 160);
  };
  const step = (i) => {
    $('#caption').textContent = steps[i];
    [...$('#ticks').children].forEach((t, n) => t.classList.toggle('on', n <= i));
  };
  const send = (toStudent, ms = 750) => {
    const side = getComputedStyle(demo).flexDirection === 'column' ? 'top' : 'left';
    const path = [{ [side]: '0%', opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { [side]: '100%', opacity: 0 }];
    if (!calm) pulse.animate(path, { duration: ms, direction: toStudent ? 'normal' : 'reverse', easing: 'linear' });
    return wait(ms);
  };
  const count = () => {
    const n = rows.filter((r) => r.classList.contains('in')).length;
    $('#t-total').textContent = `${n}/${rows.length}`;
    $('#t-count').textContent = live ? `${n} present, ${rows.length - n} not marked` : 'Class not started';
  };
  const present = (i, label = 'via Bluetooth') => {
    rows[i].classList.add('in');
    rows[i].querySelector('em').textContent = 'Present';
    rows[i].querySelector('small').textContent = label;
    count();
  };
  const reset = () => {
    live = false; seconds = 0;
    demo.classList.remove('online');
    $('#t-card').classList.remove('on');
    $('#t-title').textContent = 'Ready to Broadcast';
    $('#t-sub').textContent = 'Tap to start the class';
    $('#t-pill').hidden = true;
    $('#s-sub').textContent = 'Mark now';
    $('#s-receipt').className = 'receipt';
    $('#s-face').classList.remove('on');
    rows.forEach((r, i) => { r.classList.remove('in'); r.querySelector('em').textContent = 'Not marked'; r.querySelector('small').textContent = students[i][1]; });
    count();
  };
  setInterval(() => {
    if (!live || paused || !visible) return;
    seconds++;
    $('#t-sub').textContent = `CSE-A, 00:${String(seconds % 60).padStart(2, '0')}`;
  }, 1000);

  async function play() {
    reset(); step(0);
    await tap($('#t-start'), 2600);
    live = true;
    $('#t-card').classList.add('on');
    $('#t-title').textContent = 'Class is LIVE';
    $('#t-sub').textContent = 'CSE-A, 00:00';
    $('#t-pill').hidden = false;
    count(); step(1);
    await send(true); await wait(350); await send(true); await wait(700);
    step(2);
    await tap($('#s-mark'), 2600);
    $('#s-sub').textContent = 'Looking for class...';
    await send(true); await wait(500);
    step(3);
    $('#f-text').textContent = 'Look straight and smile...';
    $('#s-face').classList.add('on');
    await wait(2100);
    $('#f-text').textContent = 'Face matched';
    await wait(800);
    $('#s-face').classList.remove('on');
    step(4);
    $('#s-sub').textContent = 'Marked';
    $('#r-title').textContent = 'Attendance saved';
    $('#r-sub').textContent = "Telling your teacher's phone.";
    $('#s-receipt').className = 'receipt on wait';
    await send(false);
    present(0);
    await wait(1900);
    step(5);
    await send(true);
    $('#r-title').textContent = 'Received by your teacher';
    $('#r-sub').textContent = "You show as present on the teacher's phone.";
    $('#s-receipt').className = 'receipt on';
    await wait(2600);
    step(6);
    for (const i of [2, 1]) { await wait(550); present(i); }
    await wait(1900);
    step(7);
    demo.classList.add('online');
    await wait(900);
    for (const i of [0, 1, 2]) { present(i, 'confirmed'); await wait(260); }
    await wait(5200);
  }

  const label = () => {
    toggle.querySelector('span').textContent = paused ? 'Play demo' : 'Pause demo';
    toggle.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause');
  };
  toggle.addEventListener('click', () => { paused = !paused; if (!paused) allowMotion(); label(); });
  for (const b of [$('#t-start'), $('#s-mark')]) {
    b.addEventListener('click', () => {
      if (tapped?.btn !== b) return;
      if (paused) { paused = false; allowMotion(); label(); }
      tapped.r();
    });
  }
  onScreen(demo, (v) => { visible = v; });
  label();
  (async () => { for (;;) await play(); })();
})();

/* ---------- Classroom ---------- */
(() => {
  const seats = $('#seats'), net = $('#net'), total = 30, absent = [8, 17, 28];
  seats.innerHTML = `<li>${icon('check')}</li>`.repeat(total);
  let online = false, marked = 0, saved = 0, timers = [];

  const show = () => {
    $('#c-teacher').textContent = marked;
    $('#c-server').textContent = saved;
    const waiting = marked - saved;
    $('#net-note').textContent = !online
      ? 'No internet. Marks stay on the phones until they can sync.'
      : waiting ? 'Back online. Saved marks are syncing.' : 'Online. Every mark is on the server.';
  };
  const sync = () => {
    if (online && saved < marked) { saved++; show(); }
  };
  const run = () => {
    timers.forEach(clearTimeout); timers = [];
    marked = saved = 0; show();
    [...seats.children].forEach((s) => s.classList.remove('in'));
    $('#room').classList.add('running');
    const order = [...Array(total).keys()].filter((i) => !absent.includes(i)).sort(() => Math.random() - 0.5);
    order.forEach((seat, n) => timers.push(setTimeout(() => {
      seats.children[seat].classList.add('in');
      marked++; show();
    }, calm ? 0 : 700 + n * 260)));
    timers.push(setTimeout(() => $('#room').classList.remove('running'), 9500));
  };
  setInterval(sync, 110);
  net.addEventListener('click', () => {
    online = !online;
    net.setAttribute('aria-checked', online);
    $('#net-label').textContent = online ? 'on' : 'off';
    show();
  });
  $('#room-run').addEventListener('click', run);
  let started = false;
  onScreen($('#room'), (v) => { if (v && !started) { started = true; run(); } });
})();

/* ---------- Checks ---------- */
(() => {
  const gates = [...$('#gates').children], verdict = $('#verdict'), buttons = [...$('#attempts').children];
  const results = [
    'Stopped at sign-in: "Your account is locked to your original device."',
    'Stopped: "Class beacon not found. Stay near the staff phone and make sure the class has been started."',
    'Stopped: the face does not match the registered one, so nothing is marked.',
    'Stopped: "Could not confirm you were in class. Move closer to the staff phone and try again."',
    'All four checks passed. Attendance is recorded.',
  ];
  let timers = [];
  const attempt = (stop) => {
    timers.forEach(clearTimeout); timers = [];
    gates.forEach((g) => { g.className = ''; });
    verdict.className = 'verdict';
    verdict.textContent = 'Checking...';
    const pace = calm ? 0 : 480;
    for (let i = 0; i <= Math.min(stop, 3); i++) {
      timers.push(setTimeout(() => {
        gates[i].className = i === stop ? 'fail' : 'pass';
      }, 200 + i * pace));
    }
    timers.push(setTimeout(() => {
      gates.slice(stop + 1).forEach((g) => { g.className = 'skip-gate'; });
      verdict.textContent = results[stop];
      verdict.classList.add(stop === 4 ? 'good' : 'bad');
    }, 200 + Math.min(stop, 3) * pace + 200));
  };
  buttons.forEach((b) => b.addEventListener('click', () => {
    buttons.forEach((x) => x.setAttribute('aria-pressed', x === b));
    attempt(Number(b.dataset.stop));
  }));
  let started = false;
  onScreen($('#gates'), (v) => { if (v && !started) { started = true; attempt(4); } });
})();
