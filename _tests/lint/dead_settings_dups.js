const acorn=require(require('path').join(__dirname,'../../../../../../node_modules/acorn'));const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'../../index.js'),'utf8');
const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'module',locations:true});
// 1) settings defaults never read elsewhere
const defNode=ast.body.find(n=>n.type==='VariableDeclaration'&&n.declarations[0].id.name==='defaults').declarations[0].init;
const keys=defNode.properties.filter(p=>p.key).map(p=>[p.key.name??p.key.value,p.loc.start.line]);
const bodyWithout=src.slice(0,defNode.start)+src.slice(defNode.end);
const deadKeys=keys.filter(([k])=>!new RegExp(`\\.${k}\\b|\\[['"\`]${k}['"\`]\\]|['"\`]${k}['"\`]`).test(bodyWithout));
console.log('defaults keys:',keys.length,'never used:',deadKeys.length); deadKeys.forEach(([k,l])=>console.log('  ',k,'@'+l));
// 2) nested unused functions/consts (declared inside functions, never referenced in that function)
const found=[];
(function w(n){ if(!n||typeof n.type!=='string')return;
  if(/Function/.test(n.type)&&n.body&&n.body.type==='BlockStatement'){
    const body=src.slice(n.body.start,n.body.end);
    for(const st of n.body.body){ let name=null,line=st.loc.start.line;
      if(st.type==='FunctionDeclaration') name=st.id.name;
      if(st.type==='VariableDeclaration'&&st.declarations.length===1&&st.declarations[0].id.type==='Identifier'&&st.declarations[0].init&&/Function/.test(st.declarations[0].init.type)) name=st.declarations[0].id.name;
      if(name){ const cnt=(body.match(new RegExp(`(?<![\\w$.])${name.replace('$','\\$')}(?![\\w$])`,'g'))||[]).length; if(cnt<=1) found.push(`${name} @${line} (${st.loc.end.line-line+1} lines)`);} } }
  for(const k in n){ if(k==='loc')continue; const v=n[k]; if(Array.isArray(v)) v.forEach(w); else if(v&&typeof v.type==='string') w(v);} })(ast);
console.log('nested unused helpers:',found.length); found.forEach(x=>console.log('  ',x));
// 3) duplicate blocks: 10 consecutive non-trivial normalized lines repeated
const L=src.split('\n').map(l=>l.trim()); const W=10, map=new Map();
for(let i=0;i+W<=L.length;i++){ const win=L.slice(i,i+W); if(win.filter(l=>l.length>15).length<8) continue; const key=win.join('\n'); if(!map.has(key)) map.set(key,[]); map.get(key).push(i+1); }
const dups=[...map].filter(([k,v])=>v.length>1); // merge overlapping
const seen=new Set(); const groups=[]; for(const [k,v] of dups){ const tag=v.join(','); if([...seen].some(s=>{const a=s.split(',').map(Number),b=v; return a.length===b.length&&a.every((x,i)=>Math.abs(x-b[i])<W);})) continue; seen.add(tag); groups.push(v); }
console.log('duplicate 10-line blocks (groups):',groups.length); groups.slice(0,20).forEach(g=>console.log('  lines',g.join(' & '), '|', L[g[0]-1].slice(0,90)));
