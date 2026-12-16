const acorn=require(require('path').join(__dirname,'../../../../../../node_modules/acorn'));const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'../../index.js'),'utf8');
const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'module',locations:true});
const fn=new Map(); for(const n of ast.body){ if(n.type==='FunctionDeclaration'){ (fn.get(n.id.name)||fn.set(n.id.name,[]).get(n.id.name)).push(n.loc.start.line); } }
console.log('dup top-level functions:', [...fn].filter(([k,v])=>v.length>1).map(([k,v])=>k+'@'+v.join('/')).join(' ')||'none');
const dk=[]; (function w(n){ if(!n||typeof n.type!=='string')return; if(n.type==='ObjectExpression'){ const seen=new Map(); for(const p of n.properties){ if(p.type!=='Property'||p.computed) continue; const k=p.key.name??p.key.value; if(seen.has(k)) dk.push(`${k} @${seen.get(k)} & ${p.loc.start.line}`); else seen.set(k,p.loc.start.line);} } for(const k in n){ if(k==='loc')continue; const v=n[k]; if(Array.isArray(v)) v.forEach(w); else if(v&&typeof v.type==='string') w(v);} })(ast);
console.log('duplicate object keys:', dk.length); dk.slice(0,30).forEach(x=>console.log('  ',x));
