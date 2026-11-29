(function () {
  'use strict';

  function track(eventName, params) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', eventName, Object.assign({
      page_path: window.location.pathname,
      page_title: document.title,
      transport_type: 'beacon'
    }, params || {}));
  }

  function getSection(el) {
    if (el.closest('header, .site-header, nav')) return 'navbar';
    if (el.closest('.hero')) return 'hero';
    if (el.closest('footer, .site-footer')) return 'footer';
    var sec = el.closest('section[id], div[id]');
    return sec && sec.id ? sec.id : 'page';
  }

  function getLabel(el) {
    return (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100);
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a, button');
    if (!link) return;

    var href = link.getAttribute('href') || '';
    if (!href) return;

    var lowerHref = href.toLowerCase();
    var section = getSection(link);
    var label = getLabel(link);
    var common = {
      link_url: href,
      link_text: label,
      page_section: section
    };

    if (lowerHref.indexOf('tel:') === 0) {
      track('call_button_click', common);
      return;
    }

    if (lowerHref.indexOf('mailto:') === 0) {
      track('email_click', common);
      return;
    }

    if (lowerHref.indexOf('wa.me') !== -1 || lowerHref.indexOf('whatsapp.com') !== -1) {
      var isDiscovery = lowerHref.indexOf('discovery') !== -1 || label.toLowerCase().indexOf('discovery') !== -1 || label.toLowerCase().indexOf('book') !== -1;
      track(isDiscovery ? 'discovery_call_whatsapp_click' : 'whatsapp_chat_click', common);
      return;
    }

    if (lowerHref.indexOf('instagram.com') !== -1) {
      track('social_contact_click', Object.assign({ platform: 'instagram' }, common));
      return;
    }

    if (lowerHref.indexOf('linkedin.com') !== -1) {
      track('social_contact_click', Object.assign({ platform: 'linkedin' }, common));
      return;
    }

    if (lowerHref.indexOf('budget-and-resource-calculator') !== -1) {
      track('budget_estimator_click', common);
    }
  });
})();
