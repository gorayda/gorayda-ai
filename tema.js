(function(){
let dil='tr';try{dil=localStorage.getItem('dil')||'tr';}catch(e){}
const k=dil==='tm'?0:1;
const st=document.createElement('style');
st.textContent='h3{color:#6cf;text-shadow:0 0 8px #06f;border-left:4px solid #2a6fdb;padding-left:8px}button{box-shadow:0 0 8px #0a3a9a;font-weight:bold}pre{background:rgba(0,8,30,.85);border-radius:8px;padding:6px}.ac{color:#9ab;font-size:14px;margin:0 0 6px}';
document.head.appendChild(st);
document.querySelectorAll('h3,button,a').forEach(e=>{const t=e.textContent;if(/CRC|CIDR/.test(t)||!t.includes(' / '))return;const on=(t.match(/^(\d+\. |← )/)||[''])[0];e.textContent=on+t.slice(on.length).split(' / ')[k];});
const A={'CRC32':['Faýlyň bozulandygyny deňeşdirip bilmek üçin.','Dosya bozulmuş mu diye karşılaştırmak için.'],
'Cron':['Gaýtalanýan wagt tertibiniň indiki wagtlaryny görkezýär.','Tekrarlayan zamanlamanın sonraki saatlerini gösterir.'],
'CIDR':['Torda IP salgylaryň aralygyny hasaplaýar.','Ağdaki IP adres aralığını hesaplar.'],
'nyşanlar':['Tekstdäki gizlin nyşanlary tapýar.','Metindeki gizli karakterleri bulur.'],
'magic':['Faýlyň hakyky görnüşini görkezýär.','Dosyanın gerçek türünü gösterir.'],
'röntgen':['Brauzeriň telefon barada bilýän maglumatlary.','Tarayıcının telefon hakkında bildikleri.'],
'Wideo':['Wideo ýa-da ses näme üçin açylmaýar, barlaýar.','Video ya da ses neden açılmıyor, kontrol eder.'],
'yzlary':['Faýldaky sene we programma yzlaryny gözleýär.','Dosyadaki tarih ve program izlerini arar.'],
'damary':['Baglanyşygyň tizligini we kesilmelerini görkezýär.','Bağlantının hızını ve kopmalarını gösterir.'],
'spektri':['Mikrofondaky sesiň ýygylygyny görkezýär.','Mikrofondaki sesin frekansını gösterir.']};
const H=[...document.querySelectorAll('h3')];
const asil=['CRC32','Cron','CIDR','nyşanlar','magic'],ikinci=['röntgen','Wideo','yzlary','damary','spektri'];
(location.pathname.includes('rontgen')?ikinci:asil).forEach((a,i)=>{if(!H[i])return;const p=document.createElement('div');p.className='ac';p.textContent=A[a][k];H[i].after(p);});
const c=document.createElement('canvas');
c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:0;background:transparent;z-index:-1;pointer-events:none;opacity:.35';
document.body.appendChild(c);
const x=c.getContext('2d'),W=c.width=innerWidth,Y=c.height=innerHeight,d=Array.from({length:Math.ceil(W/16)},()=>Math.random()*Y);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
setInterval(()=>{if(document.hidden)return;x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,0,W,Y);x.fillStyle='#29f';x.font='14px monospace';
d.forEach((y,i)=>{x.fillText('01<>#$ABCDEF'[Math.random()*12|0],i*16,y);d[i]=y>Y&&Math.random()>.96?0:y+16;});},90);
})();
(function(){
const st=document.createElement('style');
st.textContent='pre:empty{display:none}#gr-hud{display:flex;gap:6px;margin:8px 0}#gr-hud div{flex:1;text-align:center;border:1px solid #2a6fdb;border-radius:8px;padding:8px 2px;background:rgba(0,10,40,.8);box-shadow:0 0 10px #05368f inset;color:#8ad8ff;font:bold 18px monospace}#gr-hud small{display:block;color:#789;font-size:11px}#gr-hk{position:fixed;right:-90px;top:30%;width:300px;height:300px;z-index:-1;opacity:.35;pointer-events:none}#gr-hk g{transform-origin:100px 100px;animation:grd 14s linear infinite}#gr-hk g+g{animation-duration:8s;animation-direction:reverse}@keyframes grd{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){#gr-hk g{animation:none}}';
document.head.appendChild(st);
document.body.insertAdjacentHTML('beforeend','<svg id="gr-hk" viewBox="0 0 200 200" fill="none" stroke="#29f"><g><circle cx="100" cy="100" r="92" stroke-width="3" stroke-dasharray="60 20 8 20"/><circle cx="100" cy="100" r="74" stroke-dasharray="3 6"/></g><g><circle cx="100" cy="100" r="56" stroke-width="7" stroke-dasharray="90 40"/><path d="M100 100V30"/></g><circle cx="100" cy="100" r="30"/></svg>');
const h=document.createElement('div');h.id='gr-hud';
h.innerHTML='<div><span>--:--</span><small></small></div><div><span>?</span><small>PIL</small></div><div><span>-</span><small>AG</small></div>';
document.body.insertBefore(h,document.querySelector('h3'));
const s=h.querySelectorAll('span'),a=h.querySelectorAll('small');let bat;
if(navigator.getBattery)navigator.getBattery().then(b=>bat=b);
function t(){const d=new Date();s[0].textContent=d.toLocaleTimeString('tr');a[0].textContent=d.toLocaleDateString('tr');
if(bat)s[1].textContent='%'+Math.round(bat.level*100)+(bat.charging?'+':'');
s[2].textContent=navigator.onLine?((navigator.connection&&navigator.connection.effectiveType)||'var').toUpperCase():'YOK';}
t();setInterval(t,1000);
})();

(function(){const m=location.hash.match(/^#t(\d)$/);if(m)setTimeout(()=>{const h=document.querySelectorAll('h3')[+m[1]];if(h)h.scrollIntoView();},300);})();
