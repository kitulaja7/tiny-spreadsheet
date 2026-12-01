import{readdirSync as R,readFileSync as U,writeFileSync as T,mkdirSync as K}from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const[V,NA,RF,NM,DV,CI,NE]=['#VALUE!','#N/A','#REF!','#NUM!','#DIV/0!','#CIRC!','#NAME?'].map(c=>({e:c}));
const isE=v=>v&&typeof v=='object',fin=x=>Number.isFinite(x)?x:NM;
const DS=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const CD=n=>{const d=new Date(864e5*(n-25569));return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function tok(s){const o=[];for(const m of s.matchAll(TR)){if(m[1]!==undefined)o.push(['n',+m[1]]);else if(m[2]!==undefined)o.push(['s',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined)o.push(['r',m[3].replaceAll('$','')]);else if(m[4]!==undefined)o.push(['w',m[4].toUpperCase()]);else o.push(['o',m[5]])}return o}
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){const t=tok(s);let i=0;const is=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&t[i][0]=='o'&&o.includes(t[i][1])){const p=t[i++][1];a=['b',p,a,n()]}return a};
function prim(){const x=t[i++];if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){const p=x[1].split(':'),A=cc(p[0]),B=p[1]?cc(p[1]):A;return p[1]?['R',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]:['r',A[0],A[1]]}
if(x[0]=='w'){if(is('(')){i++;const a=[];if(!is(')')){a.push(p0());while(is(',')){i++;a.push(p0())}}i++;return['f',x[1],...a]}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['m',x[1]]}
if(x[0]=='o'){const e=p0();i++;return e}throw 0}
function un(){if(is('-')||is('+')){const o=t[i++][1];return['g',o,un()]}let a=prim();while(is('%')){i++;a=['p',0,a]}return a}
let p0=un;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])p0=bin(p0,o);
return p0()}
const NRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v!='string')return v===null?0:typeof v=='boolean'?(v?1:0):v;const m=NRE.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:V};
const tt=v=>{if(typeof v!='number'&&typeof v!='boolean')return v===null?'':v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v==0?'0':''+(+v.toPrecision(15))};
const tb=v=>{if(typeof v!='string')return v===null?false:typeof v=='number'?v!==0:v;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=y=>typeof y=='number'?0:typeof y=='string'?'':false;
function ord(a,b){a=a??df(b);b=b??df(a);const ra=rk(a),rb=rk(b);if(ra!=rb)return ra<rb?-1:1;if(ra==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const fv=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
function B(ws){const A=new Map();for(const c of ws){const f=c.t[0]=='=';A.set(c.r*32+c.c,{...c,f,a:f?parse(c.t.slice(1)):null,k:cvt(c.t)})}
const L=[...A.values()].filter(x=>x.f),D=new Map();
for(const x of L){const S=[],Q=[],o=[];nm(x.a,S,Q);for(const s of S){const g=A.get(s);g&&g.f&&o.push(g)}for(const q of Q)for(const g of L)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.push(g);D.set(x,o)}
for(const x of L){const s=[x],z=[...D.get(x)];while(z.length){const y=z.pop();if(y===x){x.q=1;break}if(!s.includes(y)){s.push(y);z.push(...D.get(y))}}}
function nm(n,S,Q){const k=n[0];if(k=='r')S.push(n[2]*32+n[1]);else if(k=='R')Q.push(n);else for(const c of n.slice(2))nm(c,S,Q)}
function cv(c,r){const x=A.get(r*32+c);if(!x)return null;if(!x.f)return x.k;if(x.q)return CI;x.v??=ev(x.a)??0;return x.v}
const rc=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null;
const cl=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const ok=(a,l,h)=>a.length>=l&&a.length<=h,wi=a=>{const v=tn(ev(a));return isE(v)?v:Math.trunc(v)};
function ns(a){const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cl(q)){if(isE(v))return v;typeof v=='number'&&o.push(v)}}else{const v=tn(ev(n));if(isE(v))return v;o.push(v)}}return o}
function lk(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||isE(x)||isE(v)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
function sd(a,l){if(!ok(a,1,2))return V;const t=tt(ev(a[0]));if(isE(t))return t;const n=a.length==2?wi(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(!ok(a,1,1))return V;let n=tn(ev(a[0]));if(isE(n))return n;n=Math.floor(n);return n<61||n>2958465?NM:CD(n)[k]}
const F={SUM:a=>{const x=ns(a);return x.e?x:fin(x.reduce((s,v)=>s+v,0))},AVERAGE:a=>{const x=ns(a);if(x.e)return x;return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):DV},MIN:a=>{const x=ns(a);return x.e?x:x.length?Math.min(...x):0},MAX:a=>{const x=ns(a);return x.e?x:x.length?Math.max(...x):0},COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of cl(q))n+=typeof v=='number';else{const v=ev(x);n+=typeof v=='number'?1:typeof v=='boolean'?1:typeof v=='string'&&!isE(tn(v))?1:0}}return n},IF:a=>{if(!ok(a,2,3))return V;const c=tb(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},VLOOKUP:a=>{if(!ok(a,3,4))return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return V;const c=wi(a[2]);if(isE(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return RF;const k=lk(v,cl(['R',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?NA:cv(q[1]+c-1,q[2]+k)},INDEX:a=>{if(!ok(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=wi(a[1]);if(isE(r))return r;let c=1;if(a.length==3){c=wi(a[2]);if(isE(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return cv(q[1]+c-1,q[2]+r-1)},MATCH:a=>{if(!ok(a,2,3))return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=wi(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return NA;const k=lk(v,cl(q),t);return k<0?NA:k+1},CONCAT:a=>{let s='';for(const x of a){const q=rc(x),vs=q?cl(q):[ev(x)];for(const v of vs){const t=tt(v);if(isE(t))return t;s+=t}}return s},LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),LEN:a=>{if(!ok(a,1,1))return V;const t=tt(ev(a[0]));return isE(t)?t:t.length},DATE:a=>{if(!ok(a,3,3))return V;const p=a.map(wi);for(const v of p)if(isE(v))return v;if(p[0]<1900||p[0]>9999)return NM;const s=DS(p[0],p[1],p[2]);return s<61||s>2958465?NM:s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'r':return cv(n[1],n[2]);case'R':return V;case'm':return NE;case'g':{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return isE(x)?x:-x||0}case'p':{const x=tn(ev(n[2]));return isE(x)?x:x/100}case'f':{const f=F[n[1]];return f===undefined?NE:f(n.slice(2))}case'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(o,a,b){if(o=='&'){const s=tt(a);if(isE(s))return s;const t=tt(b);return isE(t)?t:s+t}if('=<>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const r=ord(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);if(o=='/')return y==0?DV:fin(x/y);if(x==0)return y==0?NM:y<0?DV:0;const p=Math.pow(x,y);return Number.isNaN(p)?NM:fin(p)}
return cv}
function cvt(s){return s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
for(const id of R(I)){const cs=[];for(const l of(U(I+'/'+id+'/workbook.txt')+'').split('\n')){if(!l)continue;const i=l.indexOf('\t'),r=l.slice(0,i);cs.push({c:r.charCodeAt(0)-64,r:+r.slice(1),t:l.slice(i+1),d:r})}const cv=B(cs);K(O+'/'+id,{recursive:!0});T(O+'/'+id+'/values.txt',cs.filter(x=>x.t[0]=='=').map(x=>x.d+'\t'+fv(cv(x.c,x.r))+'\n').join(''))}
