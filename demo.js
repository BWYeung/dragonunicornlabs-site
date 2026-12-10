/* Example-call demo. Plays only when the visitor presses Play; with reduced motion it shows the
   whole call at once. The lines follow the receptionist's real script, shortened. */
(function () {
  var LINES = [
    ['r', 'Ari', 'Thanks for calling Party Co. This is Ari, the virtual assistant, and I can take down what you need for the team. Calls may be recorded. How can I help you today?'],
    ['c', 'Caller', 'Hi, I’d like a bounce house for June 14 in Sparks.'],
    ['r', 'Ari', 'I can take that down. Can I get your name?'],
    ['c', 'Caller', 'Maria Lopez.'],
    ['r', 'Ari', 'Thanks, Maria. Is this the best number to reach you?'],
    ['c', 'Caller', 'Yes. After 3 is best.'],
    ['r', 'Ari', 'Thanks, Maria. I’ve noted that after 3 works best.'],
    ['end', '', 'Call ended. Seconds later, the owner gets this text:'],
    ['sms', 'Text to the owner', 'New lead for Party Co: Maria Lopez (775) 555-1234. Wants a bounce house for June 14 in Sparks. Best time: after 3pm.']
  ];
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-demo]').forEach(function (demo) {
    var start = demo.querySelector('.demo-start'), list = demo.querySelector('.lines'),
        foot = demo.querySelector('.demo-foot'), timers = [];
    function add(line) {
      var li = document.createElement('li');
      li.className = line[0] + (still ? '' : ' in');
      if (line[1]) { var t = document.createElement('span'); t.className = 'who-tag'; t.textContent = line[1]; li.appendChild(t); }
      li.appendChild(document.createTextNode(line[2]));
      list.appendChild(li);
      list.scrollTop = list.scrollHeight;
    }
    function play() {
      timers.forEach(clearTimeout); timers = [];
      list.innerHTML = ''; start.hidden = true; list.hidden = false; foot.hidden = true;
      if (still) { LINES.forEach(add); foot.hidden = false; list.scrollTop = list.scrollHeight; return; }
      var at = 0;
      LINES.forEach(function (line, i) {
        at += i === 0 ? 150 : (line[0] === 'sms' ? 1400 : 1100);
        timers.push(setTimeout(function () { add(line); }, at));
      });
      timers.push(setTimeout(function () { foot.hidden = false; list.scrollTop = list.scrollHeight; }, at + 400));
    }
    demo.querySelector('.play').addEventListener('click', play);
    demo.querySelector('.replay').addEventListener('click', play);
  });
})();
