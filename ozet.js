(function(){
let tm=false;try{tm=localStorage.getItem('dil')==='tm';}catch(e){}
const L=(t,m)=>tm?m:t,karne=location.pathname.includes('karne'),o=document.getElementById(karne?'o':'no');if(!o)return;
const k=document.createElement('div');k.style.cssText='display:none;border:2px solid;border-radius:10px;padding:10px;margin:8px 0;background:rgba(0,8,30,.9);font-weight:bold;white-space:pre-line';o.before(k);
const goster=(s,ogut)=>{k.style.display='block';k.style.color=['#6f9','#fc4','#f66'][s];k.textContent=[L('İYİ','GOWY'),L('ORTA','ORTAÇA'),L('KÖTÜ','ERBET')][s]+(ogut.length?'\n'+ogut.join('\n'):'');};
const sayi=r=>{const m=o.textContent.match(r);return m?+m[1]:null;};
new MutationObserver(()=>{const g=[];
if(karne){const p=sayi(/(?:NOT|BAHA): (\d+)\/10/);if(p===null){k.style.display='none';return;}
const d=sayi(/↓ ([\d.]+)/),ms=sayi(/(?:Gecikme|Gijä galma): (\d+)/),t=sayi(/Titreme: (\d+)/);
if(d<4)g.push(L('İndirme yavaş: başka bir VPN sunucusu deneyin.','Ýüklemek haýal: başga VPN serwerini synaň.'));
if(ms>=400)g.push(L('Gecikme yüksek: size daha yakın bir ülke seçin.','Gijä galma ýokary: size ýakyn ýurdy saýlaň.'));
if(t>=100)g.push(L('Bağlantı dalgalı: görüntülü arama takılabilir.','Baglanyşyk durnuksyz: wideo jaň kesilip biler.'));
goster(p>=7?0:p>=4?1:2,g);}
else{const ms=sayi(/Ortalama: (\d+) ms/),y=sayi(/: %(\d+)/);if(y===null){k.style.display='none';return;}
if(y<98)g.push(L('Bazı istekler cevapsız: Wi-Fi sinyalini ve VPN sunucusunu kontrol edin.','Käbir haýyşlar jogapsyz: Wi-Fi signalyny we VPN serwerini barlaň.'));
if(ms>=600)g.push(L('Gecikme yüksek: başka bir sunucu deneyin.','Gijä galma ýokary: başga serwer synaň.'));
goster(y<80?2:g.length?1:0,g);}
}).observe(o,{childList:true,characterData:true,subtree:true});
})();
