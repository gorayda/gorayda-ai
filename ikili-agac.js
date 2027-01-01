// PNG, ZIP, ELF alan agaci. Dugum: {ad, bas, boy, alt}
function agac(d){
  const v=new DataView(d.buffer,d.byteOffset,d.length), out=[];
  const yazi=(a,n)=>String.fromCharCode(...d.subarray(a,a+n)).replace(/[^ -~]/g,'.');
  // dosya kesikse okunabilen kisim kalir
  const alan=(liste,ad,bas,boy,tur,le)=>{
    if(bas+boy>d.length)throw new Error(ad+' @'+bas+': dosya kesik');
    let x='';
    if(tur==='s')x=yazi(bas,boy);
    else if(tur)x=boy===1?d[bas]:boy===2?v.getUint16(bas,le):boy===4?v.getUint32(bas,le):Number(v.getBigUint64(bas,le));
    liste.push({ad:ad+(tur?': '+x:''),bas,boy});return x;
  };
  const dal=(ad,bas)=>{const n={ad,bas,boy:0,alt:[]};out.push(n);return n};
  try{
    if(d.length>8&&v.getUint32(0)===0x89504E47){
      for(let i=8;i<d.length&&out.length<200;){
        const b=dal('parca',i), n=alan(b.alt,'uzunluk',i,4,'u'), tip=alan(b.alt,'tip',i+4,4,'s');
        b.ad=tip;b.boy=Math.min(n+12,d.length-i);
        if(tip==='IHDR'){alan(b.alt,'genislik',i+8,4,'u');alan(b.alt,'yukseklik',i+12,4,'u');alan(b.alt,'bit derinligi',i+16,1,'u');alan(b.alt,'renk tipi',i+17,1,'u')}
        else if(n)alan(b.alt,'veri',i+8,n);
        alan(b.alt,'CRC',i+8+n,4,'u');i+=n+12;
      }
    } else if(v.getUint32(0)===0x504B0304){
      for(let i=0;i+4<=d.length&&out.length<200&&v.getUint32(i)===0x504B0304;){
        const b=dal('girdi',i);
        const bayrak=alan(b.alt,'bayrak',i+6,2,'u',true);alan(b.alt,'yontem',i+8,2,'u',true);
        const n=alan(b.alt,'sikisik boy',i+18,4,'u',true);alan(b.alt,'gercek boy',i+22,4,'u',true);
        const a=alan(b.alt,'ad boyu',i+26,2,'u',true), e=alan(b.alt,'ek boyu',i+28,2,'u',true);
        b.ad=alan(b.alt,'ad',i+30,a,'s');b.boy=30+a+e;
        if(bayrak&8){b.ad+=' (boy veriden sonra, agac burada durdu)';break}
        if(n)alan(b.alt,'veri',i+30+a+e,n);
        b.boy+=n;i+=b.boy;
      }
    } else if(v.getUint32(0)===0x7F454C46){
      const b=dal('ELF basligi',0), g=alan(b.alt,'sinif (1=32 bit, 2=64 bit)',4,1,'u'), le=alan(b.alt,'bayt sirasi (1=LE)',5,1,'u')===1, w=g===2?8:4;
      alan(b.alt,'tur',16,2,'u',le);alan(b.alt,'makine',18,2,'u',le);
      alan(b.alt,'giris adresi',24,w,'u',le);
      const sh=alan(b.alt,'bolum tablosu',24+2*w,w,'u',le), boy=g===2?64:52;
      b.boy=boy;
      const es=alan(b.alt,'bolum basligi boyu',boy-6,2,'u',le), say=alan(b.alt,'bolum sayisi',boy-4,2,'u',le);
      for(let k=0;k<say&&k<100;k++){
        const o=sh+k*es, s=dal('bolum '+k,o);s.boy=es;
        alan(s.alt,'tip',o+4,4,'u',le);alan(s.alt,'dosya ofseti',o+8+2*w,w,'u',le);alan(s.alt,'boy',o+8+3*w,w,'u',le);
      }
    }
  }catch(e){out.push({ad:'HATA: '+e.message,bas:0,boy:0})}
  return out;
}
if(typeof document!=='undefined'){
  const onceki=analiz;
  analiz=function(){
    onceki();
    if(!BAYT||BAYT.length<8)return;
    const l=agac(BAYT);if(!l.length)return;
    const kart=document.createElement('div');kart.className='kart';kart.id='agac';
    kart.innerHTML='<div class="bas">Alan Agaci</div>';
    const ciz=(n,ust)=>{
      const e=document.createElement(n.alt?'details':'div'), t=document.createElement(n.alt?'summary':'div');
      t.textContent=n.ad+' @'+n.bas+' ('+n.boy+' bayt)';e.style.marginLeft='8px';e.appendChild(t);
      t.onclick=()=>{
        if(!n.boy)return;
        secA=n.bas;secB=Math.min(BAYT.length,n.bas+n.boy)-1;SAYFA=Math.floor(secA/4096);hexCiz();secimYorumla();
      };
      (n.alt||[]).forEach(x=>ciz(x,e));ust.appendChild(e);
    };
    l.forEach(n=>ciz(n,kart));
    $('sonuc').appendChild(kart);
  };
  $('coz').onclick=analiz;
}
if(typeof module!=='undefined')module.exports=agac;
