'use strict';
document.querySelectorAll('form[data-practice]').forEach(form=>{
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const output=form.querySelector('output');
    const values=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,Number(v)]));
    if(Object.values(values).some(v=>!Number.isFinite(v)||v<0)){
      output.textContent='Revisa los datos: usa números finitos iguales o mayores que cero.';return;
    }
    const number=v=>new Intl.NumberFormat('es',{maximumFractionDigits:2}).format(v);
    if(form.dataset.practice==='costos'){
      const total=values.subs+values.usage+values.hours*values.rate+values.other;
      if(!Number.isFinite(total)){output.textContent='Los importes son demasiado grandes. Revisa los datos.';return;}
      output.textContent='Costo total del período: '+number(total)+'. '+(values.margin>0?'Ventas adicionales para cubrirlo: '+number(Math.ceil(total/values.margin))+'. Esta cuenta no predice ventas.':'Añade un aporte por venta mayor que cero si quieres estimar cuántas cubrirían el costo.');
    }else{
      const v=[values.queries,values.qualified,values.quotes,values.sales];
      if(v.some(x=>!Number.isInteger(x))||v.some((x,i)=>i>0&&x>v[i-1])){
        output.textContent='Usa personas enteras del mismo grupo. Cada etapa debe estar incluida en la anterior; revisa duplicados, fechas o recorridos distintos.';return;
      }
      const rate=(a,b)=>b>0?number(100*a/b)+' %':'sin base para calcular';
      output.textContent='Calificación: '+rate(v[1],v[0])+'. Paso a cotización: '+rate(v[2],v[1])+'. Cierre desde cotización: '+rate(v[3],v[2])+'. Venta desde consulta: '+rate(v[3],v[0])+'. Estas tasas describen el recorrido; no explican su causa.';
    }
  });
});
