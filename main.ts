import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const[C,p,o,x,y,m,h]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const Q=v=>v&&v.e!==undefined,J=v=>isFinite(v)?v:m;
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:Q(v)?v:typeof v=='boolean'?v?1:0:(q=R.exec(v))?+q[1]/(q[2]?100:1):p;
const T=v=>typeof v=='string'?v:v==null?'':Q(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:Q(v)?v:v==null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??p;
const k=v=>typeof v=='number'?0:typeof v<'o'?2:1;
const z0=(v,w)=>v===null?typeof w=='number'?0:typeof w=='string'?'':false:v;
function G(a,b){a=z0(a,b);b=z0(b,a);const x=k(a),y=k(b);if(x!==y)return x-y;if(x&1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
function L(v,l,t){let f=-1,i=-1;for(const x of l){i++;if(x==null||v==null||Q(x)||Q(v)||k(x)!==k(v))continue;const o=G(x,v);if(t===0){if(o===0)return i}else if(t>0?o<=0:o>=0)f=i;else break}return f}
const j=a=>{const q=N(g(a));return Q(q)?q:Math.trunc(q)};
const e=(a,l,h,f)=>a.length<l||a.length>h?p:f(a);
const TR=/\d+\.?\d*|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?|[A-Za-z_][\w.]*|<>|<=|>=|[-+*/^&=<>%(),]/g;
const P=s=>{const t=s.match(TR);let i=0;
const is=v=>t[i]===v;
const ex=v=>{if(!is(v))throw 0;i++};
const bi=(n,o)=>()=>{let a=n();while(o.includes(t[i])){const q=t[i++];a=[0,q,a,n()]}return a};
const pr=()=>{const x=t[i++];if(x===undefined)throw 0;
if(/^\d/.test(x))return[1,+x];
if(x[0]==='"')return[1,x.slice(1,-1).replaceAll('""','"')];
if(/[1-9]/.test(x)){const q=x.replaceAll('$','').split(':'),A=z=>[z.charCodeAt()-64,+z.slice(1)],a=A(q[0]),b=A(q[1]||q[0]);return a[0]===b[0]&&a[1]===b[1]?[2,a[0],a[1]]:[3,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(/^[A-Za-z_]/.test(x)){const w=x.toUpperCase();if(is('(')){i++;const a=[];while(!is(')')){a.push(cm());if(!is(','))break;i++}ex(')');return[5,w,a]}return w==='TRUE'||w==='FALSE'?[1,w==='TRUE']:[4,w]}
if(x==='('){const e=cm();return ex(')'),e}
return[1,p]};
const un=()=>{if(is('-')||is('+')){const o=t[i++];return[6,o,un()]}let a=pr();while(is('%')){i++;a=[7,0,a]}return a};
const cm=bi(bi(bi(bi(bi(un,'^'),'*/'),'+-'),'&'),'=<><><=>=');
const z=cm();if(t[i]!=null)throw 0;return z}
let AT={},q;
function V(c,r){const x=AT[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.i)return h;return x.u??(x.u=g(x.a)??0)}
const U=n=>n[0]===3?n.slice(1):n[0]===2?[n[1],n[2],n[1],n[2]]:null;
const H=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o}
const M=a=>{const o=[];for(const n of a){const q=U(n);if(q)for(const v of H(q)){if(Q(v))return v;v===+v&&o.push(v)}else{const v=N(g(n));if(Q(v))return v;o.push(v)}}return o}
const Z=(a,l)=>e(a,1,2,()=>{const t=T(g(a[0]));if(Q(t))return t;const n=a.length===2?j(a[1]):1;if(Q(n))return n;if(n<0)return p;return l?t.slice(0,n):n===0?'':t.slice(-n)});
function A(a,k){return e(a,1,1,()=>{let n=N(g(a[0]));if(Q(n))return n;n=Math.floor(n);if(n<61||n>2958465)return m;const s=new Date((n-25569)*864e5).toISOString();return+s.slice(0,10).split('-')[k]})}
const Y=(a,F)=>{const x=M(a);return Q(x)?x:F(x)};
const f={
SUM:a=>Y(a,x=>J(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>Y(a,x=>x.length?J(x.reduce((s,v)=>s+v,0)/x.length):C),
MIN:a=>Y(a,x=>x.length?Math.min(...x):0),
MAX:a=>Y(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=U(x);if(!q){const v=g(x);typeof v<'o'&&n++;typeof v=='string'&&!Q(N(v))&&n++}else for(const v of H(q))v===+v&&n++}return n},
IF:a=>e(a,2,3,()=>{const c=B(g(a[0]));return Q(c)?c:c?g(a[1]):a.length===3?g(a[2]):false}),
VLOOKUP:a=>e(a,3,4,()=>{const v=g(a[0]);if(Q(v))return v;if(v==null)return y;const q=U(a[1]);if(!q)return p;const c=j(a[2]);if(Q(c))return c;const w=a.length===4?B(g(a[3])):true;if(Q(w))return w;if(c<1)return p;if(c>q[2]-q[0]+1)return o;const k=L(v,H([q[0],q[1],q[0],q[3]]),w?1:0);return k<0?y:V(q[0]+c-1,q[1]+k)}),
INDEX:a=>e(a,2,3,()=>{const q=U(a[0]);if(!q)return p;let r=j(a[1]);if(Q(r))return r;let c=1;if(a.length===3){c=j(a[2]);if(Q(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return p;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return o;return V(q[0]+c-1,q[1]+r-1)}),
MATCH:a=>e(a,2,3,()=>{const v=g(a[0]);if(Q(v))return v;if(v==null)return y;const q=U(a[1]);if(!q)return p;let t=1;if(a.length===3){t=j(a[2]);if(Q(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return y;const k=L(v,H(q),t);return k<0?y:k+1}),
CONCAT:a=>{let s='';for(const x of a){const q=U(x);for(const v of q?H(q):[g(x)]){const t=T(v);if(Q(t))return t;s+=t}}return s},
LEFT:a=>Z(a,1),RIGHT:a=>Z(a,0),
LEN:a=>e(a,1,1,()=>{const t=T(g(a[0]));return Q(t)?t:t.length}),
DATE:a=>e(a,3,3,()=>{const w=[];for(const x of a){const v=j(x);if(Q(v))return v;w.push(v)}const[y,l,d]=w;if(y<1900||y>9999)return m;const s=Math.round(Date.UTC(y,l-1,d)/864e5+25569);return s!=s||s<61||s>2958465?m:s}),
YEAR:a=>A(a,0),MONTH:a=>A(a,1),DAY:a=>A(a,2)};
function X(o,a,b){if(o==='&'){const s=T(a);if(Q(s))return s;const t=T(b);return Q(t)?t:s+t}
if('<>='.includes(o[0])){if(Q(a))return a;if(Q(b))return b;const r=G(a,b);return r===0?o==='='||o[1]==='=':r<0?o[0]==='<':o[0]==='>'||o==='<>'}
const x=N(a),y=N(b);if(Q(x))return x;if(Q(y))return y;
if(o==='^'){if(x===0)return y===0?m:y<0?C:0;return(x**y)!==(x**y)?m:J(x**y)}
if(o==='/')return y===0?C:J(x/y);
return J(o==='+'?x+y:o==='-'?x-y:x*y)}
const g=n=>n[0]===1?n[1]:n[0]===2?V(n[1],n[2]):n[0]===3?p:n[0]===4?x:n[0]===5?(f[n[1]]||(()=>x))(n[2]):n[0]===6?((v,q=N(v))=>n[1]==='+'?v:Q(q)?q:-q||0)(g(n[2])):n[0]===7?(q=>Q(q)?q:q/100)(N(g(n[2]))):X(n[1],g(n[2]),g(n[3]));
const n=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function s(q,o,z){if(q[0]===2){const w=AT[q[2]*32+q[1]];w&&w.a&&o.add(w)}else if(q[0]===3){for(const v of z)v.c>=q[1]&&v.c<=q[3]&&v.r>=q[2]&&v.r<=q[4]&&o.add(v)}else if(q[0]===0){s(q[2],o,z);s(q[3],o,z)}else if(q[0]>5)s(q[2],o,z);else if(q[0]===5)for(const a of q[2])s(a,o,z)}
const t=v=>Q(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+ +v.toPrecision(15);
const u=text=>{AT={};const z=[];
for(const line of text.split('\n')){if(!line)continue;const w=line.indexOf('\t'),r=line.slice(0,w),c={ref:r,c:r.charCodeAt()-64,r:+r.slice(1),content:line.slice(w+1)};AT[c.r*32+c.c]=c;if(c.content[0]==='='){try{c.a=P(c.content.slice(1))}catch{c.a=[1,p]}z.push(c)}else c.v=n(c.content)}
for(const c of z){const q=new Set();s(c.a,q,z);c.d=[...q]}
for(const c of z){const s2=new Set([c]);let w=[...c.d],v;while(v=w.pop())if(v===c)c.i=1;else if(!s2.has(v)){s2.add(v);w.push(...v.d)}}
return z.map(c=>c.ref+'\t'+t(V(c.c,c.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',u(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
