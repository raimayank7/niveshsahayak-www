
/* Nivesh Sahayak — theme scripts v1.0 */
(function () {
  'use strict';
  var d = document, root = d.documentElement, CFG = window.NS_CONFIG || {};
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- Dark / light mode ---------- */
  var themeBtn = $('#ns-theme');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', t);
    save('ns-theme', t);
  });

  /* ---------- Mobile menu ---------- */
  var header = $('#ns-header'), burger = $('#ns-burger');
  if (burger && header) burger.addEventListener('click', function () {
    var open = header.classList.toggle('is-menu');
    burger.setAttribute('aria-expanded', String(open));
  });

  /* ---------- Dropdowns (tap / keyboard) ---------- */
  $$('.ns-nav__dd').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = btn.parentNode.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  d.addEventListener('click', function (e) {
    $$('.ns-nav li.is-open').forEach(function (li) {
      if (!li.contains(e.target)) {
        li.classList.remove('is-open');
        var b = $('.ns-nav__dd', li); if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ---------- Search panel ---------- */
  var sBtn = $('#ns-search-btn'), sPanel = $('#ns-search');
  if (sBtn && sPanel) sBtn.addEventListener('click', function () {
    sPanel.hidden = !sPanel.hidden;
    sBtn.setAttribute('aria-expanded', String(!sPanel.hidden));
    if (!sPanel.hidden) { var i = $('input', sPanel); if (i) i.focus(); }
  });
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (sPanel) sPanel.hidden = true;
    if (header) header.classList.remove('is-menu');
  });

  /* ---------- Footer year ---------- */
  $$('.ns-year').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Contact details from NS_CONFIG ---------- */
  var wa = String(CFG.whatsapp || '').replace(/\D/g, ''), hasWa = wa.length >= 10;
  var email = String(CFG.email || '').trim(), hasEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  $$('[data-ns-whatsapp]').forEach(function (el) {
    if (!hasWa) { el.hidden = true; return; }
    el.href = 'https://wa.me/' + wa; el.target = '_blank'; el.rel = 'noopener';
    if (el.hasAttribute('data-ns-text')) el.textContent = '+' + wa;
  });
  $$('[data-ns-email]').forEach(function (el) {
    if (!hasEmail) { el.hidden = true; return; }
    el.href = 'mailto:' + email;
    if (el.hasAttribute('data-ns-text')) el.textContent = email;
  });

  /* ---------- Article enhancements ---------- */
  var prose = $('.is-post .ns-prose');
  if (prose) {
    var words = (prose.innerText || prose.textContent || '').trim().split(/\s+/).filter(Boolean).length;
    var mins = Math.max(1, Math.round(words / 200));
    $$('.ns-readtime').forEach(function (el) { el.textContent = mins + ' min read'; });

    // Auto table of contents from H2/H3 headings (shown when 3+ headings)
    var toc = $('.ns-toc'), heads = $$('h2, h3', prose);
    if (toc && heads.length >= 3) {
      var ol = $('ol', toc), used = {};
      heads.forEach(function (h) {
        if (!h.id) {
          var base = (h.textContent || '').toLowerCase().trim()
            .replace(/[^a-z0-9ऀ-ॿ]+/g, '-').replace(/^-+|-+$/g, '') || 'section';
          var id = base, n = 2;
          while (used[id] || d.getElementById(id)) id = base + '-' + n++;
          h.id = id;
        }
        used[h.id] = 1;
        var li = d.createElement('li'), a = d.createElement('a');
        if (h.tagName === 'H3') li.className = 'is-sub';
        a.href = '#' + h.id; a.textContent = h.textContent;
        li.appendChild(a); ol.appendChild(li);
      });
      toc.hidden = false;
    }

    // Reading progress bar
    var bar = $('#ns-progress');
    if (bar) {
      var onScroll = function () {
        var r = prose.getBoundingClientRect();
        var total = Math.max(1, prose.offsetHeight - window.innerHeight * 0.5);
        var p = Math.min(1, Math.max(0, -r.top / total));
        bar.style.width = (p * 100).toFixed(1) + '%';
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  /* ---------- Share buttons ---------- */
  var pageUrl = location.protocol + '//' + location.host + location.pathname;
  $$('[data-share="native"]').forEach(function (b) { if (!navigator.share) b.hidden = true; });
  $$('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-share'), u = encodeURIComponent(pageUrl), t = encodeURIComponent(d.title);
      if (type === 'copy') {
        var label = btn.textContent;
        var done = function () { btn.textContent = 'Link copied ✓'; setTimeout(function () { btn.textContent = label; }, 1800); };
        if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(pageUrl).then(done); }
        else { var ta = d.createElement('textarea'); ta.value = pageUrl; d.body.appendChild(ta); ta.select(); try { d.execCommand('copy'); done(); } catch (e) {} d.body.removeChild(ta); }
        return;
      }
      if (type === 'native') { navigator.share({ title: d.title, url: pageUrl }).catch(function () {}); return; }
      var map = {
        whatsapp: 'https://wa.me/?text=' + t + '%20' + u,
        linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + u,
        x: 'https://twitter.com/intent/tweet?text=' + t + '&url=' + u,
        facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + u,
        telegram: 'https://t.me/share/url?url=' + u + '&text=' + t
      };
      if (map[type]) window.open(map[type], '_blank', 'noopener');
    });
  });

  /* ---------- Floating buttons ---------- */
  if (hasWa) {
    var fab = d.createElement('a');
    fab.className = 'ns-fab';
    fab.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Hi Love, I visited Nivesh Sahayak and have a question.');
    fab.target = '_blank'; fab.rel = 'noopener';
    fab.setAttribute('aria-label', 'Chat on WhatsApp');
    fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/></svg><span>Ask on WhatsApp</span>';
    d.body.appendChild(fab);
    d.body.classList.add('has-fab');
  }
  var topBtn = d.createElement('button');
  topBtn.className = 'ns-totop'; topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  d.body.appendChild(topBtn);
  window.addEventListener('scroll', function () { topBtn.classList.toggle('is-show', window.scrollY > 700); }, { passive: true });

  /* ---------- SIP / Lumpsum calculator ----------
     Drop <div class="ns-calc" data-mode="sip"></div> anywhere (post, page, gadget). */
  var FIELDS = {
    sip: [
      { k: 'amt', label: 'Monthly investment', min: 500, max: 200000, step: 500, val: 10000, pre: '₹' },
      { k: 'rate', label: 'Expected return (p.a.)', min: 1, max: 30, step: 0.5, val: 12, post: '%' },
      { k: 'yrs', label: 'Time period', min: 1, max: 40, step: 1, val: 15, post: 'Yr' },
      { k: 'step', label: 'Annual step-up', min: 0, max: 25, step: 1, val: 0, post: '%' }
    ],
    lump: [
      { k: 'amt', label: 'Total investment', min: 5000, max: 10000000, step: 5000, val: 100000, pre: '₹' },
      { k: 'rate', label: 'Expected return (p.a.)', min: 1, max: 30, step: 0.5, val: 12, post: '%' },
      { k: 'yrs', label: 'Time period', min: 1, max: 40, step: 1, val: 10, post: 'Yr' }
    ]
  };
  function inr(n) { return '₹' + Math.round(n).toLocaleString('en-IN'); }
  function inrShort(n) {
    if (n >= 1e7) return '≈ ₹' + (n / 1e7).toFixed(2) + ' Crore';
    if (n >= 1e5) return '≈ ₹' + (n / 1e5).toFixed(2) + ' Lakh';
    return '';
  }
  function compute(mode, v) {
    var inv = 0, fv = 0, r = v.rate / 100;
    if (mode === 'sip') {
      var mr = r / 12, p = v.amt;
      for (var y = 0; y < v.yrs; y++) {
        for (var m = 0; m < 12; m++) { fv = (fv + p) * (1 + mr); inv += p; }
        p = p * (1 + v.step / 100);
      }
    } else {
      inv = v.amt; fv = v.amt * Math.pow(1 + r, v.yrs);
    }
    return { inv: inv, fv: fv, gain: fv - inv };
  }

  $$('.ns-calc').forEach(function (el, idx) {
    var mode = el.getAttribute('data-mode') === 'lump' ? 'lump' : 'sip';
    var state = { sip: {}, lump: {} };
    ['sip', 'lump'].forEach(function (m) { FIELDS[m].forEach(function (f) { state[m][f.k] = f.val; }); });

    el.innerHTML =
      '<div class="ns-calc__tabs" role="tablist">' +
        '<button type="button" role="tab" data-m="sip">SIP</button>' +
        '<button type="button" role="tab" data-m="lump">Lumpsum</button>' +
      '</div>' +
      '<div class="ns-calc__grid"><div class="ns-calc__in"></div>' +
        '<div class="ns-calc__out" aria-live="polite">' +
          '<div class="ns-calc__row"><span><i class="ns-key ns-key--a"></i>Invested amount</span><b data-o="inv"></b></div>' +
          '<div class="ns-calc__row"><span><i class="ns-key ns-key--b"></i>Est. returns</span><b data-o="gain"></b></div>' +
          '<div class="ns-calc__bar"><span data-o="bar"></span></div>' +
          '<div class="ns-calc__label">Estimated value</div>' +
          '<div class="ns-calc__total" data-o="fv"></div>' +
          '<div class="ns-calc__short" data-o="short"></div>' +
        '</div>' +
      '</div>' +
      '<p class="ns-calc__note">For illustration only. The assumed rate of return is not guaranteed — actual mutual fund returns vary with market conditions. Mutual Fund investments are subject to market risks, read all scheme related documents carefully.</p>';

    var box = $('.ns-calc__in', el);
    function field(k) { return FIELDS[mode].filter(function (f) { return f.k === k; })[0]; }
    function paint(range) {
      var f = field(range.getAttribute('data-k'));
      range.style.setProperty('--p', ((range.value - f.min) / (f.max - f.min) * 100) + '%');
    }
    function update() {
      var r = compute(mode, state[mode]);
      $('[data-o="inv"]', el).textContent = inr(r.inv);
      $('[data-o="gain"]', el).textContent = inr(r.gain);
      $('[data-o="fv"]', el).textContent = inr(r.fv);
      $('[data-o="short"]', el).textContent = inrShort(r.fv);
      $('[data-o="bar"]', el).style.width = (r.fv > 0 ? r.inv / r.fv * 100 : 100) + '%';
    }
    function draw() {
      box.innerHTML = FIELDS[mode].map(function (f) {
        var id = 'nsc' + idx + '-' + f.k, v = state[mode][f.k];
        var attrs = ' min="' + f.min + '" max="' + f.max + '" step="' + f.step + '" value="' + v + '" data-k="' + f.k + '"';
        return '<div class="ns-field"><div class="ns-field__top"><label for="' + id + '">' + f.label + '</label>' +
          '<span class="ns-field__val">' + (f.pre ? '<em>' + f.pre + '</em>' : '') +
          '<input id="' + id + '" type="number" inputmode="decimal"' + attrs + '>' +
          (f.post ? '<em>' + f.post + '</em>' : '') + '</span></div>' +
          '<input type="range" aria-label="' + f.label + '"' + attrs + '></div>';
      }).join('');
      $$('.ns-calc__tabs button', el).forEach(function (b) {
        b.setAttribute('aria-selected', String(b.getAttribute('data-m') === mode));
      });
      $$('input[type=range]', box).forEach(paint);
      update();
    }
    box.addEventListener('input', function (e) {
      var t = e.target, k = t.getAttribute('data-k'); if (!k) return;
      var f = field(k), v = parseFloat(t.value); if (isNaN(v)) return;
      v = Math.min(f.max, Math.max(f.min, v));
      state[mode][k] = v;
      $$('input', t.closest('.ns-field')).forEach(function (i) {
        if (i !== t) i.value = v;
        if (i.type === 'range') paint(i);
      });
      update();
    });
    box.addEventListener('change', function (e) {
      var t = e.target; if (t.type === 'number') t.value = state[mode][t.getAttribute('data-k')];
    });
    $$('.ns-calc__tabs button', el).forEach(function (b) {
      b.addEventListener('click', function () { mode = b.getAttribute('data-m'); draw(); });
    });
    draw();
  });
})();

