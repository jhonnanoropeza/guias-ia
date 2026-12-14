/* Meta Pixel 1180657601438813: visitas y registros de Biblioteca IA aplicada. */
(function (window, document) {
  'use strict';
  if (window.__joMetaPixelInitialized) return;
  window.__joMetaPixelInitialized = true;
  const pixelId = '1180657601438813';
  const sentLeads = new Set();
  const status = (key, value) => document.documentElement.setAttribute(key, value);
  !function(f,b,e,v,n,t,s){
    if(f.fbq)return;
    n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
    t=b.createElement(e);t.async=!0;t.src=v;
    t.onload=()=>status('data-meta-library','loaded');
    t.onerror=()=>status('data-meta-library','unavailable');
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);
  }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  // Solo eventos definidos aquí; no se pasan campos del formulario a Meta.
  window.fbq('set', 'autoConfig', false, pixelId);
  window.fbq.disablePushState = true;
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
  status('data-meta-pixel', pixelId);
  status('data-meta-pageview', 'queued');
  window.joTrackLibraryLead = function (requestId) {
    if (!/^[a-zA-Z0-9-]{12,100}$/.test(String(requestId || ''))) return false;
    const key = 'jo-meta-lead-' + requestId;
    if (sentLeads.has(key)) return false;
    try { if (window.sessionStorage.getItem(key)) return false; } catch (_) {}
    try {
      window.fbq('track', 'Lead', {content_name: 'Biblioteca IA aplicada'}, {eventID: requestId});
      sentLeads.add(key);
      try { window.sessionStorage.setItem(key, '1'); } catch (_) {}
      status('data-meta-lead', 'queued');
      return true;
    } catch (_) { return false; }
  };
})(window, document);

