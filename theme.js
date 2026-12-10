/* Theme toggle for dragonunicornlabs.com. The page follows the device unless the visitor picks a
   theme with the button (saved as dul-theme). Flipping back to the device's own theme forgets the
   choice. The matching early script sits in each page's head so there is no flash of the wrong theme. */
(function () {
  var root = document.documentElement, btn = document.querySelector('.theme-toggle');
  var device = window.matchMedia('(prefers-color-scheme: dark)');
  function current() { return root.getAttribute('data-theme') || (device.matches ? 'dark' : 'light'); }
  function show() {
    var dark = current() === 'dark';
    root.classList.toggle('is-dark', dark);
    if (btn) btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  if (btn) btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    var deviceTheme = device.matches ? 'dark' : 'light';
    try {
      if (next === deviceTheme) { root.removeAttribute('data-theme'); localStorage.removeItem('dul-theme'); }
      else { root.setAttribute('data-theme', next); localStorage.setItem('dul-theme', next); }
    } catch (e) { root.setAttribute('data-theme', next); }
    show();
  });
  if (device.addEventListener) device.addEventListener('change', show);
  show();
})();
