// savas canlandirmasi: ayri tuvalde cizilir, alttaki harita yeniden cizilmez
(function(){
var c=document.getElementById('c'), $=function(i){return document.getElementById(i)};
var kat=document.createElement('canvas');kat.width=c.width;kat.height=c.height;kat.style.cssText='position:absolute;pointer-events:none;display:none';document.body.appendChild(kat);
var g=kat.getContext('2d'), yol=d3.geoPath(p,g);
var d=document.createElement('button');d.textContent='🎬 Canlandır';
var yazi=document.createElement('div');
$('tbil').parentNode.appendChild(d);$('tbil').parentNode.appendChild(yazi);
var calisiyor=0, SURE=3500;
// bir cizgi uzerinde t (0..1) noktasi
function uzerinde(l,t){
  var boy=[0];for(var i=1;i<l.length;i++)boy.push(boy[i-1]+d3.geoDistance(l[i-1],l[i]));
  var h=t*boy[boy.length-1];for(i=1;i<l.length-1&&boy[i]<h;i++);
  return d3.geoInterpolate(l[i-1],l[i])(Math.max(0,Math.min(1,(h-boy[i-1])/((boy[i]-boy[i-1])||1))));
}
function ornek(l){var o=[];for(var i=0;i<30;i++)o.push(uzerinde(l,i/29));return o}
function cizgi(l){g.beginPath();yol({type:'LineString',coordinates:l});g.strokeStyle='#fff';g.lineWidth=6;g.stroke();g.strokeStyle='#f00';g.lineWidth=3;g.stroke()}
function nokta(x,y,r,renk){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=renk;g.fill()}
function ordu(k,ad,taraf,zaman,yuru){
  var q=p(k), renk=taraf?'#4cf':'#fd0';
  for(var i=0;i<9;i++){var sal=yuru?Math.sin(zaman/110+i*1.7)*1.8:0;nokta(q[0]+(i%3-1)*7,q[1]+(Math.floor(i/3))*6+sal,2.4,renk)}
  g.fillStyle=renk;g.fillText(ad,q[0],q[1]-9);
}
function carpisma(k,zaman,n){
  var q=p(k), f=(zaman/420+n*.37)%1;
  g.strokeStyle='rgba(255,'+Math.round(220-180*f)+',0,'+(1-f)+')';g.lineWidth=2;
  for(var i=0;i<6;i++){var a=i*1.05+n;g.beginPath();g.moveTo(q[0]+Math.cos(a)*3,q[1]+Math.sin(a)*3);g.lineTo(q[0]+Math.cos(a)*(5+12*f),q[1]+Math.sin(a)*(5+12*f));g.stroke()}
}
function dur(){cancelAnimationFrame(calisiyor);calisiyor=0;kat.style.display='none';d.textContent='🎬 Canlandır';yazi.textContent=''}
d.onclick=function(){
  if(calisiyor){dur();return}
  var ad=window.SAVAS||'⚔ II. Dünya', w=(window.SAVASLAR||[]).find(function(x){return x[0]===ad});if(!w)return;
  var A=w[1], O=(window.ORDU||{})[ad]||[], guzergah=/İskender|Napolyon/.test(ad), i=0, bas=0, yeni=true;
  d.textContent='⏹ Durdur';kat.style.display='block';
  function kare(z){
    calisiyor=requestAnimationFrame(kare);
    var a=A[i], b=A[i+1], yakin=b&&d3.geoDistance([a[1],a[2]],[b[1],b[2]])<.15;
    if(yeni){yeni=false;bas=z;$('tgir').value=a[0];$('tgit').click();p.rotate([-a[1],-a[2]]).scale(a[3]);yazi.textContent=(i+1)+'/'+A.length+' · '+a[4]}
    var t=Math.min(1,(z-bas)/SURE);window.CEPHE=null;
    kat.style.left=c.offsetLeft+'px';kat.style.top=c.offsetTop+'px';kat.style.width=c.offsetWidth+'px';kat.style.height=c.offsetHeight+'px';
    g.clearRect(0,0,kat.width,kat.height);g.font='bold 12px monospace';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=3;
    var temas=[];
    if(guzergah){
      var l=a[5][0], uc=uzerinde(l,t), iz=[l[0]];for(var s=1;s<=20;s++)iz.push(uzerinde(l,t*s/20));
      cizgi(iz);
      (O[i]||[]).forEach(function(o,n){
        var ana=n===0;ordu(ana?uc:[o[0],o[1]],o[2],o[3],z,ana);
        if(!ana&&o[3]!==O[i][0][3]&&d3.geoDistance(uc,[o[0],o[1]])<.05)temas.push([o[0],o[1]]);
      });
    }else{
      // sonraki asama ayni bolgedeyse hat ve ordular ona dogru kayar
      var e=yakin?Math.max(0,(t-.35)/.65):0;
      var hat=a[5].map(function(l,n){var x=ornek(l), y=yakin&&b[5][n]?ornek(b[5][n]):x;return x.map(function(k,m){return d3.geoInterpolate(k,y[m])(e)})});
      hat.forEach(cizgi);
      (O[i]||[]).forEach(function(o){
        var h=yakin&&(O[i+1]||[]).find(function(y){return y[2]===o[2]});
        ordu(h?d3.geoInterpolate([o[0],o[1]],[h[0],h[1]])(e):[o[0],o[1]],o[2],o[3],z,h&&e>0);
      });
      hat.forEach(function(l){[3,9,15,21,27].forEach(function(m){temas.push(l[m])})});
    }
    temas.forEach(function(k,n){carpisma(k,z,n)});
    if(t>=1){if(b){i++;yeni=true}else{cancelAnimationFrame(calisiyor);calisiyor=1;d.textContent='⏹ Kapat'}}
  }
  calisiyor=requestAnimationFrame(kare);
};
['tgit','tkap','toyna'].forEach(function(i){$(i).addEventListener('click',function(e){if(e.isTrusted)dur()})});
window.canlandirDur=dur;
})();
