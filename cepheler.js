// Yaklasik cephe hatlari [boylam, enlem]. Elle cizildi, harita olcegi icindir
(function(){
var A=[
['Haziran 1941: saldırı başlıyor',[[[21.1,55.3],[22.8,54.4],[23.2,52.1],[24,50.4],[22.8,49.5],[22.2,48.4]],[[26.6,48.2],[28.2,45.5],[29.7,45.2]]]],
['Aralık 1941: Moskova önleri',[[[28.7,60],[31.5,59.9],[31.3,58.5],[33.5,57],[34.5,56.8],[37,56.4],[37.2,55.9],[37.4,55],[37.9,54],[37,52],[36.8,50],[38.5,48.5],[38.9,47.2]]]],
['Kasım 1942: en ileri hat, Stalingrad',[[[30.3,59.9],[31.5,57.5],[34.3,56.3],[35.5,54.5],[36.8,53],[39,52],[39.5,50],[43,49.5],[44.5,48.7],[44.6,46.5],[44.7,43.5],[43.5,43.3],[40,43.8],[37.8,44.7]]]],
['Temmuz 1943: Kursk',[[[30.3,59.9],[31.3,58],[32,55.8],[34.5,54],[36,53.3],[36.5,52.3],[35,52],[35,51.2],[36.5,50.7],[37.5,49.3],[39,48.7],[38.9,47.3]]]],
['Haziran 1944: Bagration öncesi',[[[28.2,59.4],[28.5,57],[29.5,55.5],[31,54.5],[30,52.5],[25.5,51.7],[25,49],[26.3,48],[27.5,47.2],[30.4,46.2]]]],
['Ocak 1945: iki cephe',[[[21.1,56],[22.5,54.5],[21.5,53],[21.1,52.2],[21.5,50.5],[20,48.5],[19,47.5],[17.5,46.3],[18,45]],[[4,51.8],[6,51.8],[6.2,50.8],[6.3,49.8],[7.8,49],[7.6,47.6]]]],
['Mayıs 1945: savaşın sonu',[[[12.5,54.3],[11.5,53.5],[12.5,51.8],[13,51.3],[12.5,50.2],[14,49.5],[15,48],[15.5,46.6]]]]];
var $=function(i){return document.getElementById(i)}, k=-1;
var d=document.createElement('button');d.textContent='⚔ Cephe (1941-45)';
$('tbil').parentNode.insertBefore(d,$('tbil'));
var m=document.createElement('div');$('tbil').parentNode.appendChild(m);
d.onclick=function(){
  k=(k+1)%A.length;window.CEPHE=A[k][1];
  $('tgir').value=k<1?1941:[1941,1941,1942,1943,1944,1945,1945][k];$('tgit').click();
  m.textContent='⚔ '+A[k][0]+' (yaklaşık) · tekrar bas: sonraki';
  // cephe bolgesine don
  p.rotate([-28,-52]).scale(Math.max(p.scale(),900));
};
function sil(e){if(e&&!e.isTrusted)return;window.CEPHE=null;k=-1;m.textContent=''}
['tgit','tkap','toyna'].forEach(function(i){$(i).addEventListener('click',sil)});$('tkay').addEventListener('change',sil);
})();
