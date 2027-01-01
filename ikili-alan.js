function crc32(d){let c=-1;for(const b of d){c^=b;for(let k=0;k<8;k++)c=(c>>>1)^(0xEDB88320&-(c&1))}return (c^-1)>>>0}
function entropi(d){const n=new Array(256).fill(0);d.forEach(b=>n[b]++);return n.reduce((t,x)=>x?t-(x/d.length)*Math.log2(x/d.length):t,0)}
function alanlar(d){
  const v=new DataView(d.buffer,d.byteOffset,d.length), out=[];
  const ad=(a,n)=>String.fromCharCode(...d.subarray(a,a+n));
  if(d.length>8&&v.getUint32(0)===0x89504E47){
    for(let i=8;i+12<=d.length&&out.length<100;){
      const n=v.getUint32(i), son=i+12+n, tip=ad(i+4,4);
      if(son>d.length){out.push(tip+' @'+i+': '+n+' bayt, eksik/kesik');break}
      let s=tip+' @'+i+': '+n+' bayt, CRC '+(crc32(d.subarray(i+4,i+8+n))===v.getUint32(i+8+n)?'dogru':'BOZUK');
      if(tip==='IHDR'&&n===13)s+=', '+v.getUint32(i+8)+'x'+v.getUint32(i+12);
      out.push(s);i=son;
    }
  } else if(d.length>4&&d[0]===0x50&&d[1]===0x4B){
    for(let i=0;i+30<=d.length&&out.length<100;i++){
      if(v.getUint32(i,true)!==0x04034b50)continue;
      const bit=v.getUint16(i+6,true)&8;
      out.push(ad(i+30,v.getUint16(i+26,true))+' @'+i+': yontem '+v.getUint16(i+8,true)+
        (bit?', boyut/CRC veriden sonra':', '+v.getUint32(i+18,true)+' → '+v.getUint32(i+22,true)+' bayt, CRC '+v.getUint32(i+14,true).toString(16)));
    }
  }
  return out;
}
const eskiAnaliz=analiz;
analiz=function(){
  eskiAnaliz();
  if(!BAYT)return;
  const kart=(b,h)=>$('sonuc').insertAdjacentHTML('beforeend','<div class="kart"><div class="bas">'+b+'</div>'+h+'</div>');
  const a=alanlar(BAYT);
  if(a.length)kart('Dosya Alanlari',a.map(x=>'<div>'+x.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</div>').join(''));
  let h='';
  for(let i=0;i<BAYT.length;i+=1024){
    const e=entropi(BAYT.subarray(i,i+1024));
    h+='<div>'+i+': '+e.toFixed(2)+'<div style="height:6px;width:'+(e*12.5)+'%;background:'+(e>7.2?'#ffb454':'#900')+'"></div></div>';
  }
  kart('Entropi (0-8)','<div class="v">Turuncu: sikistirilmis ya da sifreli olabilir.</div><div style="max-height:30vh;overflow:auto">'+h+'</div>');
};
$('coz').onclick=analiz;
