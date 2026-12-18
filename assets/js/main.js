(function () {
  'use strict';

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  // Hide events once their day has passed (dates are local, YYYY-MM-DD).
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var events = document.querySelectorAll('.event[data-date]');
  var visible = 0;
  events.forEach(function (el) {
    var parts = el.getAttribute('data-date').split('-').map(Number);
    var day = new Date(parts[0], parts[1] - 1, parts[2]);
    if (day < today) {
      el.hidden = true;
    } else {
      visible++;
    }
  });
  var empty = document.querySelector('.events-empty');
  if (empty && visible === 0) empty.hidden = false;

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
