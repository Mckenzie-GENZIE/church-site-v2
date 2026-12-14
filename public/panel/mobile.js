'use strict';

// Phone helper for the admin dashboard.
// When the side menu is open, tapping anywhere outside it closes the menu
// (and does NOT also press whatever button was underneath).
document.addEventListener('click', function (event) {
  var body = document.body;
  if (!body.classList.contains('sidebar-open')) return;
  if (event.target.closest('.sidebar') || event.target.closest('#sidebar-toggle')) return;
  event.preventDefault();
  event.stopPropagation();
  body.classList.remove('sidebar-open');
  var toggle = document.getElementById('sidebar-toggle');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}, true);
