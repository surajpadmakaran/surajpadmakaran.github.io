// Simply Explained web stream. Leave previews and other hosts untracked.
(() => {
  const id = 'G-4EHN0KDGKZ';
  if (location.protocol !== 'https:' ||
      !['surajpadmakaran.com', 'www.surajpadmakaran.com'].includes(location.hostname) ||
      window.simplyExplainedGA4) return;
  window.simplyExplainedGA4 = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, {
    page_location: location.origin + location.pathname,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(tag);
})();
