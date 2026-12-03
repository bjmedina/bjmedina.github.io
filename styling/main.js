document.addEventListener('DOMContentLoaded', function () {

  // Lightbox
  var lightbox = null;

  document.querySelectorAll('.lightbox_trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      var src = this.getAttribute('href');

      if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.innerHTML = '<img>';
        lightbox.addEventListener('click', function () {
          lightbox.style.display = 'none';
        });
        document.body.appendChild(lightbox);
      }

      lightbox.querySelector('img').src = src;
      lightbox.style.display = 'block';
    });
  });

  // Year filter on the music page
  var musicFilters = document.getElementById('music-filters');
  if (musicFilters) {
    var gigEls = document.querySelectorAll('.gig-row[data-year], .gig[data-year]');
    musicFilters.addEventListener('click', function (e) {
      var btn = e.target.closest('.music-filter');
      if (!btn) return;
      var year = btn.dataset.year;
      musicFilters.querySelectorAll('.music-filter').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      gigEls.forEach(function (g) {
        g.style.display = (year === 'all' || g.dataset.year === year) ? '' : 'none';
      });
    });
  }

  // Typewriter — animate every page header in char-by-char on load.
  // Skips per-item headers inside gig / pub / performance cards.
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var headerNodes = document.querySelectorAll(
    'main.page-content h2, .typewrite'
  );
  var headers = Array.prototype.filter.call(headerNodes, function (el) {
    if (el.dataset.notype != null) return false;
    return !el.closest('.gig, .gig-row, .pub-entry, .row, .performance-caption');
  });
  headers.forEach(function (el, i) {
    el.classList.add('typewrite');
    var text = el.dataset.text || el.textContent;
    if (prefersReduced) { el.textContent = text; return; }
    el.textContent = '';
    el.classList.add('typing');
    var idx = 0;
    var delay = 180 + i * 260;         // stagger multiple headers
    var perChar = 35;                  // ms per character
    setTimeout(function step() {
      if (idx <= text.length) {
        el.textContent = text.slice(0, idx++);
        setTimeout(step, perChar);
      } else {
        el.classList.remove('typing');
        el.classList.add('typed');
      }
    }, delay);
  });

  // Rotating footer note — pick a random one per page load
  var footerNote = document.getElementById('footer-note');
  if (footerNote && footerNote.dataset.notes) {
    try {
      var notes = JSON.parse(footerNote.dataset.notes);
      if (Array.isArray(notes) && notes.length) {
        var pick = notes[Math.floor(Math.random() * notes.length)];
        footerNote.textContent = pick;
      }
    } catch (_) { /* leave the default */ }
  }

  // Mouse-repelled layered title — shadows push away from cursor, settle back.
  var heroTitle = document.getElementById('heroTitle');
  if (heroTitle && !prefersReduced) {
    var REST_X = 1, REST_Y = 1;
    var targetX = REST_X, targetY = REST_Y;
    var curX = REST_X, curY = REST_Y;

    window.addEventListener('mousemove', function (e) {
      var rect = heroTitle.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      var dx = e.clientX - cx;
      var dy = e.clientY - cy;
      var dist = Math.max(Math.hypot(dx, dy), 1);
      var maxPush = 3;                         // scaled down for small corner title
      var falloff = Math.max(0, 1 - dist / 400);
      targetX = -(dx / dist) * maxPush * falloff + REST_X * (1 - falloff);
      targetY = -(dy / dist) * maxPush * falloff + REST_Y * (1 - falloff);
    }, { passive: true });

    window.addEventListener('mouseleave', function () {
      targetX = REST_X; targetY = REST_Y;
    });

    (function tick() {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      heroTitle.style.setProperty('--mx', curX.toFixed(2) + 'px');
      heroTitle.style.setProperty('--my', curY.toFixed(2) + 'px');
      requestAnimationFrame(tick);
    })();
  }

});
