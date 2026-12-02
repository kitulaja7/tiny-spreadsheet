import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OU=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[V,NA,RF,NM,CI]=['#VALUE!','#N/A','#REF!','#NUM!','#CIRC!'].map(e=>({e}));
const E=v=>v&&v.e;
const th=e=>{throw{e}};
const DS=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;

const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;const m=R.exec(v);return m?m[2]?+m[1]/100:+m[1]:th('#VALUE!')};
const T=v=>{if(v&&v.e)throw v;if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))};
const B=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:th('#VALUE!')};
const Q=v=>Math.trunc(N(v));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,t)=>v??(typeof t=='number'?0:typeof t=='string'?'':!1);function ord(a,b){a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
let cv;
const C=(c,r)=>{const v=cv(c,r);if(v&&v.e)throw v;return v};
const G=(a,b,d,e)=>{const v=[];for(let r=b;r<=e;r++)for(let c=a;c<=d;c++)v.push(cv(c,r));v.w=d-a+1;v.h=e-b+1;v.c=a;v.r=b;return v};
const dv=(a,b)=>b==0?th('#DIV/0!'):a/b;
const P=(a,b)=>a==0?b==0?th('#NUM!'):b<0?th('#DIV/0!'):0:(x=>isNaN(x)?th('#NUM!'):x)(a**b);
const O=(o,a,b)=>{const r=ord(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]};
const ns=a=>{const o=[];for(const x of a){if(Array.isArray(x)){for(const v of x){if(E(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(N(x()))}return o};
const S=(...a)=>ns(a).reduce((s,v)=>s+v,0);
const A=(...a)=>{const x=ns(a);return x.length?x.reduce((s,v)=>s+v,0)/x.length:th('#DIV/0!')};
const n=(...a)=>{const x=ns(a);return x.length?Math.min(...x):0};
const X=(...a)=>{const x=ns(a);return x.length?Math.max(...x):0};
const u=(...a)=>{let n=0;for(const x of a){if(Array.isArray(x)){for(const v of x)n+=typeof v=='number'}else{try{const v=x();n+=typeof v=='number'||typeof v=='boolean'?1:typeof v=='string'?(N(v),1):0}catch(e){}}}return n};
const Vl=(v,t,c,p)=>{const x=v();if(x===null)throw NA;if(E(x))throw x;if(!Array.isArray(t))throw V;const y=Q(c());const ap=p===undefined||B(p());if(y<1)throw V;if(y>t.w)throw RF;const k=lk(x,t.filter((_,i)=>i%t.w==0),ap?1:0);return k<0?th('#N/A'):C(t.c+y-1,t.r+k)};
const I=(r,t,c)=>{if(!Array.isArray(r))throw V;let x=Q(t());let y=1;if(c!==undefined)y=Q(c());else if(r.h==1&&r.w>1){y=x;x=1}if(x<1||y<1)throw V;if(x>r.h||y>r.w)throw RF;return C(r.c+y-1,r.r+x-1)};
const K=(v,r,t)=>{const x=v();if(x===null)throw NA;if(E(x))throw x;if(!Array.isArray(r))throw V;let y=1;if(t!==undefined)y=Math.sign(Q(t()));if(r.h>1&&r.w>1)throw NA;const k=lk(x,r,y);return k<0?th('#N/A'):k+1};
const J=(...a)=>{let s='';for(const x of a){const vs=Array.isArray(x)?x:[x()];for(const v of vs)s+=T(v)}return s};
const L=(a,n,l)=>{const t=T(a());let y=1;if(n!==undefined)y=Q(n());if(y<0)throw V;return l?t.slice(0,y):y==0?'':t.slice(-y)};
const e=a=>T(a()).length;
const Y=(a,k)=>{const n=Math.floor(N(a()));if(n<61||n>2958465)throw NM;const d=new Date(864e5*(n-25569));return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()};
const D=(y,m,d)=>{const p=[Q(y()),Q(m()),Q(d())];if(p[0]<1900||p[0]>9999)throw NM;const s=DS(p[0],p[1],p[2]);if(s<61||s>2958465)throw NM;return s};
const H={C,G,N,T,B,d:dv,P,O,S,A,n,X,u,V:Vl,I,K,J,L,e,Y,D,th,f:(c,t,e)=>B(c())?t():e?e():!1};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function tok(s){const o=[];for(const m of s.matchAll(TR)){const g=m.slice(1).findIndex(v=>v!==undefined);let v=m[g+1];if(g==0)v=+v;else if(g==1)v=v.slice(1,-1).replaceAll('""','"');else if(g==2)v=v.replaceAll('$','');else if(g==3)v=v.toUpperCase();o.push(['nsrwo'[g],v])}return o}
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const FN={SUM:'S',AVERAGE:'A',MIN:'n',MAX:'X',COUNT:'u',VLOOKUP:'V',INDEX:'I',MATCH:'K',CONCAT:'J',LEFT:'L1',RIGHT:'L0',LEN:'e',DATE:'D',YEAR:'Y0',MONTH:'Y1',DAY:'Y2'};
const AR={IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
function parse(s){const t=tok(s);let i=0;const sg=[],rt=[];
const is=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const bin=(n,ops,em)=>()=>{let a=n();while(t[i]&&t[i][0]=='o'&&ops.includes(t[i][1])){const p=t[i++][1];a=[em(p,a[0],n()[0]),null]}return a};
function prim(){const x=t[i++];
if(x[0]=='n')return[''+x[1],null];
if(x[0]=='s')return[JSON.stringify(x[1]),null];
if(x[0]=='r'){const p=x[1].split(':'),A=cc(p[0]),B=cc(p[1]||p[0]);if(p[1]){rt.push([A[0],A[1],B[0],B[1]]);return['th("#VALUE!")',[A[0],A[1],B[0],B[1]]]}sg.push([A[0],A[1]]);return[`C(${A[0]},${A[1]})`,[A[0],A[1],A[0],A[1]]]}
if(x[0]=='w'){if(is('(')){i++;const nm=x[1],f=FN[nm],a=[];const ra=k=>f&&('SAnXuJ'.includes(f)||(f=='I'?k==0:(f=='V'||f=='K')&&k==1));const arg=rf=>{const[j,r]=p0();return rf&&r?`G(${r})`:`()=>${j}`};if(!is(')')){a.push(arg(ra(0)));let k=1;while(is(',')){i++;a.push(arg(ra(k++)))}}i++;if(nm=='IF'){if(a.length<2||a.length>3)return['th("#VALUE!")',null];return[`f(${a[0]},${a[1]}${a.length==3?','+a[2]:''})`,null]}if(!f)return['th("#NAME?")',null];const ar=AR[nm];if(ar&&(a.length<ar[0]||a.length>ar[1]))return['th("#VALUE!")',null];if(f[0]=='L'&&a.length==1)a.push('()=>1');return[`${f[0]}(${a.join(',')}${f.length>1?','+f[1]:''})`,null]}if(x[1]=='TRUE')return['true',null];if(x[1]=='FALSE')return['false',null];return['th("#NAME?")',null]}
const e=p0();i++;return['('+e[0]+')',e[1]]}
function un(){if(is('-')||is('+')){const o=t[i++][1],a=un();return o=='-'?[`(-N(${a[0]})||0)`,null]:[a[0],null]}let a=prim();while(is('%')){i++;a=[`(N(${a[0]})/100)`,null]}return a}
let p0=un;
p0=bin(p0,'^',(o,a,b)=>`P(N(${a}),N(${b}))`);
p0=bin(p0,'*/',(o,a,b)=>o=='*'?`N(${a})*N(${b})`:`d(N(${a}),N(${b}))`);
p0=bin(p0,'+-',(o,a,b)=>o=='+'?`N(${a})+N(${b})`:`N(${a})-N(${b})`);
p0=bin(p0,'&',(o,a,b)=>`T(${a})+T(${b})`);
p0=bin(p0,'=<><><=>=',(o,a,b)=>`O('${o}',${a},${b})`);
return{js:p0()[0],S:sg,Q:rt}}
function cvt(s){return s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
const fv=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
function Wb(cs){const M=new Map();for(const c of cs){const f=c.t[0]=='=';const p=f?parse(c.t.slice(1)):null;M.set(c.r*32+c.c,{...c,f,js:p&&p.js,S:p&&p.S,Q:p&&p.Q,k:cvt(c.t)})}
const L=[...M.values()].filter(x=>x.f),Ed=new Map();
for(const x of L){const o=[];for(const s of x.S){const g=M.get(s[1]*32+s[0]);if(g&&g.f)o.push(g)}for(const q of x.Q)for(const g of L)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.push(g);Ed.set(x,o)}
for(const x of L){const s=[x],z=[...Ed.get(x)];while(z.length){const y=z.pop();if(y===x){x.q=1;break}if(!s.includes(y)){s.push(y);z.push(...Ed.get(y))}}}
for(const x of L)x.fn=new Function('H','with(H)return '+x.js);
cv=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.k;if(x.q)return CI;if(x.v===undefined){try{x.v=x.fn(H)??0}catch(e){x.v=e}if(typeof x.v=='number'&&!isFinite(x.v))x.v=NM}return x.v}}
for(const id of readdirSync(IN)){const cs=[];for(const l of(readFileSync(IN+'/'+id+'/workbook.txt')+'').split('\n')){if(!l)continue;const i=l.indexOf('\t'),r=l.slice(0,i);cs.push({c:r.charCodeAt(0)-64,r:+r.slice(1),t:l.slice(i+1),d:r})}Wb(cs);mkdirSync(OU+'/'+id,{recursive:!0});writeFileSync(OU+'/'+id+'/values.txt',cs.filter(x=>x.t[0]=='=').map(x=>x.d+'\t'+fv(cv(x.c,x.r))+'\n').join(''))}
