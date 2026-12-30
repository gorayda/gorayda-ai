const SURUM='v148';
let ARAYUZ={};const cvr=s=>ARAYUZ[s]||s;let DIL='tr';try{DIL=localStorage.getItem('dil')||'tr';}catch(e){}const ham=async(u)=>{const k='g_'+SURUM+'_'+u;const c=localStorage.getItem(k);if(c)return JSON.parse(c);const r=await fetch(u);if(!r.ok)throw 0;const d=await r.json();try{localStorage.setItem(k,JSON.stringify(d));}catch(e){}return d;};const getir=async(u)=>{if(DIL!=='tr'){try{return await ham(DIL+'/'+u);}catch(e){}}return ham(u);};
const tr=s=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/ä/g,'a').replace(/ň/g,'n').replace(/ý/g,'y').replace(/ž/g,'z');
const kok=document.getElementById('kok');
let adlar={},konular=[],veri={},sozluk=[],gecmis=[];
let sonKonu=null;const TAKIP=['nerede','nerde','onlar','bunlar','sunlar','devam','baska','peki','hani','hangisi'];
const TUR={adim:'Adımlar',prompt:'Hazır prompt\'lar',arac:'Araçlar',kod:'Hazır kodlar',bilgi:'Bilgiler'};
const hassas=['saglik','doktor','ilkyardim','hamilelik','beslenme','kondisyon','para','borc','banka','sigorta','bordro','ailebutce','kira','evalma','resmi','tuketici','yurtdisi','seyahatguvenlik','surucu','kayipbelge'];
const NI={"13": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "14": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "15": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "16": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "20": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "28": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "29": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "30": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "32": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "33": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "34": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "35": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "36": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "39": "Kendi siten için: <title>Sayfa</title> satırında «Sayfa» yerine site adını yaz; <h1> başlığını istediğin gibi değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "11": "Kendi siten için: <h1> başlığındaki [Adınız] ve benzeri köşeli parantezli yerleri kendi bilgilerinle değiştir; <title>Sayfa</title> satırına site adını yaz. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "12": "Kendi siten için: <h1> başlığını (Görevler) ve placeholder=\"Yeni görev\" yazısını kendi konuna göre değiştir; <title>Sayfa</title> yerine site adını yaz. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "17": "Kendi siten için: value=\"12\" varsayılanını istediğin değerle değiştir; <title> ve <h1> satırlarını değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "18": "Kendi siten için: km_mil ve mil_km kodda ayrı değerlerdir. Yeni birim eklemek için seçeneği ve hesaplama kısmını birlikte düzenle; <title> ve <h1> satırlarını değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "19": "Kendi siten için: placeholder=\"70, 85, 90\" yalnızca örnektir; istersen kendi örnek yazını koy. <title> ve <h1> satırlarını değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "27": "Kendi siten için: kodda value=\"3\" ve value=\"180\" hazır değerleri var; kutuları kendi raund ve süre değerlerinle değiştir. <title> ve <h1> satırlarını değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "31": "Kendi siten için: placeholder=\"Bir cümle yazın\" yazısını kendi yönlendirmenle değiştir. <title> ve <h1> satırlarını değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "38": "Kendi siten için: placeholder=\"Bir şifre dene\" yazısını istediğin gibi değiştir. <title> ve <h1> satırlarını değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "40": "Kendi siten için: value=\"3\" varsayılanını istediğin değerle değiştir; <title> ve <h1> satırlarını değiştir. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "37": "Kendi siten için: <title> ve <h1> satırlarını değiştir. Bu kart crypto.subtle kullanır; yalnızca localhost ya da https adresinde çalışır, dosyayı doğrudan açarsan çalışmaz. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç.", "41": "Kendi siten için: <title> ve <h1> satırlarını değiştir. Bu kart crypto.subtle kullanır; yalnızca localhost ya da https adresinde çalışır, dosyayı doğrudan açarsan çalışmaz. Sitene eklemek için dosyayı ~/site içine kaydet, index.html içine <a href=\"dosya.html\">bağlantı</a> koy; localhost:8090/dosya.html ile aç."};
const NK=[[['Site iskeleti','Saýt çarçuwasy'],"Kendi siten için: title ve description satırlarına site adını ve kısa tanımını yaz; h1 başlığını, «Hoş geldiniz» ve «Hakkımızda» metinlerini kendi bilgilerinle değiştir; en alttaki © yanına site adını yaz. Dosyayı ~/site/index.html olarak kaydedersen localhost:8090 doğrudan onu açar."],[['Güvenli iletişim formu','Howpsuz habarlaşmak'],"Kendi siten için: kodun içindeki var ALICI='ornek@ornek.com'; satırına kendi e-posta adresini yaz. Başlığı ve alan adlarını sitene göre değiştir."],[['Tek sayfalık CV','Bir sahypalyk CV'],"Kendi CV'n için: sayfayı localhost:8090 üzerinden aç, formu kendi bilgilerinle doldur, altta oluşan CV'yi «Yazdır / PDF kaydet» ile kaydet."]];
function kodNeyi(kart,x,ix){const b=String(x.baslik);let n=NI[ix]||null;NK.forEach(r=>{if(!n&&r[0].some(s=>b.indexOf(s)>=0))n=r[1];});if(!n&&(x.etiket||[]).map(s=>String(s).toLowerCase()).indexOf('site')>=0)n="Kendi siten için: koddaki örnek yazıları, adı, telefon ve adres gibi bilgileri kendi bilgilerinle değiştir. Dosyayı ~/site içine kaydet.";if(n)ekle(kart,'div',n,'bilgi-kutu');}
function kodNot(kart,x,ix){const t=(x.etiket||[]).map(s=>String(s).toLowerCase());const has=a=>a.some(s=>t.indexOf(s)>=0);if(String(x.metin).trimStart().startsWith('<!DOCTYPE html'))ekle(kart,'div',"Nasıl kullanılır: 1) Kodu Kopyala ile al (ya da Dene ile sitenin içinde çalıştır). 2) Termux'ta cd ~/site yazıp nano dosya.html ile aç, yapıştır ve kaydet. 3) python -m http.server 8090 yaz, tarayıcıda localhost:8090/dosya.html adresini aç. Port doluysa başka port dene. 4) Dene önizlemesinde ses, depolama ve yazdırma çalışmayabilir.",'bilgi-kutu');let w=null;if(has(['güvenlik','howpsuzlyk']))w="Uyarı: Bu kart öğreticidir, yalnızca ilk savunmayı verir. Gerçek sistemde parola ve doğrulama sunucuda, hazır bir kütüphaneyle yapılır.";else if(has(['şifre','sifre']))w="Uyarı: Bu kart öğreticidir. Gerçek gizli bilgiyi korumak için hazır ve denetlenmiş araçlar kullanın.";else if(has(['bütçe','butce','býudjet']))w="Uyarı: Girdiğiniz veri kaydedilmez; sayfa yenilenince silinir.";if(w)ekle(kart,'div',w,'uyari-kutu');kodNeyi(kart,x,ix);}
function ekle(ust,tag,txt,cls){const e=document.createElement(tag);e.textContent=cvr(txt);if(cls)e.className=cls;ust.appendChild(e);return e;}
function bag(ust,tag,txt,cls){
  const e=document.createElement(tag);
  if(cls)e.className=cls;
  const re=/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g;
  let i=0,m;
  while((m=re.exec(txt))!==null){
    if(m.index>i)e.appendChild(document.createTextNode(txt.slice(i,m.index)));
    const a=document.createElement('a');
    a.textContent=m[1];a.href=m[2];a.target='_blank';a.rel='noopener noreferrer';a.className='bag';
    e.appendChild(a);i=m.index+m[0].length;
  }
  if(i<txt.length)e.appendChild(document.createTextNode(txt.slice(i)));
  ust.appendChild(e);return e;
}
let sihirbaz=[],balonRef=null;
const AI_URL='https://gorayda.dawutmollyyew31.workers.dev';
const AI_ETIKET='Yapay zeka ile üretildi, hatalı olabilir, doğrulayın. Telefon numarası, adres ve fiyat gibi bilgiler için resmi kaynağa bakın.';
const HS=/hamile|gebe|bebek|dogum|emzir|regl|kurtaj|ilac|doz|intihar|kendime zarar/;
function temizle(t){return String(t).replace(/\*\*/g,'').replace(/^\s*\*\s+/gm,'• ').replace(/\*/g,'');}
function aiDugme(ust,soru){
  ekle(ust,'div','Yazdığınız soru Google yapay zeka servisine gönderilir, kişisel bilgi yazmayın.','ai-not');
  const d=ekle(ust,'button','Yapay zekaya sor','konu');
  d.onclick=async()=>{
    d.disabled=true;d.textContent=cvr('Soruluyor...');
    let m;
    try{
      const r=await fetch(AI_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({soru})});
      const j=await r.json();
      m=j&&j.cevap?{kim:'b',metin:j.cevap,ay:true,etiket:AI_ETIKET}:{kim:'b',metin:cvr('Yapay zeka şu an cevap veremedi. Daha sonra tekrar deneyin.')};
    }catch(e){m={kim:'b',metin:cvr('Yapay zekaya ulaşılamadı. İnternet ya da VPN bağlantınızı kontrol edip tekrar deneyin. Hazır içerik çalışmaya devam eder.')};}
    if(m.ay)d.remove();else setTimeout(()=>{d.disabled=false;d.textContent=cvr('Yapay zekaya sor');},5000);gecmis.push(m);balonRef(m);window.scrollTo(0,document.body.scrollHeight);
  };
}
let sihYol=[];
function sihSor(node,geri){
  if(!geri)sihYol.push(node);
  const m=node.o?{kim:'b',metin:node.q,sec:node.o}:{kim:'b',metin:node.c,kod:node.kod||null,es:node.es||[]};
  m.nav=sihYol.length>1||!node.o;
  gecmis.push(m);balonRef(m);window.scrollTo(0,document.body.scrollHeight);
}
function sihGeri(){if(sihYol.length>1){sihYol.pop();sihSor(sihYol[sihYol.length-1],true);}}
function sihBasa(){if(sihYol.length){const k=sihYol[0];sihYol=[k];sihSor(k,true);}}
function ad(n){return adlar[n]||n;}
const es2=s=>tr(s).replace(/w/g,'v').replace(/x/g,'ks').replace(/q/g,'k');
function mesafe(a,b,m){
  if(Math.abs(a.length-b.length)>m)return m+1;
  let p=[],c;for(let j=0;j<=b.length;j++)p[j]=j;
  for(let i=1;i<=a.length;i++){c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));}p=c;}
  return p[b.length];
}
function yakin(a,b){
  if(a.length<5||b.length<5)return false;
  const m=(a.length>=8&&b.length>=8)?2:1;
  return mesafe(a,b,m)<=m;
}
function enIyiSozluk(q0,k0){
  const q=es2(q0),kelimeler=k0.map(es2);
  let enIyi=null,maxPuan=0;
  for(const x of sozluk){
    let puan=0,fz=0;
    for(const rawK of x.k){
      const w=es2(rawK);
      if(q===w)puan+=15;
      else if(q.includes(w)&&w.length>=4)puan+=8;
      else{
        const wParca=w.split(/\s+/);
        for(const kp of kelimeler){
          if(wParca.includes(kp))puan+=3;
          else if(!fz&&wParca.some(y=>yakin(kp,y)))fz=2;
        }
      }
    }
    if(!puan)puan=fz;
    if(puan>maxPuan){maxPuan=puan;enIyi=x;}
  }
  return maxPuan>=2?enIyi:null;
}
function konuSirala(q0,k0){
  const q=es2(q0),kelimeler=k0.map(es2);
  return konular.map(n=>{
    const an=es2(ad(n)),nn=es2(n);
    let p=0,fz=0;
    if(an===q||nn===q)p+=15;
    else if(an.includes(q)&&q.length>=3)p+=8;
    for(const w of kelimeler){
      if(an.includes(w)||nn===w)p+=3;
      else if(an.split(/\s+/).some(y=>yakin(w,y))||yakin(w,nn))fz=1;
    }
    if((veri[n]||[]).some(x=>x.etiket.some(t=>es2(t)===q||kelimeler.includes(es2(t)))))p+=2;
    if(!p)p=fz;
    return {n,p};
  }).filter(x=>x.p>0).sort((a,b)=>b.p-a.p).slice(0,5).map(x=>x.n);
}
function benzer(w,y,cok){
  if(w.length>=5&&yakin(w,y))return true;
  let i=0;while(i<w.length&&w[i]===y[i])i++;
  if(w.length===y.length)return w.length>=4&&w[i]===y[i+1]&&w[i+1]===y[i]&&w.slice(i+2)===y.slice(i+2);
  return y.length===w.length+1&&w.length>=(cok?3:4)&&i>0&&w.slice(i)===y.slice(i+1);
}
async function kayitBul(q,k0){
  const sapkasiz=t=>t.replace(/[âÂ]/g,'a').replace(/[îÎ]/g,'i').replace(/[ûÛ]/g,'u');
  const bol=t=>es2(tr(sapkasiz(t))).split(/[\s()'’.,:;?!-]+/).filter(Boolean);
  const bos=bol('kimdir kim nedir hakkında bilgi ver verir misin anlat anlatır yaptı kimdi neydi nerede nerededir zaman oldu olan bana için selam selamlar salam merhaba');const ara=k0.map(w=>w.replace(/['’].*$/,'')).flatMap(bol).filter(w=>!bos.includes(w));
  if(!ara.length||(ara.length===1&&ara[0].length<4))return null;
  let en=null;const hepsi=[];
  let yazi=' '+ara.join(' ')+' ';
  for(const [a,b] of [['mustafa kemal','atatürk'],['bonaparte','bonapart'],['timuçin','cengiz han'],['temuçin','cengiz han'],['avicenna','ibn sina'],['aynştayn','einstein']])yazi=yazi.replace(' '+bol(a).join(' ')+' ',' '+bol(b).join(' ')+' ');
  const son=yazi.trim().split(' ');
  for(const n of ['tarih','liderler','dusunurler','biliminsanlari','inanclar','mitoloji','kadim','sozler','vikipedi','cinsel']){
    if(!veri[n]){try{veri[n]=await getir(n+'.json');}catch(e){continue;}}
    for(const x of veri[n]){
      const b=bol(x.baslik);
      const tam=son.every(w=>b.includes(w));if(tam||son.every(w=>b.includes(w)||b.some(y=>benzer(w,y,son.length>1))||b.some(y=>y.length>=5&&w.startsWith(y)&&w.length-y.length<=3))){const u=b.length+(tam?0:100);hepsi.push([n,x.baslik]);if(!en||u<en.u)en={n,x,u};}
    }
  }
  if(en){const ana=b=>bol(b.replace(/\(.*?\)/g,'')).filter(w=>!/^[ivx]+$/.test(w)).join(' ');const k=ana(en.x.baslik);en.sec=[...new Map(hepsi.filter(h=>ana(h[1])===k).map(h=>[h[1],h])).values()];}
  return en;
}
const KESFET=['tarih','liderler','dusunurler','biliminsanlari','inanclar','mitoloji','kadim','sozler','vikipedi'];
function ilgili(n,x){
  const at=['savaşı','savaşları','seferi','dünya','birinci','ikinci'].map(t=>tr(t));
  const bol=t=>tr(t).split(/[\s()'’.,:;?!-]+/).filter(w=>w.length>=4&&!at.includes(w));
  const a=bol(x.baslik);
  return veri[n].filter(y=>y.baslik!==x.baslik).map(y=>{const b=bol(y.baslik),m=tr(y.metin);return {y,p:a.filter(w=>b.includes(w)).length*3+(a.some(w=>m.includes(w))?1:0)+Math.random()/2};}).sort((p,q)=>q.p-p.p).filter(o=>o.p>=1).slice(0,3).map(o=>[n,o.y.baslik]);
}
function kayitGoster(n,t){
  const x=(veri[n]||[]).find(y=>y.baslik===t);if(!x)return;
  const m={kim:'b',metin:x.baslik+': '+x.metin,il:ilgili(n,x),es:[n]};gecmis.push(m);balonRef(m);window.scrollTo(0,document.body.scrollHeight);
}
const ZAMAN=['1071: Malazgirt Savaşı','1155, 1162 ya da 1167 (kaynaklara göre değişiyor): Cengiz Han doğdu','1206: Temuçin, Cengiz Han oldu','1227: Cengiz Han öldü','1453: İstanbul\'un fethi','1492: Kolomb Amerika\'ya ulaştı','1687: Newton, Principia','1789: Fransız Devrimi','1815: Waterloo','1859: Darwin, Türlerin Kökeni','1914-1918: Birinci Dünya Savaşı','1923: Türkiye Cumhuriyeti kuruldu','1939-1945: İkinci Dünya Savaşı','1969: Ay\'a ilk insanlı iniş'];
function anaEkran(){
  kok.textContent='';
  const bk=ekle(kok,'div','','bilgi-kutu');
  ekle(bk,'b','Gorayda AI | Bilgi Tabanlı Rehber');
  ekle(bk,'p',DIL==='tm'?'Isleýän zadyňyzy ýazyň ýa-da bir mowzuga basyň.':'İhtiyacınızı yazın veya bir başlığa dokunun.');
  const vit=ekle(bk,'div','','secenekler');
  [['hata.html','Hata açıklayıcı','Ýalňyşlyk düşündiriji'],['sozlesme.html','Sözleşme tarayıcı','Şertnama barlaýjy'],['karne.html','Bağlantı karnesi','Baglanyşyk bahasy']].forEach(([u,tr,tm])=>{const a=ekle(vit,'a',DIL==='tm'?tm:tr,'konu');a.href=u;a.style.cssText='display:block;text-decoration:none;font-size:1.1em';});
  const ornek=ekle(bk,'div','','secenekler');
  ['site yapmak istiyorum','telefon yavaş','geliştirici seçenekleri'].forEach(t=>{const o=ekle(ornek,'button',t,'konu');o.onclick=()=>{inp.value=t;gonder();};});
  const ns=ekle(ornek,'button','Neler sorabilirim?','konu');ns.onclick=()=>{const m={kim:'b',metin:cvr('Bir başlığa dokunun:'),es:KESFET};gecmis.push(m);balonuCiz(m);window.scrollTo(0,document.body.scrollHeight);};
  const bs=ekle(ornek,'button',cvr('Beni şaşırt'),'konu');bs.onclick=async()=>{const n=KESFET[Math.floor(Math.random()*KESFET.length)];if(!veri[n]){try{veri[n]=await getir(n+'.json');}catch(e){return;}}kayitGoster(n,veri[n][Math.floor(Math.random()*veri[n].length)].baslik);};
  const zy=ekle(ornek,'button',cvr('Zaman yolculuğu'),'konu');zy.onclick=()=>{const m={kim:'b',metin:'',zaman:true};gecmis.push(m);balonuCiz(m);window.scrollTo(0,document.body.scrollHeight);};
  const yk=ekle(ornek,'button','Yüklemeler','konu');yk.onclick=()=>{location.href='gurnama.html';};
  const hq=ekle(ornek,'button',cvr('Hakkında'),'konu');hq.onclick=()=>{location.href='hakkinda.html';};
  const akis=ekle(kok,'div','');
  function balonuCiz(m){
    if(m.kim==='u'){ekle(akis,'div',m.metin,'msg-u');return;}
    if(m.zaman){const z=ekle(akis,'div','','msg-b');ZAMAN.forEach(t=>ekle(z,'div',t));return;}
    const b=ekle(akis,'div','','msg-b');
    (m.ay?ekle(b,'div',temizle(m.metin),'ai-cevap'):bag(b,'div',m.metin));
    if(m.etiket)ekle(b,'div',m.etiket,'ai-etiket');
    if(m.ai)aiDugme(b,m.ai);
    if(m.kod){(Array.isArray(m.kod)?m.kod:[m.kod]).forEach(k=>{ekle(b,'pre',k,'kod-kutu');const cb=ekle(b,'button','Kopyala','konu');cb.onclick=()=>navigator.clipboard.writeText(k).then(()=>{cb.textContent=cvr('Kopyalandı');setTimeout(()=>{cb.textContent=cvr('Kopyala');},1500);});});}
    if(m.sec){const sb=ekle(b,'div','','secenekler');m.sec.forEach(o=>{const x=ekle(sb,'button',o.t,'konu');x.onclick=()=>{const u={kim:'u',metin:o.t};gecmis.push(u);balonuCiz(u);sihSor(o.n);};});}
    if(m.nav){const nb=ekle(b,'div','','secenekler');const g1=ekle(nb,'button','← Geri','konu');g1.onclick=sihGeri;const g2=ekle(nb,'button','Baştan başla','konu');g2.onclick=sihBasa;}
    (m.es||[]).forEach(n=>{const btn=ekle(b,'button',ad(n),'konu');btn.onclick=()=>konuEkrani(n);});
    if(m.hangi){const hb=ekle(b,'div','','secenekler');m.hangi.forEach(([n,t])=>{const d=ekle(hb,'button',t,'konu');d.onclick=()=>kayitGoster(n,t);});}
    if(m.il&&m.il.length){const ib=ekle(b,'div','','secenekler');ekle(ib,'div',cvr('Bunlar da ilginizi çekebilir:'));m.il.forEach(([n,t])=>{const d=ekle(ib,'button',t,'konu');d.onclick=()=>kayitGoster(n,t);});}
  }
  if(!gecmis.length)gecmis.push({kim:'b',metin:cvr('Merhaba! Hangi konuda yardım istiyorsunuz? (Örn: selam, boks, bütçe, ders çalışma)')});
  balonRef=balonuCiz;gecmis.forEach(balonuCiz);
  const bar=ekle(kok,'div','','alt-bar');
  const inp=ekle(bar,'input','');inp.placeholder=cvr('Mesajınızı yazın...');
  const gnd=ekle(bar,'button','Gönder');

  const oner=document.createElement('div');
  oner.style.cssText='position:absolute;bottom:100%;left:0;right:0;display:none;background:#181818;border-top:1px solid #333;padding:0 8px 6px;box-sizing:border-box';
  bar.appendChild(oner);
  let onerYuk=false;
  function onerGizle(){oner.style.display='none';}
  function onerGoster(){
    const q=es2(inp.value.trim());
    oner.textContent='';
    if(q.length<2){onerGizle();return;}
    const gor=new Set(),liste=[];
    const dene=t=>{
      if(liste.length>=5)return;
      const e=es2(t);
      if(e===q||gor.has(e))return;
      if(e.startsWith(q)||e.split(/\s+/).some(w=>w.startsWith(q))){gor.add(e);liste.push(t);}
    };
    konular.forEach(n=>dene(ad(n)));
    sozluk.forEach(x=>x.k.forEach(k=>{if(k.length<=30)dene(k);}));
    if(!liste.length){onerGizle();return;}
    liste.forEach(t=>{
      const b=document.createElement('button');
      b.textContent=t;
      b.style.cssText='display:block;width:100%;text-align:left;padding:10px 12px;font-size:15px;font-weight:normal;margin:6px 0 0;background:#263238;color:#eee;border:0;border-radius:8px';
      b.onclick=()=>{inp.value=t;onerGizle();gonder();};
      oner.appendChild(b);
    });
    oner.style.display='block';
  }
  inp.addEventListener('input',async()=>{
    if(!sozluk.length&&!onerYuk){onerYuk=true;try{sozluk=await getir('sozluk.json');}catch(e){}}
    onerGoster();
  });
  inp.addEventListener('keydown',e=>{if(e.key==='Enter')onerGizle();});
  gnd.addEventListener('click',onerGizle);
  ekle(bar,'div',DIL==='tm'?'Emeli aň ýalňyşyp biler. Saglyk we hukukda hünärmene ýüz tutuň.':'Yapay zeka yanılabilir. Sağlık ve hukukta uzmana danışın.','alt-not');
  async function gonder(){
    const ham=inp.value.trim();if(!ham)return;
    inp.value='';
    const uMsg={kim:'u',metin:ham};gecmis.push(uMsg);balonuCiz(uMsg);
    const KUFUR=/^(amk|aq|amq|piç|göt|götveren|ibne|gavat|salak|aptal|gerizekalı|yalancı|samsyk|sikim|sikeyim|hassiktir|(orospu|siktir|yarra|amcık|pezevenk|şerefsiz)\p{L}*)$/u;
    if(ham.toLocaleLowerCase('tr').split(/[^\p{L}]+/u).some(w=>KUFUR.test(w))||/hadi lan/i.test(ham)){
      let tmd=false;try{tmd=localStorage.getItem('dil')==='tm';}catch(e){}
      const R=tmd?['Agzyňy ýygna! Adam ýaly sora, adam ýaly jogap bereýin.','Haý, ýuwaş! Sögünmek aňsat. Derdiň näme, şony aýt.','Boldy indi! Bu gep bilen iş bitmez. Soragyňy ýaz.']
        :['Ağzını topla lan! Adam gibi sor, adam gibi cevap vereyim.','Yavaş gel bakalım. Sövmek kolay, derdin ne onu söyle.','Çüş artık! Bu ağızla iş yürümez. Sorunu yaz.'];
      const kMsg={kim:'b',metin:R[Math.floor(Math.random()*R.length)],es:[]};gecmis.push(kMsg);balonuCiz(kMsg);window.scrollTo(0,document.body.scrollHeight);return;}
    const q=tr(ham.replace(/(^|\s)1\s*\.\s*(?=d[uü]nya)/i,'$1birinci ').replace(/(^|\s)2\s*\.\s*(?=d[uü]nya)/i,'$1ikinci '));
    const kelimeler=q.split(/\s+/).filter(w=>w.length>2);
    if(!sozluk.length){try{sozluk=await getir('sozluk.json');}catch(e){}}
    if(!sihirbaz.length){try{sihirbaz=await getir('sihirbaz.json');}catch(e){}}
    const sh=sihirbaz.find(x=>x.k.some(k=>q.includes(tr(k))));
    if(sh){sihYol=[];sihSor(sh.d);return;}
    const tk=q.split(/\s+/).filter(Boolean);
    const takip=!!sonKonu&&tk.length>0&&tk.length<=3&&tk.every(w=>TAKIP.includes(w));
    const kb=takip?null:await kayitBul(q,kelimeler);const bul=takip?null:(kb?{c:kb.x.baslik+': '+kb.x.metin}:enIyiSozluk(q,kelimeler));
    const es=takip?[sonKonu]:(kb?[kb.n]:konuSirala(q,kelimeler));
    const yanitMetni=takip?(cvr('Son konu: ')+ad(sonKonu)+cvr('. Konuyu aşağıda açtım.')):bul?bul.c:(es.length?cvr('İlgili rehber konuları aşağıda listelendi:'):cvr('Bu konuda içerik bulunmuyor.'));
    if(!takip){let sk=null;if(bul){for(const n of konular){if(tr(bul.c).includes(tr(ad(n)))){sk=n;break;}}}if(!sk&&es.length)sk=es[0];if(sk)sonKonu=sk;}
    const hsz=!takip&&!bul&&!es.length&&HS.test(q);
    const bMsg={kim:'b',metin:hsz?'Bu konuda yapay zeka desteği sunulmuyor. Lütfen bir doktora, uzmana ya da resmi kaynağa başvurun.':yanitMetni,es:(es.length||hsz||takip||bul)?es:KESFET,il:kb?ilgili(kb.n,kb.x):null,ai:(!takip&&!bul&&!es.length&&!hsz)?ham:null};if(kb&&kb.sec.length>1){bMsg.metin=cvr('Hangisini kastettiniz?');bMsg.es=[];bMsg.il=null;bMsg.hangi=kb.sec;}gecmis.push(bMsg);balonuCiz(bMsg);
    window.scrollTo(0,document.body.scrollHeight);
  }
  gnd.onclick=gonder;
  inp.onkeydown=e=>{if(e.key==='Enter')gonder();};
  window.scrollTo(0,document.body.scrollHeight);
}
async function konuEkrani(n){
  if(!veri[n]){kok.textContent=cvr('Yükleniyor...');try{veri[n]=await getir(n+'.json');}catch(e){}}
  kok.textContent='';
  const g=ekle(kok,'button','← Sohbete Dön');g.onclick=anaEkran;
  ekle(kok,'h2',ad(n));
  if(hassas.includes(n)){ekle(kok,'div','Uyarı: Bu konu genel bilgilendirme amaçlıdır. Kesin karar ve işlemler için resmi kurumlara veya ilgili uzmana başvurun.','uyari-kutu');}
  const bglm=ekle(kok,'div','','bilgi-kutu');
  ekle(bglm,'b','Bağlam İpucu: ');
  ekle(bglm,'span','En iyi sonuç için [köşeli parantez] alanlarına hedefinizi, seviyenizi ve kısıtlarınızı yazın. ');
  const bBtn=ekle(bglm,'button','Bağlam Şablonunu Kopyala');
  bBtn.onclick=()=>{navigator.clipboard.writeText(cvr('Benim durumum: [hedefim]. Mevcut seviyem: [başlangıç/orta/ileri]. Kısıtlarım: [süre/bütçe/imkan]. Bana bu çerçevede, bilgi uydurmadan ve bilmediğin yerleri belirterek yardımcı ol.')).then(()=>{bBtn.textContent=cvr('Kopyalandı');setTimeout(()=>{bBtn.textContent=cvr('Bağlam Şablonunu Kopyala');},1500);});};
  if(n==='kod'){ekle(kok,'div','Hazır kodlar küçük web sayfalarıdır. Dene düğmesiyle sitenin içinde çalıştırabilir, Kopyala ile kodu alıp kendi dosyana yapıştırabilirsin.','bilgi-kutu');}
  const bar=ekle(kok,'div','');
  const alan=ekle(kok,'div','');
  let secili='hepsi';
  function goster(){
    alan.textContent='';
    ['adim','prompt','arac','kod','bilgi'].filter(t=>secili==='hepsi'||secili===t).forEach(t=>{
      const g2=(veri[n]||[]).filter(x=>x.tur===t);
      if(!g2.length)return;
      ekle(alan,'h3',TUR[t]);
      g2.forEach(x=>{
        const kart=ekle(alan,'div','','kart');
        ekle(kart,'b',x.baslik);if(x.tur==='kod')kodNot(kart,x,(veri[n]||[]).indexOf(x)+1);x.tur==='prompt'?ekle(kart,'p',x.metin):x.tur==='kod'?ekle(kart,'pre',x.metin,'kod-kutu'):bag(kart,'p',x.metin);
        if(x.tur==='kod'&&x.metin.trimStart().startsWith('<!DOCTYPE html')){
          const dn=ekle(kart,'button','Dene','konu');
          dn.onclick=()=>{
            let fr=kart.querySelector('iframe.deneme');
            if(fr){fr.remove();dn.textContent=cvr('Dene');return;}
            fr=document.createElement('iframe');fr.className='deneme';
            fr.setAttribute('sandbox','allow-scripts');fr.srcdoc=x.metin;
            fr.style.cssText='width:100%;height:420px;border:1px solid #444;border-radius:8px;background:#fff;margin-top:8px';
            kart.insertBefore(fr,dn.nextSibling);dn.textContent=cvr('Kapat');
          };
        }
        if(t==='prompt'||t==='kod'){
          const b=ekle(kart,'button','Kopyala');
          b.onclick=()=>navigator.clipboard.writeText(x.metin).then(()=>{b.textContent=cvr('Kopyalandı');setTimeout(()=>{b.textContent=cvr('Kopyala');},1500);});
        }
      });
    });
  }
  [['hepsi','Hepsi'],['adim','Adımlar'],['prompt','Hazır prompt\'lar'],['arac','Araçlar'],['kod','Kodlar']].forEach(([t,y])=>{
    const b=ekle(bar,'button',y);b.onclick=()=>{secili=t;goster();};
  });
  goster();
}
(DIL!=='tr'?getir('arayuz.json').then(t=>{ARAYUZ=t;}).catch(()=>{}):Promise.resolve()).then(()=>getir('adlar.json')).catch(()=>({})).then(a=>{adlar=a;return getir('konular.json');}).then(L=>{konular=L;anaEkran();}).catch(()=>{kok.textContent=cvr('Veriler okunamadı.');});

(function(){const d=document.getElementById('dil');if(!d)return;d.style.cssText='text-align:center;margin:6px 0';['tr','tm'].forEach(x=>{const b=document.createElement('button');b.textContent=x.toUpperCase();b.style.cssText='padding:6px 14px;margin:0 3px;border-radius:6px;border:2px solid #888;'+(x===DIL?'font-weight:bold;border-color:#2a6fdb':'');b.onclick=()=>{try{localStorage.setItem('dil',x);}catch(e){}location.reload();};d.appendChild(b);});})();