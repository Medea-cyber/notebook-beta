const acorn=require(require('path').join(__dirname,'../../../../../../node_modules/acorn'));
const fs=require('fs');
const src=fs.readFileSync(process.argv[2]||require('path').join(__dirname,'../../index.js'),'utf8');
const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'module',locations:true});
// pass 1: build scopes with hoisting
class Scope{constructor(p,fn){this.p=p;this.fn=fn;this.names=new Set();}has(n){for(let s=this;s;s=s.p) if(s.names.has(n)) return true; return false;}fnScope(){let s=this;while(!s.fn)s=s.p;return s;}}
const pat=(p,out)=>{ if(!p) return; switch(p.type){case 'Identifier':out.push(p.name);break;case 'ObjectPattern':p.properties.forEach(q=>pat(q.type==='RestElement'?q.argument:q.value,out));break;case 'ArrayPattern':p.elements.forEach(e=>pat(e,out));break;case 'RestElement':pat(p.argument,out);break;case 'AssignmentPattern':pat(p.left,out);break;}};
const scopeOf=new Map();
function declareIn(node, scope){ // hoist declarations of a block/function body
  const visit=(n,inner)=>{ if(!n||typeof n.type!=='string') return;
    if(n.type==='FunctionDeclaration'){ if(!inner) scope.names.add(n.id.name); else if(n.id) scope.fnScope().names.add(n.id.name); return; }
    if(n.type==='VariableDeclaration'){ const t=n.kind==='var'?scope.fnScope():scope; if(!inner||n.kind==='var'){ for(const d of n.declarations){const o=[];pat(d.id,o);o.forEach(x=>(n.kind==='var'?scope.fnScope():t).names.add(x));} } }
    if(n.type==='ClassDeclaration'&&!inner) scope.names.add(n.id.name);
    if(n.type==='ImportDeclaration') n.specifiers.forEach(s=>scope.names.add(s.local.name));
    if(/Function/.test(n.type)) return;
    for(const k of Object.keys(n)){ if(k==='loc')continue; const v=n[k]; const isInnerBlock = (n!==node) && (n.type==='BlockStatement'||n.type==='ForStatement'||n.type==='ForInStatement'||n.type==='ForOfStatement'||n.type==='SwitchStatement'||n.type==='CatchClause');
      if(Array.isArray(v)) v.forEach(x=>visit(x, inner||isInnerBlock)); else if(v&&typeof v.type==='string') visit(v, inner||isInnerBlock); }
  };
  visit(node,false);
}
const problems=[];
const globals=new Set(Object.getOwnPropertyNames(globalThis).concat('window document navigator location fetch console $ jQuery toastr SillyTavern localStorage sessionStorage Image FileReader Blob File URL HTMLElement MutationObserver ResizeObserver IntersectionObserver requestAnimationFrame cancelAnimationFrame getComputedStyle alert confirm prompt performance CustomEvent Event DOMParser XMLSerializer FormData Headers Response Request AbortController TextEncoder TextDecoder btoa atob structuredClone crypto setTimeout clearTimeout setInterval clearInterval queueMicrotask indexedDB Notification Audio OffscreenCanvas createImageBitmap ImageData Worker WebSocket history screen innerWidth innerHeight open close arguments undefined matchMedia RTCPeerConnection Node Element DataTransfer ClipboardItem getSelection devicePixelRatio KeyboardEvent MouseEvent'.split(' ')));
function walk(n,scope,parent,key){
  if(!n||typeof n.type!=='string') return;
  let s=scope;
  if(n.type==='Program'){ s=new Scope(null,true); declareIn(n,s); }
  else if(/Function/.test(n.type)){ s=new Scope(scope,true); if(n.type==='FunctionExpression'&&n.id) s.names.add(n.id.name); n.params.forEach(p=>{const o=[];pat(p,o);o.forEach(x=>s.names.add(x));}); if(n.body.type==='BlockStatement') declareIn(n.body,s);
    n.params.forEach(p=>walkPat(p,s)); walk(n.body, s, n, 'body'); return; }
  else if(n.type==='BlockStatement'||n.type==='SwitchStatement'){ s=new Scope(scope,false); declareIn(n,s); }
  else if(/^For/.test(n.type)){ s=new Scope(scope,false); const init=n.init||n.left; if(init&&init.type==='VariableDeclaration') init.declarations.forEach(d=>{const o=[];pat(d.id,o);o.forEach(x=>s.names.add(x));}); }
  else if(n.type==='CatchClause'){ s=new Scope(scope,false); const o=[];pat(n.param,o);o.forEach(x=>s.names.add(x)); }
  else if(n.type==='ClassExpression'||n.type==='ClassDeclaration'){ }
  if(n.type==='Identifier'){
    const isProp = parent && ((parent.type==='MemberExpression'&&key==='property'&&!parent.computed) || (parent.type==='Property'&&key==='key'&&!parent.computed) || (parent.type==='MethodDefinition'&&key==='key') || (parent.type==='PropertyDefinition'&&key==='key') || parent.type==='LabeledStatement'||parent.type==='BreakStatement'||parent.type==='ContinueStatement'||(parent.type==='VariableDeclarator'&&key==='id'));
    if(!isProp && !scope.has(n.name) && !globals.has(n.name)) problems.push(`${n.name} @${n.loc.start.line}`);
    return;
  }
  for(const k of Object.keys(n)){ if(k==='loc')continue; const v=n[k]; if(Array.isArray(v)) v.forEach(x=>walk(x,s,n,k)); else if(v&&typeof v.type==='string') walk(v,s,n,k); }
}
function walkPat(p,s){ if(p&&p.type==='AssignmentPattern') walk(p.right,s,p,'right'); }
walk(ast,null,null,null);
console.log(problems.length?problems.join('\n'):'NO SCOPE PROBLEMS');
