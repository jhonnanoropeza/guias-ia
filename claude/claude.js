'use strict';
const brief=document.querySelector('#brief-claude');
brief.addEventListener('submit',event=>{
 event.preventDefault();const data=new FormData(brief);
 document.querySelector('#brief-output').textContent=['Quiero realizar un proyecto con Claude Code.','Objetivo: '+data.get('goal').trim(),'Público: '+data.get('audience').trim(),'Materiales: '+data.get('materials').trim(),'Criterio de revisión: '+data.get('success').trim(),'','Revisa los materiales y señala información faltante. Propón un plan antes de crear la primera versión. No inventes datos. Divide el trabajo en entregas que pueda comprobar. Al finalizar, muestra los archivos, las pruebas realizadas y los pendientes.'].join('\n');
 document.querySelector('#brief-result').hidden=false;
});
document.querySelector('#claude-checks').addEventListener('change',()=>{document.querySelector('#check-progress').textContent=document.querySelectorAll('#claude-checks input:checked').length+' de 5 comprobaciones completas.';});
