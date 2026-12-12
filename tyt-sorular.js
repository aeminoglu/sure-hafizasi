/* TYT Matematik — soru üreticileri.
   Her üretici tohumlu rastgele sayılarla bir soru, doğru cevap, en az dört çeldirici ve adım adım çözüm döndürür.
   Cevaplar kodla hesaplanır; aynı (konu, tohum) çifti her zaman aynı soruyu verir. */
"use strict";
const TYT=(()=>{
const rng=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
const fact=n=>n<=1?1:n*fact(n-1);
const C=(n,r)=>r<0||r>n?0:fact(n)/(fact(r)*fact(n-r));
class Q{constructor(n,d=1){if(d<0){n=-n;d=-d;}const g=gcd(n,d)||1;this.n=n/g;this.d=d/g;}
  add(o){o=F(o);return new Q(this.n*o.d+o.n*this.d,this.d*o.d);}sub(o){o=F(o);return new Q(this.n*o.d-o.n*this.d,this.d*o.d);}
  mul(o){o=F(o);return new Q(this.n*o.n,this.d*o.d);}div(o){o=F(o);return new Q(this.n*o.d,this.d*o.n);}
  get v(){return this.n/this.d;}get int(){return this.d===1;}}
const F=x=>x instanceof Q?x:new Q(x,1);

/* ---- gösterim ---- */
const M="−";
const num=n=>n<0?M+Math.abs(n):String(n);
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const sh=x=>{x=F(x);return x.d===1?num(x.n):(x.n<0?M:"")+fr(Math.abs(x.n),x.d);};const SH=sh;
const dec=(x,p)=>{x=F(x);const s=(x.v).toFixed(p===undefined?2:p).replace(/\.?0+$/,"");return s.replace("-",M).replace(".",",");};
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
const rt=x=>`√<span class="rad">${x}</span>`;
const kr=(k,m)=>k===0?"0":(k===1?"":k===-1?M:num(k))+rt(m);
function poly(cs,v){ // katsayılar büyük dereceden küçüğe
  const deg=cs.length-1;let s="";
  cs.forEach((c,i)=>{if(!c)return;const p=deg-i,a=Math.abs(c);
    const body=p===0?String(a):(a===1?"":a)+(p===1?v||"x":sup(v||"x",p));
    s+=s?(c<0?` ${M} `:" + ")+body:(c<0?M:"")+body;});
  return s||"0";
}
const lin=(a,b,v)=>poly([a,b],v);
const par=s=>`(${s})`;
const pn=x=>x<0?pn(x):num(x);
const cf=(k,v)=>(k===1?"":k===-1?M:num(k))+v;

/* ---- çeldirici yardımcıları ---- */
function nd(ans,cands,lo){lo=lo===undefined?-Infinity:lo;const out=[],seen=new Set([ans]);
  for(const c of cands)if(Number.isInteger(c)&&c>=lo&&!seen.has(c)){seen.add(c);out.push(c);}
  for(let k=1;out.length<6&&k<60;k++)for(const c of [ans+k,ans-k])if(c>=lo&&!seen.has(c)&&out.length<6){seen.add(c);out.push(c);}
  return out.map(num);}
function qp(ans,cands){const A=sh(ans),out=[],seen=new Set([A]);
  for(const c of [...cands,ans.div(2),new Q(ans.n,ans.d+1),new Q(ans.n+1,ans.d),new Q(Math.max(1,ans.n-1),ans.d+2),ans.mul(new Q(2,3)),new Q(1,ans.d)]){if(!c||!(c.v>0&&c.v<1))continue;const s=sh(c);if(!seen.has(s)){seen.add(s);out.push(s);}}
  return out;}
function qd(ans,cands){const A=sh(ans),out=[],seen=new Set([A]);
  for(const c of cands){if(!c||!Number.isFinite(c.v))continue;const s=sh(c);if(!seen.has(s)){seen.add(s);out.push(s);}}
  for(const c of [ans.add(1),ans.sub(1),ans.mul(2),ans.div(2),ans.add(new Q(1,2)),ans.sub(new Q(1,2)),ans.add(2)]){const s=sh(c);if(!seen.has(s)&&out.length<6){seen.add(s);out.push(s);}}
  return out;}
const T=(q,a,d,s)=>({q,a,d,s});
const EK={1:"'i",2:"'si",3:"'ü",4:"'ü",5:"'i"};

/* ---- üreticiler ---- */
const G={};
G.temel=R=>{
  let b,c,d,e,k;do{c=R.ri(3,12);d=R.ri(1,c-1);k=c-d;b=R.ri(2,9);e=R.pick([2,3,4,6].filter(x=>b*k%x===0));}while(!e);
  const a=R.ri(10,60),m=b*k,t=m/e,ans=a-t;
  return T(`${a} ${M} ${b} · (${c} ${M} ${d}) : ${e} işleminin sonucu kaçtır?`,num(ans),
    nd(ans,[(a-b)*k/e,a-m,(a-m)/e,a+t,a-b*k*e]),
    [`Önce parantez: ${c} ${M} ${d} = ${k}`,`Çarpma ve bölme soldan sağa yapılır: ${b} · ${k} = ${m}, ${m} : ${e} = ${t}`,`Son olarak çıkarma: ${a} ${M} ${t} = ${num(ans)}`]);
};
G.basamak=R=>{
  let A,B;do{A=R.ri(2,9);B=R.ri(1,A-1);}while((A+B+A-B)%2);
  const S=11*(A+B),k=A-B,ans=10*A+B;
  return T(`AB ve BA iki basamaklı doğal sayılardır. AB + BA = ${S} ve A ${M} B = ${k} olduğuna göre AB sayısı kaçtır?`,num(ans),
    nd(ans,[10*B+A,A+B,ans+9,ans-9,10*A+B+1].filter(x=>x>9&&x<100)),
    [`AB = 10A + B ve BA = 10B + A olduğundan AB + BA = 11(A + B) olur.`,`11(A + B) = ${S} ise A + B = ${A+B}`,`A + B = ${A+B} ve A ${M} B = ${k} taraf tarafa toplanırsa 2A = ${2*A}, A = ${A}, B = ${B}`,`AB = ${ans}`]);
};
G.bolunebilme=R=>{
  for(let g=0;g<50;g++){
    const dv=R.pick([45,15,36,12,18,10]),d1=R.ri(1,9),d3=R.ri(0,9);const pairs=[],as=new Set();
    for(let a=0;a<=9;a++)for(let b=0;b<=9;b++){const N=1000*d1+100*a+10*d3+b;if(N%dv===0){pairs.push([a,b]);as.add(a);}}
    if(as.size<2||as.size>6)continue;
    const ans=[...as].reduce((x,y)=>x+y,0);
    const rule={45:"5 ve 9",15:"3 ve 5",36:"4 ve 9",12:"3 ve 4",18:"2 ve 9",10:"2 ve 5"}[dv];
    return T(`Dört basamaklı ${d1}a${d3}b sayısı ${dv} ile tam bölünebildiğine göre a'nın alabileceği değerlerin toplamı kaçtır?`,num(ans),
      nd(ans,[as.size,Math.max(...as),pairs.reduce((x,p)=>x+p[1],0),ans+9,ans-9],0),
      [`${dv} ile bölünebilme için sayı ${rule} ile bölünebilmelidir.`,`Uygun (a, b) ikilileri: ${pairs.map(p=>`(${p[0]}, ${p[1]})`).join(", ")}`,`a'nın farklı değerleri: ${[...as].sort((x,y)=>x-y).join(", ")}; toplamları ${ans}`]);
  }
  return null;
};
G.bolme=R=>{
  const m=R.ri(5,9),r=R.ri(1,m-1),a=R.ri(2,9),b=R.ri(1,9),ans=(a*r+b)%m;
  const opts=[];for(let k=0;k<m;k++)if(k!==ans)opts.push(k);
  return T(`x doğal sayısı ${m} ile bölündüğünde kalan ${r} oluyor. Buna göre ${a}x + ${b} sayısı ${m} ile bölündüğünde kalan kaç olur?`,num(ans),
    nd(ans,R.sh([(a+b)%m,r,(r+b)%m,(a*r)%m,...opts]),0).filter(x=>+x<m),
    [`x = ${m}k + ${r} biçiminde yazılır.`,`${a}x + ${b} = ${a*m}k + ${a*r+b}`,`${a*m}k terimi ${m} ile tam bölünür; ${a*r+b} sayısının ${m} ile bölümünden kalan ${ans}`]);
};
G.ebob=R=>{
  let g,p,q;do{g=R.ri(2,12);p=R.ri(2,9);q=R.ri(2,9);}while(p===q||gcd(p,q)!==1);
  const a=g*p,b=g*q;
  if(R.r()<.5){const ans=p+q;
    return T(`${a} litre ve ${b} litre su, hiç artmayacak şekilde birbirine karıştırılmadan eşit hacimli bidonlara doldurulacaktır. En az kaç bidon gerekir?`,num(ans),
      nd(ans,[g,p*q,g*p*q,ans+1,a+b],1),
      [`Bidon sayısının en az olması için bidon hacmi en büyük olmalı; bu da EBOB(${a}, ${b}) = ${g} litredir.`,`${a} : ${g} = ${p} ve ${b} : ${g} = ${q}`,`Toplam ${p} + ${q} = ${ans} bidon`]);}
  const ans=g*p*q;
  return T(`EKOK(${a}, ${b}) + EBOB(${a}, ${b}) toplamı kaçtır?`,num(ans+g),
    nd(ans+g,[a*b,a*b+g,ans,g*(p+q),ans+1],1),
    [`${a} = ${g} · ${p}, ${b} = ${g} · ${q} ve ${p} ile ${q} aralarında asal olduğundan EBOB = ${g}`,`EKOK = ${g} · ${p} · ${q} = ${ans}`,`Toplam ${ans} + ${g} = ${ans+g}`]);
};
G.rasyonel=R=>{
  const x=new Q(R.ri(1,5),R.pick([2,3,4,5,6])),y=new Q(R.ri(1,5),R.pick([2,3,4,6,8])),z=new Q(R.ri(1,6),R.pick([2,3,5,7]));
  if(x.d===1||y.d===1||z.d===1)return null;
  const s=x.add(y),ans=s.mul(z);
  return T(`(${sh(x)} + ${sh(y)}) · ${sh(z)} işleminin sonucu kaçtır?`,sh(ans),
    qd(ans,[new Q(x.n+y.n,x.d+y.d).mul(z),x.add(y.mul(z)),s.div(z),s,ans.add(1)]),
    [`Paydalar eşitlenir: ${sh(x)} + ${sh(y)} = ${sh(s)}`,`${sh(s)} · ${sh(z)} = ${sh(ans)}`]);
};
G.ondalik=R=>{
  const q=R.pick([2,3,4,5,6,8,12,15,25]),k=R.ri(2,9),p=q*k,r=R.ri(1,29);
  const ans=new Q(k*10+r,10); // k + r/10
  return T(`${dec(new Q(p,100))} : ${dec(new Q(q,100))} + ${dec(new Q(r,10))} işleminin sonucu kaçtır?`,dec(ans),
    [dec(new Q(k,10).add(new Q(r,10))),dec(new Q(k*10).add(new Q(r,10))),dec(new Q(k).add(new Q(r,100))),dec(ans.add(1)),dec(ans.sub(1))].filter((v,i,a)=>v!==dec(ans)&&a.indexOf(v)===i),
    [`Bölmede bölen ve bölünen 100 ile çarpılır: ${dec(new Q(p,100))} : ${dec(new Q(q,100))} = ${p} : ${q} = ${k}`,`${k} + ${dec(new Q(r,10))} = ${dec(ans)}`]);
};
G.esitsizlik=R=>{
  const x1=R.ri(-6,0),x2=x1+R.ri(3,7),y1=R.ri(-5,1),y2=y1+R.ri(3,7),a=R.ri(2,4),b=R.ri(2,4),wantMax=R.r()<.5;
  const X=[],Y=[];for(let x=x1+1;x<x2;x++)X.push(x);for(let y=y1+1;y<y2;y++)Y.push(y);
  const vals=[];for(const x of X)for(const y of Y)vals.push(a*x-b*y);
  const ans=wantMax?Math.max(...vals):Math.min(...vals),other=wantMax?Math.min(...vals):Math.max(...vals);
  return T(`x ve y tam sayılardır. ${num(x1)} < x < ${num(x2)} ve ${num(y1)} < y < ${num(y2)} olduğuna göre ${a}x ${M} ${b}y ifadesinin alabileceği en ${wantMax?"büyük":"küçük"} değer kaçtır?`,num(ans),
    nd(ans,[wantMax?a*x2-b*y1:a*x1-b*y2,other,wantMax?a*(x2-1)-b*(y2-1):a*(x1+1)-b*(y1+1),ans+a,ans-b]),
    [`x tam sayısı ${num(X[0])} ile ${num(X[X.length-1])} arasında, y tam sayısı ${num(Y[0])} ile ${num(Y[Y.length-1])} arasında değer alır.`,
     wantMax?`En büyük değer için x en büyük (${num(X[X.length-1])}), y en küçük (${num(Y[0])}) seçilir.`:`En küçük değer için x en küçük (${num(X[0])}), y en büyük (${num(Y[Y.length-1])}) seçilir.`,
     `${a} · ${pn(wantMax?X[X.length-1]:X[0])} ${M} ${b} · ${pn(wantMax?Y[0]:Y[Y.length-1])} = ${num(ans)}`]);
};
G.mutlak=R=>{
  let a=R.ri(-6,9);if(!a)a=4;const b=R.ri(2,8),le=R.r()<.5,ans=le?2*b+1:2*b-1;
  return T(`|x ${a<0?"+":M} ${Math.abs(a)}| ${le?"≤":"<"} ${b} eşitsizliğini sağlayan kaç tam sayı x vardır?`,num(ans),
    nd(ans,[2*b,le?2*b-1:2*b+1,b,2*b+2,2*b-2],1),
    [`${M}${b} ${le?"≤":"<"} x ${a<0?"+":M} ${Math.abs(a)} ${le?"≤":"<"} ${b} yazılır.`,`Her tarafa ${num(a)} eklenince ${num(a-b)} ${le?"≤":"<"} x ${le?"≤":"<"} ${num(a+b)}`,`Bu aralıktaki tam sayıların sayısı ${ans}`]);
};
G.uslu=R=>{
  const B=R.pick([2,3]),pw=B===2?[[4,2],[8,3],[16,4]]:[[9,2],[27,3],[81,4]];
  const [p1,e1]=R.pick(pw),[p2,e2]=R.pick(pw.filter(x=>x[0]!==p1)),a=R.ri(1,9),m=R.ri(1,5),n=R.ri(1,4);
  const ans=a+e1*m-e2*n;
  return T(`${sup(B,a)} · ${sup(p1,m)} : ${sup(p2,n)} = ${sup(B,"x")} olduğuna göre x kaçtır?`,num(ans),
    nd(ans,[a+m-n,a+e1*m+e2*n,a*e1*m-e2*n,a+e1+m-e2-n,ans+1]),
    [`Sayılar ${B} tabanında yazılır: ${p1} = ${sup(B,e1)}, ${p2} = ${sup(B,e2)}`,`${sup(B,a)} · ${sup(B,e1*m)} : ${sup(B,e2*n)}`,`Çarpmada üsler toplanır, bölmede çıkarılır: x = ${a} + ${e1*m} ${M} ${e2*n} = ${num(ans)}`]);
};
G.koklu=R=>{
  const m=R.pick([2,3,5,6,7]),r=R.sh([2,3,4,5]).slice(0,3),k=r.map(x=>x*x*m),ans=r[0]+r[1]-r[2];
  if(ans===0)return null;
  return T(`${rt(k[0])} + ${rt(k[1])} ${M} ${rt(k[2])} işleminin sonucu kaçtır?`,kr(ans,m),
    [kr(r[0]+r[1]+r[2],m),kr(ans,3*m),k[0]+k[1]-k[2]>0?rt(k[0]+k[1]-k[2]):kr(ans+2,m),kr(-ans,m),kr(ans+1,m)].filter((v,i,a)=>v!==kr(ans,m)&&a.indexOf(v)===i),
    [`Kökler sadeleştirilir: ${rt(k[0])} = ${kr(r[0],m)}, ${rt(k[1])} = ${kr(r[1],m)}, ${rt(k[2])} = ${kr(r[2],m)}`,`${r[0]} + ${r[1]} ${M} ${r[2]} = ${num(ans)}; sonuç ${kr(ans,m)}`]);
};
G.carpan=R=>{
  const f=R.ri(0,2);
  if(f===0){const a=R.ri(2,9),b=R.ri(2,12),ans=a*b;
    return T(`x ${M} y = ${a} ve x + y = ${b} olduğuna göre x² ${M} y² kaçtır?`,num(ans),nd(ans,[a+b,a*a+b*b,b*b-a*a,2*a*b,ans+a],0),
      [`İki kare farkı: x² ${M} y² = (x ${M} y)(x + y)`,`${a} · ${b} = ${ans}`]);}
  if(f===1){const a=R.ri(2,7),ans=a*a-2;
    return T(`x + ${fr(1,"x")} = ${a} olduğuna göre x² + ${fr(1,"x²")} kaçtır?`,num(ans),nd(ans,[a*a,a*a+2,2*a,a*a-1,a*a-4],0),
      [`(x + ${fr(1,"x")})² = x² + 2 + ${fr(1,"x²")}`,`${a}² = x² + ${fr(1,"x²")} + 2`,`x² + ${fr(1,"x²")} = ${a*a} ${M} 2 = ${ans}`]);}
  let k,m;do{k=R.ri(1,6);m=R.ri(1,6);}while(k===m);
  const num1=`x² ${M} ${k*k}`,den=poly([1,k-m,-k*m]);
  const A=`${fr(`x ${M} ${k}`,`x ${M} ${m}`)}`;
  return T(`${fr(num1,den)} ifadesinin en sade biçimi aşağıdakilerden hangisidir?`,A,
    [fr(`x + ${k}`,`x ${M} ${m}`),fr(`x ${M} ${k}`,`x + ${m}`),fr(`x + ${k}`,`x + ${m}`),fr(`x ${M} ${m}`,`x ${M} ${k}`),fr(`x + ${m}`,`x + ${k}`)],
    [`Pay iki kare farkı: x² ${M} ${k*k} = (x ${M} ${k})(x + ${k})`,`Payda çarpanlarına ayrılır: ${den} = (x + ${k})(x ${M} ${m})`,`(x + ${k}) sadeleşir: ${A}`]);
};
G.denklem=R=>{
  const x0=R.ri(-6,9),a=R.ri(2,6),b=R.ri(1,5),c=R.ri(1,4),p=R.ri(1,7),q=R.ri(1,7);
  if(a-b-c===0)return null;
  const r=a*(x0-p)-b*(x0+q)-c*x0;
  const lhs=`${a}(x ${M} ${p}) ${M} ${b}(x + ${q})`,rhs=r===0?`${c}x`:`${c}x ${r<0?M:"+"} ${Math.abs(r)}`;
  const co=a-b-c,cs=a*p+b*q+r;
  return T(`${lhs} = ${rhs} denkleminin çözümü kaçtır?`,num(x0),nd(x0,[-x0,x0+2,x0-2,a*p+b*q],-20),
    [`Parantezler açılır: ${a}x ${M} ${a*p} ${M} ${b}x ${M} ${b*q} = ${rhs}`,`x'li terimler bir tarafa, sayılar öbür tarafa: ${num(co)}x = ${num(cs)}`,`x = ${num(cs)} : ${pn(co)} = ${num(x0)}`]);
};
G.oran=R=>{
  const a=R.ri(2,5),b=R.ri(2,7),c=R.ri(3,9),k=R.ri(2,8),S=(a+b+c)*k,ans=b*k,ab=new Set([a,b,c]);
  if(ab.size<3)return null;
  return T(`${fr("x",a)} = ${fr("y",b)} = ${fr("z",c)} ve x + y + z = ${S} olduğuna göre y kaçtır?`,num(ans),nd(ans,[a*k,c*k,k,S/b|0,ans+k],1),
    [`Oranların ortak değerine k denir: x = ${a}k, y = ${b}k, z = ${c}k`,`${a}k + ${b}k + ${c}k = ${a+b+c}k = ${S}, k = ${k}`,`y = ${b} · ${k} = ${ans}`]);
};
G.kumeler=R=>{
  const c=R.ri(2,9),a=c+R.ri(3,12),b=c+R.ri(3,12),u=a+b-c,f=R.ri(0,2);
  if(f===0)return T(`s(A) = ${a}, s(B) = ${b} ve s(A ∩ B) = ${c} olduğuna göre s(A ∪ B) kaçtır?`,num(u),nd(u,[a+b,a+b+c,a-c,b-c,u-c],0),
    [`s(A ∪ B) = s(A) + s(B) ${M} s(A ∩ B)`,`${a} + ${b} ${M} ${c} = ${u}`]);
  if(f===1)return T(`s(A ∪ B) = ${u}, s(A) = ${a} ve s(B) = ${b} olduğuna göre s(A ${M} B) kaçtır?`,num(a-c),nd(a-c,[c,b-c,u-a,a,u-b-c],0),
    [`s(A ∩ B) = s(A) + s(B) ${M} s(A ∪ B) = ${a} + ${b} ${M} ${u} = ${c}`,`s(A ${M} B) = s(A) ${M} s(A ∩ B) = ${a} ${M} ${c} = ${a-c}`]);
  const n=R.ri(3,7),ans=2**n-1-n;
  return T(`${n} elemanlı bir kümenin en az iki elemanlı alt kümelerinin sayısı kaçtır?`,num(ans),nd(ans,[2**n,2**n-1,2**n-n,C(n,2),ans-1],0),
    [`${n} elemanlı kümenin alt küme sayısı 2<sup>${n}</sup> = ${2**n}`,`Boş küme (1 tane) ve tek elemanlı alt kümeler (${n} tane) çıkarılır.`,`${2**n} ${M} 1 ${M} ${n} = ${ans}`]);
};
G.fonksiyon=R=>{
  const a=R.ri(-4,5)||2,b=R.ri(-6,6),c=R.ri(-3,4)||3,d=R.ri(-5,5),t=R.ri(-3,4);
  const f=x=>a*x+b,g=x=>c*x+d;
  if(R.r()<.5){const p=R.ri(-3,2),q=p+R.ri(1,4),r=R.ri(-4,6),ans=f(r);
    return T(`f(x) = ax + b doğrusal fonksiyonu için f(${num(p)}) = ${num(f(p))} ve f(${num(q)}) = ${num(f(q))} olduğuna göre f(${num(r)}) kaçtır?`,num(ans),nd(ans,[f(r)+a,a*r,f(r)-b,f(p)+f(q),b*r+a]),
      [`İki denklem: ${cf(p,"a")} + b = ${num(f(p))} ve ${cf(q,"a")} + b = ${num(f(q))}`,`Taraf tarafa çıkarılırsa ${q-p}a = ${num(f(q)-f(p))}, a = ${num(a)}, b = ${num(b)}`,`f(${num(r)}) = ${num(a)} · ${pn(r)} + ${pn(b)} = ${num(ans)}`]);}
  const ans=f(g(t));
  return T(`f(x) = ${lin(a,b)} ve g(x) = ${lin(c,d)} olduğuna göre (f∘g)(${num(t)}) kaçtır?`,num(ans),nd(ans,[g(f(t)),f(t)+g(t),f(t)*g(t),f(t),g(t)]),
    [`Önce içteki fonksiyon: g(${num(t)}) = ${num(g(t))}`,`Sonra f(${num(g(t))}) = ${num(ans)}`]);
};
G.polinom=R=>{
  const cs=[R.ri(1,4),R.ri(-5,5),R.ri(-6,6),R.ri(-9,9)],P=x=>cs.reduce((s,c)=>s*x+c,0),f=R.ri(0,2);
  const Px=poly(cs);
  if(f===0){const k=R.ri(-3,3)||2,ans=P(k);
    return T(`P(x) = ${Px} polinomunun x ${k<0?"+":M} ${Math.abs(k)} ile bölümünden kalan kaçtır?`,num(ans),nd(ans,[P(-k),cs[3],P(1),ans+k]),
      [`Kalan teoremi: x ${k<0?"+":M} ${Math.abs(k)} = 0 yapan x = ${num(k)} değeri polinomda yerine yazılır.`,`P(${num(k)}) = ${num(ans)}`]);}
  if(f===1){const ans=P(1);
    return T(`P(x) = ${Px} polinomunun katsayılar toplamı kaçtır?`,num(ans),nd(ans,[P(-1),cs[3],P(0)+cs[0],ans+1]),
      [`Katsayılar toplamı P(1) ile bulunur.`,`P(1) = ${cs.map(num).join(" + ").replace(/\+ −/g,`${M} `)} = ${num(ans)}`]);}
  const ans=P(1);
  return T(`P(x) = ${Px} olduğuna göre P(x + 1) polinomunun sabit terimi kaçtır?`,num(ans),nd(ans,[cs[3],cs[3]+1,P(-1),P(2)]),
    [`Bir polinomun sabit terimi x = 0 yazılarak bulunur: P(0 + 1) = P(1)`,`P(1) = ${num(ans)}`]);
};
G.ikinci=R=>{
  let r1,r2;do{r1=R.ri(-5,6);r2=R.ri(-5,6);}while(!r1||!r2||r1===r2);
  const S=r1+r2,P=r1*r2,eq=`${poly([1,-S,P])} = 0`;
  if(R.r()<.5){const ans=S*S-2*P;
    return T(`${eq} denkleminin kökleri x₁ ve x₂ olduğuna göre x₁² + x₂² kaçtır?`,num(ans),nd(ans,[S*S,S*S+2*P,S*S-P,2*P,P*P],0),
      [`Kökler toplamı x₁ + x₂ = ${num(S)}, kökler çarpımı x₁ · x₂ = ${num(P)}`,`x₁² + x₂² = (x₁ + x₂)² ${M} 2x₁x₂`,`${S<0?pn(S):S}² ${M} 2 · ${pn(P)} = ${ans}`]);}
  const ans=new Q(S,P);
  return T(`${eq} denkleminin kökleri x₁ ve x₂ olduğuna göre ${fr(1,"x₁")} + ${fr(1,"x₂")} kaçtır?`,sh(ans),qd(ans,[new Q(P,S),new Q(-S,P),new Q(1,S),new Q(S,1),new Q(P,1)]),
    [`${fr(1,"x₁")} + ${fr(1,"x₂")} = ${fr("x₁ + x₂","x₁ · x₂")}`,`x₁ + x₂ = ${num(S)}, x₁ · x₂ = ${num(P)}`,`Sonuç ${sh(ans)}`]);
};
G.p_sayi=R=>{
  const x=R.ri(3,20),a=R.ri(2,5),c=a+R.ri(1,4),b=R.ri(3,15),d=(c-a)*x-b;
  if(d<=0)return null;
  return T(`Bir sayının ${a} katının ${b} fazlası, aynı sayının ${c} katının ${d} eksiğine eşittir. Bu sayı kaçtır?`,num(x),nd(x,[(b+d)/(a+c),b+d,(d-b)/(c-a),x*2],1),
    [`Sayıya x denirse ${a}x + ${b} = ${c}x ${M} ${d}`,`${b} + ${d} = ${c}x ${M} ${a}x, ${b+d} = ${c-a}x`,`x = ${x}`]);
};
G.p_kesir=R=>{
  const p1=R.pick([[1,3],[1,4],[2,5],[1,2],[3,4],[1,5]]),p2=R.pick([[1,3],[2,5],[1,4],[1,2],[3,5]]);
  const k1=new Q(p1[1]-p1[0],p1[1]),k2=new Q(p2[1]-p2[0],p2[1]),kal=k1.mul(k2),m=R.ri(1,6),x=kal.d*m*10,K=kal.mul(x).v;
  return T(`Bir miktar paranın ${fr(p1[0],p1[1])}${EK[p1[0]]} harcanıyor, kalan paranın ${fr(p2[0],p2[1])}${EK[p2[0]]} de harcanınca geriye ${K} TL kalıyor. Başlangıçtaki para kaç TL'dir?`,num(x),
    nd(x,[K*2,K+x/p1[1],x/2,x+K,K/kal.n*kal.d+10,Math.round(K/(1-p1[0]/p1[1]-p2[0]/p2[1]))],1),
    [`Paraya x denir. İlk harcamadan sonra ${sh(k1)}x kalır.`,`İkinci harcamadan sonra ${sh(k1)}x · ${sh(k2)} = ${sh(kal)}x kalır.`,`${sh(kal)}x = ${K}, x = ${x}`]);
};
G.p_yas=R=>{
  for(let g=0;g<40;g++){const y=R.ri(3,15),n=R.ri(2,12),m=R.ri(2,3),k=m+R.ri(1,3);
    if(k*y+n!==m*(y+n))continue;
    return T(`Bir annenin yaşı kızının yaşının ${k} katıdır. ${n} yıl sonra annenin yaşı kızının yaşının ${m} katı olacaktır. Kızın şimdiki yaşı kaçtır?`,num(y),
      nd(y,[y+n,k*y,y*m,n,y-1],1),
      [`Kızın yaşına x denirse annenin yaşı ${k}x olur.`,`${n} yıl sonra: ${k}x + ${n} = ${m}(x + ${n})`,`${k}x + ${n} = ${m}x + ${m*n}, ${k-m}x = ${m*n-n}, x = ${y}`]);}
  // eşitliği sağlayan değerleri doğrudan kur
  const m=R.ri(2,3),k=m+1,n=R.ri(2,8),y=n*(m-1)/(k-m);
  return T(`Bir annenin yaşı kızının yaşının ${k} katıdır. ${n} yıl sonra annenin yaşı kızının yaşının ${m} katı olacaktır. Kızın şimdiki yaşı kaçtır?`,num(y),
    nd(y,[y+n,k*y,y*m,n+1],1),
    [`Kızın yaşına x denirse annenin yaşı ${k}x olur.`,`${n} yıl sonra: ${k}x + ${n} = ${m}(x + ${n})`,`${k}x ${M} ${m}x = ${m*n} ${M} ${n}, x = ${y}`]);
};
G.p_isci=R=>{
  const pairs=[[3,6,2],[4,12,3],[6,12,4],[10,15,6],[12,24,8],[20,30,12],[6,30,5],[12,36,9],[15,10,6],[8,24,6],[18,9,6],[14,35,10]];
  const [a,b,t]=R.pick(pairs);
  if(R.r()<.5)return T(`Bir işi A tek başına ${a} günde, B tek başına ${b} günde bitirebiliyor. İkisi birlikte bu işi kaç günde bitirir?`,num(t),
    nd(t,[a+b,(a+b)/2,Math.abs(a-b),Math.min(a,b)-1],1),
    [`A bir günde işin ${fr(1,a)}'ini, B ${fr(1,b)}'ini yapar.`,`Birlikte bir günde ${fr(1,a)} + ${fr(1,b)} = ${sh(new Q(1,a).add(new Q(1,b)))} yaparlar.`,`İş ${t} günde biter.`]);
  return T(`A ve B birlikte bir işi ${t} günde bitiriyor. A tek başına bu işi ${a} günde bitirebildiğine göre B tek başına kaç günde bitirir?`,num(b),
    nd(b,[a-t,a+t,2*t,a*t/(a+t)|0,Math.abs(a-t)*2],1),
    [`Birlikte bir günde işin ${fr(1,t)}'i, A tek başına ${fr(1,a)}'i yapılır.`,`B'nin bir günde yaptığı: ${fr(1,t)} ${M} ${fr(1,a)} = ${sh(new Q(1,t).sub(new Q(1,a)))}`,`B işi ${b} günde bitirir.`]);
};
G.p_yuzde=R=>{
  const P=R.pick([200,400,500,800,1000,1200,1500,2000,2500]),p=R.pick([10,20,25,30,40,50]),q=R.pick([10,20,25,30,40,50]);
  const ans=new Q(P).mul(new Q(100+p,100)).mul(new Q(100-q,100));if(!ans.int)return null;
  return T(`Fiyatı ${P} TL olan bir ürüne önce %${p} zam, ardından yeni fiyat üzerinden %${q} indirim yapılıyor. Ürünün son fiyatı kaç TL'dir?`,num(ans.v),
    nd(ans.v,[P*(100+p-q)/100,P,P*(100+p)/100,P*(100-q)/100,ans.v+P*p/100]),
    [`Zamlı fiyat: ${P} · ${fr(100+p,100)} = ${P*(100+p)/100}`,`İndirimli fiyat: ${P*(100+p)/100} · ${fr(100-q,100)} = ${ans.v}`]);
};
G.p_kar=R=>{
  const c=R.pick([80,120,160,200,240,300,400,480,600]),p=R.pick([10,20,25,40,50]),S=new Q(c).mul(new Q(100+p,100));if(!S.int)return null;
  if(R.r()<.5)return T(`Bir ürün %${p} kârla ${S.v} TL'ye satılıyor. Bu ürünün maliyeti kaç TL'dir?`,num(c),
    nd(c,[S.v*(100-p)/100,S.v-p,S.v-c*p/100+c/10,c+10,c-20],1),
    [`Maliyete x denirse x · ${fr(100+p,100)} = ${S.v}`,`x = ${S.v} · ${fr(100,100+p)} = ${c}`]);
  const z=R.pick([10,20,25]),S2=new Q(c).mul(new Q(100-z,100));if(!S2.int)return null;
  const fark=S.v-S2.v;
  return T(`Maliyeti ${c} TL olan bir ürün %${p} kârla satılırsa kazanılan para ile %${z} zararla satılırsa elde edilen para arasındaki fark kaç TL'dir?`,num(fark),
    nd(fark,[c*p/100,c*z/100,c*(p-z)/100,S.v,fark+c/10],1),
    [`Kârlı satış: ${c} · ${fr(100+p,100)} = ${S.v}`,`Zararlı satış: ${c} · ${fr(100-z,100)} = ${S2.v}`,`Fark ${S.v} ${M} ${S2.v} = ${fark}`]);
};
G.p_karisim=R=>{
  for(let g=0;g<40;g++){const a=R.pick([10,20,25,30,40]),x=R.pick([100,200,300,400,500,600]),y=R.pick([100,200,300,400,500]);
    const t=a*x/100,o=new Q(t*100,x+y);if(!o.int)continue;
    return T(`Tuz oranı %${a} olan ${x} gram tuzlu suya ${y} gram saf su ekleniyor. Yeni karışımın tuz oranı yüzde kaçtır?`,"%"+o.v,
      nd(o.v,[a-y/10,a/2,a*x/y|0,t,o.v*2],1).map(s=>"%"+s),
      [`Tuz miktarı: ${x} · ${fr(a,100)} = ${t} gram`,`Yeni karışım ${x} + ${y} = ${x+y} gram`,`Oran: ${fr(t,x+y)} = %${o.v}`]);}
  return null;
};
G.p_hareket=R=>{
  const v1=R.pick([40,50,60,70,80]),v2=R.pick([30,40,50,60,90]),t=R.ri(2,6);
  if(R.r()<.5||v1===v2){const D=(v1+v2)*t;
    return T(`Aralarında ${D} km bulunan iki araç saatteki hızları ${v1} km ve ${v2} km olacak şekilde aynı anda birbirine doğru hareket ediyor. Kaç saat sonra karşılaşırlar?`,num(t),
      nd(t,[D/Math.abs(v1-v2)|0,t*2,t+1,Math.round(D/v1)],1),
      [`Birbirine doğru gidildiğinde yaklaşma hızı ${v1} + ${v2} = ${v1+v2} km/sa`,`t = ${D} : ${v1+v2} = ${t} saat`]);}
  const hi=Math.max(v1,v2),lo=Math.min(v1,v2),D=(hi-lo)*t;
  return T(`Aynı yönde ilerleyen iki araçtan hızı ${hi} km/sa olan, ${D} km önündeki ${lo} km/sa hızla giden araca kaç saat sonra yetişir?`,num(t),
    nd(t,[Math.round(D/(hi+lo))||t+2,t*2,t+1,Math.round(D/lo)],1),
    [`Aynı yönde gidildiğinde aradaki mesafe saatte ${hi} ${M} ${lo} = ${hi-lo} km kapanır.`,`t = ${D} : ${hi-lo} = ${t} saat`]);
};
G.perm=R=>{
  const f=R.ri(0,2);
  if(f===0){const n=R.ri(4,6),ans=2*fact(n-1);
    return T(`${n} kişi, belirli iki kişi yan yana olmak koşuluyla düz bir sırada kaç farklı şekilde oturabilir?`,num(ans),
      nd(ans,[fact(n),fact(n-1),fact(n)-ans,2*fact(n-2),fact(n-1)/2],1),
      [`Yan yana olacak iki kişi tek kişi gibi düşünülür: ${n-1} birim ${n-1}! = ${fact(n-1)} şekilde sıralanır.`,`İkili kendi arasında 2! = 2 şekilde yer değiştirir.`,`${fact(n-1)} · 2 = ${ans}`]);}
  if(f===1){const k=R.ri(4,7),ds=R.sh([1,2,3,4,5,6,7,8,9]).slice(0,k).sort((a,b)=>a-b),ans=k*(k-1)*(k-2);
    return T(`{${ds.join(", ")}} kümesinin elemanları kullanılarak rakamları farklı üç basamaklı kaç sayı yazılabilir?`,num(ans),
      nd(ans,[k**3,C(k,3),k*(k-1),k*(k-1)*(k-2)/2,(k-1)**3],1),
      [`Yüzler basamağı için ${k}, onlar için ${k-1}, birler için ${k-2} seçenek vardır.`,`${k} · ${k-1} · ${k-2} = ${ans}`]);}
  const w=R.pick(["KALEM","SINAV","DEFTER","KİTAP","OKUL","BAHÇE"]),cnt={};[...w].forEach(c=>cnt[c]=(cnt[c]||0)+1);
  let den=1;Object.values(cnt).forEach(v=>den*=fact(v));const ans=fact(w.length)/den;
  return T(`${w} kelimesinin harfleri yer değiştirilerek anlamlı ya da anlamsız kaç farklı kelime yazılabilir?`,num(ans),
    nd(ans,[fact(w.length),fact(w.length-1),ans*2,ans/2|0,C(w.length,2)],1),
    [`${w.length} harf ${w.length}! = ${fact(w.length)} şekilde sıralanır.`,den>1?`Tekrar eden harfler için ${Object.values(cnt).filter(v=>v>1).map(v=>v+"!").join(" · ")} = ${den} ile bölünür: ${ans}`:`Tekrar eden harf yoktur; sonuç ${ans}`]);
};
G.komb=R=>{
  if(R.r()<.5){const n=R.ri(6,10),r=R.ri(2,4),ans=C(n,r);
    return T(`${n} kişilik bir gruptan ${r} kişilik bir komisyon kaç farklı şekilde seçilebilir?`,num(ans),nd(ans,[fact(n)/fact(n-r),C(n,r-1),n*r,C(n-1,r)],1),
      [`Seçimde sıra önemli olmadığından kombinasyon kullanılır.`,`C(${n}, ${r}) = ${fact(n)/fact(n-r)} : ${r}! = ${ans}`]);}
  const a=R.ri(3,6),b=R.ri(3,6),x=R.ri(1,2),y=3-x,ans=C(a,x)*C(b,y);
  return T(`${a} kadın ve ${b} erkek arasından ${x} kadın ve ${y} erkekten oluşan 3 kişilik bir ekip kaç farklı şekilde seçilebilir?`,num(ans),
    nd(ans,[C(a+b,3),C(a,x)+C(b,y),C(a,y)*C(b,x),a*b,ans*2],1),
    [`Kadınlar C(${a}, ${x}) = ${C(a,x)} şekilde, erkekler C(${b}, ${y}) = ${C(b,y)} şekilde seçilir.`,`Çarpma ilkesi: ${C(a,x)} · ${C(b,y)} = ${ans}`]);
};
G.olasilik=R=>{
  const f=R.ri(0,2);
  if(f===0){const r=R.ri(3,7),b=R.ri(2,6),n=r+b,ans=new Q(r*(r-1),n*(n-1));
    return T(`Bir torbada ${r} kırmızı ve ${b} mavi top vardır. Torbadan geri bırakılmadan art arda iki top çekiliyor. İki topun da kırmızı olma olasılığı kaçtır?`,sh(ans),
      qp(ans,[new Q(r*r,n*n),new Q(r,n),new Q(r-1,n-1),new Q(2*r,n),new Q(b*(b-1),n*(n-1))]),
      [`İlk topun kırmızı olma olasılığı ${fr(r,n)}`,`Bir kırmızı çekildikten sonra ikincinin kırmızı olma olasılığı ${fr(r-1,n-1)}`,`${fr(r,n)} · ${fr(r-1,n-1)} = ${sh(ans)}`]);}
  if(f===1){const s=R.ri(3,11);let c=0;const L=[];for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i+j===s){c++;L.push(`(${i}, ${j})`);}
    const ans=new Q(c,36);
    return T(`İki zar birlikte atılıyor. Üst yüze gelen sayıların toplamının ${s} olma olasılığı kaçtır?`,sh(ans),
      qp(ans,[new Q(1,6),new Q(c,12),new Q(c+1,36),new Q(c-1,36),new Q(1,s)]),
      [`Tüm durumlar 6 · 6 = 36`,`Toplamı ${s} olanlar: ${L.join(", ")} (${c} tane)`,`Olasılık ${fr(c,36)} = ${sh(ans)}`]);}
  const n=R.ri(10,30),k=R.pick([2,3,4,5]),c=Math.floor(n/k),ans=new Q(c,n);
  return T(`1, 2, 3, …, ${n} numaralı kartlardan rastgele biri çekiliyor. Çekilen kartın numarasının ${k} ile tam bölünebilen bir sayı olma olasılığı kaçtır?`,sh(ans),
    qp(ans,[new Q(1,k),new Q(c+1,n),new Q(c,n+1),new Q(k,n),new Q(c-1,n)]),
    [`${k} ile tam bölünebilenler: ${k}, ${2*k}, …, ${c*k} (${c} tane)`,`Olasılık ${fr(c,n)} = ${sh(ans)}`]);
};
G.istatistik=R=>{
  const sh=x=>{x=F(x);return x.d===2?dec(x,1):SH(x);};
  const qdl=(ans,c)=>{const A=sh(ans),out=[],seen=new Set([A]);for(const x of [...c,ans.add(1),ans.sub(1),ans.add(2),ans.sub(2),ans.add(new Q(1,2))]){const s=sh(x);if(!seen.has(s)){seen.add(s);out.push(s);}}return out;};
  const n=R.pick([5,6,7]),L=[];for(let i=0;i<n;i++)L.push(R.ri(2,20));
  const f=R.ri(0,2),s=[...L].sort((a,b)=>a-b),sum=L.reduce((a,b)=>a+b,0);
  const med=n%2?new Q(s[(n-1)/2]):new Q(s[n/2-1]+s[n/2],2),mean=new Q(sum,n);
  if(f===0){if(!mean.int)return null;
    return T(`${L.join(", ")} veri grubunun aritmetik ortalaması kaçtır?`,sh(mean),qdl(mean,[med,new Q(sum,n-1),new Q(s[n-1]-s[0]),new Q(sum,n+1)]),
      [`Veriler toplanır: ${L.join(" + ")} = ${sum}`,`Veri sayısına bölünür: ${sum} : ${n} = ${sh(mean)}`]);}
  if(f===1)return T(`${L.join(", ")} veri grubunun medyanı kaçtır?`,sh(med),qdl(med,[mean,new Q(L[(n-1)>>1]),new Q(s[0]+s[n-1],2),new Q(s[n-1]-s[0])]),
    [`Veriler küçükten büyüğe sıralanır: ${s.join(", ")}`,n%2?`Veri sayısı tek; ortadaki değer ${sh(med)}`:`Veri sayısı çift; ortadaki iki değerin ortalaması (${s[n/2-1]} + ${s[n/2]}) : 2 = ${sh(med)}`]);
  const ans=s[n-1]-s[0];
  return T(`${L.join(", ")} veri grubunun açıklığı (ranjı) kaçtır?`,num(ans),nd(ans,[s[n-1],s[n-1]+s[0],ans+1,ans-1,sum/n|0],0),
    [`Açıklık = en büyük değer ${M} en küçük değer`,`${s[n-1]} ${M} ${s[0]} = ${ans}`]);
};
G.aci=R=>{
  for(let g=0;g<60;g++){const a=R.ri(1,4),b=R.ri(1,4),c=R.ri(1,4),p=R.ri(-20,30),q=R.ri(-20,30),x=R.ri(10,30);
    const r=180-(a+b+c)*x-p-q,A=a*x+p,B=b*x+q,Cc=c*x+r;if(A<=10||B<=10||Cc<=10||r<-30||r>60)continue;
    const big=Math.max(A,B,Cc),askBig=R.r()<.5,ans=askBig?big:x;
    const e=(k,m)=>`${k===1?"":k}x${m?(m<0?` ${M} ${-m}`:` + ${m}`):""}`;
    return T(`ABC üçgeninde m(Â) = ${e(a,p)}, m(B̂) = ${e(b,q)} ve m(Ĉ) = ${e(c,r)} derecedir. ${askBig?"Üçgenin en büyük açısı kaç derecedir?":"x kaçtır?"}`,num(ans),
      nd(ans,askBig?[A,B,Cc,x,180-big]:[x+5,x-5,A,big],1),
      [`Üçgenin iç açıları toplamı 180°: ${e(a,p)} + ${e(b,q)} + ${e(c,r)} = 180`,`${a+b+c}x + ${p+q+r} = 180, x = ${x}`,`Açılar ${A}°, ${B}°, ${Cc}°${askBig?`; en büyüğü ${big}°`:""}`]);}
  return null;
};
G.pisagor=R=>{
  const [p,q,h]=R.pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15]]),k=R.ri(1,3),a=p*k,b=q*k,c=h*k,f=R.ri(0,1);
  if(f===0)return T(`Dik kenar uzunlukları ${a} cm ve ${b} cm olan dik üçgenin hipotenüsü kaç cm'dir?`,num(c),nd(c,[a+b,b+1,c+k,(a+b)/2|0],1),
    [`Pisagor: hipotenüs² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}`,`Hipotenüs ${c} cm`]);
  return T(`Hipotenüsü ${c} cm, bir dik kenarı ${a} cm olan dik üçgenin alanı kaç cm²'dir?`,num(a*b/2),nd(a*b/2,[a*b,a*c/2,c*b/2,a+b+c],1),
    [`Diğer dik kenar: ${c}² ${M} ${a}² = ${c*c-a*a}, kenar ${b} cm`,`Alan = ${fr(`${a} · ${b}`,2)} = ${a*b/2} cm²`]);
};
G.ucgenalan=R=>{
  if(R.r()<.5){const a=R.pick([2,4,6,8,10,12]),k=a*a/4;
    return T(`Bir kenarı ${a} cm olan eşkenar üçgenin alanı kaç cm²'dir?`,kr(k,3),[kr(k*2,3),kr(a*a/2,3),kr(k,2),num(k),kr(a,3)].filter((v,i,arr)=>v!==kr(k,3)&&arr.indexOf(v)===i),
      [`Eşkenar üçgenin alanı ${fr(`a²${rt(3)}`,4)} formülüyle bulunur.`,`${fr(`${a}² ${rt(3)}`,4)} = ${kr(k,3)} cm²`]);}
  const a=R.ri(4,16),h=R.ri(3,12),A=new Q(a*h,2);
  return T(`ABC üçgeninde BC kenarı ${a} cm ve A köşesinden BC'ye çizilen yükseklik ${h} cm'dir. Üçgenin alanı kaç cm²'dir?`,sh(A),qd(A,[new Q(a*h),new Q(a+h),new Q(a*h,3),A.add(a)]),
    [`Üçgenin alanı = ${fr("taban · yükseklik",2)}`,`${fr(`${a} · ${h}`,2)} = ${sh(A)} cm²`]);
};
G.dortgen=R=>{
  const f=R.ri(0,2);
  if(f===0){const k=R.ri(2,8),u=R.ri(1,4),v=u+R.ri(1,3);if(gcd(u,v)!==1)return null;const a=u*k,b=v*k,P=2*(a+b);
    return T(`Kısa kenarının uzun kenarına oranı ${fr(u,v)} olan dikdörtgenin çevresi ${P} cm'dir. Bu dikdörtgenin alanı kaç cm²'dir?`,num(a*b),
      nd(a*b,[P*u,(a+b)*(a+b),a*b*2,u*v*k,a*a],1),
      [`Kenarlar ${u}k ve ${v}k olsun: 2(${u}k + ${v}k) = ${P}, k = ${k}`,`Kenarlar ${a} cm ve ${b} cm; alan ${a} · ${b} = ${a*b} cm²`]);}
  if(f===1){const a=R.ri(2,12),d=a; // köşegen a√2
    return T(`Köşegen uzunluğu ${kr(d,2)} cm olan karenin alanı kaç cm²'dir?`,num(a*a),nd(a*a,[2*a*a,a*a/2|0,4*a,a],1),
      [`Kenarı a olan karenin köşegeni a${rt(2)} olur, bu yüzden a = ${a}`,`Alan ${a}² = ${a*a} cm²`]);}
  const a=R.ri(5,15),h=R.ri(3,10),b=h+R.ri(1,5);
  return T(`Bir paralelkenarın bir kenarı ${a} cm, bu kenara ait yüksekliği ${h} cm, diğer kenarı ${b} cm'dir. Paralelkenarın alanı kaç cm²'dir?`,num(a*h),
    nd(a*h,[a*b,a*h/2,2*(a+b),b*h],1),
    [`Paralelkenarın alanı = taban · o tabana ait yükseklik`,`${a} · ${h} = ${a*h} cm² (diğer kenar ${b} cm alan hesabında kullanılmaz)`]);
};
G.cember=R=>{
  const r=R.ri(2,10),f=R.ri(0,2);
  if(f===0)return T(`Yarıçapı ${r} cm olan dairenin alanı kaç cm²'dir? (π = 3 alınız)`,num(3*r*r),nd(3*r*r,[6*r,3*r,9*r*r,r*r,12*r*r],1),
    [`Daire alanı πr²`,`3 · ${r}² = ${3*r*r} cm²`]);
  if(f===1){const Cc=6*r;return T(`Çevresi ${Cc} cm olan dairenin alanı kaç cm²'dir? (π = 3 alınız)`,num(3*r*r),nd(3*r*r,[Cc*Cc/3|0,6*r*r,Cc*2,r*r],1),
    [`Çevre 2πr: 2 · 3 · r = ${Cc}, r = ${r}`,`Alan πr² = 3 · ${r*r} = ${3*r*r} cm²`]);}
  const rr=R.ri(1,5)*2,A=3*rr*rr/4;
  return T(`Yarıçapı ${rr} cm olan çeyrek dairenin alanı kaç cm²'dir? (π = 3 alınız)`,num(A),nd(A,[3*rr*rr,3*rr*rr/2,3*rr/2,A*2],1),
    [`Tam dairenin alanı 3 · ${rr}² = ${3*rr*rr} cm²`,`Çeyrek daire bunun dörtte biri: ${A} cm²`]);
};
G.kati=R=>{
  if(R.r()<.5){const a=R.ri(2,9),b=R.ri(2,9),c=R.ri(2,9),A=2*(a*b+b*c+a*c);
    return T(`Ayrıt uzunlukları ${a} cm, ${b} cm ve ${c} cm olan dikdörtgenler prizmasının yüzey alanı kaç cm²'dir?`,num(A),nd(A,[a*b*c,a*b+b*c+a*c,4*(a+b+c),A+a*b],1),
      [`Yüzey alanı = 2(ab + bc + ac)`,`2(${a*b} + ${b*c} + ${a*c}) = ${A} cm²`]);}
  const a=R.ri(2,6),V=a**3;
  return T(`Hacmi ${V} cm³ olan küpün yüzey alanı kaç cm²'dir?`,num(6*a*a),nd(6*a*a,[4*a*a,a*a,12*a,V/a|0,6*a],1),
    [`Küpün hacmi a³ = ${V}, a = ${a}`,`Yüzey alanı 6a² = 6 · ${a*a} = ${6*a*a} cm²`]);
};
G.analitik=R=>{
  const f=R.ri(0,2);
  if(f===0){let x1,x2,y1,y2;do{x1=R.ri(-5,5);x2=R.ri(-5,6);y1=R.ri(-6,6);y2=R.ri(-6,6);}while(x1===x2||y1===y2);
    const m=new Q(y2-y1,x2-x1);
    return T(`A(${num(x1)}, ${num(y1)}) ve B(${num(x2)}, ${num(y2)}) noktalarından geçen doğrunun eğimi kaçtır?`,sh(m),qd(m,[new Q(x2-x1,y2-y1),new Q(y2+y1,x2+x1||1),m.mul(-1),new Q(y2-y1)]),
      [`Eğim = ${fr("y₂ − y₁","x₂ − x₁")}`,`${fr(`${num(y2)} ${M} ${pn(y1)}`,`${num(x2)} ${M} ${pn(x1)}`)} = ${sh(m)}`]);}
  if(f===1){const [p,q,h]=R.pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]),x1=R.ri(-4,4),y1=R.ri(-4,4),sx=R.pick([1,-1]),sy=R.pick([1,-1]),x2=x1+sx*p,y2=y1+sy*q;
    return T(`A(${num(x1)}, ${num(y1)}) ve B(${num(x2)}, ${num(y2)}) noktaları arasındaki uzaklık kaç birimdir?`,num(h),nd(h,[p+q,h+1,h-1,p*q/2],1),
      [`|AB| = ${rt("(x₂ − x₁)² + (y₂ − y₁)²")}`,`${rt(`${p}² + ${q}²`)} = ${rt(p*p+q*q)} = ${h}`]);}
  const x1=R.ri(-8,8),y1=R.ri(-8,8),x2=x1+2*R.ri(-4,4),y2=y1+2*R.ri(-4,4),mx=(x1+x2)/2,my=(y1+y2)/2,ans=mx+my;
  return T(`A(${num(x1)}, ${num(y1)}) ve B(${num(x2)}, ${num(y2)}) noktalarını birleştiren doğru parçasının orta noktası (a, b) olduğuna göre a + b kaçtır?`,num(ans),
    nd(ans,[x1+x2+y1+y2,mx-my,mx,my,ans+1]),
    [`Orta nokta (${fr("x₁ + x₂",2)}, ${fr("y₁ + y₂",2)}) = (${num(mx)}, ${num(my)})`,`a + b = ${num(ans)}`]);
};

