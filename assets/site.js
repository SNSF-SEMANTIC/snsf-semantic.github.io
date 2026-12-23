/* SEMANTIC website: theme switch, menu, Review demo, work package chart. No dependencies. */
(function () {
  'use strict';
  var root = document.documentElement;

  /* ---------- Theme ---------- */
  var themeBtn = document.getElementById('theme-btn');
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    return t === 'light' || t === 'dark' ? t : (media.matches ? 'dark' : 'light');
  }
  function syncThemeButton() {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
  }
  themeBtn.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('semantic-theme', next); } catch (e) {}
    syncThemeButton();
  });
  if (media.addEventListener) media.addEventListener('change', syncThemeButton);
  syncThemeButton();

  /* ---------- Header and menu ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var nav = document.getElementById('nav');
  var menuBtn = document.getElementById('menu-btn');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Highlight the section in view
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + en.target.id)); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });
  }

  /* ---------- Review demo (illustrative data, no real Session) ---------- */
  var T0 = 240, T1 = 280; // 00:04:00 to 00:04:40
  var ROWS = [
    { group: 'sêmata' },
    { name: 'Joint attention', sub: 'sêmata · all three', color: '--mix-all', semata: true, bars: [
      { s: 243.0, e: 249.5, c: 0.91, state: 'validated' },
      { s: 264.0, e: 271.0, c: 0.82, state: 'review' } ] },
    { name: 'Shared play', sub: 'sêmata · Subject + Parent', color: '--mix-subject-caregiver', semata: true, bars: [
      { s: 250.5, e: 261.0, c: 0.77, state: 'validated' },
      { s: 273.0, e: 278.5, c: 0.58, state: 'rejected' } ] },
    { group: 'sêma' },
    { name: 'Subject', sub: 'gaze to ball', color: '--actor-subject', bars: [{ s: 241.5, e: 249.0 }, { s: 263.0, e: 271.5 }] },
    { name: 'Parent', sub: 'speech', color: '--actor-parent', bars: [{ s: 246.0, e: 252.5 }, { s: 257.0, e: 262.0 }, { s: 272.0, e: 279.0 }] },
    { name: 'Subject + Parent', sub: 'mutual gaze', color: '--mix-subject-caregiver', bars: [{ s: 251.0, e: 256.0 }, { s: 259.5, e: 263.0 }] },
    { name: 'Subject + ball', sub: 'touch', color: '--mix-subject-object', bars: [{ s: 244.0, e: 248.5 }, { s: 266.0, e: 271.0 }] },
    { name: 'Parent + ball', sub: 'offers', color: '--mix-caregiver-object', bars: [{ s: 262.5, e: 266.5 }] }
  ];
  var STATES = {
    validated: { label: 'Validated', badge: 'sm-badge--success' },
    review: { label: 'To review', badge: 'sm-badge--warning' },
    rejected: { label: 'Rejected', badge: 'sm-badge--danger' }
  };

  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function tc(sec) {
    var ms = Math.round(sec * 1000);
    var h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
    return pad(h, 2) + ':' + pad(m, 2) + ':' + pad(s, 2) + '.' + pad(ms % 1000, 3);
  }
  function pct(t) { return ((t - T0) / (T1 - T0) * 100).toFixed(3) + '%'; }

  var tl = document.getElementById('tl');
  if (tl) {
    var selName = document.getElementById('sel-name');
    var selMeta = document.getElementById('sel-meta');
    var selState = document.getElementById('sel-state');
    var panel = document.querySelector('.review-panel');
    var undoBtn = panel.querySelector('[data-act="reset"]');
    var semataBars = [];
    var selected = null;
    var semaIndex = 0, semataIndex = 0;

    ROWS.forEach(function (row) {
      if (row.group) {
        var g = document.createElement('div');
        g.className = 'group';
        g.textContent = row.group;
        tl.appendChild(g);
        return;
      }
      var label = document.createElement('div');
      label.className = 'sm-tl__label';
      label.innerHTML = '<b></b>';
      label.firstChild.textContent = row.name;
      label.appendChild(document.createTextNode(row.sub));
      var track = document.createElement('div');
      track.className = 'sm-tl__track';
      row.bars.forEach(function (b) {
        var el;
        if (row.semata) {
          el = document.createElement('button');
          el.type = 'button';
          el.className = 'sm-tl__bar';
          el.style.setProperty('--i', semataIndex++);
          b.row = row; b.el = el; b.initial = b.state;
          el.addEventListener('click', function () { select(b); });
          semataBars.push(b);
        } else {
          el = document.createElement('span');
          el.className = 'sm-tl__bar sm-tl__bar--sema';
          el.style.setProperty('--i', semaIndex++);
        }
        el.style.left = pct(b.s);
        el.style.width = 'calc(' + pct(b.e) + ' - ' + pct(b.s) + ')';
        el.style.background = 'var(' + row.color + ')';
        track.appendChild(el);
      });
      tl.appendChild(label);
      tl.appendChild(track);
    });

    var axis = document.createElement('div');
    axis.className = 'sm-tl__axis';
    axis.setAttribute('aria-hidden', 'true');
    [240, 260, 280].forEach(function (t) {
      var s = document.createElement('span');
      s.textContent = tc(t).slice(0, 8);
      axis.appendChild(s);
    });
    tl.appendChild(axis);

    function paint(b) {
      var el = b.el;
      el.classList.toggle('sm-tl__bar--review', b.state === 'review');
      el.classList.toggle('sm-tl__bar--rejected', b.state === 'rejected');
      el.classList.toggle('sm-tl__bar--selected', b === selected);
      el.setAttribute('aria-pressed', String(b === selected));
      el.setAttribute('aria-label', b.row.name + ', ' + tc(b.s) + ' to ' + tc(b.e) + ', ' + STATES[b.state].label);
    }
    function render() {
      semataBars.forEach(paint);
      if (!selected) return;
      selName.textContent = selected.row.name;
      selMeta.textContent = tc(selected.s) + ' to ' + tc(selected.e) + ' · confidence ' + selected.c.toFixed(2);
      selState.className = 'sm-badge ' + STATES[selected.state].badge;
      selState.textContent = STATES[selected.state].label;
      undoBtn.hidden = selected.state === selected.initial;
    }
    function select(b) { selected = b; render(); }

    panel.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-act]');
      if (!btn || !selected) return;
      var act = btn.getAttribute('data-act');
      if (act === 'accept') selected.state = 'validated';
      else if (act === 'reject') selected.state = 'rejected';
      else if (act === 'reset') selected.state = selected.initial;
      render();
    });

    select(semataBars[1]);
  }

  /* ---------- Work package chart ---------- */
  var gantt = document.getElementById('gantt');
  if (gantt) {
    var MONTHS = 36;
    var START = new Date(2026, 8, 1); // 1 September 2026 = month 1
    var WPS = [
      ['WP0', 'Project management', 1, 36],
      ['WP1', 'Data acquisition and synchronization', 1, 12],
      ['WP2', 'SEM SDK and Orchestration Engine', 6, 24],
      ['WP3', 'Practitioner Interface', 9, 30],
      ['WP4', 'SEMANTIC Engine and learning', 18, 36],
      ['WP5', 'Dissemination and open science', 24, 36]
    ];
    WPS.forEach(function (wp, i) {
      var label = document.createElement('div');
      label.className = 'wp-label';
      label.style.gridRow = String(i + 2);
      label.innerHTML = '<b></b><span></span>';
      label.firstChild.textContent = wp[0];
      label.lastChild.textContent = wp[1];
      var track = document.createElement('div');
      track.className = 'track';
      track.style.gridRow = String(i + 2);
      track.style.gridColumn = '2';
      var bar = document.createElement('div');
      bar.className = 'bar';
      bar.style.left = ((wp[2] - 1) / MONTHS * 100) + '%';
      bar.style.width = ((wp[3] - wp[2] + 1) / MONTHS * 100) + '%';
      bar.innerHTML = '<span></span>';
      bar.firstChild.textContent = 'M' + wp[2] + '–' + wp[3];
      track.appendChild(bar);
      gantt.appendChild(label);
      gantt.appendChild(track);
    });

    var now = new Date();
    var months = (now.getFullYear() - START.getFullYear()) * 12 + (now.getMonth() - START.getMonth());
    var daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    var pos = months + (now.getDate() - 1) / daysInMonth; // months elapsed since the start
    if (pos >= 0 && pos <= MONTHS) {
      var lane = document.createElement('div');
      lane.className = 'lane';
      lane.style.gridRow = '2 / ' + (WPS.length + 2);
      lane.setAttribute('aria-hidden', 'true');
      var mark = document.createElement('div');
      mark.className = 'today';
      mark.style.left = (pos / MONTHS * 100) + '%';
      mark.setAttribute('data-label', 'Now · M' + (months + 1));
      lane.appendChild(mark);
      gantt.appendChild(lane);
    }
  }
})();
