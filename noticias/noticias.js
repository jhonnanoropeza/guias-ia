(()=>{'use strict';
const search=document.querySelector('#news-search'),topic=document.querySelector('#news-topic');
const normalize=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const cards=[...document.querySelectorAll('.news-card')];
function filter(){const words=normalize(search.value).trim().split(/\s+/).filter(Boolean);let count=0;cards.forEach(card=>{const match=(!topic.value||card.dataset.topic===topic.value)&&words.every(word=>normalize(card.dataset.search).includes(word));card.hidden=!match;if(match)count++;});document.querySelector('#news-count').textContent=count+(count===1?' noticia':' noticias');document.querySelector('#news-empty').hidden=count!==0;}
search.addEventListener('input',filter);topic.addEventListener('change',filter);document.querySelector('.news-filter').addEventListener('submit',event=>event.preventDefault());
})();