/* ---- konular ---- */
const K=[
 ["Sayılar",[["temel","Temel kavramlar ve işlem önceliği"],["basamak","Basamak analizi"],["bolunebilme","Bölünebilme kuralları"],["bolme","Bölme ve kalan"],["ebob","EBOB ve EKOK"],["rasyonel","Rasyonel sayılar"],["ondalik","Ondalık sayılar"],["esitsizlik","Basit eşitsizlikler"],["mutlak","Mutlak değer"],["uslu","Üslü sayılar"],["koklu","Köklü sayılar"]]],
 ["Cebir",[["carpan","Çarpanlara ayırma ve özdeşlikler"],["denklem","Birinci dereceden denklemler"],["oran","Oran ve orantı"],["kumeler","Kümeler"],["fonksiyon","Fonksiyonlar"],["polinom","Polinomlar"],["ikinci","İkinci dereceden denklemler"]]],
 ["Problemler",[["p_sayi","Sayı problemleri"],["p_kesir","Kesir problemleri"],["p_yas","Yaş problemleri"],["p_isci","İşçi problemleri"],["p_yuzde","Yüzde problemleri"],["p_kar","Kâr ve zarar problemleri"],["p_karisim","Karışım problemleri"],["p_hareket","Hareket problemleri"]]],
 ["Sayma ve olasılık",[["perm","Permütasyon"],["komb","Kombinasyon"],["olasilik","Olasılık"],["istatistik","Veri ve istatistik"]]],
 ["Geometri",[["aci","Üçgende açılar"],["pisagor","Dik üçgen ve Pisagor"],["ucgenalan","Üçgende alan"],["dortgen","Dörtgenler"],["cember","Çember ve daire"],["kati","Katı cisimler"],["analitik","Analitik geometri"]]]
];
const LETTERS="ABCDE";
function make(id,seed){
  for(let t=0;t<30;t++){
    const r=rng((seed+t*1000003)>>>0);
    const R={r,ri:(a,b)=>a+Math.floor(r()*(b-a+1)),pick:a=>a[Math.floor(r()*a.length)],sh:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}};
    let x;try{x=G[id](R);}catch(e){x=null;}
    if(!x||!x.a||x.a.includes("NaN")||x.a.includes("Infinity"))continue;
    const ds=[];for(const d of x.d)if(d&&d!==x.a&&!ds.includes(d)&&!/NaN|Infinity|undefined/.test(d))ds.push(d);
    if(ds.length<4)continue;
    const opts=R.sh([x.a,...ds.slice(0,4)]);
    return {id,seed,q:x.q,opts,ans:opts.indexOf(x.a),s:x.s};
  }
  return null;
}
return {K,G,make,LETTERS,ids:K.flatMap(g=>g[1].map(t=>t[0])),name:Object.fromEntries(K.flatMap(g=>g[1]))};
})();
if(typeof module!=="undefined")module.exports=TYT;
