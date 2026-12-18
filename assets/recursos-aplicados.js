'use strict';
const glossaryList=document.querySelector('#glossary-list');
if(glossaryList){
  const query=document.querySelector('#glossary-query');
  const topic=document.querySelector('#glossary-topic');
  const normalize=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const cards=[...glossaryList.querySelectorAll('.glossary-term')];
  const collator=new Intl.Collator('es',{sensitivity:'base'});
  cards.sort((a,b)=>collator.compare(a.querySelector('h3').textContent,b.querySelector('h3').textContent));
  cards.forEach(card=>glossaryList.appendChild(card));
  const index=new Map(cards.map(c=>[c,normalize(c.textContent)]));
  const show=()=>{
    const tokens=normalize(query.value).split(/\s+/).filter(Boolean);let count=0;
    cards.forEach(card=>{card.hidden=!!topic.value&&card.dataset.category!==topic.value||!tokens.every(t=>index.get(card).includes(t));if(!card.hidden)count++;});
    document.querySelector('#glossary-count').textContent=count+' '+(count===1?'término':'términos')+' · A–Z';
    document.querySelector('#glossary-empty').hidden=count!==0;
  };
  query.addEventListener('input',show);topic.addEventListener('change',show);
  query.form.addEventListener('submit',event=>event.preventDefault());
  document.querySelector('#glossary-reset').addEventListener('click',()=>{query.value='';topic.value='';show();query.focus();});
  query.value=new URLSearchParams(location.search).get('q')||'';show();
  if(location.hash&&cards.some(c=>c.id===location.hash.slice(1))){query.value='';topic.value='';show();document.getElementById(location.hash.slice(1)).scrollIntoView();}
}
