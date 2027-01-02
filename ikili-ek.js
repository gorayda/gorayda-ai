function exifOku(d){
  const ic=(o,m)=>[...m].every((c,i)=>d[o+i]===c.charCodeAt(0));
  const v=new DataView(d.buffer,d.byteOffset,d.length);
  const png=d.length>8&&ic(1,'PNG'), webp=d.length>12&&ic(0,'RIFF')&&ic(8,'WEBP');
  if(png||webp)for(let i=png?8:12;i+8<=d.length;){
    const n=v.getUint32(png?i:i+4,webp);
    if(ic(png?i+4:i,png?'eXIf':'EXIF')){try{return tiff(d.subarray(i+8+(ic(i+8,'Exif')?6:0),i+8+n))}catch(x){return {hata:'EXIF bozuk'}}}
    i+=png?n+12:n+8+(n&1);
  }
  if(d[0]!==0xFF||d[1]!==0xD8)return null;
  for(let i=2;i+4<=d.length&&d[i]===0xFF&&d[i+1]!==0xDA;){
    const n=d[i+2]*256+d[i+3];
    if(d[i+1]===0xE1&&String.fromCharCode(...d.subarray(i+4,i+8))==='Exif'){
      try{return tiff(d.subarray(i+10,i+2+n))}catch(e){return {hata:'EXIF bozuk'}}
    }
    i+=2+n;
  }
  return null;
}
function tiff(t){
  const v=new DataView(t.buffer,t.byteOffset,t.length), le=t[0]===0x49;
  const u16=o=>v.getUint16(o,le), u32=o=>v.getUint32(o,le);
  const ifd=o=>{const m=new Map();for(let k=0,n=u16(o);k<n;k++){const e=o+2+k*12;m.set(u16(e),e)}return m};
  const yazi=e=>{if(e===undefined)return '';const n=u32(e+4),o=n>4?u32(e+8):e+8;return String.fromCharCode(...t.subarray(o,o+n)).replace(/\0.*$/,'')};
  const a=ifd(u32(4)), r={marka:yazi(a.get(0x10F)),model:yazi(a.get(0x110)),tarih:yazi(a.get(0x132))};
  if(a.has(0x8825)){
    const g=ifd(u32(a.get(0x8825)+8));
    const derece=e=>{const o=u32(e+8);return [0,1,2].reduce((s,k)=>s+u32(o+k*8)/(u32(o+k*8+4)||1)/60**k,0)};
    if(g.has(2)&&g.has(4))r.konum=[derece(g.get(2))*(yazi(g.get(1))==='S'?-1:1),derece(g.get(4))*(yazi(g.get(3))==='W'?-1:1)].map(x=>x.toFixed(5)).join(', ');
  }
  return r;
}
// APP1 (EXIF, XMP), APP13 ve yorum bloklarini atar, goruntuye dokunmaz
function exifSil(d){
  const p=[d.subarray(0,2)];let i=2;
  while(i+4<=d.length&&d[i]===0xFF&&d[i+1]!==0xDA){
    const son=i+2+d[i+2]*256+d[i+3];
    if(![0xE1,0xED,0xFE].includes(d[i+1]))p.push(d.subarray(i,son));
    i=son;
  }
  p.push(d.subarray(i));
  const o=new Uint8Array(p.reduce((s,x)=>s+x.length,0));let k=0;
  p.forEach(x=>{o.set(x,k);k+=x.length});
  return o;
}
function uzantiUyari(ad,d){
  const u=(ad.split('.').pop()||'').toLowerCase();
  const tur=[['jpg jpeg',[0xFF,0xD8,0xFF]],['png',[0x89,0x50,0x4E,0x47]],['gif',[0x47,0x49,0x46,0x38]],['pdf',[0x25,0x50,0x44,0x46]],['zip docx xlsx pptx apk jar',[0x50,0x4B]],['exe dll',[0x4D,0x5A]],['gz tgz',[0x1F,0x8B]],['rar',[0x52,0x61,0x72,0x21]],['7z',[0x37,0x7A,0xBC,0xAF]],['so elf',[0x7F,0x45,0x4C,0x46]],['bmp',[0x42,0x4D]],['webp wav avi',[0x52,0x49,0x46,0x46]]];
  const gercek=tur.find(x=>x[1].every((b,i)=>d[i]===b));
  const beklenen=tur.find(x=>x[0].split(' ').includes(u));
  if(beklenen&&beklenen!==gercek)return 'Uyarı: uzantı .'+u+' ama içerik '+(gercek?gercek[0].split(' ')[0].toUpperCase():'farklı');
  return '';
}
if(typeof document!=='undefined'){
  const kutu=document.createElement('div');
  $('sonuc').before(kutu);
  const sil=()=>{kutu.textContent=''};
  $('gir').addEventListener('input',sil);$('temizle').addEventListener('click',sil);
  $('dosya').addEventListener('change',async()=>{
    sil();
    const f=$('dosya').files[0];if(!f)return;
    const d=new Uint8Array(await f.arrayBuffer());
    if(f!==$('dosya').files[0])return;
    const ekle=(tip,yazi)=>{const e=document.createElement(tip);e.textContent=yazi;kutu.appendChild(e);return e};
    const u=uzantiUyari(f.name,d);if(u)ekle('div',u).className='kart';
    const x=exifOku(d);
    if(x)ekle('div',x.hata||['Marka: '+(x.marka||'-'),'Model: '+(x.model||'-'),'Tarih: '+(x.tarih||'-'),'Konum: '+(x.konum||'yok')].join(' | ')).className='kart';
    if(d[0]===0xFF&&d[1]===0xD8)ekle('button','EXIF sil ve indir').onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([exifSil(d)],{type:'image/jpeg'}));
      a.download='temiz-'+f.name;a.click();
    };
  });
}
if(typeof module!=='undefined')module.exports={exifOku,exifSil,uzantiUyari};
