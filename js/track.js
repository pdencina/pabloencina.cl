// Registra en Google Analytics cada clic a WhatsApp (evento "whatsapp_click").
// Se usa para medir cuantas consultas genera cada pagina y cada campana de anuncios.
(function () {
  document.addEventListener('click', function (e) {
    if (typeof gtag !== 'function' || !e.target || !e.target.closest) return;
    var a = e.target.closest('a[href*="wa.me/"]');
    if (!a) return;
    gtag('event', 'whatsapp_click', {
      page_path: location.pathname,
      link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60)
    });
  });
})();
