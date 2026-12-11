(function () {
  var hasIO = 'IntersectionObserver' in window;
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
  }
  menuBtn.addEventListener('click', function () {
    setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Highlight the section you're reading ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  if (hasIO) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) {
          if (l.hash === '#' + en.target.id) l.setAttribute('aria-current', 'true');
          else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) {
      var s = document.getElementById(l.hash.slice(1));
      if (s) spy.observe(s);
    });
    spy.observe(document.getElementById('top')); // back at the top: nothing highlighted
  }

  /* ---------- Copy email ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    });
  });

  /* ---------- Hero diagram: 51 actions before, 6 after ---------- */
  var stage = document.querySelector('.stage');
  var blocks = document.getElementById('blocks');
  var count = document.getElementById('count');
  var caption = document.getElementById('caption');
  var segBtns = Array.prototype.slice.call(document.querySelectorAll('.seg button'));
  var copy = {
    before: { n: '51', t: 'actions. Ten coach branches, each repeating the same five edits.' },
    after: { n: '6', t: 'actions. One HubDB lookup, then five edits that use its result.' }
  };
  var bhtml = '<i class="branch"></i>';
  for (var i = 0; i < 50; i++) bhtml += '<i style="--i:' + i + '"></i>';
  blocks.innerHTML = bhtml;

  var autoTimer = null;
  function show(state) {
    stage.dataset.state = state;
    count.textContent = copy[state].n;
    caption.textContent = copy[state].t;
    segBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.state === state)); });
  }
  segBtns.forEach(function (b) {
    b.addEventListener('click', function () { clearTimeout(autoTimer); show(b.dataset.state); });
  });
  // One reveal on load: the long version collapses into the short one. Skipped for reduced motion.
  if (!reduceMotion) autoTimer = setTimeout(function () { show('after'); }, 1800);

  /* ---------- Projects ---------- */
  var list = document.getElementById('project-list');
  var filtersEl = document.getElementById('filters');
  var statusEl = document.getElementById('filter-status');
  var projects = Array.isArray(window.PROJECTS) ? window.PROJECTS.slice() : [];
  // Featured project first, then the order you listed them in projects.js
  projects = projects.filter(function (p) { return p.featured; })
    .concat(projects.filter(function (p) { return !p.featured; }));

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function formatDate(d) {
    if (!d) return '';
    var parts = String(d).split('-');
    if (parts.length < 2) return parts[0];
    return new Date(Number(parts[0]), Number(parts[1]) - 1, 1)
      .toLocaleDateString('en', { month: 'short', year: 'numeric' });
  }
  function splitStep(s) {
    var str = String(s), i = str.indexOf(':');
    return i === -1 ? { app: str, what: '' } : { app: str.slice(0, i).trim(), what: str.slice(i + 1).trim() };
  }

  /* Card preview: the first steps of the real workflow, or the tools when there are no steps */
  function thumb(p) {
    if (p.workflow && p.workflow.length) {
      var max = p.featured ? 6 : 4;
      var steps = p.workflow.slice(0, max);
      var extra = p.workflow.length - steps.length;
      return '<span class="thumb" aria-hidden="true"><span class="nodes' + (p.featured ? ' grid' : '') + '">' +
        steps.map(function (s) {
          var st = splitStep(s);
          return '<span class="node"><b>' + esc(st.app) + '</b><i>' + esc(st.what) + '</i></span>';
        }).join('') + '</span>' +
        (extra > 0 ? '<span class="more">+' + extra + ' more steps</span>' : '') + '</span>';
    }
    return '<span class="thumb" aria-hidden="true"><span class="cloud">' +
      (p.tools || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</span></span>';
  }
  function card(p, i) {
    var tools = p.tools || [];
    var shown = tools.slice(0, 3).join(', ') + (tools.length > 3 ? ' +' + (tools.length - 3) : '');
    return '<article class="card' + (p.featured ? ' featured' : '') + '" data-i="' + i + '">' +
      '<button type="button" class="card-hit" aria-haspopup="dialog">' +
        thumb(p) +
        '<span class="card-text">' +
          '<h3>' + esc(p.title) + '</h3>' +
          (p.result ? '<span class="card-result">' + esc(p.result) + '</span>' : '') +
          '<span class="card-foot"><span>' + esc(shown) + '</span><span class="card-more">View details</span></span>' +
        '</span>' +
      '</button></article>';
  }

  function detail(p) {
    var meta = [formatDate(p.date), p.context].filter(Boolean).join('. ');
    var facts = [['The problem', p.problem], ['What I built', p.solution]]
      .filter(function (r) { return r[1]; })
      .map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    var flow = (p.workflow && p.workflow.length)
      ? '<div><h4>Workflow</h4><ol class="flow">' + p.workflow.map(function (s) {
          var st = splitStep(s);
          return '<li><span class="app">' + esc(st.app) + '</span>' + (st.what ? '<span class="what">' + esc(st.what) + '</span>' : '') + '</li>';
        }).join('') + '</ol></div>' : '';
    var cols = flow + (facts ? '<dl class="facts">' + facts + '</dl>' : '');
    return '<h3 id="dlg-title">' + esc(p.title) + '</h3>' +
      (meta ? '<p class="dlg-meta">' + esc(meta) + '</p>' : '') +
      (p.summary ? '<p class="dlg-summary">' + esc(p.summary) + '</p>' : '') +
      (p.result ? '<p class="dlg-result">' + esc(p.result) + '</p>' : '') +
      ((p.tools || []).length ? '<ul class="chips" aria-label="Tools used">' + p.tools.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
      (cols ? '<div class="dlg-cols' + (flow && facts ? '' : ' single') + '">' + cols + '</div>' : '') +
      (p.link ? '<a class="dlg-link" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(p.linkLabel || 'View project') + '</a>' : '');
  }

  function render() {
    if (!projects.length) {
      list.innerHTML = '<p>Case studies are on the way. In the meantime, <a href="#contact">get in touch</a>.</p>';
      return;
    }
    list.innerHTML = projects.map(card).join('');
  }
  render();

  /* ---------- Filters by tool ---------- */
  var KEYS = ['Zapier', 'HubSpot', 'Airtable', 'Asana'];
  function has(p, key) {
    return (p.tools || []).some(function (t) { return t.toLowerCase().indexOf(key.toLowerCase()) !== -1; });
  }
  var active = KEYS.filter(function (k) { return projects.some(function (p) { return has(p, k); }); });
  if (projects.length && active.length) {
    filtersEl.innerHTML = ['All'].concat(active).map(function (k, n) {
      return '<button type="button" data-key="' + k + '" aria-pressed="' + (n === 0) + '">' + k + '</button>';
    }).join('');
    filtersEl.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var key = b.dataset.key, shown = 0;
      Array.prototype.forEach.call(filtersEl.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      Array.prototype.forEach.call(list.children, function (el) {
        var p = projects[Number(el.dataset.i)];
        var ok = key === 'All' || has(p, key);
        el.hidden = !ok;
        if (ok) shown++;
      });
      statusEl.textContent = key === 'All' ? '' : 'Showing ' + shown + ' of ' + projects.length + ' projects that use ' + key + '.';
    });
  } else {
    filtersEl.hidden = true;
  }

  /* ---------- Project details dialog ---------- */
  var dlg = document.getElementById('project-dialog');
  var dlgContent = document.getElementById('dlg-content');
  var opener = null;
  function openDialog(btn) {
    var p = projects[Number(btn.closest('.card').dataset.i)];
    dlgContent.innerHTML = detail(p);
    opener = btn;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function closeDialog() {
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
    if (opener) opener.focus();
  }
  list.addEventListener('click', function (e) {
    var b = e.target.closest('.card-hit');
    if (b) openDialog(b);
  });
  dlg.querySelector('.dlg-close').addEventListener('click', closeDialog);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDialog(); }); // click on the backdrop
  dlg.addEventListener('close', function () { if (opener) opener.focus(); });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
