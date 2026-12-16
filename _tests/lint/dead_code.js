const acorn=require(require('path').join(__dirname,'../../../../../../node_modules/acorn'));const fs=require('fs');
const P=require('path').join(__dirname,'../../index.js');
const src=fs.readFileSync(P,'utf8');
const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'module',locations:true});
// top-level declarations
const decl=new Map();
for(const n of ast.body){
  if(n.type==='FunctionDeclaration') decl.set(n.id.name,{line:n.loc.start.line,kind:'fn',size:n.loc.end.line-n.loc.start.line+1,node:n});
  if(n.type==='VariableDeclaration') for(const d of n.declarations) if(d.id.type==='Identifier') decl.set(d.id.name,{line:n.loc.start.line,kind:n.kind,size:n.loc.end.line-n.loc.start.line+1,node:d});
}
// count identifier references excluding the declaring id itself
const refs=new Map();
(function w(n,parent,key){ if(!n||typeof n.type!=='string')return;
  if(n.type==='Identifier'){ const isDeclId=(parent&&((parent.type==='FunctionDeclaration'&&key==='id')||(parent.type==='VariableDeclarator'&&key==='id'))); const isProp=parent&&((parent.type==='MemberExpression'&&key==='property'&&!parent.computed)||(parent.type==='Property'&&key==='key'&&!parent.computed&&!parent.shorthand));
    if(!isDeclId&&!isProp) refs.set(n.name,(refs.get(n.name)||0)+1); return; }
  for(const k in n){ if(k==='loc')continue; const v=n[k]; if(Array.isArray(v)) v.forEach(x=>w(x,n,k)); else if(v&&typeof v.type==='string') w(v,n,k);} })(ast,null,null);
// names referenced only from inside their own body (recursion) count as unused too
const unused=[...decl].filter(([k,v])=>!(refs.get(k)>0) && !new RegExp(`['"\`]${k}['"\`]`).test(src));
let lines=0; console.log('UNUSED top-level ('+unused.length+'):'); for(const [k,v] of unused){ lines+=v.size; console.log(`  ${v.kind} ${k} @${v.line} (${v.size} lines)`); }
console.log('total lines', lines);
// leftovers
const L=src.split('\n'); const marks=L.map((l,i)=>[i+1,l]).filter(([i,l])=>/\bTEMP\b|TODO|FIXME|\bdebugger\b|console\.log\(/.test(l)); console.log('MARKERS', marks.length); marks.slice(0,25).forEach(([i,l])=>console.log('  ',i,l.trim().slice(0,140)));
// big commented-out code blocks (>=4 consecutive lines starting with // and containing ; or ( )
let run=[],blocks=[]; L.forEach((l,i)=>{ if(/^\s*\/\/.*[;{}()=]/.test(l) && !/^\s*\/\/\s*[А-Яа-яЁё]/.test(l)) run.push(i+1); else { if(run.length>=4) blocks.push(run[0]+'-'+run[run.length-1]); run=[]; } }); console.log('commented-out code blocks', blocks.length, blocks.slice(0,15).join(' '));
