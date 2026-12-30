(function(){
let tm=false;try{tm=localStorage.getItem('dil')==='tm';}catch(e){}
const p=location.pathname.split('/').pop();
const A={'hata.html':['Hata açıklayıcı','Ýalňyşlyk düşündiriji'],'araclar.html':['Araçlar','Gurallar'],'rontgen.html':['Röntgen','Rentgen'],'karne.html':['Bağlantı karnesi','Baglanyşyk bahasy'],'blue.html':['Blue Team','Blue Team'],'sozlesme.html':['Sözleşme tarayıcı','Şertnama barlaýjy'],'csv-temizle.html':['CSV temizleme','CSV arassalamak'],'csv-json.html':['CSV ve JSON','CSV we JSON'],'tablo-md.html':['Tablodan Markdown','Tablisadan Markdown'],'altyazi.html':['SRT ve VTT','SRT we VTT'],'altyazi-zaman.html':['Altyazı kaydırma','Subtitr süýşürmek'],'barkod.html':['Barkod üretici','Ştrih-kod ýasaýjy'],'foto-kb.html':['Fotoğraf küçültme','Surat kiçeltmek'],'gorsel-pdf.html':['Görselden PDF','Suratdan PDF'],'pdf-numara.html':['PDF sayfa numarası','PDF sahypa belgisi'],'csv-excel.html':['CSV’den Excel’e','CSV-den Excel-e'],'excel-csv.html':['Excel’den CSV’ye','Excel-den CSV-e'],'zip-ac.html':['ZIP açma','ZIP açmak'],'mp3.html':['MP3 çevirici','MP3 öwrüji'],'qr-yap.html':['QR oluşturucu','QR ýasaýjy'],'regex.html':['Regex testi','Regex barlagy'],'cozucu.html':['Kod çözücü','Kod çözüji'],'video-ses.html':['Videodan ses','Wideodan ses'],'csv-buyuk.html':['CSV görüntüleyici','CSV görkeziji'],'video-gif.html':['Videodan GIF','Wideodan GIF'],'ses-birlestir.html':['Ses birleştirici','Ses birleşdiriji'],'pdf-form.html':['PDF form','PDF forma'],'pdf-duzen.html':['PDF sayfa düzenleyici','PDF sahypa düzediji']}[p];
if(!A)return;
(function(){if(!navigator.share||!navigator.canShare)return;
const M=new Map(),yap=URL.createObjectURL.bind(URL);URL.createObjectURL=o=>{const u=yap(o);if(o instanceof Blob){M.set(u,o);if(M.size>8)M.delete(M.keys().next().value);}return u;};
let d;function al(a){if(!a.download)return;const b=M.get(a.href);if(!b)return;
const f=new File([b],a.download,{type:b.type||(/\.(csv|srt|vtt|md|json|txt)$/i.test(a.download)?'text/plain':'')});
if(d)d.remove();d=null;if(!navigator.canShare({files:[f]}))return;
d=document.createElement('button');d.id='gr-paylas';d.textContent=(tm?'Paýlaş: ':'Paylaş: ')+a.download;
d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:30;padding:12px;word-break:break-all';
d.onclick=()=>navigator.share({files:[f]}).catch(()=>{});document.body.appendChild(d);}
const P=HTMLAnchorElement.prototype,c=P.click,e=P.dispatchEvent;
P.click=function(){if(!this.isConnected)al(this);return c.call(this);};
P.dispatchEvent=function(x){if(x.type==='click'&&!this.isConnected)al(this);return e.call(this,x);};
document.addEventListener('click',x=>{const a=x.target.closest&&x.target.closest('a[download]');if(a)al(a);},true);})();

const st=document.createElement('style');
st.textContent='body{font-family:sans-serif;background:#000;color:#eee;margin:12px}#gr-bas{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:12px;margin:-12px -12px 10px;padding:10px 12px;background:#06122e;border-bottom:2px solid #2a6fdb;box-shadow:0 2px 14px #0a3a9a}#gr-bas a{color:#fff;text-decoration:none;border:1px solid #2a6fdb;border-radius:8px;padding:7px 14px;font-weight:bold}#gr-bas b{color:#8ad8ff;font-size:19px}h3{margin:22px 0 6px}button,input,select,textarea{border-radius:10px!important;border:1px solid #2a6fdb!important;background:#06122e;color:#eee;min-height:44px}pre:not(:empty){border:1px solid #14499c;border-radius:10px;padding:10px;background:rgba(0,8,30,.9);white-space:pre-wrap;word-break:break-word}';
if(document.getElementById('bas'))st.textContent+='#bas{display:none}.k{background:rgba(0,10,40,.85)!important;box-shadow:0 0 12px rgba(42,111,219,.45)}button:active{background:#0a2a66}';st.textContent+=`html{background:#000}body{background:transparent!important}#bas,#geri,.wrap>h1,.wrap>a[href="./"]{display:none!important}
#gr-bas{border-bottom:0!important;background:linear-gradient(90deg,#06122e,#0d2a6b,#06122e)!important;box-shadow:0 0 22px #1e6bff!important}#gr-bas b{text-shadow:0 0 12px #3d8bff}
.k,.box,.item{background:linear-gradient(160deg,rgba(14,40,100,.82),rgba(2,8,28,.88))!important;border:1px solid #3d8bff!important;border-radius:16px!important;box-shadow:0 0 16px rgba(30,107,255,.45),inset 0 0 18px rgba(30,107,255,.18);animation:gr-parlak .5s ease-out}
button{background:linear-gradient(180deg,#2a7bff,#0d3a9e)!important;color:#fff!important;font-weight:700!important;box-shadow:0 0 14px rgba(42,123,255,.7);transition:transform .1s}button:active{transform:scale(.96);box-shadow:0 0 26px #5aa2ff}button:disabled{opacity:.45}
input,select,textarea{background:rgba(2,10,35,.9)!important;color:#fff!important}input:focus,select:focus,textarea:focus{outline:none;box-shadow:0 0 16px #2a7bff}
pre:not(:empty),#d:not(:empty),#out:not(:empty){border-radius:12px;background:rgba(0,8,30,.88);padding:10px}@keyframes gr-parlak{from{opacity:0;transform:translateY(10px)}}`;document.head.appendChild(st);
document.querySelectorAll('a').forEach(a=>{if(/^(←\s*)?(Yza|Geri)$/.test(a.textContent.trim()))a.style.display='none';});
const h=document.createElement('div');h.id='gr-bas';
const g=document.createElement('a');g.href='./';g.textContent=tm?'Yza':'Geri';
const b=document.createElement('b');b.textContent=A[tm?1:0];
h.append(g,b);document.body.prepend(h);
})();
