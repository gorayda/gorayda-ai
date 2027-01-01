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

function redosOner(p){
  const grup=/\(([A-Za-z0-9])[A-Za-z0-9+*?|]*\)[+*]/g;
  let m;
  while((m=grup.exec(p))){
    const c=m[1];
    if((m[0].match(/[A-Za-z0-9]/g)||[]).some(x=>x!==c))continue;
    const harf=[...new Set([c,...(p.match(/[a-z0-9]/gi)||[])])].slice(0,3).concat('!');
    let dizi=[''], son=[''];
    for(let n=0;n<7;n++){son=son.flatMap(x=>harf.map(h=>x+h));dizi=dizi.concat(son)}
    for(const y of [c+'+',c+'*',c+c+'+']){
      const yeni=p.slice(0,m.index)+y+p.slice(m.index+m[0].length);
      try{
        const a=new RegExp(p), b=new RegExp(yeni);
        const iz=(r,x)=>{const e=r.exec(x);return e?e.index+':'+e[0]:'yok'};
        if(dizi.every(x=>iz(a,x)===iz(b,x)))return yeni;
      }catch(e){}
    }
  }
  return null;
}
const buyutSimule=simule;
simule=function(){
  buyutSimule();
  const y=redosOner($('pat').value);
  if(y)$('sonuc').insertAdjacentHTML('beforeend','<div class="kart"><div class="bas">Guvenli Yazim Onerisi</div><div>'+
    y.replace(/</g,'&lt;')+'</div><div class="v">Sadece 7 karaktere kadar girdilerle karsilastirildi. Yakalama gruplari degisebilir.</div></div>');
};
$('run').onclick=simule;
simule();
