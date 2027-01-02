// Kurede tarih sinirlari. Veri: github.com/aourednik/historical-basemaps (GPL-3.0)
(function(){
  var KOK='https://cdn.jsdelivr.net/gh/aourednik/historical-basemaps@2bc211ee968eef5706857a171e68c199ae47c80f/geojson/world_';
  var YIL=[1700,1715,1783,1800,1815,1871,1880,1900,1914,1920,1930,1938,1945,1960,1994,2000,2010];
  var TR={'Prussia':'Prusya','Russian Empire':'Rus İmparatorluğu','Ottoman Empire':'Osmanlı','France':'Fransa','Spain':'İspanya','Germany':'Almanya','USSR':'SSCB','China':'Çin','Persia':'İran','Austrian Empire':'Avusturya İmparatorluğu','United Kingdom':'Birleşik Krallık','United States':'ABD','Japan':'Japonya','Poland':'Polonya','Sweden':'İsveç','Egypt':'Mısır','India':'Hindistan','Italy':'İtalya','Turkey':'Türkiye'};
  var ad=function(n){return TR[n]||n||''};
  var c=document.getElementById('c'), bellek={}, veri=null, son='', istek=0;
  var kat=document.createElement('canvas');kat.width=c.width;kat.height=c.height;
  kat.style.cssText='position:absolute;pointer-events:none;display:none';document.body.appendChild(kat);
  var g=kat.getContext('2d'), yol=d3.geoPath(p,g);
  var kutu=document.createElement('div');kutu.style.cssText='margin:8px auto;max-width:600px;text-align:center;font:14px monospace;color:#f55';
  kutu.innerHTML='<button id="tyil">📅 Yıl seç</button> <button id="toyna">▶</button> <button id="tkap">✕ Bugün</button><div id="tpan" style="display:none"><input id="tgir" type="number" placeholder="örn. 1815" style="width:110px;background:#100;color:#f88;border:1px solid #900;padding:8px"> <button id="tgit">Git</button><br><input id="tkay" type="range" min="0" max="'+(YIL.length-1)+'" value="4" style="width:90%;accent-color:#f22"></div><div id="tbil"></div>';
  c.parentNode.insertBefore(kutu,c.nextSibling);
  var $=function(i){return document.getElementById(i)}, bil=$('tbil');
  // d3 saat yonunde halka ister; ters olanlar tum kureyi boyar
  function duzelt(f){
    var gm=f.geometry;if(!gm)return;
    (gm.type==='Polygon'?[gm.coordinates]:gm.type==='MultiPolygon'?gm.coordinates:[]).forEach(function(pl){
      if(d3.geoArea({type:'Polygon',coordinates:pl})>2*Math.PI)pl.forEach(function(h){h.reverse()});
    });
  }
  function renk(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return 'hsl('+(h%360)+',55%,'+(22+h%14)+'%)'}
  function hazirla(j){
    j.features=j.features.filter(function(f){return f.geometry});
    j.features.forEach(function(f){duzelt(f);var n=f.properties.NAME;f.renk=n?renk(f.properties.SUBJECTO||n):'#2a1414';f.alan=d3.geoArea(f);f.orta=d3.geoCentroid(f)});
    return j.features.sort(function(a,b){return b.alan-a.alan});
  }
  function ciz(){
    var r=p.rotate(), s=p.scale();
    kat.style.left=c.offsetLeft+'px';kat.style.top=c.offsetTop+'px';kat.style.width=c.offsetWidth+'px';kat.style.height=c.offsetHeight+'px';
    var anahtar=r.join()+','+s;if(anahtar===son)return;son=anahtar;
    g.clearRect(0,0,kat.width,kat.height);
    g.beginPath();yol({type:'Sphere'});g.fillStyle='#0b0303';g.fill();g.strokeStyle='#f22';g.lineWidth=1.5;g.stroke();
    veri.forEach(function(f){g.beginPath();yol(f);g.fillStyle=f.renk;g.fill();g.strokeStyle='#f77';g.lineWidth=.7;g.stroke()});
    var mer=p.invert([kat.width/2,kat.height/2]), dolu=[];
    g.font='12px monospace';g.textAlign='center';g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=4;
    veri.forEach(function(f){
      var n=f.properties.NAME;if(!n||d3.geoDistance(f.orta,mer)>1.3||Math.sqrt(f.alan)*s<38)return;
      var q=p(f.orta), m=ad(n), w=g.measureText(m).width/2;
      if(dolu.some(function(d){return Math.abs(d[0]-q[0])<d[2]+w&&Math.abs(d[1]-q[1])<13}))return;
      dolu.push([q[0],q[1],w]);g.fillText(m,q[0],q[1]);
    });
    g.shadowBlur=0;
  }
  function don(){if(veri){ciz();requestAnimationFrame(don)}}
  function git(k){
    var y=YIL[k], no=++istek;$('tkay').value=k;bil.textContent=y+' yükleniyor...';
    return (bellek[y]?Promise.resolve(bellek[y]):fetch(KOK+y+'.geojson').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){return bellek[y]=hazirla(j)}))
    .then(function(v){
      if(no!==istek)return;
      var ilk=!veri;veri=v;son='';kat.style.display='block';if(ilk)don();
      bil.textContent=y+' yılı sınırları (yaklaşık)';
    }).catch(function(){if(no===istek)bil.textContent='İnmedi (internet/VPN?)'});
  }
  var oynat=0;
  function dur(){clearTimeout(oynat);oynat=0;$('toyna').textContent='▶'}
  function adim(k){oynat=1;git(k).then(function(){if(oynat&&k<YIL.length-1)oynat=setTimeout(function(){adim(k+1)},1800);else dur()})}
  $('tyil').onclick=function(){var t=$('tpan');t.style.display=t.style.display==='none'?'block':'none'};
  $('tgit').onclick=function(){
    var y=parseInt($('tgir').value,10);if(!y)return;dur();
    if(y<YIL[0]||y>2026){bil.textContent='Şimdilik '+YIL[0]+' - 2010 arası';return}
    // secilen yildan onceki en yakin harita
    var k=0;YIL.forEach(function(v,i){if(v<=y)k=i});
    git(k).then(function(){if(veri&&YIL[k]!==y&&+$('tkay').value===k)bil.textContent=y+' için en yakın eski harita: '+YIL[k]});
  };
  $('tkay').onchange=function(){dur();git(+this.value)};
  $('toyna').onclick=function(){if(oynat){dur();return}$('toyna').textContent='⏸';var k=+$('tkay').value;adim(k>=YIL.length-1?0:k)};
  $('tkap').onclick=function(){dur();istek++;veri=null;kat.style.display='none';bil.textContent=''};
  c.addEventListener('click',function(e){
    if(!veri)return;
    var r=c.getBoundingClientRect(), n=p.invert([(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]);
    var f=veri.slice().reverse().find(function(f){return d3.geoContains(f,n)});
    if(f&&f.properties.NAME)bil.textContent=ad(f.properties.NAME)+(f.properties.SUBJECTO&&f.properties.SUBJECTO!==f.properties.NAME?' (bağlı: '+ad(f.properties.SUBJECTO)+')':'');
  });
})();
