import*as fs from'node:fs'
let cs,ci,mm
const[VA,NM,NA,RF,DV,NE,CI]='VALUE! NUM! N/A REF! DIV/0! NAME? CIRC!'.split(' ').map(c=>['#'+c]),iE=Array.isArray,th=v=>{throw v},rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,isB=v=>typeof v=='boolean',NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i,N=v=>{if(rk(v)==0)return v;if(isB(v))return v?1:0;if(v===null)return 0;if(rk(v)!=1)th(iE(v)?v:VA);const m=NR.exec(v);if(!m)th(VA);return m[2]?+m[1]/100:+m[1]},T=v=>{if(rk(v)==1)return v;if(v===null)return'';if(isB(v))return v?'TRUE':'FALSE';if(rk(v)!=0)th(iE(v)?v:VA);return String(Number(v.toPrecision(15)))},B=v=>{if(isB(v))return v;if(rk(v)==0)return v!=0;if(v===null)return false;if(rk(v)!=1)th(iE(v)?v:VA);const s=v.toLowerCase();return s=='true'?true:s=='false'?false:th(VA)},I=v=>Math.trunc(N(v)),S=v=>{if(iE(v))th(v);return v},AC=(a,n)=>{if(a.length<n>>3||a.length>(n&7))th(VA)},CS=(a,b)=>{if(rk(a)==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)},PS=s=>{let i=0,cur=null
const rs=[],re=/\s*(?:([\d.]+)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?[1-9]\d?\d?)(?![\w$])|([A-Za-z]\w*)|(<=|>=|<>|[=<>+\-*/^%&(),:]))/y,isO=v=>cur?.[0]==4&&cur[1]==v,PR={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},adv=()=>{re.lastIndex=i;const m=i<s.length?re.exec(s):null
if(!m){if(s.slice(i).trim())th(0);cur=null;return}
i=re.lastIndex
cur=m[1]?[0,+m[1]]:m[2]!==undefined?[1,m[2].replace(/""/g,'"')]:m[3]?[2,m[3].replace(/\$/g,'').charCodeAt()-64,+m[3].match(/\d+$/)[0]]:m[4]?[3,m[4]]:[4,m[5]]},ex=(mp=1)=>{let l=un();while(cur?.[0]==4&&PR[cur[1][0]]>=mp){const op=cur[1];adv();l=[6,op,l,ex(PR[op[0]]+1)]}return l},un=()=>{if(isO('-')){adv();return[5,'-',un()]}if(isO('+')){adv();return[5,'+',un()]}let x=pr();while(isO('%')){adv();x=[5,'%',x]}return x},pr=()=>{const t=cur;if(!t)th(0);adv()
if(t[0]<2)return t
if(t[0]==2){rs.push(t);if(isO(':')){adv();const u=cur;if(!u||u[0]!=2)th(0);adv();const g=[7,Math.min(t[1],u[1]),Math.min(t[2],u[2]),Math.max(t[1],u[1]),Math.max(t[2],u[2])];rs.push(g);return g}return t}
if(t[0]==3){
if(isO('(')){adv();const a=[];while(!isO(')')){a.push(ex());if(!isO(','))break;adv()}if(!isO(')'))th(0);adv();return[8,t[1].toUpperCase(),a]}
return/^true$/i.test(t[1])?[9,true]:/^false$/i.test(t[1])?[9,false]:[10]}
if(t[1]=='('){const e=ex();if(!isO(')'))th(0);adv();return e}
th(0)}
adv()
const as=ex();if(cur)th(0);return[as,rs]},IR=n=>n[0]%5==2,RO=n=>n[0]==2?[n[1],n[2],n[1],n[2]]:n.slice(1),CV=(c,r)=>{const k=c+','+r
if(ci.has(k))return CI
if(mm.has(k))return mm.get(k)
const ce=cs.get(k)
if(!ce?.f)return ce?.v??null
let v;try{v=V(ce.f)}catch(e){v=iE(e)?e:VA}
v=v??0
mm.set(k,v);return v},V=n=>{if(n[0]<2||n[0]==9)return n[1]
if(n[0]==7||n[0]>9)return n[0]>9?NE:VA
if(n[0]==2)return CV(n[1],n[2])
if(n[0]==5)return n[1]=='+'?V(n[2]):n[1]=='%'?N(V(n[2]))/100||0:-N(V(n[2]))||0
if(n[0]==6){const[,op,l,r]=n
if(op=='&')return T(V(l))+T(V(r))
if('=<>'.includes(op[0])){let a=S(V(l)),b=S(V(r))
if(a===null)a=[0,'',false][rk(b)]
if(b===null)b=[0,'',false][rk(a)]
const c=rk(a)!=rk(b)?(rk(a)<rk(b)?-1:1):CS(a,b)
return[c===0,c!==0,c<0,c>0,c<=0,c>=0]['= <> < > <= >='.split(' ').indexOf(op)]}
const an=N(V(l)),bn=N(V(r))
const w=op=='+'?an+bn:op=='-'?an-bn:op=='*'?an*bn:op=='/'?(bn==0?th(DV):an/bn):(an==0&&bn==0?th(NM):an==0&&bn<0?th(DV):an**bn)
if(!isFinite(w))th(NM)
return w||0}
const[,nm,a]=n,L=a.length
if('SUM AVERAGE MIN MAX COUNT CONCAT'.split(' ').includes(nm)){const ns=[];let s='',cnt=0;const isC=nm[2]=='U',isK=nm.length==6
for(const x of a){const rf=IR(x)
let vs;try{vs=rf?RC(x):[V(x)]}catch(e){if(isC)continue;throw e}
for(const v of vs){if(isC){if(rf)cnt+=rk(v)==0;else if(v!==null){try{N(v);cnt++}catch{}}}
else if(isK)s+=T(v)
else if(rf){if(iE(v))th(v);if(rk(v)==0)ns.push(v)}
else ns.push(N(v))}}
if(isC||isK)return isC?cnt:s
if('IA'.includes(nm[1]))return ns.length?(nm[1]=='I'?Math.min(...ns):Math.max(...ns))||0:0
let sm=0;for(const x of ns)sm+=x
if(!isFinite(sm))th(NM)
if(nm[0]=='S')return sm||0
if(!ns.length)th(DV)
return sm/ns.length||0}
if(nm=='IF'){AC(a,19);return B(V(a[0]))?V(a[1]):L==3?V(a[2]):false}
if(nm=='LEFT'||nm=='RIGHT'){AC(a,10);const t=T(V(a[0])),nn=L==2?I(V(a[1])):1;if(nn<0)th(VA);return nm[0]=='L'?t.slice(0,nn):t.slice(Math.max(0,t.length-nn))}
if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){AC(a,9);const s=Math.floor(N(V(a[0])));if(s<61||s>2958465)th(NM);const dt=new Date((s-25569)*864e5);return nm=='YEAR'?dt.getUTCFullYear():nm=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
if(nm=='LEN'){AC(a,9);return T(V(a[0])).length}
if(nm=='DATE'){AC(a,27);const y=I(V(a[0])),m=I(V(a[1])),d=I(V(a[2]));if(y<1900||y>9999)th(NM);const sr=Date.UTC(y,m-1,d)/864e5+25569;if(!(sr>=61&&sr<=2958465))th(NM);return sr}
return nm=='VLOOKUP'?VM(a,1):nm=='MATCH'?VM(a,0):nm=='INDEX'?IX(a):NE},LK=(v,ls,ty)=>{let bs=-1;const rv=rk(v)
for(const[i,c]of ls.entries()){
if(c===null||iE(c)||rk(c)!=rv)continue
const cmp=CS(c,v)
if(ty==0){if(!cmp)return i}
else if(cmp*ty>0)break
else bs=i}
return bs},RC=n=>{const o=[],a=RO(n);for(let r=a[1];r<=a[3];r++)for(let c=a[0];c<=a[2];c++)o.push(CV(c,r));return o},VM=(a,isV)=>{AC(a,isV?28:19)
const v=S(V(a[0]));if(v===null)th(NA);if(!IR(a[1]))th(VA)
const q=RO(a[1])
if(isV){const col=I(V(a[2])),ap=a.length==4?B(V(a[3])):true
if(col<1)th(VA)
if(col>q[2]-q[0]+1)th(RF)
const pos=LK(v,RC([7,q[0],q[1],q[0],q[3]]),ap?1:0)
if(pos<0)th(NA)
return CV(q[0]+col-1,q[1]+pos)}
const ty=a.length==3?Math.sign(I(V(a[2]))):1
if(q[3]-q[1]+1>1&&q[2]-q[0]+1>1)th(NA)
const pos=LK(v,RC(a[1]),ty)
if(pos<0)th(NA)
return pos+1},IX=a=>{AC(a,19)
if(!IR(a[0]))th(VA)
const q=RO(a[0]),h=q[3]-q[1]+1,w=q[2]-q[0]+1
const n1=I(V(a[1])),L=a.length
const row=L==3||!(h==1&&w>1)?n1:1,col=L==3?I(V(a[2])):h==1&&w>1?n1:1
if(row<1||col<1)th(VA)
if(row>h||col>w)th(RF)
return CV(q[0]+col-1,q[1]+row-1)},PE=process.env,inD=PE.MAKEFUN_INPUT_DIR??'/input',outD=PE.MAKEFUN_OUTPUT_DIR??'/output'
for(const id of fs.readdirSync(inD)){let tx;try{tx=fs.readFileSync(inD+'/'+id+'/workbook.txt','utf8')}catch{continue}
tx=tx.replace(/^\uFEFF/,'')
cs=new Map()
for(const ln of tx.split(/\r?\n/))if(ln){const[rf,ct]=ln.split('\t')
const c=rf.charCodeAt()-64,r=+rf.slice(1),k=c+','+r
if(ct[0]=='='){let as=[10],rs=[];try{[as,rs]=PS(ct.slice(1))}catch{}cs.set(k,{f:as,rf,c,r,rs})}
else cs.set(k,{v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct})}
const eg=new Map()
for(const[k,ce]of cs)if(ce.f){const s=new Set(),ad=(c,r)=>{const kk=c+','+r;if(cs.get(kk)?.f)s.add(kk)};for(const q of ce.rs){if(q[0]==2)ad(q[1],q[2]);else for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)ad(c,r)}eg.set(k,s)}
ci=new Set()
for(const u of eg.keys()){const s=new Set(),st=[...eg.get(u)];while(st.length){const x=st.pop();if(x==u){ci.add(u);break}if(!s.has(x)){s.add(x);st.push(...eg.get(x))}}}
mm=new Map()
let out=''
for(const ce of cs.values())if(ce.f){const v=CV(ce.c,ce.r);out+=ce.rf+'\t'+(iE(v)?v[0]:[String(v),JSON.stringify(v),v?'TRUE':'FALSE'][rk(v)])+'\n'}
fs.mkdirSync(outD+'/'+id,{recursive:true})
fs.writeFileSync(outD+'/'+id+'/values.txt',out)}
