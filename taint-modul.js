// import/export baglama: her dosya kendi kapsaminda kalir
function taintBagla(ana,dosyalar){
  const A=typeof acorn!=='undefined'?acorn:require('./acorn.js');
  const ad=y=>y.split('/').pop().replace(/\.(m|c)?js$/,'');
  const liste=dosyalar.map((d,i)=>({ad:d.ad,kod:d.kod.replace(/^#!.*/,''),no:i}));
  const bul=y=>liste.find(x=>ad(x.ad)===ad(y));
  const bitti=new Set(), parca=[];
  const eksik=new Set();
  function cevir(m){
    const ast=A.parse(m.kod,{ecmaVersion:'latest',sourceType:'module'});
    const degis=[], cikis=[];
    // satir sayisi korunur
    const koy=(a,b,y)=>degis.push([a,b,y+'\n'.repeat(Math.max(0,m.kod.slice(a,b).split('\n').length-y.split('\n').length))]);
    const disari=(ic,dis,d)=>cikis.push('__x'+m.no+'_'+dis+'='+ic+';');
    for(const n of ast.body){
      if(n.type==='ImportDeclaration'){
        const k=bul(n.source.value);
        if(!k){eksik.add(n.source.value);koy(n.start,n.end,'');continue}
        ekle(k);
        koy(n.start,n.end,n.specifiers.map(s=>'const '+s.local.name+'='+(s.type==='ImportNamespaceSpecifier'?'__x'+k.no+'__hepsi':'__x'+k.no+'_'+(s.type==='ImportDefaultSpecifier'?'default':s.imported.name))+';').join(''));
      } else if(n.type==='ExportNamedDeclaration'){
        if(n.declaration){
          koy(n.start,n.declaration.start,'');
          const d=n.declaration;
          (d.id?[d.id]:d.declarations.map(x=>x.id)).forEach(i=>i.name&&disari(i.name,i.name));
        } else {
          n.specifiers.forEach(s=>disari(s.local.name,s.exported.name));koy(n.start,n.end,'');
        }
      } else if(n.type==='ExportDefaultDeclaration'){
        const d=n.declaration;
        if(d.id){koy(n.start,d.start,'');disari(d.id.name,'default')}
        else{koy(n.start,d.start,'const __d'+m.no+'=');disari('__d'+m.no,'default')}
      }
    }
    let k=m.kod;
    degis.sort((a,b)=>b[0]-a[0]).forEach(([a,b,y])=>{k=k.slice(0,a)+y+k.slice(b)});
    return {k,cikis};
  }
  function ekle(m){
    if(bitti.has(m))return;bitti.add(m);
    const {k,cikis}=cevir(m);
    const adlar=cikis.map(c=>c.split('=')[0]);
    parca.push({ad:m.ad,kod:'var '+adlar.concat('__x'+m.no+'__hepsi').join(',')+';\n;(function(){\n'+k+'\n;'+cikis.join('')+'__x'+m.no+'__hepsi={'+adlar.map(a=>a.replace('__x'+m.no+'_','')+':'+a).join(',')+'};})();',bas:2});
  }
  liste.forEach(ekle);
  const a=cevir({kod:ana,no:'ana'});
  let kod='',satir=0;const harita=[];
  for(const p of parca){harita.push({ad:p.ad,bas:satir+p.bas,son:satir+p.kod.split('\n').length});kod+=p.kod+'\n';satir+=p.kod.split('\n').length}
  return {kod:kod+a.k,ofset:satir,harita,eksik:[...eksik]};
}
if(typeof document!=='undefined'){
  const motor=taintTara;
  let moduller=[];
  window.taintTara=function(ana){
    if(!moduller.length)return motor(ana);
    const b=taintBagla(ana,moduller), r=motor(b.kod);
    r.bulgu=r.bulgu.map(x=>{
      if(x.line>b.ofset)return {...x,line:x.line-b.ofset};
      const y=b.harita.find(h=>x.line>h.bas&&x.line<=h.son);
      return {...x,ad:x.ad+(y?' ['+y.ad+':'+(x.line-y.bas)+']':''),line:0};
    });
    r.bulgu.forEach(x=>x.src=x.src.replace(/__x\w+?_(?=\w)|__d\d+/g,''));
    return r;
  };
  const dz=document.getElementById('ekdosya'), t=document.getElementById('temizle'), eski=t.onclick;
  dz.onchange=async()=>{
    moduller=await Promise.all([...dz.files].map(async f=>({ad:f.name,kod:await f.text()})));
    window.EK='';window.analizEt();
  };
  t.onclick=()=>{moduller=[];eski()};
}
if(typeof module!=='undefined')module.exports=taintBagla;
