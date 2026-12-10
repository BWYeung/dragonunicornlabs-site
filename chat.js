/* Chat with Ari: the corner button and any [data-chat-open] open the panel holding Retell's chat. */
(function () {
  var panel = document.getElementById('chat-panel'), bubble = document.querySelector('.chat-bubble');
  function open(v) { panel.hidden = !v; bubble.setAttribute('aria-expanded', String(v)); if (v) panel.querySelector('.chat-close').focus(); else bubble.focus(); }
  document.querySelectorAll('[data-chat-open]').forEach(function (b) { b.addEventListener('click', function () { open(panel.hidden); }); });
  panel.querySelector('[data-chat-close]').addEventListener('click', function () { open(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) open(false); });
})();
