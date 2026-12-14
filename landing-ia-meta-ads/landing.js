'use strict';
const briefForm=document.querySelector('#brief-builder');
briefForm.addEventListener('submit',event=>{
  event.preventDefault();
  const fields=new FormData(briefForm);
  const value=name=>String(fields.get(name)||'').trim();
  const status=document.querySelector('#brief-status');
  const result=document.querySelector('#brief-result');
  if(!value('business')||!value('offer')||!value('customer')){
    result.hidden=true;
    status.textContent='Completa negocio, oferta y cliente con información concreta.';
    return;
  }
  const lines=[
    'Actúa como consultor de marketing y ventas. Quiero preparar una landing y su recorrido de captación.',
    'Negocio o marca: '+value('business')+'.',
    'Oferta: '+value('offer')+'.',
    'Cliente y situación: '+value('customer')+'.',
    'Acción principal de la landing: '+value('goal')+'.',
    value('proof')?'Pruebas y materiales disponibles: '+value('proof')+'.':'Pregúntame qué evidencia y materiales de marca puedo compartir.',
    value('limits')?'Condiciones y límites: '+value('limits')+'.':'Pregúntame por precio, cobertura, plazo y capacidad de atención.',
    'Primero organiza el brief e identifica vacíos. Después revisa la oferta y propón el orden del copy.',
    'No inventes testimonios, resultados, precios ni urgencia. Antes de programar, muéstrame el copy para revisarlo.',
    'Indica qué necesitamos para publicar, comprobar el formulario y medir la acción principal. No publiques ni actives anuncios sin mi aprobación.'
  ];
  document.querySelector('#brief-output').textContent=lines.join('\n\n');
  result.hidden=false;
  status.textContent='Tu encargo está listo. Cópialo y adjunta los materiales reales de tu oferta.';
});

const utmForm=document.querySelector('#utm-builder');
utmForm.addEventListener('submit',event=>{
  event.preventDefault();
  const fields=new FormData(utmForm);
  const value=name=>String(fields.get(name)||'').trim();
  const result=document.querySelector('#utm-result');
  const status=document.querySelector('#utm-status');
  result.hidden=true;
  try{
    const url=new URL(value('url'));
    if(!['https:','http:'].includes(url.protocol))throw new Error('Utiliza una URL que empiece por https:// o http://.');
    if(url.username||url.password)throw new Error('Utiliza una URL pública sin credenciales.');
    if(!value('source')||!value('medium')||!value('campaign'))throw new Error('Completa fuente, medio y campaña.');
    ['source','medium','campaign','content'].forEach(name=>{
      if(value(name))url.searchParams.set('utm_'+name,value(name));
    });
    document.querySelector('#utm-output').textContent=url.href;
    result.hidden=false;
    status.textContent='Enlace preparado. Comprueba que abre tu página antes de compartirlo.';
  }catch(error){
    status.textContent=error instanceof TypeError?'Revisa que la URL de tu landing sea válida.':error.message;
  }
});

const checks=[...document.querySelectorAll('#launch-checklist input[type="checkbox"]')];
checks.forEach(check=>check.addEventListener('change',()=>{
  const done=checks.filter(input=>input.checked).length;
  const progress=document.querySelector('#review-progress');
  progress.value=done;
  progress.textContent=done+' de '+checks.length;
  document.querySelector('#review-count').textContent=done+' de '+checks.length+' comprobaciones'+(done===checks.length?' revisadas. Haz una última prueba del recorrido real.':'');
}));

if('IntersectionObserver' in window){
  const links=[...document.querySelectorAll('.sidebar nav a')];
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      links.forEach(link=>{
        if(link.hash==='#'+entry.target.id)link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    });
  },{rootMargin:'-10% 0px -65% 0px'});
  document.querySelectorAll('.guide>section').forEach(section=>observer.observe(section));
}
