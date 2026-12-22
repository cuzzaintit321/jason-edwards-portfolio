/* BeepNado: privacy-minimal GA4 analytics & conversion-intent tracking.
 * Never reports outbound CTA clicks as completed sign-ups or purchases.
 */
(function () {
  'use strict';
  const ID = 'G-RM2JVYDF3E';
  const OWNER_KEY = 'bn_owner_exclude_v1';
  const PLANS = ['pro', 'team', 'scale'];
  const CYCLES = ['month', 'year'];

  let ownerExcluded = false;
  try {
    ownerExcluded = localStorage.getItem(OWNER_KEY) === 'true';
  } catch (_) {}
  if (ownerExcluded) {
    window['ga-disable-' + ID] = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {};
    return;
  }

  const pageLocation = location.origin + location.pathname;
  let pageReferrer = '';
  try { if (document.referrer) pageReferrer = new URL(document.referrer).origin; } catch (_) {}

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: pageLocation,
    page_referrer: pageReferrer
  });

  function placementFor(el) {
    if (el.closest('header, nav')) return 'nav';
    if (el.closest('#pricing, .bn-v3-pricing')) return 'pricing';
    if (el.closest('.hero')) return 'hero';
    if (el.closest('footer')) return 'footer';
    return 'content';
  }

  if (window.__bnAnalyticsBound) return;
  window.__bnAnalyticsBound = true;

  document.addEventListener('click', function (event) {
    if (typeof window.gtag !== 'function') return;
    const anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!anchor) return;
    let url;
    try { url = new URL(anchor.href, location.href); } catch (_) { return; }
    if (url.protocol !== 'https:') return;

    const placement = placementFor(anchor);

    if (url.hostname === 'app.beepnado.com') {
      const params = url.searchParams;
      const plan = (params.get('plan') || '').toLowerCase();
      const cycle = (params.get('cycle') || '').toLowerCase();
      const validPlan = PLANS.includes(plan) ? plan : '';
      const validCycle = CYCLES.includes(cycle) ? cycle : '';
      let intent = 'open_app';
      if (url.pathname === '/status' || url.pathname === '/status/') {
        intent = 'status_page';
      } else if (validPlan) {
        intent = 'plan_select';
      } else if (params.get('start') === '1') {
        intent = 'start_free';
      } else if (params.get('signup') === '1') {
        intent = 'signup_intent';
      }

      window.gtag('event', 'cta_click', {
        cta_intent: intent,
        cta_placement: placement,
        destination_host: url.hostname,
        page_location: pageLocation,
        transport_type: 'beacon'
      });

      if (validPlan) {
        const planPayload = {
          plan: validPlan,
          cta_placement: placement,
          page_location: pageLocation,
          transport_type: 'beacon'
        };
        if (validCycle) planPayload.billing_cycle = validCycle;
        window.gtag('event', 'select_plan', planPayload);
      }
      return;
    }

    if (url.hostname === 'rebootsyndicate.com' || url.hostname === 'www.rebootsyndicate.com') {
      window.gtag('event', 'outbound_partner_click', {
        destination_host: 'rebootsyndicate.com',
        cta_placement: placement,
        page_location: pageLocation,
        transport_type: 'beacon'
      });
    }
  });
})();
