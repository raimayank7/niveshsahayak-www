
/* Nivesh Sahayak - share buttons + social profiles v1.1 */
(function () {
  'use strict';
  var d = document, CFG = window.NS_CONFIG || {}, S = CFG.social || {};
  function each(sel, fn, ctx) { Array.prototype.forEach.call((ctx || d).querySelectorAll(sel), fn); }
  function fill(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="' + p + '"/></svg>'; }
  function line(inner) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>'; }

  var I = {
    whatsapp: fill('M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z'),
    linkedin: fill('M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'),
    x: fill('M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z'),
    facebook: fill('M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'),
    telegram: fill('M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z'),
    youtube: fill('M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'),
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.6"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.7" cy="6.3" r="1.35" fill="currentColor" stroke="none"/></svg>',
    copy: line('<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
    check: line('<path d="M20 6L9 17l-5-5"/>'),
    native: line('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>')
  };
  I.whatsappChannel = I.whatsapp;

  /* ---------- 1. Share buttons ---------- */
  var NAMES = { whatsapp: 'WhatsApp', linkedin: 'LinkedIn', x: 'X (Twitter)',facebook: 'Facebook', telegram: 'Telegram', copy: 'Copy link', native: 'More' };
  each('.ns-share', function (row) {
    var label = row.querySelector('.ns-share__label');
    if (label) label.textContent = 'Share this article';
    each('button[data-share]', function (b) {
      var t = b.getAttribute('data-share');
      if (!I[t]) return;
      var name = t === 'copy' || t === 'native' ? NAMES[t] : 'Share on ' + NAMES[t];
      b.classList.add('ns-sbtn', 'ns-sbtn--' + t);
      b.setAttribute('aria-label', name);
      b.title = name;
      b.innerHTML = I[t] + '<span>' + NAMES[t] + '</span>';
    }, row);

    // Copy link with feedback that keeps the icon (runs before the older handler)
    row.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-share="copy"]') : null;
      if (!b) return;
      e.stopPropagation();
      var url = location.protocol + '//' + location.host + location.pathname;
      var done = function () {
        b.classList.add('is-done');
        b.innerHTML = I.check + '<span>Copied!</span>';
        setTimeout(function () { b.classList.remove('is-done'); b.innerHTML = I.copy + '<span>' + NAMES.copy + '</span>'; }, 1800);
      };
      var fallback = function () {
        var ta = d.createElement('textarea'); ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
        d.body.appendChild(ta); ta.select();
        try { d.execCommand('copy'); } catch (err) {}
        d.body.removeChild(ta); done();
      };
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(url).then(done, fallback); }
      else { fallback(); }
    }, true);
  });

  /* ---------- 2. Social profiles ---------- */
  var NETS = [
    ['instagram', 'Instagram'], ['facebook', 'Facebook'], ['youtube', 'YouTube'],
    ['linkedin', 'LinkedIn'], ['x', 'X'], ['telegram', 'Telegram'], ['whatsappChannel', 'WhatsApp Channel']
  ];
  var links = NETS.filter(function (n) { return /^https?:\/\/\S+$/i.test(String(S[n[0]] || '').trim()); });

  function build(withLabels) {
    var wrap = d.createElement('div');
    wrap.className = 'ns-social' + (withLabels ? ' ns-social--labels' : '');
    links.forEach(function (n) {
      var a = d.createElement('a');
      a.className = 'ns-social__a ns-social--' + n[0];
      a.href = String(S[n[0]]).trim();
      a.target = '_blank';
      a.rel = 'noopener me';
      a.title = 'Love Rai on ' + n[1];
      a.setAttribute('aria-label', a.title);
      a.innerHTML = I[n[0]] + (withLabels ? '<span>' + n[1] + '</span>' : '');
      wrap.appendChild(a);
    });
    return wrap;
  }
  function after(el, node) { if (el && el.parentNode) el.parentNode.insertBefore(node, el.nextSibling); }

  // Placeholders you can put in any page or post: <div data-ns-social></div> or <div data-ns-social="labels"></div>
  each('[data-ns-social]', function (ph) {
    if (!links.length) { ph.hidden = true; return; }
    ph.innerHTML = '';
    ph.appendChild(build(ph.getAttribute('data-ns-social') === 'labels'));
  });
  if (!links.length) return;

  each('.ns-footer .ns-arn', function (el) {
    var box = d.createElement('div');
    box.className = 'ns-follow';
    box.innerHTML = '<span class="ns-follow__title">Follow Love Rai</span>';
    box.appendChild(build(false));
    after(el, box);
  });
  each('.ns-aboutbox .ns-arn', function (el) { after(el, build(false)); });
  each('.ns-author .ns-author__links', function (el) { after(el, build(false)); });
})();

