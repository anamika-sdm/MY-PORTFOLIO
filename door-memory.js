/* Remembers which door the visitor chose, so every way back leads to that same world. */
(function () {
  var d; try { d = localStorage.getItem('door'); } catch (e) {}
  if (d !== 'museum') return;
  var base = document.currentScript.src.replace(/door-memory\.js.*$/, '');
  var map = { '': '#rotunda', '#top': '#rotunda', '#work': '#rotunda', '#skills': '#curator', '#cv': '#archive', '#contact': '#visit' };
  function fix() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], u;
      try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { continue; }
      if (u.href.split('#')[0].replace(/index\.html$/, '') !== base) continue;
      if (u.hash === '#doors') continue;
      var to = map.hasOwnProperty(u.hash) ? map[u.hash] : '#rotunda';
      a.setAttribute('href', base + 'museum/' + to);
      if (/^\s*←?\s*Anamika/.test(a.textContent)) a.textContent = a.textContent.replace(/Portfolio/, 'Museum');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix();
})();
