(function(){
const c=document.createElement('canvas');
c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:0;background:transparent;z-index:-1;pointer-events:none;opacity:.55';
document.body.appendChild(c);
const g=c.getContext('2d'),az=matchMedia('(prefers-reduced-motion: reduce)').matches;let W,H,bat=null,a=0;
const boy=()=>{W=c.width=innerWidth;H=c.height=innerHeight;};boy();addEventListener('resize',boy);
if(navigator.getBattery)navigator.getBattery().then(b=>bat=b).catch(()=>{});
const yay=(x,y,r,b,s,k,renk)=>{g.beginPath();g.arc(x,y,r,b,s);g.lineWidth=k;g.strokeStyle=renk;g.stroke();};
function ciz(){g.clearRect(0,0,W,H);const d=new Date(),T=Math.PI*2,x=W/2,y=H*.34,R=Math.min(W,H)*.36;
yay(x,y,R,a,a+4.2,2,'#2a6fdb');yay(x,y,R+10,-a*1.6,-a*1.6+1.4,6,'#0a3a9a');
for(let i=0;i<60;i++)yay(x,y,R-12,i/60*T,i/60*T+.03,i%5?4:9,i<=d.getSeconds()?'#5ac8ff':'#0a2a66');
g.fillStyle='#8ad8ff';g.textAlign='center';g.font='bold '+(R*.36|0)+'px monospace';g.fillText(d.toLocaleTimeString('tr').slice(0,5),x,y+R*.1);
g.font='12px monospace';g.fillText(d.toLocaleDateString('tr',{weekday:'long',day:'numeric',month:'long'}),x,y+R*.36);
const rx=W*.22,ry=H*.78,r=W*.16;[1,.66,.33].forEach(k=>yay(rx,ry,r*k,0,T,1,'#14499c'));
for(let i=0;i<14;i++){g.beginPath();g.moveTo(rx,ry);g.arc(rx,ry,r,a*3-i*.06-.06,a*3-i*.06);g.fillStyle='rgba(40,160,255,'+(.35-i*.025)+')';g.fill();}
const px=W*.76,pil=bat?bat.level:0;yay(px,ry,r*.8,0,T,8,'#0a2a66');if(bat)yay(px,ry,r*.8,-T/4,-T/4+T*pil,8,pil<.2?'#f55':'#5ac8ff');
g.fillStyle='#8ad8ff';g.font='bold 16px monospace';g.fillText(bat?'%'+Math.round(pil*100):'PIL ?',px,ry+5);
g.font='11px monospace';g.fillText(navigator.onLine?'ONLINE':'OFFLINE',px,ry+22);
g.strokeStyle='#2a6fdb';g.lineWidth=3;[[8,8,1,1],[W-8,8,-1,1],[8,H-8,1,-1],[W-8,H-8,-1,-1]].forEach(([u,v,i,j])=>{g.beginPath();g.moveTo(u+26*i,v);g.lineTo(u,v);g.lineTo(u,v+26*j);g.stroke();});}
ciz();setInterval(()=>{if(document.hidden)return;if(!az)a+=.03;ciz();},az?1000:90);
})();
