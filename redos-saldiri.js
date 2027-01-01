// deneme yoluyla saldiri dizesi arar; kanit degildir
function redosSaldiri(p){
  const ast=parse(p);
  const adim=(x)=>{esles(ast,x);return PATLADI?LIMIT:ADIM};
  const harf=[...new Set([...(p.replace(/\\[dws]/g,'').match(/[A-Za-z0-9 _.,\-@=:\/]/g)||[]),'a','0',' '])].slice(0,8);
  const pompa=harf.concat(harf.flatMap(a=>harf.map(b=>a+b)));
  const on=['',(p.replace(/^\^/,'').match(/^[A-Za-z0-9:\/@ _-]+(?![+*?{])/)||[''])[0]];
  let en=null;
  for(const o of on)for(const c of pompa){
    const kur=n=>o+c.repeat(n)+'!';
    const a=adim(kur(12)),b=adim(kur(18));
    const skor=b>=LIMIT?1e12-a:b;
    if(!en||skor>en.skor)en={skor,o,c,kur,a,b};
  }
  let tur,n;
  if(en.b>=LIMIT||en.b/en.a>6){tur='ustel (her harfte katlaniyor)';n=28}
  else{
    const x=adim(en.kur(100)),y=adim(en.kur(200)),k=y>=LIMIT?3:Math.log2(y/x);
    tur=k>1.6?'polinom, yaklasik n^'+Math.round(k):'dogrusal, sorun gorunmuyor';n=k>1.6?5000:0;
  }
  return {tur,on:en.o,pompa:en.c,n};
}
if(typeof document!=='undefined'){
  const b=document.createElement('button'),c=document.createElement('pre');
  b.textContent='Saldiri dizesi bul';c.style.cssText='white-space:pre-wrap;word-break:break-all';
  $('sonuc').before(b,c);
  b.onclick=()=>{
    const p=$('pat').value;if(!p)return;
    try{
      const r=redosSaldiri(p);let m='Buyume: '+r.tur;
      if(r.n){
        const dizi=r.on+r.pompa.repeat(r.n)+'!';
        const t=performance.now();new RegExp(p).test(dizi);const ms=performance.now()-t;
        m+='\nDizi: '+JSON.stringify(r.on)+' + '+JSON.stringify(r.pompa)+' x '+r.n+' + "!"\nGercek motor: '+ms.toFixed(0)+' ms '+(ms>50?'(DOGRULANDI)':'(bu motorda yavaslamadi)');
        $('inp').value=r.on+r.pompa.repeat(Math.min(r.n,30))+'!';
      }
      c.textContent=m;
    }catch(e){c.textContent='Olmadi: '+e.message}
  };
}
