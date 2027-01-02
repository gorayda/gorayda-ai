// PE basligi, MP4 kutulari ve ZIP/APK dizini. Dosyayi parca parca okur.
async function buyukAgac(oku,boy){
  const l=[], ilk=await oku(0,Math.min(boy,4096));
  const es=(o,m)=>[...m].every((c,i)=>ilk[o+i]===c.charCodeAt(0));
  const T=[[0,'\x1f\x8b','GZIP'],[0,'Rar!','RAR'],[0,'7z\xbc\xaf','7-Zip'],[0,'SQLite format 3','SQLite veritabani'],[0,'\x00asm','WebAssembly'],[0,'\xca\xfe\xba\xbe','Java class / Mach-O'],[0,'dex\n','Android DEX'],[8,'WEBP','WebP'],[8,'WAVE','WAV ses'],[0,'BM','BMP'],[0,'ID3','MP3 (ID3)'],[0,'OggS','Ogg'],[0,'fLaC','FLAC']];
  const tur=T.find(x=>es(x[0],x[1]));if(tur)l.push('Tur: '+tur[2]);
  // PNG IEND / JPEG FFD9 sonrasi: gizli ek veri
  const png=es(1,'PNG'), jpg=ilk[0]===0xFF&&ilk[1]===0xD8;
  if((png||jpg)&&boy<3e7){
    const d=await oku(0,boy);let son=0;
    if(png)for(let i=8;i+12<=d.length;){const n=new DataView(d.buffer,d.byteOffset+i,4).getUint32(0);if(d[i+4]===73&&d[i+5]===69&&d[i+6]===78&&d[i+7]===68){son=i+12;break}i+=n+12}
    else{let i=2;while(i+4<=d.length&&d[i]===0xFF&&d[i+1]!==0xDA)i+=2+d[i+2]*256+d[i+3];for(;i+1<d.length;i++)if(d[i]===0xFF&&d[i+1]===0xD9){son=i+2;break}}
    if(son&&d.length-son>0){const z=d[son]===0x50&&d[son+1]===0x4B;l.push('UYARI: resim bittikten sonra '+(d.length-son)+' bayt ek veri'+(z?' (ZIP gibi)':''))}
  }
  const dv=d=>new DataView(d.buffer,d.byteOffset,d.length);
  const yazi=d=>new TextDecoder().decode(d).replace(/[\x00-\x1f]/g,'.');
  const v=dv(ilk);
  try{
    if(ilk[0]===0x4D&&ilk[1]===0x5A){
      const p=v.getUint32(60,true), h=await oku(p,2048), w=dv(h);
      if(w.getUint32(0,true)!==0x4550)return ['MZ var ama PE imzasi yok'];
      const mk=w.getUint16(4,true), n=w.getUint16(6,true), ob=w.getUint16(20,true);
      l.push('PE: '+({0x14c:'x86',0x8664:'x64',0x1c0:'ARM',0xaa64:'ARM64'}[mk]||'makine '+mk));
      l.push('Derleme: '+new Date(w.getUint32(8,true)*1000).toISOString().slice(0,10));
      l.push('Tur: '+(w.getUint16(22,true)&0x2000?'DLL':'EXE'));
      l.push('Giris adresi: 0x'+w.getUint32(40,true).toString(16));
      for(let k=0,o=24+ob;k<n&&k<40&&o+40<=h.length;k++,o+=40){
        const bay=w.getUint32(o+36,true), wx=bay&0x20000000&&bay&0x80000000;
        l.push('Bolum '+yazi(h.subarray(o,o+8)).replace(/\.+$/,'')+' @'+w.getUint32(o+20,true)+' ('+w.getUint32(o+16,true)+' bayt)'+(wx?' UYARI: hem yazilir hem calisir':''));
      }
    } else if(yazi(ilk.subarray(4,8))==='ftyp'){
      const gez=async(a,son,derin)=>{
        while(a+8<=son&&l.length<200){
          const h=await oku(a,16), w=dv(h);let n=w.getUint32(0), bas=8;
          const tip=yazi(h.subarray(4,8));
          if(n===1){n=Number(w.getBigUint64(8));bas=16}else if(n===0)n=son-a;
          if(n<bas||a+n>son){l.push('HATA: '+tip+' @'+a+': kutu boyu tutmuyor (kesik olabilir)');return}
          l.push('· '.repeat(derin)+tip.replace('\uFFFD','©')+' @'+a+' ('+n+' bayt)');
          if(/^(moov|trak|mdia|minf|stbl|udta|edts)$/.test(tip)&&derin<6)await gez(a+bas,a+n,derin+1);
          if(tip==='mvhd'){const m=await oku(a+bas,32),u=dv(m);if(!m[0]&&u.getUint32(12))l.push('· '.repeat(derin)+'  sure: '+(u.getUint32(16)/u.getUint32(12)).toFixed(1)+' sn')}
          if(tip==='\u00a9xyz'||tip==='\uFFFDxyz')l.push('UYARI konum: '+(yazi(await oku(a+8,n-8)).match(/[+-]\d[\d.+-]*/)||['okunamadi'])[0]);
          a+=n;
        }
      };
      await gez(0,boy,0);
    } else if(ilk[0]===0x50&&ilk[1]===0x4B){
      const kb=Math.max(0,boy-66000), s=await oku(kb,boy-kb), w=dv(s);
      let e=s.length-22;while(e>=0&&w.getUint32(e,true)!==0x06054b50)e--;
      if(e<0)return ['ZIP sonu bulunamadi (kesik dosya)'];
      const say=w.getUint16(e+10,true), uz=w.getUint32(e+12,true), bas=w.getUint32(e+16,true);
      const d=await oku(bas,Math.min(uz,2e6)), u=dv(d), adlar=[];
      for(let o=0;o+46<=d.length&&u.getUint32(o,true)===0x02014b50;){
        const a=u.getUint16(o+28,true);
        adlar.push({ad:yazi(d.subarray(o+46,o+46+a)),boy:u.getUint32(o+24,true)});
        o+=46+a+u.getUint16(o+30,true)+u.getUint16(o+32,true);
      }
      const apk=adlar.some(x=>x.ad==='AndroidManifest.xml');
      l.push((apk?'APK':'ZIP')+': '+say+' dosya');
      if(apk){
        l.push('dex: '+adlar.filter(x=>/^classes\d*\.dex$/.test(x.ad)).length);
        l.push('mimari: '+([...new Set(adlar.map(x=>(x.ad.match(/^lib\/([^/]+)/)||[])[1]).filter(x=>x))].join(', ')||'yerel kutuphane yok'));
        l.push('imza (v1): '+(adlar.some(x=>/^META-INF\/.*\.(RSA|DSA|EC)$/.test(x.ad))?'var':'gorunmuyor (v2/v3 olabilir)'));
      }
      adlar.slice(0,100).forEach(x=>l.push(x.ad+' ('+x.boy+' bayt)'));
    }
  }catch(e){l.push('HATA: '+e.message)}
  return l;
}
if(typeof document!=='undefined'){
  const kutu=document.createElement('div');
  $('sonuc').after(kutu);
  const sil=()=>{kutu.textContent=''};
  $('gir').addEventListener('input',sil);$('temizle').addEventListener('click',sil);
  $('dosya').addEventListener('change',async()=>{
    sil();
    const f=$('dosya').files[0];if(!f)return;
    const l=await buyukAgac(async(a,n)=>new Uint8Array(await f.slice(a,a+n).arrayBuffer()),f.size);
    if(!l.length||f!==$('dosya').files[0])return;
    kutu.innerHTML='<div class="kart"><div class="bas">Tum Dosya Yapisi</div><div style="white-space:pre-wrap;word-break:break-all"></div></div>';
    kutu.querySelector('.bas+div').textContent=l.join('\n');
  });
}
if(typeof module!=='undefined')module.exports=buyukAgac;
