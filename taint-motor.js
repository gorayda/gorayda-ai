function taintTara(kod){
  const A=typeof acorn!=='undefined'?acorn:require('./acorn.js');
  const o={ecmaVersion:'latest',locations:true};
  let ast;
  try{ast=A.parse(kod,o)}catch(e){ast=A.parse(kod,{...o,sourceType:'module'})}
  const guven=new Set(), bulgu=new Map(), yigin=new Set(), cagrilan=new Set(); let adim=0;
  const V=(...a)=>({t:new Set(a.flatMap(x=>x?[...x.t]:[])),f:new Set(a.flatMap(x=>x?[...x.f]:[]))});
  const S=ad=>({t:new Set([ad]),f:new Set()});
  const kat=(h,v)=>{v.t.forEach(x=>h.t.add(x));v.f.forEach(x=>h.f.add(x))};
  const bul=(s,ad)=>{for(;s;s=s.p)if(s.m.has(ad))return s.m.get(ad)};
  const iz=(v,ad)=>({t:new Set([...v.t].map(x=>{const z=x.split(' → ');return z.includes(ad)||z.length>8?x:x+' → '+ad}).slice(0,20)),f:v.f});
  const koy=(s,ad,v)=>{if(!s.m.has(ad))s.m.set(ad,V());kat(s.m.get(ad),iz(v,ad))};
  const yaz=(n,s,v)=>{
    if(!n)return;
    if(n.type==='Identifier'){const h=bul(s,n.name);h?kat(h,iz(v,n.name)):koy(s,n.name,v)}
    else if(n.type==='MemberExpression')yaz(n.object,s,v);
    else if(n.type==='AssignmentPattern')yaz(n.left,s,V(v,gez(n.right,s)));
    else if(n.type==='RestElement')yaz(n.argument,s,v);
    else if(n.type==='ArrayPattern')n.elements.forEach(e=>yaz(e,s,v));
    else if(n.type==='ObjectPattern')n.properties.forEach(p=>yaz(p.value||p.argument,s,v));
  };
  const sabit=n=>n.type==='Literal'?String(n.value):n.type==='BinaryExpression'&&n.operator==='+'?sabit(n.left)+sabit(n.right):'?';
  const yol=n=>n.type==='Identifier'?n.name:n.type==='MemberExpression'?yol(n.object)+'.'+(n.computed?sabit(n.property):n.property.name):n.type==='ChainExpression'?yol(n.expression):'?';
  const sink=(n,ad,v)=>{if(v){const html=/^(innerHTML|outerHTML|srcdoc|insertAdjacentHTML|document[.]write(ln)?)$/.test(ad);v={t:new Set([...v.t].filter(x=>!(html&&x.startsWith('✓'))).map(x=>x.replace(/^✓/,''))),f:v.f}}if(v&&v.t.size)bulgu.set(n.loc.start.line+ad,{line:n.loc.start.line,ad,src:[...v.t].filter(x=>!(/^location( →|$)/.test(x)&&[...v.t].some(y=>y.startsWith('location.')))).join(' | ')})};
  function cagir(fn,args){
    const n=fn.n;
    if(yigin.has(n)||yigin.size>8)return V(...args);
    yigin.add(n);cagrilan.add(n);
    const s={m:new Map(),p:fn.s,r:V()};
    n.params.forEach((p,i)=>{
      const v=p.type==='RestElement'?V(...args.slice(i)):args[i]||V();
      const q=p.type==='RestElement'?p.argument:p;
      if(q.type==='Identifier')koy(s,q.name,v);else yaz(q,s,v);
    });
    const d=gez(n.body,s);
    if(n.expression)kat(s.r,d);
    yigin.delete(n);return s.r;
  }
  function gez(n,s){
    if(!n||++adim>300000)return V();
    switch(n.type){
    case 'Identifier':{const h=bul(s,n.name);return h?V(h):n.name==='location'?S('location'):V()}
    case 'Program':case 'BlockStatement':case 'StaticBlock':{
      const b=n.type==='Program'?s:{m:new Map(),p:s,r:s.r};
      n.body.forEach(x=>{const d=x.declaration||x;if(d.type==='FunctionDeclaration'&&d.id)koy(b,d.id.name,{t:new Set(),f:new Set([fnYap(d,b)])})});
      n.body.forEach(x=>gez(x,b));return V()}
    case 'FunctionDeclaration':return V();
    case 'FunctionExpression':case 'ArrowFunctionExpression':return {t:new Set(),f:new Set([fnYap(n,s)])};
    case 'VariableDeclaration':n.declarations.forEach(d=>{
      const v=gez(d.init,s);
      if(d.id.type==='Identifier')koy(s,d.id.name,v);else yaz(d.id,s,v)});return V();
    case 'ReturnStatement':{const v=gez(n.argument,s);if(s.r)kat(s.r,v);return V()}
    case 'ForOfStatement':case 'ForInStatement':{
      const v=gez(n.right,s);
      const l=n.left.type==='VariableDeclaration'?n.left.declarations[0].id:n.left;
      yaz(l,s,v);gez(n.body,s);gez(n.body,s);return V()}
    case 'ForStatement':case 'WhileStatement':case 'DoWhileStatement':
      for(let i=0;i<2;i++)[n.init,n.test,n.body,n.update].forEach(x=>gez(x,s));return V();
    case 'MemberExpression':{
      const y=yol(n).replace(/^(window|self)\.(?=location|document)/,'');
      const k=/^(location(\.(hash|search|href|pathname))?|(document\.)?location\.(hash|search|href|pathname)|document\.(URL|cookie|referrer|documentURI)|window\.name|(e|ev|event|evt|msg|message)\.data)$/;
      const v=V(gez(n.object,s),n.computed?gez(n.property,s):null);
      return k.test(y)?V(v,S(y)):v}
    case 'AssignmentExpression':{
      const v=gez(n.right,s), l=n.left;
      if(l.type==='MemberExpression'){
        const y=yol(l), son=y.split('.').pop();
        if(/^(innerHTML|outerHTML|srcdoc)$/.test(son))sink(n,son,v);
        if(/(^|\.)location(\.href)?$/.test(y))sink(n,'yonlendirme',v);
      } else if(l.name==='location')sink(n,'yonlendirme',v);
      yaz(l,s,v);return v}
    case 'CallExpression':case 'NewExpression':{
      const y=yol(n.callee).replace(/^(window|self)\./,'');
      const c=gez(n.callee,s), a=n.arguments.map(x=>gez(x,s));
      if(/^(document\.write(ln)?|eval|Function)$/.test(y))sink(n,y,V(...a));
      if(/^(setTimeout|setInterval|location\.(assign|replace))$/.test(y))sink(n,y,a[0]);
      if(/(^|\.)insertAdjacentHTML$/.test(y))sink(n,'insertAdjacentHTML',a[1]);
      if(/^(encodeURIComponent|parseInt|parseFloat|Number|Boolean|Math[.][a-z]+)$/.test(y))return V();
      if(/[.]replace(All)?$/.test(y)){
        const x=n.arguments[0], z=n.arguments[1];
        const kacis=x&&(x.regex?x.regex.flags.includes('g')&&/^(<|\[[^\]^]*<[^\]]*\])$/.test(x.regex.pattern):/All$/.test(y)&&x.value==='<');
        if(kacis&&!(z&&String(z.value).includes('<')))return {t:new Set([...c.t].map(v=>v.startsWith('✓')?v:'✓'+v)),f:new Set()};
      }
      if(!c.f.size&&/^(DOMPurify[.]sanitize|sanitizeHtml|filterXSS|xss|he[.](encode|escape)|_[.]escape|validator[.]escape|escapeHtml)$/.test(y))return y.startsWith('DOMPurify')||guven.add(y),{t:new Set([...V(a[0]).t].map(x=>x.startsWith('✓')?x:'✓'+x)),f:new Set()};
      if(/^(localStorage|sessionStorage)\.getItem$/.test(y))return S(y);
      if(c.f.size)return V(...[...c.f].map(f=>cagir(f,a)));
      const veri=V(c,...a);
      const geri=a.flatMap(x=>[...x.f]).map(f=>cagir(f,f.n.params.map(()=>({t:veri.t,f:new Set()}))));
      if(n.callee.type==='MemberExpression')yaz(n.callee.object,s,{t:V(...a).t,f:new Set()});
      return V(veri,...geri)}
    }
    const alt=[];
    for(const k in n){
      const x=n[k];
      (Array.isArray(x)?x:[x]).forEach(c=>{if(c&&typeof c.type==='string')alt.push(gez(c,s))});
    }
    return V(...alt);
  }
  const fonk=new Map();
  function fnYap(n,s){if(!fonk.has(n))fonk.set(n,{n,s});return fonk.get(n)}
  const kok={m:new Map(),p:null};
  gez(ast,kok);guven.clear();gez(ast,kok);
  fonk.forEach(f=>{if(!cagrilan.has(f.n))cagir(f,[])});
  return {guven:[...guven],bulgu:[...bulgu.values()],kesildi:adim>300000};
}
if(typeof module!=='undefined')module.exports=taintTara;
if(typeof document!=='undefined'){
  window.analizEt=function(){
    const D=document.getElementById('sonuc');
    const e=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
    let h;
    try{
      const r=taintTara(document.getElementById('gir').value+(window.EK||''));
      h=r.bulgu.map(b=>'<div class="uyari yuksek">Satir '+b.line+': '+e(b.src)+' → '+e(b.ad)+'</div>').join('')
        ||'<div class="uyari dusuk">Akis bulunamadi (guvenli demek degil)</div>';
      if(r.guven.length)h+='<div class="uyari orta">'+e(r.guven.join(', '))+': adina guvenildi, ici gorulmedi</div>';
      if(r.kesildi)h+='<div class="uyari orta">Kod cok buyuk, analiz yarim</div>';
    }catch(x){h='<div class="uyari orta">Ayristirma hatasi: '+e(x.message)+'</div>'}
    D.innerHTML='<div class="kart">'+h+'<div class="v">Sinirlar: prototype, this, call/apply, eval icindeki kod tam izlenmez. Yanlis alarm verebilir.</div></div>';
  };
  document.getElementById('analiz').onclick=window.analizEt;
  const dz=document.getElementById('ekdosya'), t=document.getElementById('temizle'), eski=t.onclick;
  dz.onchange=async()=>{
    const m=await Promise.all([...dz.files].map(f=>f.text()));
    window.EK=m.map(x=>'\n;\n'+x.replace(/^#!.*/,'')).join('');
    window.analizEt();
  };
  t.onclick=()=>{window.EK='';dz.value='';eski()};
}
