(function(){
var c=document.createElement("canvas");c.width=c.height=500;
c.style.cssText="position:fixed;left:50%;top:50%;width:120vmin;height:120vmin;transform:translate(-50%,-50%);pointer-events:none;opacity:.45;z-index:9999;mix-blend-mode:screen";
function yukle(u,f){var s=document.createElement("script");s.src=u;s.onload=f;document.head.appendChild(s)}
function basla(){document.body.appendChild(c);var x=c.getContext("2d"),p=d3.geoOrthographic().scale(240).translate([250,250]),y=d3.geoPath(p,x),kara,a=0;
 function ciz(){a+=.6;p.rotate([a,-25]);x.clearRect(0,0,500,500);x.strokeStyle="#f22";
  x.beginPath();y({type:"Sphere"});y(d3.geoGraticule10());x.lineWidth=.6;x.stroke();
  if(kara){x.beginPath();y(kara);x.fillStyle="#c00";x.fill()}}
 d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json").then(function(w){kara=topojson.feature(w,w.objects.countries)});
 setInterval(function(){if(!document.hidden)ciz()},80)}
function topo(){yukle("https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js",basla)}
if(!/dunya/.test(location.pathname))if(window.d3)topo();else yukle("https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js",topo);
})();
/* EFEKT */
(function(){
var st=document.createElement("style");
st.textContent="#tara{position:fixed;left:0;right:0;top:0;height:3px;background:#f33;box-shadow:0 0 14px 4px #f00;opacity:.35;pointer-events:none;z-index:10000;animation:tara 5s linear infinite}@keyframes tara{from{transform:translateY(-10px)}to{transform:translateY(100vh)}}#ac{position:fixed;inset:0;background:#050000;color:#f44;display:flex;align-items:center;justify-content:center;font:bold 22px monospace;z-index:10001;pointer-events:none}";
document.head.appendChild(st);
function ekle(id){var d=document.createElement("div");d.id=id;document.body.appendChild(d);return d}
ekle("tara");
try{if(location.hash=="#ac"||!sessionStorage.getItem("acildi")||(/dunya/.test(location.pathname)&&!/\.html/.test(document.referrer))){sessionStorage.setItem("acildi","1");var a=ekle("ac");a.innerHTML='<div style="width:70%;max-width:340px;border:2px solid #f22;box-shadow:0 0 16px #f00;padding:18px;text-align:center"><div id="ay">YÜKLENİYOR 0%</div><div style="border:1px solid #900;height:18px;margin-top:12px"><div id="ad" style="height:100%;width:0;background:#f22;box-shadow:0 0 10px #f00"></div></div></div>';
var n=0,say=setInterval(function(){n+=2;document.getElementById("ad").style.width=n+"%";document.getElementById("ay").textContent=n<100?"YÜKLENİYOR "+n+"%":"> SİSTEM HAZIR_";if(n>=100){clearInterval(say);setTimeout(function(){a.remove()},1500)}},50)}}catch(e){}
document.querySelectorAll("h1,h2").forEach(function(h){if(h.children.length)return;var t=h.textContent,i=0;h.style.minHeight=h.offsetHeight+"px";h.textContent="";
 var z=setInterval(function(){h.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(z)},130)});
})();
