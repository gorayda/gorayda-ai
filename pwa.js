(function(){
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
if(matchMedia('(display-mode: standalone)').matches)return;
let tm=false;try{tm=localStorage.getItem('dil')==='tm';}catch(e){}
let p=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();p=e;});
const b=document.createElement('button');b.textContent=tm?'📲 Esasy ekrana goş':'📲 Ana ekrana ekle';
b.style.cssText='display:block;margin:6px auto;padding:8px 16px;border-radius:20px;border:1px solid #2a6fdb;background:#06122e;color:#8ad8ff;font-weight:bold;box-shadow:0 0 10px #0a3a9a';
b.onclick=async()=>{if(p){p.prompt();await p.userChoice;p=null;return;}b.textContent=tm?'Chrome: ⋮ → Esasy ekrana goş':'Chrome: ⋮ → Ana ekrana ekle';};
document.body.prepend(b);
addEventListener('appinstalled',()=>b.remove());
})();
