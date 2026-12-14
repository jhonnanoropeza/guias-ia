'use strict';
const grid=document.querySelector('#resource-grid');
const normalize=text=>String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/edicion|editar|editando|edita\b/g,'edit').replace(/videos\b/g,'video').replace(/imagenes\b/g,'imagen');
if(grid){
  const search=document.querySelector('#resource-search');
  const clear=document.querySelector('#clear-search');
  const kind=document.querySelector('#kind-filter');
  const cards=[...grid.querySelectorAll('.resource')];
  const collator=new Intl.Collator('es',{sensitivity:'base',numeric:true});
  cards.sort((a,b)=>collator.compare(a.dataset.name,b.dataset.name));
  cards.forEach(card=>grid.appendChild(card));
  const index=new Map(cards.map(card=>[card,normalize(card.textContent+' '+card.dataset.search)]));
  const perPage=12;
  let page=1,topic='';
  function show(scroll=false){
    const raw=normalize(search.value);
    const tokens=raw.split(/[^a-z0-9.]+/).filter(t=>t&&!['para','de','del','la','el','las','los','una','un','como','con','y','que','skill','skills','recurso','recursos'].includes(t));
    const matching=cards.filter(card=>(!kind.value||kind.value===card.dataset.kind)&&(!topic||topic===card.dataset.topic)&&tokens.every(token=>index.get(card).includes(token)));
    const pages=Math.max(1,Math.ceil(matching.length/perPage));
    page=Math.min(page,pages);
    const visible=new Set(matching.slice((page-1)*perPage,page*perPage));
    cards.forEach(card=>{card.hidden=!visible.has(card);});
    clear.hidden=!search.value;
    document.querySelector('#results-count').textContent=matching.length+' '+(matching.length===1?'recurso encontrado':'recursos encontrados')+' · A–Z';
    document.querySelector('#empty-state').hidden=matching.length!==0;
    document.querySelector('#pagination').hidden=pages===1||matching.length===0;
    document.querySelector('#page-status').textContent='Página '+page+' de '+pages;
    document.querySelector('#prev-page').disabled=page===1;
    document.querySelector('#next-page').disabled=page===pages;
    if(scroll)document.querySelector('.results-header').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  search.addEventListener('input',()=>{page=1;show();});
  kind.addEventListener('change',()=>{page=1;show();});
  clear.addEventListener('click',()=>{search.value='';page=1;show();search.focus();});
  const buttons=[...document.querySelectorAll('[data-topic-filter]')];
  buttons.forEach(button=>button.addEventListener('click',()=>{topic=button.dataset.topicFilter;page=1;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));show();}));
  document.querySelector('#reset-filters').addEventListener('click',()=>{search.value='';kind.value='';topic='';page=1;buttons.forEach(b=>b.setAttribute('aria-pressed',String(!b.dataset.topicFilter)));show();search.focus();});
  document.querySelector('#prev-page').addEventListener('click',()=>{page--;show(true);});
  document.querySelector('#next-page').addEventListener('click',()=>{page++;show(true);});
  const initialQuery=new URLSearchParams(location.search).get('q');
  if(initialQuery)search.value=initialQuery;
  const initialTopic=new URLSearchParams(location.search).get('tema');
  if(initialTopic&&buttons.some(button=>button.dataset.topicFilter===initialTopic)){
    topic=initialTopic;
    buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.topicFilter===topic)));
  }
  show();
  if(location.hash.startsWith('#recurso=')){
    const id=location.hash.slice('#recurso='.length);
    const target=cards.find(card=>card.id===id);
    if(target){search.value=target.dataset.name;page=1;show();target.querySelector('details').open=true;target.scrollIntoView({block:'start'});}
  }
}
let toastTimer;
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
  const target=document.getElementById(button.dataset.copy);
  const toast=document.querySelector('#copy-status');
  try{await navigator.clipboard.writeText(target.textContent);toast.textContent=target.id==='utm-output'?'Enlace copiado.':'Texto copiado. Revisa el contenido y completa los campos pendientes antes de enviarlo.';}
  catch{const range=document.createRange();range.selectNodeContents(target);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);toast.textContent='Texto seleccionado. Usa la opción Copiar de tu dispositivo.';}
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.textContent='';},5000);
}));
