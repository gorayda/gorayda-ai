(function(){
let tm=false;try{tm=localStorage.getItem('dil')==='tm';}catch(e){}
const p=location.pathname.split('/').pop();
const A={'araclar.html':['Araçlar','Gurallar'],'rontgen.html':['Röntgen','Rentgen'],'karne.html':['Bağlantı karnesi','Baglanyşyk bahasy'],'blue.html':['Blue Team','Blue Team'],'qr-yap.html':['QR oluşturucu','QR ýasaýjy'],'regex.html':['Regex testi','Regex barlagy'],'cozucu.html':['Kod çözücü','Kod çözüji'],'video-ses.html':['Videodan ses','Wideodan ses'],'csv-buyuk.html':['CSV görüntüleyici','CSV görkeziji'],'video-gif.html':['Videodan GIF','Wideodan GIF'],'ses-birlestir.html':['Ses birleştirici','Ses birleşdiriji'],'pdf-form.html':['PDF form','PDF forma'],'pdf-duzen.html':['PDF sayfa düzenleyici','PDF sahypa düzediji']}[p];
if(!A)return;
const st=document.createElement('style');
st.textContent='body{font-family:sans-serif;background:#000;color:#eee;margin:12px}#gr-bas{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:12px;margin:-12px -12px 10px;padding:10px 12px;background:#06122e;border-bottom:2px solid #2a6fdb;box-shadow:0 2px 14px #0a3a9a}#gr-bas a{color:#fff;text-decoration:none;border:1px solid #2a6fdb;border-radius:8px;padding:7px 14px;font-weight:bold}#gr-bas b{color:#8ad8ff;font-size:19px}h3{margin:22px 0 6px}button,input,select,textarea{border-radius:10px!important;border:1px solid #2a6fdb!important;background:#06122e;color:#eee;min-height:44px}pre:not(:empty){border:1px solid #14499c;border-radius:10px;padding:10px;background:rgba(0,8,30,.9);white-space:pre-wrap;word-break:break-word}';
if(document.getElementById('bas'))st.textContent+='#bas{display:none}.k{background:rgba(0,10,40,.85)!important;box-shadow:0 0 12px rgba(42,111,219,.45)}button:active{background:#0a2a66}';document.head.appendChild(st);
document.querySelectorAll('a').forEach(a=>{if(/^(←\s*)?(Yza|Geri)$/.test(a.textContent.trim()))a.style.display='none';});
const h=document.createElement('div');h.id='gr-bas';
const g=document.createElement('a');g.href='./';g.textContent=tm?'Yza':'Geri';
const b=document.createElement('b');b.textContent=A[tm?1:0];
h.append(g,b);document.body.prepend(h);
})();
