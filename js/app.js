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
    ext: '<path d="M8 16 16 8M9.5 8H16v6.5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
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

      var ended = s.status === 'closed'; // competition finished
      var register;
      if (ended || s.status === 'registration-closed') { // no Register link any more
        if (ended) { // finished: "Ended" badge and greyed logo on the row
          tr.className = 'seg--closed';
          var badge = document.createElement('span');
          badge.className = 'seg__badge';
          badge.textContent = 'Ended';
          th.appendChild(badge);
        }
        register = document.createElement('span');
        register.className = 'btn btn--closed';
        register.setAttribute('aria-label', s.title + ': registration closed');
        register.innerHTML = icon('lock') + '<span>Registration closed</span>'; // static markup only
      } else {
        register = linkButton(s.form, 'Register', 'primary', s.title + ' registration form', 'form');
      }
      tr.appendChild(th);

      if (s.rulebook === false) {
        // No rule book for this competition: one cell across both columns, Register centred in it
        // (screen readers still hear "No rule book").
        var td = document.createElement('td');
        td.colSpan = 2;
        td.className = 'seg__merged';
        var none = document.createElement('span');
        none.className = 'sr-only';
        none.textContent = 'No rule book. ';
        td.appendChild(none);
        td.appendChild(register);
        tr.appendChild(td);
      } else {
        var tdRules = document.createElement('td');
        tdRules.appendChild(linkButton(s.rulebook, 'Rule Book', 'ghost', s.title + ' rule book', 'book'));
        var tdForm = document.createElement('td');
        tdForm.appendChild(register);
        tr.appendChild(tdRules);
        tr.appendChild(tdForm);
      }
      tbody.appendChild(tr);
    });
  }

  /* ---- countdown + prize pool (same behaviour as the registration dashboard) ---- */

  function setupPrize() {
    var text = String(CFG.PRIZE_POOL || '').trim();
    if (!text) { $('prize-card').hidden = true; return; }
    var m = text.match(/^([A-Za-z]{2,4}\.?|৳)\s*(.+)$/); // "BDT 55K" -> "BDT" + "55K"
    $('prize-cur').textContent = m ? m[1] : '';
    $('prize-amt').textContent = m ? m[2] : text;
    var n = CFG.PRIZE_COMPETITIONS > 0 ? Math.floor(CFG.PRIZE_COMPETITIONS) : (CFG.SEGMENTS || []).length;
    $('prize-sub').textContent = 'Across ' + n + (n === 1 ? ' competition' : ' competitions');
  }

  var EVENT = CFG.EVENT || {};
  var START = Date.parse(EVENT.start);
  var END = Date.parse(EVENT.end);

  function setupEventDate() {
    try {
      var d = new Date(START), tz = EVENT.timeZone;
      var label = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: tz }).format(d);
      var dow = new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: tz }).format(d);
      var iso = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: tz }).format(d);
      $('event-date').textContent = label;
      $('event-date').setAttribute('datetime', iso);
      $('event-dow').textContent = dow;
    } catch (e) { /* keep the static fallback text from index.html */ }
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function setText(id, text) { var el = $(id); if (el.textContent !== text) el.textContent = text; }

  function tickCountdown() {
    var now = Date.now(), diff = START - now;
    var box = $('countdown'), msg = $('countdown-msg');
    if (isNaN(START)) { box.hidden = true; return; }
    if (diff > 0) {
      var s = Math.floor(diff / 1000);
      setText('cd-days', pad(Math.floor(s / 86400)));
      setText('cd-hours', pad(Math.floor((s % 86400) / 3600)));
      setText('cd-mins', pad(Math.floor((s % 3600) / 60)));
      setText('cd-secs', pad(s % 60));
      box.hidden = false;
      msg.hidden = true;
    } else {
      box.hidden = true;
      msg.hidden = false;
      msg.textContent = now < END ? 'EEE Day is here — see you there!' : 'Thank you for being part of EEE Day 2026.';
    }
  }

  renderDashboardLink();
  renderOnDay();
  renderSegments();
  setupPrize();
  setupEventDate();
  tickCountdown();
  setInterval(tickCountdown, 1000);
})();
