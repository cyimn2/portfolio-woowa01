/* 우아한형제들 채용시스템 구축 — stage scaling + scroll reveal */
(function () {
  'use strict';

  var root = document.documentElement;
  var BASE_W = 1920;

  root.classList.add('js');

  /* 1920 design stage → viewport width */
  function fit() {
    var s = root.clientWidth / BASE_W;
    root.style.setProperty('--s', s.toFixed(5));
  }
  fit();
  window.addEventListener('resize', fit);

  /* reveal elements as they enter the viewport */
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0 });
  items.forEach(function (el) { io.observe(el); });
})();
