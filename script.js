(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme');
  var key = 'theme';

  function saved() { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(key, v); } catch (e) {} }
  function current() {
    var s = saved();
    if (s) return s;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function apply(t) {
    root.setAttribute('data-theme', t);
    btn.setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' theme');
  }

  apply(current());
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    save(next);
  });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
