'use strict';
const toast = document.querySelector('#copy-status');
let toastTimer;
document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copy);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent);
      toast.textContent = 'Prompt copiado. Pégalo en tu conversación.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      toast.textContent = 'Texto seleccionado. Usa la opción Copiar de tu dispositivo.';
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.textContent = ''; }, 5000);
  });
});
document.querySelector('#prompt-builder').addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const value = name => String(values.get(name) || '').trim();
  if (!value('deliverable') || !value('business')) {
    document.querySelector('#builder-status').textContent = 'Describe el entregable y el negocio para preparar el prompt.';
    return;
  }
  const lines = [
    `Quiero obtener: ${value('deliverable')}.`,
    `Mi negocio y mi público: ${value('business')}.`,
    value('problem') && `El problema que necesito resolver: ${value('problem')}.`,
    value('materials') && `Voy a compartir estos materiales: ${value('materials')}. Úsalos como base.`,
    value('limits') && `Condiciones y límites: ${value('limits')}.`,
    value('review') && `Revisaremos la entrega con estos criterios: ${value('review')}.`,
    'Si falta un dato que cambie la propuesta, pregúntamelo antes de asumirlo.',
    'Distingue los hechos de tus interpretaciones. No inventes cifras, fuentes ni condiciones.',
    'Entrega una primera versión concreta. Al finalizar, revísala contra el encargo y señala lo que debo comprobar.'
  ].filter(Boolean);
  document.querySelector('#generated-prompt').textContent = lines.join('\n\n');
  document.querySelector('#generated-box').hidden = false;
  document.querySelector('#builder-status').textContent = 'Tu prompt está listo debajo del formulario.';
  document.querySelector('#generated-box').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center'});
});
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.sidebar nav a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, {rootMargin: '-10% 0px -65% 0px'});
  document.querySelectorAll('.guide>section').forEach(section => observer.observe(section));
}
