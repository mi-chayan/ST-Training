/* SnowLearn — shared behaviour for the static multi-page site
   Handles only the mobile off-canvas sidebar drawer.
   Navigation between pages is done with real <a href> links. */
(function () {
  function openDrawer() {
    var sb = document.getElementById('sidebar');
    var ov = document.getElementById('sidebarOverlay');
    if (sb) sb.classList.add('open');
    if (ov) ov.classList.add('show');
  }
  function closeDrawer() {
    var sb = document.getElementById('sidebar');
    var ov = document.getElementById('sidebarOverlay');
    if (sb) sb.classList.remove('open');
    if (ov) ov.classList.remove('show');
  }
  document.addEventListener('DOMContentLoaded', function () {
    var menuBtn = document.getElementById('menuBtn');
    var overlay = document.getElementById('sidebarOverlay');
    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        var sb = document.getElementById('sidebar');
        if (sb && sb.classList.contains('open')) closeDrawer();
        else openDrawer();
      });
    }
    if (overlay) overlay.addEventListener('click', closeDrawer);
  });
})();
