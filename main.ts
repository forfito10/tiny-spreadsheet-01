import fs from"node:fs";
const e=process.env,IN=process.argv[2]||e.MAKEFUN_INPUT_DIR||"/input",OUT=process.argv[3]||e.MAKEFUN_OUTPUT_DIR||"/output",M=Math,T=Math.trunc;
const[VALUE,DIV0,NUM,NA,REF,NAME,CIRC]="#VALUE! #DIV/0! #NUM! #N/A #REF! #NAME? #CIRC!".split(" ").map(x=>({e:x}));
const isE=v=>!!v&&typeof v.e==="string";
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const LV=["= <> < > <= >=","&","+-","*/","^"];
const D0=22091616e5;
let A,P,R,C,F;
const parse=f=>{A=[];R=[];let m;while(m=TK.exec(f))A.push(m);P=0;return ex(0);};
const isO=o=>A[P]&&A[P][5]===o;
const ex=l=>{let n=l>4?un():ex(l+1);while(l<5&&LV[l].includes(A[P]?.[5]))n=["b",A[P++][5],n,ex(l+1)];return n;};
const un=()=>{let s=1;while(isO("-")||isO("+")){if(isO("-"))s=-s;P++;}let n=prim();while(isO("%")){P++;n=["b","/",n,["n",100]];}return s<0?["b","-",["n",0],n]:n;};
const rf=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const prim=()=>{
const t=A[P++];
if(!t)return["l",NAME];
if(t[1]!==undefined)return["n",+t[1]];
if(t[2]!==undefined)return["s",t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){
const p=t[3].replace(/\$/g,"").split(":"),q=p[1]||p[0],a=rf(p[0]),b=rf(q),r=[M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])];
R.push(r);return["g",r,!p[1]];
}
if(t[4]!==undefined){
const w=t[4].toUpperCase();
if(!isO("("))return["l",w==="TRUE"?true:w==="FALSE"?false:NAME];
P++;const a=[];
while(P<A.length&&!isO(")")){a.push(ex(0));if(isO(","))P++;}
P++;return["f",w,a];
}
const n=ex(0);P++;return n;
};
const val=(c,r)=>{
const o=C.get(r*32+c);
if(!o)return null;
if(!("v"in o)){o.v=o.circ?CIRC:ev(o.ast);if(o.v==null)o.v=0;}
return o.v;
};
const rcells=q=>{
const o=[];
for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));
return o;
};
const rect=n=>n[0]==="g"?n[1]:null;
const deps=o=>{
const d=[];
for(const q of o.ranges)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const x=C.get(r*32+c);if(x?.ast)d.push(x);}
return d;
};
const num=v=>{
if(typeof v==="number")return v;
if(v===null)return 0;
if(isE(v))return v;
if(typeof v==="boolean")return+v;
const m=NT.exec(v);
return m?m[4]?+m[1]/100:+m[1]:VALUE;
};
const txt=v=>{
if(typeof v==="string")return v;
if(v===null)return"";
if(isE(v))return v;
if(typeof v==="boolean")return v?"TRUE":"FALSE";
return""+ +v.toPrecision(15);
};
const bl=v=>{
if(typeof v==="boolean"||isE(v))return v;
if(v===null)return false;
if(typeof v==="number")return v!==0;
return/^TRUE$/i.test(v)?true:/^FALSE$/i.test(v)?false:VALUE;
};
const rk=v=>typeof v==="number"?0:typeof v==="string"?1:2;
const cmp=(a,b)=>{
if(a===null)a=[0,"",false][rk(b)];
if(b===null)b=[0,"",false][rk(a)];
const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
if(x===1)a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0;
};
const fin=x=>isFinite(x)?x:NUM;
const look=(v,L,mo)=>{
let f=-1;
for(let i=0;i<L.length;i++){
const s=L[i];
if(s===null||isE(s)||rk(s)!==rk(v))continue;
const d=cmp(s,v);
if(mo){if(mo*d>0)break;f=i;}
else if(!d)return i;
}
return f;
};
const bin=(o,l,r)=>{
if(o==="&"){const a=txt(l),b=txt(r);return isE(a)?a:isE(b)?b:a+b;}
if("<=>".includes(o[0])){if(isE(l))return l;if(isE(r))return r;return o.includes("<=>"[cmp(l,r)+1]);}
const a=num(l);if(isE(a))return a;
const b=num(r);if(isE(b))return b;
if(o==="+")return fin(a+b);
if(o==="-")return fin(a-b);
if(o==="*")return fin(a*b);
if(o==="/")return b?fin(a/b):DIV0;
if(!a)return!b?NUM:b<0?DIV0:0;
const p=M.pow(a,b);
return isNaN(p)?NUM:fin(p);
};
const agg=a=>{
const n=[];
for(const x of a){
if(x[0]==="g"){for(const v of rcells(x[1])){if(isE(v))return v;if(typeof v==="number")n.push(v);}}
else{const v=num(ev(x));if(isE(v))return v;n.push(v);}
}
return n;
};
const sum=a=>{const n=agg(a);return isE(n)?n:[n.reduce((p,x)=>p+x,0),n.length];};
const ext=(a,f)=>{const n=agg(a);return isE(n)?n:n.length?f(...n):0;};
const vr=(a,n,m)=>{
if(a.length<n||a.length>m)return VALUE;
const v=ev(a[0]),q=rect(a[1]);
return isE(v)?v:v===null?NA:q?[v,q]:VALUE;
};
const dpart=(a,i)=>{
if(a.length!==1)return VALUE;
const n=num(ev(a[0]));
if(isE(n))return n;
const s=T(n);
return s<61||s>2958465?NUM:+new Date(864e5*s-D0).toJSON().slice(0,10).split("-")[i];
};
const lr=(a,left)=>{
if(!a.length||a.length>2)return VALUE;
const s=txt(ev(a[0]));
if(isE(s))return s;
let n=a[1]?num(ev(a[1])):1;
if(isE(n))return n;
n=T(n);
return n<0?VALUE:left?s.slice(0,n):n?s.slice(-n):"";
};
const FN={
SUM:a=>{const z=sum(a);return isE(z)?z:fin(z[0]);},
AVERAGE:a=>{const z=sum(a);return isE(z)?z:z[1]?fin(z[0]/z[1]):DIV0;},
MIN:a=>ext(a,M.min),
MAX:a=>ext(a,M.max),
COUNT:a=>{let n=0;for(const x of a){if(x[0]==="g"){for(const v of rcells(x[1]))if(typeof v==="number")n++;}else{const v=ev(x);if(typeof v==="number"||typeof v==="boolean"||typeof v==="string"&&NT.test(v))n++;}}return n;},
IF:a=>{if(a.length<2||a.length>3)return VALUE;const c=bl(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{
const z=vr(a,3,4);
if(isE(z))return z;
const[v,q]=z;
const co=num(ev(a[2]));
if(isE(co))return co;
const c=T(co);
const ap=a[3]?bl(ev(a[3])):true;
if(isE(ap))return ap;
if(c<1)return VALUE;
if(c>q[2]-q[0]+1)return REF;
const i=look(v,rcells([q[0],q[1],q[0],q[3]]),ap?1:0);
return i<0?NA:val(q[0]+c-1,q[1]+i);
},
INDEX:a=>{
if(a.length<2||a.length>3)return VALUE;
const q=rect(a[0]);
if(!q)return VALUE;
let r=num(ev(a[1]));
if(isE(r))return r;
r=T(r);
let c=a[2]?num(ev(a[2])):1;
if(isE(c))return c;
c=T(c);
if(!a[2]&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}
if(r<1||c<1)return VALUE;
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return REF;
return val(q[0]+c-1,q[1]+r-1);
},
MATCH:a=>{
const z=vr(a,2,3);
if(isE(z))return z;
const[v,q]=z;
let t=1;
if(a[2]){const y=num(ev(a[2]));if(isE(y))return y;t=M.sign(T(y));}
if(q[1]!==q[3]&&q[0]!==q[2])return NA;
const i=look(v,rcells(q),t);
return i<0?NA:i+1;
},
CONCAT:a=>{let s="";for(const x of a){const vs=x[0]==="g"?rcells(x[1]):[ev(x)];for(const v of vs){const t=txt(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>lr(a,true),
RIGHT:a=>lr(a,false),
LEN:a=>{const s=a.length===1?txt(ev(a[0])):VALUE;return isE(s)?s:s.length;},
DATE:a=>{
if(a.length!==3)return VALUE;
const y=[];
for(const x of a){const n=num(ev(x));if(isE(n))return n;y.push(T(n));}
if(y[0]<1900||y[0]>9999)return NUM;
const s=(Date.UTC(y[0],y[1]-1,y[2])+D0)/864e5;
return s<61||s>2958465?NUM:s;
},
YEAR:a=>dpart(a,0),
MONTH:a=>dpart(a,1),
DAY:a=>dpart(a,2)
};
const ev=n=>n[0]==="b"?bin(n[1],ev(n[2]),ev(n[3])):n[0]==="f"?(FN[n[1]]?FN[n[1]](n[2]):NAME):n[0]==="g"?n[2]?val(n[1][0],n[1][1]):VALUE:n[1];
const lit=s=>s[0]==="'"?s.slice(1):s==="TRUE"?true:s==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const runWb=text=>{
C=new Map();F=[];
for(const line of text.split("\n"))if(line){
const[ref,content=""]=line.split("\t"),c=ref.charCodeAt(0)-64,r=+ref.slice(1),o={ref,c,r};
if(content[0]==="="){o.ast=parse(content.slice(1));o.ranges=R;F.push(o);}
else o.v=lit(content);
C.set(r*32+c,o);
}
for(const o of F){
const seen=new Set(),st=deps(o);
let circ=false;
while(st.length){const d=st.pop();if(d===o){circ=true;break;}if(!seen.has(d)){seen.add(d);st.push(...deps(d));}}
o.circ=circ;
}
let out="";
for(const o of F){const v=val(o.c,o.r);out+=o.ref+"\t"+(typeof v==="string"?JSON.stringify(v):typeof v==="boolean"?v?"TRUE":"FALSE":isE(v)?v.e:v)+"\n";}
return out;
};
for(const id of fs.readdirSync(IN).sort()){const o=OUT+"/"+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+"/values.txt",runWb(fs.readFileSync(IN+"/"+id+"/workbook.txt","utf8")));}
