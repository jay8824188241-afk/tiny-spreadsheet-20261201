import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:ID='/input',MAKEFUN_OUTPUT_DIR:OD='/output'}=process.env;
const E=c=>({e:c}),X=v=>T(v?.e)==='string',FI=Number.isFinite,MN=Math.min,MX=Math.max,T=v=>typeof v,K=(c,r)=>r*32+c,RC=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const[VAL,NAM,NA,NUM]=['#VALUE!','#NAME?','#N/A','#NUM!'],inR=s=>s>=61&&s<=2958465,TH=c=>{throw E(c);};
function N(v){if(X(v))throw v;if(v===null)return 0;if(T(v)!=='string')return+v;const m=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%)?$/i.exec(v.trim());if(!m)TH(VAL);return+m[1]/(m[2]?100:1);}
const S=v=>{if(X(v))throw v;return v===null?'':T(v)==='string'?v:T(v)==='boolean'?String(v).toUpperCase():String(Number(v.toPrecision(15)));};
function B(v){if(X(v))throw v;if(v===null)return false;if(T(v)!=='string')return!!v;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:TH(VAL);}
const I=v=>Math.trunc(N(v));
function C3(a,b){if(X(a))throw a;if(X(b))throw b;const z=(x,y)=>x===null?(T(y)==='number'?0:T(y)==='string'?'':false):x;a=z(a,b);b=z(b,a);const rk=x=>'number string boolean'.indexOf(T(x)),ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===7){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);}
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![\w.(])|([\w.$]+)|(<>|<=|>=|[-+*/^%&(),:=<>]))/y,RF=/^[A-Z][1-9]\d{0,2}$/,PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let R;
function parse(src){const ts=[];let m;TOK.lastIndex=0;R=[];while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m[1]??m[2]??(m[3]?m[3].replaceAll('$',''):m[4]??m[5]));let p=0;const op=()=>ts[p]&&ts[p].length<3&&'<=>=<>+-*/^%&(),:'.includes(ts[p])?ts[p]:null;
function prim(){const t=ts[p++];if(!t)return['l',E(VAL)];if(t[0]==='"'||+t[0]>=0)return['l',t[0]==='"'?t.slice(1,-1).replaceAll('""','"'):+t];if(t==='('){const e=expr(1);p++;return e;}if(op()==='('){p++;const args=[];while(p<ts.length&&op()!==')'){args.push(expr(1));if(op()===',')p++;}p++;return['f',t.toUpperCase(),args];}if(RF.test(t)){const[c,r]=RC(t);if(op()===':'){p++;const u=ts[p++];if(!u||!RF.test(u))return['l',E(NAM)];const[c2,r2]=RC(u),q=[MN(c,c2),MN(r,r2),MX(c,c2),MX(r,r2)];R.push(q);return['g',...q,0];}R.push([c,r,c,r]);return['g',c,r,c,r,1];}return['l',{TRUE:true,FALSE:false}[t.toUpperCase()]??E(NAM)];}
function unary(){let a='-+'.includes(op())?['u',ts[p++],unary()]:prim();while(op()==='%'){p++;a=['p',a];}return a;}
function expr(min){let a=unary();while(true){const o=op(),pr=PR[o]??0;if(pr<min)break;a=['b',ts[p++],a,expr(pr+1)];}return a;}
return expr(1);}
function run(text){const cells=new Map(),order=[];for(const line of text.split('\n'))if(line){const[ref,ct]=line.split('\t'),isF=ct[0]==='=';if(isF)order.push(ref);cells.set(K(...RC(ref)),isF?{a:parse(ct.slice(1)),refs:R}:{v:ct[0]==="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)});}
const edges=new Map();for(const[k,cell]of cells)if(cell.a){const into=[];for(const[c1,r1,c2,r2]of cell.refs)for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++){const kk=K(c,r);if(cells.get(kk)?.a)into.push(kk);}edges.set(k,into);}
for(const k of edges.keys()){const seen={},st=[...edges.get(k)];while(st.length){const x=st.pop();if(x===k){cells.get(k).circ=1;break;}if(!seen[x]){seen[x]=1;st.push(...edges.get(x));}}}
function get(c,r){const cell=cells.get(K(c,r));if(!cell)return null;if('v'in cell)return cell.v;if(cell.circ)return E('#CIRC!');try{cell.v=ev(cell.a)??0;}catch(e){cell.v=e;}return cell.v;}
function rect(nd){const out=[];for(let r=nd[2];r<=nd[4];r++)for(let c=nd[1];c<=nd[3];c++)out.push(get(c,r));return out;}
function look(v,list,t){let f=-1;for(let i=0;i<list.length;i++){const x=list[i];if(x===null||X(x)||T(x)!==T(v))continue;const c=C3(x,v);if(t*c<=0&&(t||!c)){if(!t)return i;f=i;}else if(t)break;}return f;}
function each(a,f){for(const x of a)for(const v of x[0]==='g'?rect(x):[ev(x)])f(v,x[0]==='g');}
function agg(a,k){const out=[];each(a,(v,ref)=>{if(ref){if(X(v))throw v;if(T(v)==='number')out.push(v);}else out.push(N(v));});if(k==='I'||k==='A')return out.length?(k==='I'?MN:MX)(...out):0;const s=out.reduce((x,y)=>x+y,0);if(!FI(s))TH(NUM);return k==='S'?s:out.length?s/out.length:E('#DIV/0!');}
function lk(a,isV){const L=a.length;if(L<2+isV||L>3+isV)TH(VAL);const v=ev(a[0]);if(X(v))throw v;if(v===null)TH(NA);if(a[1][0]!=='g')TH(VAL);const[,c1,r1,c2,r2]=a[1];if(!isV){const x=L===3?I(ev(a[2])):1;if(r2>r1&&c2>c1)TH(NA);const k=look(v,rect(a[1]),Math.sign(x));return k<0?E(NA):k+1;}const col=I(ev(a[2])),b=L===4?B(ev(a[3])):true;if(col<1||col>c2-c1+1)throw E(col<1?VAL:'#REF!');const k=look(v,rect([0,c1,r1,c1,r2]),b?1:0);return k<0?E(NA):get(c1+col-1,r1+k);}
function side(a,left){const L=a.length;if(left===2?L!==1:L<1||L>2)TH(VAL);const t=S(ev(a[0]));if(left===2)return t.length;const n=L===2?I(ev(a[1])):1;return n<0?E(VAL):left?t.slice(0,n):n===0?'':t.slice(-n);}
function dt(a,i){if(a.length!==1)TH(VAL);const s=Math.floor(N(ev(a[0])));if(!inR(s))TH(NUM);const d=new Date((s-25569)*864e5);return i?i===1?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear();}
const F={
COUNT:a=>{let n=0;for(const x of a){if(x[0]==='g')for(const v of rect(x))n+=T(v)==='number';else try{const v=ev(x);if(v!==null){N(v);n++;}}catch{}}return n;},
IF:a=>{const L=a.length;if(L<2||L>3)TH(VAL);return B(ev(a[0]))?ev(a[1]):L===3?ev(a[2]):false;},
VLOOKUP:a=>lk(a,1),MATCH:a=>lk(a,0),
INDEX:a=>{const L=a.length;if(L<2||L>3||a[0][0]!=='g')TH(VAL);const[,c1,r1,c2,r2]=a[0],x=I(ev(a[1])),b=L===3?I(ev(a[2])):0,[row,col]=L===3?[x,b]:r1===r2&&c2>c1?[1,x]:[x,1];return row<1||col<1?E(VAL):row>r2-r1+1||col>c2-c1+1?E('#REF!'):get(c1+col-1,r1+row-1);},
CONCAT:a=>{let s='';each(a,v=>{s+=S(v);});return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>side(a,2),
DATE:a=>{if(a.length!==3)TH(VAL);const[y,mo,d]=a.map(x=>I(ev(x)));if(y<1900||y>9999)TH(NUM);const s=Date.UTC(y,mo-1,d)/864e5+25569;return inR(s)?s:E(NUM);}};
['SUM','AVERAGE','MIN','MAX'].forEach(n=>F[n]=a=>agg(a,n[0]==='S'?'S':n[1]));
['YEAR','MONTH','DAY'].forEach((n,i)=>F[n]=a=>dt(a,i));
function ev(nd){const k=nd[0],h=F[nd[1]];if(k==='l'||k==='g')return k==='l'?nd[1]:nd[5]?get(nd[1],nd[2]):E(VAL);if(k==='p')return N(ev(nd[1]))/100;if(k==='u')return nd[1]==='+'?ev(nd[2]):-N(ev(nd[2]))||0;if(k==='f')return h?h(nd[2]):E(NAM);const o=nd[1];if(o==='&')return S(ev(nd[2]))+S(ev(nd[3]));if('=<>'.includes(o[0])){const l=ev(nd[2]);const c=C3(l,X(l)?l:ev(nd[3]));return{'=':!c,'<>':!!c,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}const a=N(ev(nd[2])),b=N(ev(nd[3])),q=o==='/'?b===0?E('#DIV/0!'):a/b:o==='^'?a===0&&b<=0?E(b?'#DIV/0!':NUM):Math.pow(a,b):{'+':a+b,'-':a-b,'*':a*b}[o];return X(q)||FI(q)?q:E(NUM);}
const fmt=v=>X(v)?v.e:T(v)==='string'?JSON.stringify(v):T(v)==='boolean'?String(v).toUpperCase():FI(v)?String(v):NUM;return order.map(ref=>ref+'\t'+fmt(get(...RC(ref)))+'\n').join('');}
for(const id of fs.readdirSync(ID))try{const out=run(fs.readFileSync(ID+'/'+id+'/workbook.txt','utf8'));fs.mkdirSync(OD+'/'+id,{recursive:true});fs.writeFileSync(OD+'/'+id+'/values.txt',out);}catch{}
