(function () {
  'use strict';
  const ID = 'G-VCZ38BN90D';
  const KEY = 'portfolio_analytics_consent_v1';
  if (!['jasonpauledwards.com','www.jasonpauledwards.com'].includes(location.hostname)) return;
  let started = false, choice = null;
  const read = () => { try { return localStorage.getItem(KEY) || choice; } catch (_) { return choice; } };
  const write = value => { choice = value; try { localStorage.setItem(KEY,value); } catch (_) {} };
  const page = 'https://jasonpauledwards.com/';
  let referrer = '';
  try { if (document.referrer) referrer = new URL(document.referrer).origin; } catch (_) {}

  function start() {
    if (started || read() !== 'accepted') return;
    started = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    const gtag = window.gtag;
    gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('consent','update',{analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:page,page_referrer:referrer});
    gtag('event','page_view',{page_location:page,page_referrer:referrer,page_title:document.title});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(script);
  }

  function clearCookies() {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      for (const domain of new Set(['jasonpauledwards.com',location.hostname])) {
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + domain + '; Secure; SameSite=Lax';
      }
    }
  }

  function choose(value) {
    write(value);
    const panel = document.getElementById('portfolio-analytics-banner');
    if (panel) panel.remove();
    if (value === 'accepted') { start(); return; }
    window['ga-disable-' + ID] = true;
    if (started && window.gtag) window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    clearCookies();
    if (started) location.reload();
  }

  function preferences() {
    if (document.getElementById('portfolio-analytics-banner')) return;
    const panel = document.createElement('div');
    panel.id = 'portfolio-analytics-banner';
    panel.setAttribute('role','region');
    panel.setAttribute('aria-label','Analytics cookie preferences');
    panel.innerHTML = '<strong>Optional analytics</strong><p>Allow Google Analytics to measure portfolio visits and link clicks. You can reject this tracking and still use the entire website.</p><div><button type="button" data-choice="accepted">Accept analytics</button><button type="button" data-choice="rejected">Reject analytics</button></div>';
    document.body.appendChild(panel);
    for (const button of panel.querySelectorAll('button[data-choice]')) button.addEventListener('click',()=>choose(button.dataset.choice));
  }

  function init() {
    const button = document.getElementById('portfolio-cookie-preferences');
    if (button) { button.hidden = false; button.addEventListener('click',preferences); }
    if (read() === 'accepted') start();
    else if (read() !== 'rejected') preferences();
    document.addEventListener('click', event => {
      if (!started || read() !== 'accepted' || typeof window.gtag !== 'function') return;
      const anchor = event.target.closest && event.target.closest('a[href]');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      let name, params = {};
      if (href.startsWith('mailto:')) { name='contact_click'; params.method='email'; }
      else if (href.startsWith('tel:')) { name='contact_click'; params.method='phone'; }
      else {
        let url;
        try { url = new URL(anchor.href); } catch (_) { return; }
        if (url.hostname === location.hostname && /\/Jason-Edwards-(IT|Maintenance)\.pdf$/i.test(url.pathname)) {
          name='resume_click'; params.resume_type=/Maintenance/i.test(url.pathname)?'maintenance':'it';
        } else if (url.hostname === 'github.com' && /^\/cuzzaintit321\/[\w.-]+\/?$/i.test(url.pathname)) {
          name='project_click'; params.project=url.pathname.split('/')[2];
        } else if (url.hostname === 'github.com' && /^\/cuzzaintit321\/?$/i.test(url.pathname)) {
          name='contact_click'; params.method='github';
        } else if (url.hostname === 'www.linkedin.com' || url.hostname === 'linkedin.com') {
          name='contact_click'; params.method='linkedin';
        } else return;
      }
      window.gtag('event',name,{...params,page_location:page,page_referrer:referrer,transport_type:'beacon'});
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();
