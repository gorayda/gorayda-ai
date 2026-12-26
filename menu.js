(function(){
let tm=false;try{tm=localStorage.getItem('dil')==='tm';}catch(e){}
const L=(t,m)=>tm?m:t,st=document.createElement('style');
st.textContent='#gm{margin:8px 0}#gm details{border:1px solid #2a6fdb;border-radius:10px;background:rgba(0,10,40,.85);margin:5px 0}#gm summary{padding:11px;font-weight:bold;color:#8ad8ff;cursor:pointer}#gm a{display:block;padding:10px 18px;color:#fff;text-decoration:none;border-top:1px solid #12306a}#gm>details>div>details{margin:6px}';
document.head.appendChild(st);
const G=[[L('📶 Ağ ve VPN','📶 Tor we VPN'),[[L('Bağlantı karnesi ve sızıntı','Baglanyşyk bahasy we syzma'),'karne.html'],[L('Ağ nabzı','Tor damary'),'rontgen.html#t3'],[L('Arka plan nabzı (yalnız APK)','Arka plan damary (diňe APK)'),'gorayda://nabiz'],['CIDR','araclar.html#t2']]],
[L('📁 Dosya','📁 Faýl'),[[L('Dosya türü','Faýl görnüşi'),'araclar.html#t4'],[L('Dosya ipuçları','Faýl yzlary'),'rontgen.html#t2'],[L('Video ve ses testi','Wideo we ses barlagy'),'rontgen.html#t1'],['CRC32 / SHA-256','araclar.html#t0']]],
[L('🛡 Güvenlik','🛡 Howpsuzlyk'),[['Blue Team','blue.html'],[L('Görünmez karakter ve link','Görünmeýän nyşan we link'),'araclar.html#t3'],['Wargame','wargame.html']]],
[L('📱 Telefon ve diğer','📱 Telefon we beýleki'),[[L('Telefon röntgeni','Telefon rentgeni'),'rontgen.html#t0'],[L('Ses spektrumu','Ses spektri'),'rontgen.html#t4'],['Cron','araclar.html#t1'],[L('Haker rejimi','Haker režimi'),'haker.html']]]];
const kutu=document.createElement('div');kutu.id='gm';
const ana=document.createElement('details');ana.innerHTML='<summary></summary><div></div>';ana.firstChild.textContent=L('🧰 Araçlar','🧰 Gurallar');
G.forEach(([ad,liste])=>{const d=document.createElement('details');d.name='grup';const s=document.createElement('summary');s.textContent=ad;d.appendChild(s);liste.forEach(([t,u])=>{const a=document.createElement('a');a.textContent=t;a.href=u;d.appendChild(a);});ana.lastChild.appendChild(d);});
kutu.appendChild(ana);document.getElementById('kok').before(kutu);
})();
