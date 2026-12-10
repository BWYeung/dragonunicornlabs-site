/* AI Receptionist page: the business picker, the missed-calls cost, and the example call told one
   card at a time. Each card plays its part of the call the first time it scrolls into view. The
   businesses are made up; the opening line is the receptionist's real one. With reduced motion every
   line shows at once. Nothing is stored or sent. */
(function () {
  function opening(name) {
    return ['r', 'Ari', 'Thanks for calling ' + name + '. This is Ari, the virtual assistant, and I can take down what you need for the team. Calls may be recorded. How can I help you today?'];
  }
  var CALLS = {
    trades: {
      name: 'Ridgeline Plumbing', calls: 10, value: 100,
      story: 'You’re under a sink on another job. The phone rings. By the time you call back, they’ve booked someone else.',
      ring: 'A customer calls Ridgeline Plumbing while you’re on a job.',
      details: [
        ['c', 'Caller', 'A pipe burst under my kitchen sink. There’s water everywhere. Can someone come today?'],
        ['r', 'Ari', 'That sounds stressful. I’ll mark this as urgent for the team. Can I get your name?'],
        ['c', 'Caller', 'Dan Murphy.'],
        ['r', 'Ari', 'Thanks, Dan. Where is the job?'],
        ['c', 'Caller', 'Off Kietzke Lane in Reno.'],
        ['r', 'Ari', 'Is this the best number to reach you?'],
        ['c', 'Caller', 'Yes.'],
        ['r', 'Ari', 'Thanks, Dan. I’ve marked this urgent, and the team will call you back.']
      ],
      sms: 'URGENT call back for Ridgeline Plumbing: Dan Murphy (775) 555-0142. Burst pipe under the kitchen sink, water everywhere. Job off Kietzke Lane, Reno. Wants someone today.'
    },
    party: {
      name: 'Party Co', calls: 10, value: 100,
      story: 'You’re setting up a tent across town. The phone rings. By the time you call back, they’ve booked someone else.',
      ring: 'A customer calls Party Co while you’re setting up an event.',
      details: [
        ['c', 'Caller', 'Hi, I’d like a bounce house for June 14 in Sparks.'],
        ['r', 'Ari', 'I can take that down. Can I get your name?'],
        ['c', 'Caller', 'Maria Lopez.'],
        ['r', 'Ari', 'Thanks, Maria. Is this the best number to reach you?'],
        ['c', 'Caller', 'Yes. After 3 is best.'],
        ['r', 'Ari', 'Thanks, Maria. I’ve noted that after 3 works best.']
      ],
      sms: 'New lead for Party Co: Maria Lopez (775) 555-1234. Wants a bounce house for June 14 in Sparks. Best time: after 3pm.'
    },
    medspa: {
      name: 'Juniper Skin Studio', calls: 10, value: 100,
      story: 'You’re with a client. The phone rings. By the time you call back, they’ve booked somewhere else.',
      ring: 'A customer calls Juniper Skin Studio while you’re with a client.',
      details: [
        ['c', 'Caller', 'Hi, are you open on Saturdays?'],
        ['r', 'Ari', 'Yes, Juniper Skin Studio is open Saturdays from 9 to 3.'],
        ['c', 'Caller', 'Great. I’d like to book a consultation for a facial.'],
        ['r', 'Ari', 'I can take that down for the team. Can I get your name?'],
        ['c', 'Caller', 'Priya Shah.'],
        ['r', 'Ari', 'Thanks, Priya. Is this the best number to reach you?'],
        ['c', 'Caller', 'Yes. Mornings are best.'],
        ['r', 'Ari', 'Thanks, Priya. I’ve noted that mornings work best.']
      ],
      sms: 'New lead for Juniper Skin Studio: Priya Shah (775) 555-0187. Wants a facial consultation. Asked about Saturday hours. Best time: mornings.'
    }
  };

  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var biz = 'trades', typed = false, timers = [], played = {};
  var calls = document.getElementById('calls'), value = document.getElementById('value');
  var out = document.querySelector('[data-cost-out]');
  var cards = document.querySelectorAll('.air-step[data-step]');

  function linesFor(step) {
    var c = CALLS[biz];
    if (step === 'answer') return [opening(c.name)];
    if (step === 'details') return c.details;
    if (step === 'text') return [['end', '', 'Call ended. Within a minute, you get this text:'], ['sms', 'Text to you', c.sms]];
    return [];
  }

  function add(list, line) {
    var li = document.createElement('li');
    li.className = line[0] + (still ? '' : ' in');
    if (line[1]) { var t = document.createElement('span'); t.className = 'who-tag'; t.textContent = line[1]; li.appendChild(t); }
    li.appendChild(document.createTextNode(line[2]));
    list.appendChild(li);
    list.scrollTop = list.scrollHeight;
  }

  function play(card) {
    var step = card.getAttribute('data-step'), list = card.querySelector('.lines');
    if (!list || played[step]) return;
    played[step] = true;
    var lines = linesFor(step);
    if (still) { lines.forEach(function (l) { add(list, l); }); return; }
    var at = 250;
    lines.forEach(function (line) {
      timers.push(setTimeout(function () { add(list, line); }, at));
      at += line[0] === 'end' ? 700 : 900;
    });
  }

  /* Reduced motion: the whole call is on the page from the start, no scroll trigger. */
  function playAll() { cards.forEach(play); }

  function showCost() {
    var C = window.AIRCost, w = C.weeklyCost(calls.value, value.value);
    out.innerHTML = w === null
      ? '<p class="per-month">Put in your numbers to see what missed calls cost.</p>'
      : '<p class="per-week"><span aria-hidden="true">=</span><strong>' + C.formatMoney(w) + '</strong><span>a week</span></p>' +
        '<p class="per-month">About ' + C.formatMoney(C.missedCost(calls.value, value.value)) + ' a month going to whoever picked up.</p>';
  }

  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) play(e.target); });
  }, { threshold: 0.5 });

  function choose(next) {
    biz = next;
    document.querySelectorAll('.picker button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-biz') === biz));
    });
    var c = CALLS[biz];
    document.querySelector('[data-story]').textContent = c.story;
    document.querySelector('[data-ring]').textContent = c.ring;
    if (!typed) { calls.value = c.calls; value.value = c.value; }
    showCost();
    timers.forEach(clearTimeout); timers = []; played = {};
    cards.forEach(function (card) {
      var list = card.querySelector('.lines'); if (list) list.innerHTML = '';
      if (!still) { seen.unobserve(card); seen.observe(card); }
    });
    if (still) playAll();
  }

  document.querySelectorAll('.picker button').forEach(function (b) {
    b.addEventListener('click', function () { if (b.getAttribute('data-biz') !== biz) choose(b.getAttribute('data-biz')); });
  });
  /* Whole numbers only: no fraction of a call, no cents, no minus sign; the box shows what the sum uses. */
  [calls, value].forEach(function (input) {
    input.addEventListener('keydown', function (e) { if (['.', ',', 'e', 'E', '+', '-'].indexOf(e.key) !== -1) e.preventDefault(); });
    input.addEventListener('input', function () {
      typed = true;
      if (input.value !== '') {
        var n = Math.min(Math.max(Math.floor(Number(input.value)), 0), Number(input.max));
        if (isFinite(n) && String(n) !== input.value) input.value = n;
      }
      showCost();
    });
  });

  /* Card heights change as lines arrive, so keep each card's pin point current (stack.js only
     works it out on load and resize). */
  var stackCards = document.querySelectorAll('.stack-card');
  function pin() {
    stackCards.forEach(function (c) { c.style.setProperty('--stick-top', Math.min(0, window.innerHeight - c.offsetHeight) + 'px'); });
  }
  if (window.ResizeObserver) { var ro = new ResizeObserver(pin); stackCards.forEach(function (c) { ro.observe(c); }); }

  /* Keyboard: a control in a card that a later card covers is scrolled back into sight on focus. */
  document.addEventListener('focusin', function (e) {
    var card = e.target.closest && e.target.closest('.stack-card');
    if (!card) return;
    var r = e.target.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (hit && e.target.contains(hit)) return;
    var top = 0, el = card;
    while ((el = el.previousElementSibling)) top += el.offsetHeight;
    var within = r.top - card.getBoundingClientRect().top; /* where the control sits inside its card */
    window.scrollTo({ top: Math.max(0, card.parentNode.offsetTop + top + within - window.innerHeight / 3), behavior: 'auto' });
  });

  if (still) playAll(); else cards.forEach(function (card) { seen.observe(card); });
  showCost();
})();
