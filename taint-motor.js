function taintTara(kod){
  const A=typeof acorn!=='undefined'?acorn:require('./acorn.js');
  const o={ecmaVersion:'latest',locations:true};
  let ast;
  try{ast=A.parse(kod,o)}catch(e){ast=A.parse(kod,{...o,sourceType:'module'})}
  // if(false), 0?a:b gibi olu dallari at
  (function buda(n){
    if(Array.isArray(n))return n.forEach(buda);
    if(!n||typeof n.type!=='string')return;
    while((n.type==='IfStatement'||n.type==='ConditionalExpression')&&n.test.type==='Literal'){
      const d=n.test.value||n.test.regex?n.consequent:n.alternate;
      delete n.test;delete n.consequent;delete n.alternate;Object.assign(n,d||{type:'EmptyStatement'});
    }
    for(const k in n)if(k!=='loc')buda(n[k]);
  })(ast);
  const sabitler=new Map(), betik=new Set();
  (function tara(n){
    if(Array.isArray(n))return n.forEach(tara);
    if(!n||typeof n.type!=='string')return;
    if(n.type==='VariableDeclaration')n.declarations.forEach(d=>{
      const i=d.init;if(!i||!d.id.name)return;
      const birles=x=>x.type==='Literal'?String(x.value):x.type==='BinaryExpression'&&x.operator==='+'&&birles(x.left)!==null&&birles(x.right)!==null?birles(x.left)+birles(x.right):null;
      if(n.kind==='const'&&birles(i)!==null)sabitler.set(d.id.name,birles(i));
      if(i.type==='CallExpression'&&i.callee.property&&i.callee.property.name==='createElement'&&i.arguments[0]&&i.arguments[0].value==='script')betik.add(d.id.name);
    });
    for(const k in n)if(k!=='loc')tara(n[k]);
  })(ast);
  const guven=new Set(), bulgu=new Map(), yigin=new Set(), cagrilan=new Set(); let adim=0;
  const V=(...a)=>({t:new Set(a.flatMap(x=>x?[...x.t]:[])),f:new Set(a.flatMap(x=>x?[...x.f]:[]))});
  const S=ad=>({t:new Set([ad]),f:new Set()});
  const kat=(h,v)=>{v.t.forEach(x=>h.t.add(x));v.f.forEach(x=>h.f.add(x))};
  const bul=(s,ad)=>{for(;s;s=s.p)if(s.m.has(ad))return s.m.get(ad)};
  const kanon=(s,ad)=>{let cur=ad,g=0;while(g++<8){let f=null;for(let t=s;t;t=t.p)if(t.al&&t.al.has(cur)){f=t.al.get(cur);break}if(!f)break;cur=f}return cur};
  const iz=(v,ad)=>({t:new Set([...v.t].map(x=>{const z=x.split(' → ');return z.includes(ad)||z.length>8?x:x+' → '+ad}).slice(0,20)),f:v.f});
  const koy=(s,ad,v)=>{if(!s.m.has(ad))s.m.set(ad,V());kat(s.m.get(ad),iz(v,ad))};
  const yaz=(n,s,v)=>{
    if(!n)return;
    if(n.type==='Identifier'){const h=bul(s,n.name);h?kat(h,iz(v,n.name)):koy(s,n.name,v)}
    else if(n.type==='MemberExpression')yaz(n.object,s,v);
    else if(n.type==='ThisExpression')koy(kok,'this',v);
    else if(n.type==='AssignmentPattern')yaz(n.left,s,V(v,gez(n.right,s)));
    else if(n.type==='RestElement')yaz(n.argument,s,v);
    else if(n.type==='ArrayPattern')n.elements.forEach(e=>yaz(e,s,v));
    else if(n.type==='ObjectPattern')n.properties.forEach(p=>yaz(p.value||p.argument,s,v));
  };
  const sabit=n=>n.type==='Literal'?String(n.value):n.type==='BinaryExpression'&&n.operator==='+'?sabit(n.left)+sabit(n.right):'?';
  const yol=n=>n.type==='Identifier'?n.name:n.type==='MemberExpression'?yol(n.object)+'.'+(n.computed?(n.property.type==='Identifier'&&sabitler.has(n.property.name)?sabitler.get(n.property.name):sabit(n.property)):n.property.name):n.type==='ChainExpression'?yol(n.expression):'?';
  const sink=(n,ad,v)=>{if(v){const html=/^(innerHTML|outerHTML|srcdoc|insertAdjacentHTML|document[.]write(ln)?|jQuery.*)$/.test(ad);v={t:new Set([...v.t].filter(x=>!(html&&x.startsWith('✓'))).map(x=>x.replace(/^✓/,''))),f:v.f}}if(v&&v.t.size)bulgu.set(n.loc.start.line+ad,{line:n.loc.start.line,ad,src:[...v.t].filter(x=>!(/^location( →|$)/.test(x)&&[...v.t].some(y=>y.startsWith('location.')))).join(' | ')})};
  const kapanan=new Set(), kacak=new Set(), sayi=new Map(), takma=new Map(), kok={m:new Map(),p:null,al:new Map()}, tumKapsam=[kok];
  (function dolas(n,ust,anahtar,ic){
    if(Array.isArray(n))return n.forEach(x=>dolas(x,ust,anahtar,ic));
    if(!n||typeof n.type!=='string')return;
    if(n.type==='VariableDeclarator'&&n.id.type==='Identifier'){
      sayi.set(n.id.name,(sayi.get(n.id.name)||0)+1);
      if(n.init&&n.init.type==='Identifier'&&/^(eval|Function)$/.test(n.init.name))takma.set(n.id.name,n.init.name);
    }
    if(/Function/.test(n.type))n.params.forEach(q=>{if(q.type==='Identifier')sayi.set(q.name,(sayi.get(q.name)||0)+1)});
    if(n.type==='Identifier'){
      if(ic)kapanan.add(n.name);
      const alan=ust&&ust.type==='MemberExpression'&&anahtar==='object'&&!ust.computed;
      if(!alan&&!(ust&&ust.type==='VariableDeclarator'&&anahtar==='id'))kacak.add(n.name);
    }
    if(n.type==='AssignmentExpression'&&n.operator==='='&&n.left.type==='Identifier'&&n.right.type==='Identifier'&&/^(eval|Function)$/.test(n.right.name))takma.set(n.left.name,n.right.name);
    for(const k in n)if(k!=='loc')dolas(n[k],n,k,ic||/Function/.test(n.type));
  })(ast);
  function cagir(fn,args,alici){
    const n=fn.n;
    if(yigin.has(n)||yigin.size>8)return V(...args);
    yigin.add(n);cagrilan.add(n);
    const s={m:new Map(),p:fn.s,r:V(),al:new Map()};tumKapsam.push(s);if(alici&&alici.t.size)koy(s,'this',{t:alici.t,f:new Set()});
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
    case 'YieldExpression':{const v=gez(n.argument,s);for(let x=s;x;x=x.p)if(x.r){kat(x.r,v);break}return v}
    case 'UnaryExpression':{gez(n.argument,s);return V()}
    case 'BinaryExpression':if(/^([!=]==?|[<>]=?|instanceof|in)$/.test(n.operator)){gez(n.left,s);gez(n.right,s);return V()}
      return V(gez(n.left,s),gez(n.right,s));
    case 'ConditionalExpression':gez(n.test,s);return V(gez(n.consequent,s),gez(n.alternate,s));
    case 'Identifier':{const h=bul(s,n.name);return h?V(h):n.name==='location'?S('location'):V()}
    case 'Program':case 'BlockStatement':case 'StaticBlock':{
      const b=n.type==='Program'?s:{m:new Map(),p:s,r:s.r,al:new Map()};if(n.type!=='Program')tumKapsam.push(b);
      n.body.forEach(x=>{const d=x.declaration||x;if(d.type==='FunctionDeclaration'&&d.id)koy(b,d.id.name,{t:new Set(),f:new Set([fnYap(d,b)])});if(d.type==='ClassDeclaration'&&d.id)koy(b,d.id.name,classDeger(d,b))});
      n.body.forEach(x=>{
        const e=x.type==='ExpressionStatement'&&x.expression;
        if(e&&e.type==='AssignmentExpression'&&e.operator==='='&&e.left.type==='Identifier'&&b.m.has(e.left.name)&&!kapanan.has(e.left.name)){
          const v=gez(e.right,b);b.m.set(e.left.name,iz(v,e.left.name));
        } else gez(x,b)});return V()}
    case 'FunctionDeclaration':case 'ClassDeclaration':return V();
    case 'ThisExpression':return V(bul(s,'this')||kok.m.get('this'));
    case 'FunctionExpression':case 'ArrowFunctionExpression':return {t:new Set(),f:new Set([fnYap(n,s)])};
    case 'VariableDeclaration':n.declarations.forEach(d=>{
      const v=gez(d.init,s);
      if(d.id.type==='Identifier'){
        koy(s,d.id.name,v);
        if(d.init){let i=d.init;if(i.type==='CallExpression'&&i.callee.type==='MemberExpression'&&i.callee.property.name==='bind')i=i.callee.object;
          const z=yol(i).replace(/^(window|self)\./,'');if(i.type==='MemberExpression'&&/^(eval|Function|document\.write(ln)?)$/.test(z))takma.set(d.id.name,z)}
        if(s.al&&d.init&&d.init.type==='Identifier')s.al.set(d.id.name,d.init.name);
        const o=d.init, ad=d.id.name;
        if(o&&o.type==='ObjectExpression'&&sayi.get(ad)===1&&!kacak.has(ad)&&!JSON.stringify(o).includes('ThisExpression')&&o.properties.every(p=>p.type==='Property'&&!p.computed&&p.kind==='init'))
          o.properties.forEach(p=>koy(s,ad+'.'+(p.key.name||p.key.value),gez(p.value,s)));
      } else yaz(d.id,s,v)});return V();
    case 'ReturnStatement':{const v=gez(n.argument,s);if(s.r)kat(s.r,v);return V()}
    case 'ForOfStatement':case 'ForInStatement':{
      const v=gez(n.right,s);
      const l=n.left.type==='VariableDeclaration'?n.left.declarations[0].id:n.left;
      yaz(l,s,v);gez(n.body,s);gez(n.body,s);return V()}
    case 'ForStatement':case 'WhileStatement':case 'DoWhileStatement':
      for(let i=0;i<2;i++)[n.init,n.test,n.body,n.update].forEach(x=>gez(x,s));return V();
    case 'MemberExpression':{
      const y=yol(n).replace(/^(window|self)\.(?=location|document)/,'');
      const k=/^(location(\.(hash|search|href|pathname))?|(document\.)?location\.(hash|search|href|pathname)|document\.(URL|cookie|referrer|documentURI|baseURI)|history\.state|window\.name|(e|ev|event|evt|msg|message)\.data)$/;
      if(!n.computed&&n.object.type==='Identifier'){const nm=n.object.name,pr=n.property.name;let h=bul(s,nm+'.'+pr);if(!h){const kn=kanon(s,nm);if(kn!==nm)h=bul(s,kn+'.'+pr)}if(h)return V(h)}
      const v=V(gez(n.object,s),n.computed?gez(n.property,s):null);
      if(!n.computed&&/^response(Text|XML)$/.test(n.property.name))return V(v,S('XHR.'+n.property.name));
      if(!n.computed&&n.property.name==='length')return V();
      return k.test(y)?V(v,S(y)):v}
    case 'AssignmentExpression':{
      const v=gez(n.right,s), l=n.left;
      if(l.type==='Identifier'&&n.right.type==='Identifier'&&/^(eval|Function)$/.test(n.right.name))takma.set(l.name,n.right.name);
      if(l.type==='MemberExpression'&&l.property.name==='onmessage')v.f.forEach(f=>cagir(f,[S('message')]));
      if(l.type==='MemberExpression'){
        const y=yol(l), son=y.split('.').pop();
        if(/^(innerHTML|outerHTML|srcdoc)$/.test(son))sink(n,son,v);
        if(/(^|\.)location(\.href)?$/.test(y))sink(n,'yonlendirme',v);
        // sabit yaziyla baslayan adres semayi degistiremez
        if(son==='href'&&!/location/.test(y)){let x=n.right;while(x.type==='BinaryExpression')x=x.left;if(x.type!=='Literal'&&x.type!=='TemplateLiteral')sink(n,'href',v)}
        if(son==='src'&&l.object.type==='Identifier'&&betik.has(l.object.name))sink(n,'script.src',v);
      } else if(l.name==='location')sink(n,'yonlendirme',v);
      if(l.type==='MemberExpression'&&!l.computed&&l.object.type==='Identifier'){const nm=l.object.name,pr=l.property.name,kn=kanon(s,nm);let h=bul(s,nm+'.'+pr);if(!h&&kn!==nm)h=bul(s,kn+'.'+pr);if(h){kat(h,v);return v}if(kn!==nm){koy(s,kn+'.'+pr,v);koy(s,nm,v);koy(s,kn,v);return v}}
      yaz(l,s,v);return v}
    case 'CallExpression':case 'NewExpression':{
      let y=yol(n.callee).replace(/^(window|self)\./,'');
      if(n.callee.type==='SequenceExpression'&&n.callee.expressions.length)y=yol(n.callee.expressions[n.callee.expressions.length-1]).replace(/^(window|self)\./,'');
      if(takma.has(y))y=takma.get(y);
      const c=gez(n.callee,s), a=n.arguments.map(x=>gez(x,s));
      if(/^(document\.write(ln)?|eval|Function)$/.test(y))sink(n,y,V(...a));
      if(/^(document[.]write(ln)?|eval|Function)[.]call$/.test(y))sink(n,y.slice(0,-5),V(...a.slice(1)));
      if(/^(setTimeout|setInterval|location\.(assign|replace))$/.test(y))sink(n,y,a[0]);
      if(/(^|\.)insertAdjacentHTML$/.test(y))sink(n,'insertAdjacentHTML',a[1]);
      if(/\.setAttribute$/.test(y)&&n.arguments[0]&&n.arguments[0].type==='Literal'&&/^(srcdoc|href|src)$/i.test(String(n.arguments[0].value)))sink(n,'setAttribute('+String(n.arguments[0].value)+')',a[1]);
      if(/^(encodeURIComponent|parseInt|parseFloat|Number|Boolean|Math[.][a-z]+)$/.test(y))return V();
      if(/[.]replace(All)?$/.test(y)){
        const x=n.arguments[0], z=n.arguments[1];
        const kacis=x&&(x.regex?x.regex.flags.includes('g')&&/^(<|\[[^\]^]*<[^\]]*\])$/.test(x.regex.pattern):/All$/.test(y)&&x.value==='<');
        if(kacis&&!(z&&String(z.value).includes('<')))return {t:new Set([...c.t].map(v=>v.startsWith('✓')?v:'✓'+v)),f:new Set()};
      }
      if(!c.f.size&&/^(DOMPurify[.]sanitize|sanitizeHtml|filterXSS|xss|he[.](encode|escape)|_[.]escape|validator[.]escape|escapeHtml)$/.test(y))return y.startsWith('DOMPurify')||guven.add(y),{t:new Set([...V(a[0]).t].map(x=>x.startsWith('✓')?x:'✓'+x)),f:new Set()};
      if(/^(localStorage|sessionStorage)\.getItem$/.test(y))return S(y);
      if(y==='Object.assign'&&n.arguments.length>1)yaz(n.arguments[0],s,V(...a.slice(1)));
      if(y==='open')sink(n,'open',a[0]);
      if(/^(setImmediate|execScript|navigation\.navigate|(\$|jQuery)\.(parseHTML|globalEval))$/.test(y)||/\.createContextualFragment$/.test(y))sink(n,y,a[0]);
      if(/^(eval|Function)\.apply$/.test(y))sink(n,y.slice(0,-6),V(...a.slice(1)));
      if(y==='Reflect.apply'&&n.arguments[0]&&/^(eval|Function)$/.test(n.arguments[0].name))sink(n,n.arguments[0].name,V(...a.slice(2)));
      if(/\.setAttribute$/.test(y)&&n.arguments[0]&&/^on/i.test(n.arguments[0].value))sink(n,'setAttribute(on...)',a[1]);
      if(/^(\$|jQuery)$/.test(y)&&a[0])sink(n,'jQuery secici',a[0]);
      {const c2=n.callee;let k=c2.object;while(k&&k.type==='CallExpression'&&k.callee.type==='MemberExpression')k=k.callee.object;
       if(c2.type==='MemberExpression'&&k&&k.type==='CallExpression'&&/^(\$|jQuery)$/.test(k.callee.name)){
         const m=c2.property.name;
         if(/^(html|append|prepend|after|before|wrap|replaceWith)$/.test(m))sink(n,'jQuery.'+m,V(...a));
         if(m==='attr'&&n.arguments[0]&&/^(href|src|srcdoc)$/.test(n.arguments[0].value))sink(n,'jQuery.attr('+n.arguments[0].value+')',a[1]);
       }}
      if(/\.(indexOf|lastIndexOf|includes|startsWith|endsWith|test|charCodeAt|localeCompare)$/.test(y))return V();
      if(y==='fetch')return S('fetch');
      if(/(^|\.)addEventListener$/.test(y)&&n.arguments[0]&&n.arguments[0].value==='message'&&a[1])a[1].f.forEach(f=>cagir(f,[S('message')]));
      if(c.f.size){const alici=n.callee.type==='MemberExpression'?V(gez(n.callee.object,s)):(n.type==='NewExpression'?V(c):null);return V(...[...c.f].map(f=>cagir(f,a,alici)));}
      const veri=V(c,...a);
      const geri=a.flatMap(x=>[...x.f]).map(f=>cagir(f,f.n.params.map(()=>({t:veri.t,f:new Set()}))));
      if(n.callee.type==='MemberExpression')yaz(n.callee.object,s,{t:V(...a).t,f:new Set()});
      const tum=V(veri,...geri);
      return n.callee.type==='MemberExpression'?{t:tum.t,f:V(...geri).f}:tum}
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
  function classDeger(d,s){const q=[];(d.body&&d.body.body||[]).forEach(m=>{if(m.type==='PropertyDefinition'&&m.value)q.push(gez(m.value,s));else if(m.type==='MethodDefinition'&&m.value&&/Function/.test(m.value.type))q.push({t:new Set(),f:new Set([fnYap(m.value,s)])})});return V(...q)}
  gez(ast,kok);guven.clear();gez(ast,kok);
  const bos=[...fonk.values()].filter(f=>!cagrilan.has(f.n));
  const aliciBul=f=>{for(const sc of tumKapsam)for(const h of sc.m.values())if(h&&h.f&&h.f.has(f))return V(h);return null};
  bos.forEach(f=>cagir(f,[],aliciBul(f)));bos.forEach(f=>cagir(f,[],aliciBul(f)));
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
      h=(()=>{
        const kart=(b,i)=>'<div class="kart"><div class="bas">'+b+'</div>'+i+'</div>';
        const cip=(t,c)=>'<span class="cip '+c+'">'+e(t)+'</span>';
        const yollar=b=>b.src.split(' | ').map(y=>y.split(' → '));
        const kay=[...new Set(r.bulgu.flatMap(b=>yollar(b).map(y=>y[0])))];
        const satir=document.getElementById('gir').value.split('\n');
        const kod=satir.map((s,i)=>'<div class="tsatir '+(r.bulgu.some(b=>b.line===i+1)?'hedef':kay.some(k=>s.includes(k))?'kaynak':'')+'"><b>'+(i+1)+'</b>'+e(s)+'</div>').join('');
        const oneri=b=>/HTML|srcdoc|jQuery[.](html|append|prepend|after|before|wrap|replaceWith)/.test(b.ad)?'textContent kullan ya da DOMPurify.sanitize ile temizle':/eval|Function|set(Timeout|Interval)/.test(b.ad)?'metni kod olarak calistirma, JSON.parse kullan':/write/.test(b.ad)?'document.write yerine textContent kullan':'adresi izinli listeyle kontrol et';
        return kart('Kod Gorunumu','<div style="overflow-x:auto">'+kod+'</div>')+
          (r.bulgu.length?
            kart('Kaynak Bulgulari',kay.map(k=>cip(k,'kaynak')).join(''))+
            kart('Sink Bulgulari',r.bulgu.map(b=>'<div>Satir '+b.line+': '+cip(b.ad,'hedef')+'</div>').join(''))+
            kart('Taint Akislari',r.bulgu.map(b=>yollar(b).map(y=>'<div class="akis">'+y.map((a,i)=>cip(a,i?'':'kaynak')).join(' → ')+' → '+cip(b.ad,'hedef')+' (satir '+b.line+')</div>').join('')+'<div>Oneri: '+oneri(b)+'</div>').join(''))
          :kart('Sonuc','Akis bulunamadi (guvenli demek degil)'));
      })();
      if(r.guven.length)h+='<div class="uyari orta">'+e(r.guven.join(', '))+': adina guvenildi, ici gorulmedi</div>';
      if(r.kesildi)h+='<div class="uyari orta">Kod cok buyuk, analiz yarim</div>';
    }catch(x){h='<div class="uyari orta">Ayristirma hatasi: '+e(x.message)+'</div>'}
    D.innerHTML=h+'<div class="kart"><div class="bas">Sinirlar</div><div class="v"> prototype, this, call/apply, eval icindeki kod tam izlenmez. Yanlis alarm verebilir.</div></div>';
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
