/* HMK홀딩스 지분투자 IR — 공통 스크립트 */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 모바일 메뉴 ---------- */
  function initMenu() {
    var hd = document.querySelector('.hd');
    var burger = document.querySelector('.hd__burger');
    if (!hd || !burger) return;

    burger.addEventListener('click', function () {
      var open = hd.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (!hd.contains(e.target)) {
        hd.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        hd.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- 현재 페이지 네비 표시 ---------- */
  function initActiveNav() {
    var here = location.pathname.split('/').pop() || 'index.html';
    var links = document.querySelectorAll('.hd__nav a, .hd__mobile a[href]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      if (href === here || (here === 'index.html' && href === './')) {
        links[i].classList.add('is-active');
      }
    }
  }

  /* ---------- 숫자 카운트업 ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return;
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1150;

    if (reduce) {
      el.textContent = prefix + target.toLocaleString('ko-KR', {
        minimumFractionDigits: dec, maximumFractionDigits: dec
      }) + suffix;
      return;
    }

    var t0 = null;
    function frame(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var v = target * eased;
      el.textContent = prefix + v.toLocaleString('ko-KR', {
        minimumFractionDigits: dec, maximumFractionDigits: dec
      }) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- 막대 그래프 ---------- */
  function drawBars(chart) {
    var cols = chart.querySelectorAll('.bar__col');
    var max = 0;
    for (var i = 0; i < cols.length; i++) {
      max = Math.max(max, parseFloat(cols[i].getAttribute('data-v')) || 0);
    }
    if (!max) return;
    for (var j = 0; j < cols.length; j++) {
      (function (el, idx) {
        var pct = (parseFloat(el.getAttribute('data-v')) || 0) / max * 100;
        setTimeout(function () { el.style.height = pct + '%'; }, reduce ? 0 : 90 * idx);
      })(cols[j], j);
    }
  }

  /* ---------- 도넛 그래프 ---------- */
  function drawDonut(svg) {
    var arcs = svg.querySelectorAll('[data-pct]');
    var r = 70, c = 2 * Math.PI * r, offset = 0;
    for (var i = 0; i < arcs.length; i++) {
      var pct = parseFloat(arcs[i].getAttribute('data-pct')) || 0;
      var len = c * pct / 100;
      arcs[i].setAttribute('stroke-dasharray', len + ' ' + (c - len));
      arcs[i].setAttribute('stroke-dashoffset', -offset);
      offset += len;
    }
  }

  /* ---------- 스크롤 등장 + 트리거 ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.rv, [data-count], .bars, .donut');
    if (!('IntersectionObserver' in window)) {
      for (var k = 0; k < items.length; k++) {
        items[k].classList.add('is-in');
        if (items[k].hasAttribute('data-count')) countUp(items[k]);
        if (items[k].classList.contains('bars')) drawBars(items[k]);
        if (items[k].classList.contains('donut')) drawDonut(items[k]);
      }
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('is-in');
        if (el.hasAttribute('data-count')) countUp(el);
        if (el.classList.contains('bars')) drawBars(el);
        if (el.classList.contains('donut')) drawDonut(el);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    for (var m = 0; m < items.length; m++) io.observe(items[m]);
  }

  /* ---------- FAQ 아코디언 ---------- */
  function initAccordion() {
    var qs = document.querySelectorAll('.acc__q');
    for (var i = 0; i < qs.length; i++) {
      qs[i].addEventListener('click', function () {
        var item = this.closest('.acc__item');
        var open = item.classList.toggle('is-open');
        this.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  }

  /* ---------- 연도 표기 ---------- */
  function initYear() {
    var els = document.querySelectorAll('[data-year]');
    var y = new Date().getFullYear();
    for (var i = 0; i < els.length; i++) els[i].textContent = y;
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMenu();
    initActiveNav();
    initReveal();
    initAccordion();
    initYear();
  });
})();
