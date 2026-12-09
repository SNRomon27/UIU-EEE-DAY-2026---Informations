/* UIU EEE Day 2026 - information site. Renders the links from js/config.js. No dependencies. */
(function () {
  'use strict';

  var CFG = window.SITE_CONFIG || {};
  function $(id) { return document.getElementById(id); }

  /** Only well-formed https:// links become buttons; anything else is treated as "not ready yet". */
  function safeUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      var url = new URL(value.trim());
      return url.protocol === 'https:' ? url.href : null;
    } catch (e) {
      return null;
    }
  }

  var ICONS = {
    book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7.5h6M9 11h4"/>',
    form: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M8.5 10.5h7M8.5 14h7M8.5 17.5h4"/>',
    ext: '<path d="M8 16 16 8M9.5 8H16v6.5"/>'
  };
  function icon(name, extra) {
    return '<svg class="icon' + (extra ? ' ' + extra : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  /**
   * A link button, or a "Coming soon" label when the link isn't set.
   * @param {string} url    from config
   * @param {string} label  visible text
   * @param {string} kind   'primary' | 'ghost'
   * @param {string} a11y   full name for screen readers, e.g. "Rob Kicks rule book"
   * @param {string} glyph  icon name
   * @param {string=} size  optional extra class, e.g. 'btn--lg'
   */
  function linkButton(url, label, kind, a11y, glyph, size) {
    var href = safeUrl(url);
    if (!href) {
      var soon = document.createElement('span');
      soon.className = 'btn btn--soon' + (size ? ' ' + size : '');
      soon.textContent = 'Coming soon';
      soon.setAttribute('aria-label', a11y + ': coming soon');
      if (url && String(url).trim()) console.warn('Ignored a link that is not a valid https:// URL for: ' + a11y);
      return soon;
    }
    var a = document.createElement('a');
    a.className = 'btn btn--' + kind + (size ? ' ' + size : '');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', a11y + ' (opens in a new tab)');
    // static markup only; the label is set as text below
    a.innerHTML = icon(glyph) + '<span class="btn__label"></span>' + icon('ext', 'icon--ext');
    a.querySelector('.btn__label').textContent = label;
    return a;
  }

  function renderOnDay() {
    var box = $('onday-action');
    box.textContent = '';
    box.appendChild(linkButton(CFG.ON_DAY_FORM, 'Register now', 'primary', 'On-day registration form', 'form', 'btn--lg'));
  }

  function renderDashboardLink() {
    var href = safeUrl(CFG.DASHBOARD_URL);
    var a = $('dashboard-link');
    if (!href) { a.hidden = true; return; }
    a.href = href;
    a.hidden = false;
  }

  function renderSegments() {
    var tbody = $('segments');
    tbody.textContent = '';
    (CFG.SEGMENTS || []).forEach(function (s) {
      var full = s.title + ' (' + s.name + ')';
      var tr = document.createElement('tr');

      // Column 1: the segment's logo only (its name is the image's text alternative)
      var th = document.createElement('th');
      th.scope = 'row';
      var img = document.createElement('img');
      img.className = 'seg__logo';
      img.src = s.logo;
      img.alt = full;
      img.title = full;
      img.decoding = 'async';
      img.addEventListener('error', function () { // missing file: fall back to the name as text
        var t = document.createElement('span');
        t.className = 'seg__fallback';
        t.textContent = s.title;
        th.replaceChild(t, img);
      });
      th.appendChild(img);

      var tdRules = document.createElement('td');
      tdRules.appendChild(linkButton(s.rulebook, 'Rule Book', 'ghost', s.title + ' rule book', 'book'));

      var tdForm = document.createElement('td');
      tdForm.appendChild(linkButton(s.form, 'Register', 'primary', s.title + ' registration form', 'form'));

      tr.appendChild(th);
      tr.appendChild(tdRules);
      tr.appendChild(tdForm);
      tbody.appendChild(tr);
    });
  }

  renderDashboardLink();
  renderOnDay();
  renderSegments();
})();
