let DOSYA=null;
const eskiCoz=girdiCoz;
girdiCoz=function(ham){return DOSYA?{bytes:DOSYA,mod:'dosya'}:eskiCoz(ham)};
$('dosya').onchange=async()=>{
  const f=$('dosya').files[0];
  if(!f)return;
  DOSYA=new Uint8Array(await f.slice(0,65536).arrayBuffer());
  $('gir').value='';
  $('dosyabilgi').textContent=f.size+' bayt'+(f.size>65536?' (sadece ilk 64 KB okundu)':'');
  analiz();
};
const birak=()=>{DOSYA=null;$('dosya').value='';$('dosyabilgi').textContent=''};
$('gir').oninput=birak;
const eskiTemizle=$('temizle').onclick;
$('temizle').onclick=()=>{birak();eskiTemizle()};
