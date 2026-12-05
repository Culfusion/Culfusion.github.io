(function () {
  'use strict';

  var WA_NUMBER = '919789330590';
  var modalEl = null;
  var formEl = null;

  var STYLES = [
    '.cf-wa-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(12,30,52,0.78);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:1rem;overflow-y:auto;}',
    '.cf-wa-backdrop.is-open{display:flex;}',
    '.cf-wa-dialog{position:relative;width:100%;max-width:540px;max-height:calc(100vh - 2rem);overflow-y:auto;background:var(--paper,#f8f9fb);color:var(--text,#0b1622);border:1px solid var(--line-strong,#b8c4cf);border-radius:0;padding:1.75rem 1.75rem 1.5rem;box-shadow:10px 10px 0 rgba(5,14,28,0.28);font-family:var(--font-sans,"Raleway",system-ui,sans-serif);animation:cfWaIn 0.2s cubic-bezier(0.22,0.68,0.22,1);}',
    '@keyframes cfWaIn{from{opacity:0;transform:translateY(12px);}to{opacity:1;transform:translateY(0);}}',
    '.cf-wa-close{position:absolute;top:0.9rem;right:0.9rem;width:36px;height:36px;border-radius:0;border:1px solid var(--line-strong,#b8c4cf);background:var(--surface,#ffffff);color:var(--ink,#0c1e34);font-size:1.2rem;line-height:1;cursor:pointer;display:grid;place-items:center;transition:background 0.15s ease,color 0.15s ease,border-color 0.15s ease;}',
    '.cf-wa-close:hover{background:var(--ink,#0c1e34);color:#ffffff;border-color:var(--ink,#0c1e34);}',
    '.cf-wa-eyebrow{margin:0 0 0.25rem;font-size:0.72rem;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:var(--accent,#2a6296);}',
    '.cf-wa-title{margin:0 0 0.35rem;font-family:var(--font-serif,"Cormorant Garamond",Georgia,serif);font-size:1.85rem;line-height:1.1;color:var(--ink,#0c1e34);font-weight:600;}',
    '.cf-wa-sub{margin:0 0 1.2rem;font-size:0.88rem;color:var(--muted,#44525f);}',
    '.cf-wa-form{display:flex;flex-direction:column;gap:0.8rem;}',
    '.cf-wa-field{display:flex;flex-direction:column;gap:0.3rem;}',
    '.cf-wa-field label{font-size:0.78rem;font-weight:700;letter-spacing:0.02em;color:var(--ink,#0c1e34);}',
    '.cf-wa-field input,.cf-wa-field textarea{width:100%;box-sizing:border-box;padding:0.6rem 0.78rem;border:1px solid var(--line-strong,#b8c4cf);border-radius:0;background:var(--surface,#ffffff);color:var(--text,#0b1622);font:inherit;font-size:0.9rem;transition:border-color 0.15s ease,box-shadow 0.15s ease;}',
    '.cf-wa-field input:focus,.cf-wa-field textarea:focus{outline:none;border-color:var(--accent,#2a6296);box-shadow:0 0 0 2px rgba(42,98,150,0.18);}',
    '.cf-wa-field textarea{resize:vertical;min-height:64px;}',
    '.cf-wa-actions{display:flex;gap:0.65rem;justify-content:flex-end;margin-top:0.5rem;flex-wrap:wrap;}',
    '.cf-wa-btn{appearance:none;border-radius:0;padding:0.72rem 1.35rem;font:inherit;font-size:0.86rem;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;cursor:pointer;border:1px solid transparent;transition:background 0.15s ease,color 0.15s ease,border-color 0.15s ease;}',
    '.cf-wa-btn--cancel{background:var(--surface,#ffffff);border-color:var(--line-strong,#b8c4cf);color:var(--ink,#0c1e34);}',
    '.cf-wa-btn--cancel:hover{border-color:var(--ink,#0c1e34);}',
    '.cf-wa-btn--submit{background:var(--ink,#0c1e34);color:#ffffff;border-color:var(--ink,#0c1e34);}',
    '.cf-wa-btn--submit:hover{background:var(--accent,#2a6296);border-color:var(--accent,#2a6296);}'
  ].join('');

  function injectStyles() {
    if (document.getElementById('cf-wa-styles')) return;
    var style = document.createElement('style');
    style.id = 'cf-wa-styles';
    style.textContent = STYLES;
    document.head.appendChild(style);
  }

  function buildModal() {
    if (modalEl) return;
    injectStyles();

    var wrap = document.createElement('div');
    wrap.className = 'cf-wa-backdrop';
    wrap.id = 'cf-wa-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'cf-wa-title');

    wrap.innerHTML = [
      '<div class="cf-wa-dialog">',
      '  <button type="button" class="cf-wa-close" id="cf-wa-close" aria-label="Close enquiry form">&times;</button>',
      '  <p class="cf-wa-eyebrow">WhatsApp Consultation</p>',
      '  <h2 class="cf-wa-title" id="cf-wa-title">Culfusion Enquiry Form</h2>',
      '  <p class="cf-wa-sub">Share a few quick details and we will open WhatsApp with your message ready to send.</p>',
      '  <form class="cf-wa-form" id="cf-wa-form">',
      '    <div class="cf-wa-field">',
      '      <label for="cf-wa-name">1. Your Name *</label>',
      '      <input id="cf-wa-name" name="name" type="text" required placeholder="Your full name">',
      '    </div>',
      '    <div class="cf-wa-field">',
      '      <label for="cf-wa-business">2. Business Name/ Brand Name (if available)</label>',
      '      <input id="cf-wa-business" name="business" type="text" placeholder="Brand or concept name">',
      '    </div>',
      '    <div class="cf-wa-field">',
      '      <label for="cf-wa-format">3. Format *</label>',
      '      <input id="cf-wa-format" name="format" type="text" list="cf-wa-format-list" required placeholder="Restaurant, Café, Cloud Kitchen, Bakery, Food Truck, etc.">',
      '      <datalist id="cf-wa-format-list">',
      '        <option value="Restaurant">',
      '        <option value="Café">',
      '        <option value="Cloud Kitchen">',
      '        <option value="Bakery">',
      '        <option value="Food Truck">',
      '        <option value="Pub / Restobar">',
      '        <option value="Food Kiosk">',
      '      </datalist>',
      '    </div>',
      '    <div class="cf-wa-field">',
      '      <label for="cf-wa-location">4. Location/ Area *</label>',
      '      <input id="cf-wa-location" name="location" type="text" required placeholder="City / Area (e.g. Chennai, Bangalore, London, US)">',
      '    </div>',
      '    <div class="cf-wa-field">',
      '      <label for="cf-wa-stage">5. Project Stage *</label>',
      '      <input id="cf-wa-stage" name="stage" type="text" list="cf-wa-stage-list" required placeholder="Idea, Planning, Setup in Progress, Existing Business, Expansion, etc.">',
      '      <datalist id="cf-wa-stage-list">',
      '        <option value="Idea">',
      '        <option value="Planning">',
      '        <option value="Setup in Progress">',
      '        <option value="Existing Business">',
      '        <option value="Expansion">',
      '      </datalist>',
      '    </div>',
      '    <div class="cf-wa-field">',
      '      <label for="cf-wa-req">6. Consultation Requirements</label>',
      '      <textarea id="cf-wa-req" name="requirements" placeholder="Kitchen design, menu R&amp;D, costing, licensing, staff training, turnkey setup..."></textarea>',
      '    </div>',
      '    <div class="cf-wa-field">',
      '      <label for="cf-wa-info">7. Additional Information</label>',
      '      <textarea id="cf-wa-info" name="additional" placeholder="Target launch timeline, budget range, or any notes"></textarea>',
      '    </div>',
      '    <div class="cf-wa-actions">',
      '      <button type="button" class="cf-wa-btn cf-wa-btn--cancel" id="cf-wa-cancel">Cancel</button>',
      '      <button type="submit" class="cf-wa-btn cf-wa-btn--submit">Continue to WhatsApp</button>',
      '    </div>',
      '  </form>',
      '</div>'
    ].join('\n');

    document.body.appendChild(wrap);
    modalEl = wrap;
    formEl = document.getElementById('cf-wa-form');

    document.getElementById('cf-wa-close').addEventListener('click', closeModal);
    document.getElementById('cf-wa-cancel').addEventListener('click', closeModal);
    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalEl.classList.contains('is-open')) closeModal();
    });

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cf-wa-name').value.trim();
      var business = document.getElementById('cf-wa-business').value.trim();
      var format = document.getElementById('cf-wa-format').value.trim();
      var location = document.getElementById('cf-wa-location').value.trim();
      var stage = document.getElementById('cf-wa-stage').value.trim();
      var req = document.getElementById('cf-wa-req').value.trim();
      var info = document.getElementById('cf-wa-info').value.trim();

      var lines = [
        'Culfusion Enquiry Form',
        '1. Your Name: ' + name,
        '2. Business Name/ Brand Name (if available): ' + (business || 'N/A'),
        '3. Format: ' + format,
        '4. Location/ Area: ' + location,
        '5. Project Stage: ' + stage,
        '6. Consultation Requirements: ' + (req || 'N/A'),
        '7. Additional Information: ' + (info || 'N/A')
      ];

      if (typeof window.gtag === 'function') {
        window.gtag('event', 'whatsapp_enquiry_submit', {
          format: format,
          project_stage: stage,
          page_path: window.location.pathname,
          transport_type: 'beacon'
        });
      }

      var waUrl = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      closeModal();
      window.open(waUrl, '_blank', 'noopener');
    });
  }

  function prefillFromContext(triggerLink) {
    var formatInput = document.getElementById('cf-wa-format');
    var locInput = document.getElementById('cf-wa-location');
    if (!formatInput || !locInput) return;

    // 1. If on budget estimator, pre-fill selected format and city
    var activeFormat = document.querySelector('#format-grid .choice-btn[aria-pressed="true"] .choice-btn__name');
    var activeCity = document.querySelector('#loc-pills .loc-pill[aria-pressed="true"]');
    if (activeFormat && !formatInput.value) {
      formatInput.value = activeFormat.textContent.trim();
    }
    if (activeCity && !locInput.value) {
      locInput.value = activeCity.textContent.trim();
    }

    // 2. If on a location page, pre-fill location from path
    var m = window.location.pathname.match(/\/location\/([a-z-]+)\.html/i);
    if (m && !locInput.value) {
      var map = {
        us: 'United States',
        uk: 'United Kingdom',
        delhi: 'Delhi NCR'
      };
      var slug = m[1].toLowerCase();
      locInput.value = map[slug] || (slug.charAt(0).toUpperCase() + slug.slice(1));
    }

    // 3. If triggered from temp/index.html KOT or recipe modal, read href text param if helpful
    if (triggerLink) {
      var dataFormat = triggerLink.getAttribute('data-wa-format');
      var dataLoc = triggerLink.getAttribute('data-wa-location');
      if (dataFormat) formatInput.value = dataFormat;
      if (dataLoc) locInput.value = dataLoc;
    }
  }

  function openModal(triggerLink) {
    buildModal();
    prefillFromContext(triggerLink);
    modalEl.classList.add('is-open');
    var nameInput = document.getElementById('cf-wa-name');
    if (nameInput) setTimeout(function () { nameInput.focus(); }, 40);
  }

  function closeModal() {
    if (modalEl) modalEl.classList.remove('is-open');
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href*="wa.me"], a[href*="whatsapp.com"]');
    if (!link) return;
    e.preventDefault();
    openModal(link);
  });
})();
