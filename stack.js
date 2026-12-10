/* Stacking cards: a card taller than the window pins at (window height - card height), i.e. when its
   bottom edge reaches the bottom of the window, so the whole card is seen before the next one covers it. */
(function () {
  var cards = document.querySelectorAll('.stack-card');
  function set() {
    cards.forEach(function (c) {
      var top = Math.min(0, window.innerHeight - c.offsetHeight);
      c.style.setProperty('--stick-top', top + 'px');
    });
  }
  set();
  window.addEventListener('resize', set);
  window.addEventListener('load', set);
})();
