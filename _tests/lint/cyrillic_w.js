const acorn=require(require('path').join(__dirname,'../../../../../../node_modules/acorn'));const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'../../index.js'),'utf8');
const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'module',locations:true});
const hits=[];
(function w(n){ if(!n||typeof n.type!=='string')return; if(n.type==='Literal'&&n.regex){ const p=n.regex.pattern;
  // \b adjacent to a Cyrillic letter, or \b next to a group whose alternatives start/end with Cyrillic
  const bad=[]; const re=/\\[wW]/g; let m;
  while((m=re.exec(p))){ const before=p.slice(Math.max(0,m.index-40),m.index), after=p.slice(m.index+2,m.index+42);
    const prevCh=before.replace(/[)\]?*+]+$/,'').slice(-1), nextCh=after.replace(/^\(\?:|^\(/,'').slice(0,1);
    if(/[а-яёА-ЯЁ]/.test(prevCh)||/[а-яёА-ЯЁ]/.test(nextCh)) bad.push(m.index); }
  if(bad.length) hits.push({line:n.loc.start.line, n:bad.length, pat:p.length>160?p.slice(Math.max(0,bad[0]-60),bad[0]+60):p});
 } for(const k in n){ if(k==='loc')continue; const v=n[k]; if(Array.isArray(v)) v.forEach(w); else if(v&&typeof v.type==='string') w(v);} })(ast);
// also new RegExp('...') strings
for(const h of hits) console.log(h.line, 'x'+h.n, h.pat);
console.log('TOTAL regex with Cyrillic \\w:', hits.length, 'occurrences:', hits.reduce((a,h)=>a+h.n,0));
const strHits=[...src.matchAll(/new RegExp\(([^;]{0,200})/g)].filter(m=>/\\\\b/.test(m[1])&&/[а-яё]/i.test(m[1])); console.log('new RegExp with \\b + cyr:', strHits.length);
