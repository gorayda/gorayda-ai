// Kureye 3D gorunum: mevcut kurenin baktigi noktadan acilir
(function(){
  var V='https://cdn.jsdelivr.net/npm/maplibre-gl@5.1.0/dist/maplibre-gl';
  var kutu,harita,yukleniyor;
  var d=document.createElement('button');d.textContent='🌐 3D';
  (document.getElementById('k')||document.body).appendChild(d);
  function yukle(){
    if(window.maplibregl)return Promise.resolve();
    if(yukleniyor)return yukleniyor;
    var l=document.createElement('link');l.rel='stylesheet';l.href=V+'.css';document.head.appendChild(l);
    return yukleniyor=new Promise(function(tamam,hata){
      var s=document.createElement('script');s.src=V+'.js';s.onload=tamam;
      s.onerror=function(){yukleniyor=null;s.remove();hata()};document.head.appendChild(s);
    });
  }
  function ac(){
    var r=p.rotate(), boy=-r[0], en=-r[1], z=Math.max(1.2,Math.log2(p.scale()/110)), egim=0;
    var sk=document.getElementById('sk');
    if(sk&&getComputedStyle(sk).display!=='none'&&window.hr){var o=hr.getCenter();boy=o.lng;en=o.lat;z=hr.getZoom()-1;egim=55}
    if(!kutu){
      kutu=document.createElement('div');kutu.style.cssText='position:fixed;inset:0;z-index:99999;background:#000';
      kutu.innerHTML='<div id="h3" style="width:100%;height:100%"></div><div style="position:absolute;left:8px;top:8px;display:flex;gap:6px"><button id="x3">✕ Dünya</button><button id="u3">🛰 Uydu</button><button id="e3">⛰ 2D/3D</button></div><div id="m3" style="position:absolute;left:8px;top:52px;color:#f55;font:13px monospace"></div>';
      document.body.appendChild(kutu);
      document.getElementById('x3').onclick=function(){kutu.style.display='none'};
    }
    kutu.style.display='block';
    var m=document.getElementById('m3');
    if(harita){harita.resize();harita.jumpTo({center:[boy,en],zoom:z,pitch:egim});return}
    m.textContent='Yükleniyor...';
    yukle().then(function(){
      if(harita)return;
      harita=new maplibregl.Map({container:'h3',style:'https://tiles.openfreemap.org/styles/liberty',center:[boy,en],zoom:z,pitch:egim,maxPitch:75});
      harita.addControl(new maplibregl.NavigationControl({visualizePitch:true}),'bottom-right');
      harita.on('error',function(){m.textContent='Bazı parçalar inmedi (internet/VPN?)'});
      harita.on('style.load',function(){
        harita.setProjection({type:'globe'});
        harita.addSource('yuk',{type:'raster-dem',tiles:['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],encoding:'terrarium',tileSize:256,maxzoom:13});
        harita.addSource('uydu',{type:'raster',tiles:['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],tileSize:256,maxzoom:18,attribution:'Uydu: Esri'});
        var kat=harita.getStyle().layers, once=kat.find(function(k){return k.type==='fill-extrusion'})||kat.find(function(k){return k.type==='symbol'});
        harita.addLayer({id:'uydu',type:'raster',source:'uydu',layout:{visibility:'none'}},once&&once.id);
        m.textContent='';
      });
      var uydu=false,uc=false;
      document.getElementById('u3').onclick=function(){if(!harita.getLayer('uydu'))return;uydu=!uydu;harita.setLayoutProperty('uydu','visibility',uydu?'visible':'none')};
      // dag kabartmasi telefonu yorar: dugmeyle acilir
      document.getElementById('e3').onclick=function(){if(!harita.getSource('yuk'))return;uc=!uc;harita.setTerrain(uc?{source:'yuk',exaggeration:1.3}:null);harita.easeTo({pitch:uc?60:0})};
    }).catch(function(){m.textContent='3D kütüphanesi inmedi (internet/VPN?)'});
  }
  d.onclick=ac;
  var sk=document.getElementById('sk');
  if(sk){var d2=document.createElement('button');d2.textContent='🌐 3D';d2.style.cssText='position:absolute;right:12px;top:72px;z-index:10000;padding:12px';d2.onclick=ac;sk.appendChild(d2)}
})();
