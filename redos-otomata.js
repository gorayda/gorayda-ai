// Glushkov otomati + cift yol aramasi: ustel belirsizlik (EDA) analizi
const ALFABE=[...Array.from({length:95},(_,i)=>String.fromCharCode(32+i)),'\t','\n','é','ş','あ'];
function redosOtomata(pat){
  const poz=[], ardil=[];
  const DUR=why=>{throw new Error(why)};
  const yeni=f=>{if(poz.length>=200)DUR('desen cok buyuk');poz.push(new Set(ALFABE.filter(f)));ardil.push(new Map());return poz.length-1};
  const bag=(son,ilk)=>son.forEach(p=>ilk.forEach(q=>ardil[p].set(q,(ardil[p].get(q)||0)+1)));
  const bos=()=>({n:true,i:[],s:[]});
  const ardisik=(a,b)=>{bag(a.s,b.i);return {n:a.n&&b.n,i:a.n?a.i.concat(b.i):a.i,s:b.n?b.s.concat(a.s):b.s}};
  const tek=f=>{const p=yeni(f);return {n:false,i:[p],s:[p]}};
  function kur(d){
    switch(d.t){
      case 'empty':case 'anchor':case 'boundary':case 'look':return bos();
      case 'lit':return tek(c=>c===d.c);
      case 'any':return tek(c=>c!=='\n');
      case 'class':return tek(c=>sinifMi(c,d.src));
      case 'negclass':return tek(c=>!sinifMi(c,d.src));
      case 'group':return kur(d.child);
      case 'seq':return d.items.map(kur).reduce(ardisik,bos());
      case 'alt':{const l=d.alts.map(kur);return {n:l.some(x=>x.n),i:l.flatMap(x=>x.i),s:l.flatMap(x=>x.s)}}
      case 'rep':{
        const sinirsiz=d.max>10, az=Math.min(d.min,sinirsiz?3:10);let r=bos();
        for(let k=0;k<az;k++)r=ardisik(r,kur(d.child));
        if(sinirsiz){const x=kur(d.child);bag(x.s,x.i);r=ardisik(r,{n:true,i:x.i,s:x.s})}
        else for(let k=az;k<d.max;k++){const x=kur(d.child);r=ardisik(r,{n:true,i:x.i,s:x.s})}
        return r;
      }
      default:DUR((d.why||d.t)+' desteklenmiyor');
    }
  }
  let kok;try{kok=kur(parse(pat))}catch(e){return {karar:'bilinmiyor',neden:e.message}}
  const ortak=(p,q)=>{for(const c of poz[p])if(poz[q].has(c))return c;return null};
  // baslangictan her konuma en kisa yazi
  const on=new Map(), sira=[];
  kok.i.forEach(p=>{const c=ortak(p,p);if(c!==null&&!on.has(p)){on.set(p,c);sira.push(p)}});
  for(let k=0;k<sira.length;k++)for(const q of ardil[sira[k]].keys()){const c=ortak(q,q);if(c!==null&&!on.has(q)){on.set(q,on.get(sira[k])+c);sira.push(q)}}
  let butce=400000;
  for(const s of sira){
    const kuyruk=[[s,s,false,'']], gor=new Set();
    for(let k=0;k<kuyruk.length;k++){
      const [p,q,ayri,yazi]=kuyruk[k];
      for(const [a,na] of ardil[p])for(const b of ardil[q].keys()){
        if(--butce<0)return {karar:'bilinmiyor',neden:'analiz butcesi doldu'};
        const c=ortak(a,b);if(c===null)continue;
        const y=ayri||a!==b||(p===q&&na>1);
        if(a===s&&b===s&&y)return {karar:'ustel',on:on.get(s),pompa:yazi+c};
        const an=a+','+b+','+y;
        if(!gor.has(an)){gor.add(an);kuyruk.push([a,b,y,yazi+c])}
      }
    }
  }
  return {karar:'temiz'};
}
// bulunan diziyi geri izlemeli motorda dener
function redosKanit(pat,r){
  const ast=parse(pat);
  for(const son of ['!','\n','\u0000','']){
    const dizi=r.on+r.pompa.repeat(30)+son;
    esles(ast,dizi);
    if(PATLADI)return dizi;
  }
  return null;
}
if(typeof document!=='undefined'){
  const b=document.createElement('button'),c=document.createElement('pre');
  b.textContent='Otomata analizi';c.style.cssText='white-space:pre-wrap;word-break:break-all';
  $('sonuc').before(b,c);
  b.onclick=()=>{
    const p=$('pat').value;if(!p)return;
    try{
      const r=redosOtomata(p);
      if(r.karar==='bilinmiyor')c.textContent='Karar veremiyorum: '+r.neden;
      else if(r.karar==='temiz')c.textContent='Ustel belirsizlik bulunmadi. Polinom yavaslik yine olabilir.';
      else{
        const d=redosKanit(p,r);
        c.textContent='USTEL belirsizlik var.\nTekrar eden parca: '+JSON.stringify(r.pompa)+(d?'\nSaldiri dizisi dogrulandi: '+JSON.stringify(d):'\nAma bu denemede patlatamadim.');
        if(d)$('inp').value=d;
      }
    }catch(e){c.textContent='Olmadi: '+e.message}
  };
}
