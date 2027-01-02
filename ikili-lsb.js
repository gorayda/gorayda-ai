// piksellerin son bitinde gizli yazi var mi
function lsbBul(px){
  // adim 'kirmizi': sadece R kanali; 'rgb': sirayla R,G,B
  const bayt=(n,rgb)=>{let v=0;for(let b=0;b<8;b++){const k=n*8+b;v=v<<1|(px[rgb?Math.floor(k/3)*4+k%3:k*4]&1)}return v};
  const metin=u=>{try{const t=new TextDecoder('utf-8',{fatal:true}).decode(u);return /[\x00-\x08\x0e-\x1f]/.test(t)?null:t}catch(e){return null}};
  // steganografi aracinin bicimi: 4 bayt uzunluk + UTF-8
  const sig=Math.floor(px.length/32)-4;
  const n=(bayt(0)*16777216)+(bayt(1)<<16)+(bayt(2)<<8)+bayt(3);
  if(n>0&&n<=sig){const t=metin(Uint8Array.from({length:n},(_,i)=>bayt(4+i)));if(t!==null)return {tur:'Steganografi aracinin bicimi',metin:t}}
  // baska araclar: bastan okunur yazi mi
  for(const rgb of [true,false]){
    let s='';const en=Math.floor(px.length/(rgb?4*8/3:32));
    for(let i=0;i<en&&s.length<500;i++){const c=bayt(i,rgb);if(c<32&&c!==10||c>126)break;s+=String.fromCharCode(c)}
    if(s.length>=12&&new Set(s).size>4)return {tur:'Tahmin: '+(rgb?'RGB':'kirmizi kanal')+' son bitlerinde okunur yazi',metin:s};
  }
  return null;
}
if(typeof document!=='undefined'){
  const kutu=document.createElement('div');
  $('sonuc').before(kutu);
  const sil=()=>{kutu.textContent=''};
  $('gir').addEventListener('input',sil);$('temizle').addEventListener('click',sil);
  $('dosya').addEventListener('change',async()=>{
    sil();
    const f=$('dosya').files[0];if(!f||!/\.(png|bmp)$/i.test(f.name)||f.size>2e7)return;
    let r;
    try{
      const img=await createImageBitmap(f,{premultiplyAlpha:'none',colorSpaceConversion:'none'});
      const c=document.createElement('canvas');c.width=img.width;c.height=img.height;
      const x=c.getContext('2d');x.drawImage(img,0,0);
      r=lsbBul(x.getImageData(0,0,c.width,c.height).data);
    }catch(e){return}
    if(f!==$('dosya').files[0])return;
    const k=document.createElement('div');k.className='kart';k.style.whiteSpace='pre-wrap';k.style.wordBreak='break-all';
    k.textContent=r?'UYARI: piksellerde gizli yazi\n'+r.tur+'\n\n'+r.metin.slice(0,500):'Piksellerde duz yazi bulunamadi (sifreli ya da baska yontem olabilir)';
    kutu.appendChild(k);
  });
}
if(typeof module!=='undefined')module.exports=lsbBul;
