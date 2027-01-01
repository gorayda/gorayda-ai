function redosBuyut(ast,inp){
  const out=[];
  for(const n of [5,10,15,20,25]){
    esles(ast,inp[0].repeat(n)+inp.slice(-1));
    out.push({n,adim:Math.min(ADIM,LIMIT),patladi:PATLADI});
    if(PATLADI)break;
  }
  return out;
}
const eskiSimule=simule;
simule=function(){
  eskiSimule();
  const inp=$('inp').value;
  let ast;
  try{ast=parse($('pat').value)}catch(e){return}
  if(!$('pat').value||!inp)return;
  const r=redosBuyut(ast,inp), max=Math.max(...r.map(x=>x.adim));
  $('sonuc').insertAdjacentHTML('beforeend','<div class="kart"><div class="bas">Girdi Buyutme</div>'+
    r.map(x=>'<div>'+x.n+' karakter: '+x.adim.toLocaleString()+' adim'+(x.patladi?' PATLADI':'')+
    '<div style="height:8px;background:#f55;width:'+Math.max(1,100*x.adim/max)+'%"></div></div>').join('')+'</div>');
};
$('run').onclick=simule;
simule();
