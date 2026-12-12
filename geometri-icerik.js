/* Geometri (TYT, en baştan) — şekil çizimi, ders kartları ve soru üreticileri */
"use strict";
const GEO=(()=>{
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,k)=>[a[0]*k,a[1]*k],len=a=>Math.hypot(a[0],a[1]),unit=a=>mul(a,1/(len(a)||1));
const mid=(a,b)=>mul(add(a,b),.5),cen=P=>mul(P.reduce(add,[0,0]),1/P.length);
const f1=n=>Math.round(n*10)/10,rad=d=>d*Math.PI/180,dir=d=>[Math.cos(rad(d)),-Math.sin(rad(d))];
const deg=n=>n+"°";
/* ---- çizim ---- */
const svg=(s,h=210)=>`<svg class="fig" viewBox="0 0 320 ${h}" role="img" aria-label="Şekil">${s}</svg>`;
const pg=(p,c="shape")=>`<polygon class="${c}" points="${p.map(q=>f1(q[0])+","+f1(q[1])).join(" ")}"/>`;
const ln=(a,b,c="ln")=>`<line class="${c}" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"/>`;
const tx=(p,s,c="lb")=>`<text class="${c}" x="${f1(p[0])}" y="${f1(p[1])}">${s}</text>`;
function arc(v,a,b,t,r=22,c="ar"){
  const a1=Math.atan2(a[1]-v[1],a[0]-v[0]);let d=Math.atan2(b[1]-v[1],b[0]-v[0])-a1;while(d>Math.PI)d-=2*Math.PI;while(d<=-Math.PI)d+=2*Math.PI;
  const s=[v[0]+r*Math.cos(a1),v[1]+r*Math.sin(a1)],e=[v[0]+r*Math.cos(a1+d),v[1]+r*Math.sin(a1+d)],m=a1+d/2,lr=r+14+(Math.abs(d)<.7?9:0)+(Math.abs(d)<.45?8:0)+(String(t).length>3?8:0)+(String(t).length>5?16:0);
  return `<path class="${c}" d="M${f1(s[0])} ${f1(s[1])}A${r} ${r} 0 0 ${d>0?1:0} ${f1(e[0])} ${f1(e[1])}"/>`+(t!=null?tx([v[0]+lr*Math.cos(m),v[1]+lr*Math.sin(m)],t,c==="ar x"?"lb x":"lb"):"");
}
function rmk(v,a,b,s=11){const u=mul(unit(sub(a,v)),s),w=mul(unit(sub(b,v)),s),p=add(v,u),q=add(p,w),r=add(v,w);return `<path class="ar" d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}L${f1(r[0])} ${f1(r[1])}"/>`;}
const sideLab=(a,b,c,t,x)=>{const n=unit(sub(mid(a,b),c));return tx(add(mid(a,b),mul(n,14+Math.abs(n[0])*String(t).length*3.6)),t,x?"lb x":"lb");};
const vLab=(p,c,t)=>tx(add(p,mul(unit(sub(p,c)),14)),t,"vl");
function tick(a,b){const m=mid(a,b),d=unit(sub(b,a)),n=[-d[1],d[0]];return ln(add(m,mul(n,6)),sub(m,mul(n,6)),"tk");}
function fit(P,pad=38,W=320,H=210){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of P){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);}
  const s=Math.min((W-2*pad)/((x1-x0)||1),(H-2*pad)/((y1-y0)||1)),ox=(W-s*(x1-x0))/2,oy=(H-s*(y1-y0))/2;return P.map(p=>[ox+s*(p[0]-x0),oy+s*(p[1]-y0)]);}
const triRaw=(al,be)=>{const g=180-al-be,ac=Math.sin(rad(be))/Math.sin(rad(g));return [[0,0],[1,0],mul(dir(al),ac)];};
const tri=(al,be)=>fit(triRaw(al,be));
const iso=b=>{const [a,c,t]=tri(b,b);return [t,a,c];}; // A tepe, B sol, C sağ
function rightP(a,b){let da=a,db=b;if(da>2.2*db)da=2.2*db;if(db>2.2*da)db=2.2*da;return fit([[0,0],[db,0],[0,-da]],56);} // A dik köşe, AB=b, AC=a
function T(P,o={}){const [A,B,C]=P,c=cen(P),Q=[[A,B,C],[B,C,A],[C,A,B]];let s=pg(P);
  const an=o.ang||[];Q.forEach((q,i)=>{if(o.right===i)s+=rmk(q[0],q[1],q[2]);else if(an[i]!=null)s+=arc(q[0],q[1],q[2],an[i],22,o.x===i?"ar x":"ar");});
  const sd=o.sides||[];Q.forEach((q,i)=>{if(sd[i]!=null)s+=sideLab(q[0],q[1],q[2],sd[i],o.xs===i);});
  (o.ticks||[]).forEach(i=>{s+=tick(Q[i][0],Q[i][1]);});
  if(o.v!==false)s+=vLab(A,c,"A")+vLab(B,c,"B")+vLab(C,c,"C");return s;}
/* ---- hazır şekiller ---- */
const angFig=a=>{const V=[60,175],R=[285,175],I=add(V,mul(dir(a),a>100?150:185));return ln(V,R)+ln(V,I)+arc(V,R,I,deg(a),30);};
const fDik=()=>{const V=[90,175],R=[270,175],U=[90,35];return ln(V,R)+ln(V,U)+rmk(V,R,U,16);};
const fDuz=()=>{const V=[160,150],R=[290,150],L=[30,150],U=[160,100];return ln(L,R)+`<circle class="dt" cx="160" cy="150" r="4"/>`+arc(V,R,U,null,40)+arc(V,U,L,null,40)+tx([160,92],"180°");};
const fTum=(a,la,lx)=>{const V=[75,185],R=[290,185],U=[75,25],I=add(V,mul(dir(a),170));return ln(V,R)+ln(V,U)+ln(V,I)+rmk(V,R,U,9)+arc(V,R,I,la,44)+arc(V,I,U,lx,44,"ar x");};
const fBut=(a,la,lx)=>{const V=[160,170],R=[295,170],L=[25,170],I=add(V,mul(dir(a),135));return ln(L,R)+ln(V,I)+arc(V,R,I,la,28)+arc(V,I,L,lx,28,"ar x");};
const fTers=(a,v)=>{const V=[160,105],R=[295,105],L=[25,105],P=add(V,mul(dir(a),110)),Q=add(V,mul(dir(a+180),110));
  return ln(L,R)+ln(P,Q)+arc(V,R,P,deg(a),30)+(v?arc(V,P,L,"x",24,"ar x"):arc(V,L,Q,"x",30,"ar x"));};
const fUc=(a,b)=>{const V=[160,170],R=[295,170],L=[25,170],I=add(V,mul(dir(a),130)),J=add(V,mul(dir(180-b),130));return ln(L,R)+ln(V,I)+ln(V,J)+arc(V,R,I,deg(a),34)+arc(V,I,J,"x",26,"ar x")+arc(V,J,L,deg(b),34);};
function fPar(th,type,la,lx){
  const ct=Math.cos(rad(th))/Math.sin(rad(th)),Tp=[160+40*ct,70],Bm=[160-40*ct,150],u=dir(th),d=mul(u,-1),k=42/Math.sin(rad(th));
  const U=add(Tp,mul(u,k)),D=add(Bm,mul(d,k)),r=[1,0],l=[-1,0],at=(O,v)=>add(O,mul(v,30));
  let s=ln([20,70],[300,70])+ln([20,150],[300,150])+ln(U,D)+tx([306,58],"d₁","vl")+tx([306,138],"d₂","vl")
    +`<path class="ar" d="M262 64l8 6l-8 6M262 144l8 6l-8 6"/>`;
  if(type===0)s+=arc(Tp,at(Tp,r),at(Tp,u),la,22);else if(type===1)s+=arc(Tp,at(Tp,l),at(Tp,d),la,22);else s+=arc(Tp,at(Tp,r),at(Tp,d),la,22);
  return s+arc(Bm,at(Bm,r),at(Bm,u),lx,22,"ar x");
}
function fDis(a,c,la,lc,lx){const R=triRaw(a,180-a-c),D=add(R[1],[.32,0]),F=fit([...R,D]),[A,B,C,Dd]=F;return T([A,B,C],{ang:[la,null,lc]})+ln(B,Dd)+arc(B,Dd,C,lx,22,"ar x")+tx(add(Dd,[8,-10]),"D","vl");}
function fAlt(b,h,p,lb,lh,ls){const F=fit([[0,0],[b,0],[p*b,-h],[p*b,0]]),[A,B,C,H]=F;
  return pg([A,B,C])+ln(C,H,"dsh")+rmk(H,B,C,9)+sideLab(A,B,C,lb)+tx(add(mid(C,H),[lh.length>3?20:14,0]),lh,lh==="x"?"lb x":"lb")+(ls?sideLab(C,A,B,ls):"")+vLab(A,cen([A,B,C]),"A")+vLab(B,cen([A,B,C]),"B")+vLab(C,cen([A,B,C]),"C");}
function fIsoH(c,a,h,lc,lb,lh){const F=fit([[a,-h],[0,0],[2*a,0],[a,0]]),[A,B,C,H]=F,g=cen([A,B,C]);
  return pg([A,B,C])+ln(A,H,"dsh")+rmk(H,C,A,9)+tick(A,B)+tick(C,A)+sideLab(A,B,C,lc)+tx(add(mid(B,C),[0,29]),lb)+tx(add(mid(A,H),[lh.length>3?20:13,6]),lh,lh==="x"?"lb x":"lb")+vLab(A,g,"A")+vLab(B,g,"B")+vLab(C,g,"C")+tx(add(H,[0,13]),"H","vl");}
function fRect(a,b,x){const F=fit([[0,0],[b,0],[b,-a],[0,-a]],44),[A,B,C,D]=F;return pg(F)+ln(A,C,"dsh")+rmk(B,A,C,9)+sideLab(A,B,C,b+" cm")+sideLab(B,C,A,a+" cm")+tx(add(mid(A,C),[-12,-10]),x,"lb x");}
function fGrid(w,h,half){const s=44,ox=(320-w*s)/2,oy=(210-h*s)/2;let o=half?pg([[ox,oy+h*s],[ox+w*s,oy+h*s],[ox+w*s,oy]]):`<rect class="shape" x="${ox}" y="${oy}" width="${w*s}" height="${h*s}"/>`;
  if(half)o=`<rect class="grd" fill="none" x="${ox}" y="${oy}" width="${w*s}" height="${h*s}"/>`+o;
  for(let i=1;i<w;i++)o+=ln([ox+i*s,oy],[ox+i*s,oy+h*s],"grd");for(let j=1;j<h;j++)o+=ln([ox,oy+j*s],[ox+w*s,oy+j*s],"grd");
  if(half)o+=ln([ox,oy+h*s],[ox+w*s,oy],"ln");return o+tx([ox+w*s/2,oy+h*s+14],String(w))+tx([ox+w*s+12,oy+h*s/2],String(h));}
function fOran(m,n,lm,ln2){const F=fit([[.42*(m+n),-.62*(m+n)],[0,0],[m+n,0],[m,0]]),[A,B,C,D]=F,g=cen([A,B,C]);
  return pg([A,B,C])+ln(A,D)+tx(add(mid(B,D),[0,15]),lm)+tx(add(mid(D,C),[0,15]),ln2)+vLab(A,g,"A")+vLab(B,g,"B")+vLab(C,g,"C")+tx(add(D,[0,14]),"D","vl");}
/* sürüklenebilir üçgen */
function triI(C){const A=[40,185],B=[280,185],an=(v,p,q)=>{const u=sub(p,v),w=sub(q,v);return Math.acos((u[0]*w[0]+u[1]*w[1])/(len(u)*len(w)))*180/Math.PI;};
  const a=Math.round(an(A,B,C)),b=Math.round(an(B,A,C)),c=180-a-b;
  return {a,b,c,s:svg(pg([A,B,C])+arc(A,B,C,deg(a),24)+arc(B,C,A,deg(b),24)+arc(C,A,B,deg(c),20,"ar x")+`<circle class="hd" cx="${f1(C[0])}" cy="${f1(C[1])}" r="13"/>`)};}

/* ---- sorular ---- */
function dn(ans,c,step=1){const o=[];for(const x of c)if(x>0&&x!==ans&&Number.isInteger(x)&&!o.includes(x))o.push(x);
  for(let k=1;o.length<3;k++)for(const x of [ans+k*step,ans-k*step])if(x>0&&x!==ans&&!o.includes(x)&&o.length<3)o.push(x);return o.slice(0,3);}
const Qn=(f,q,a,d,u,h,s)=>({f:svg(f),q,a,d,u,h,s});
const TR=[[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]];
const G={
acilar:[[
 ()=>{const a=5*ri(4,14);return Qn(fTum(a,deg(a),"x"),"Köşedeki küçük kare, büyük açının 90° olduğunu gösteriyor. x kaç derecedir?",90-a,dn(90-a,[180-a,a,90+a],5),"°",["İki açı birlikte dik açıyı (90°) dolduruyor.",`${a} + x = 90`],[`x = 90 − ${a} = ${90-a}°`]);},
 ()=>{const a=5*ri(6,30);return Qn(fBut(a,deg(a),"x"),"İki açı düz bir çizginin üzerinde yan yana duruyor. x kaç derecedir?",180-a,dn(180-a,[Math.abs(90-a),a,360-a],5),"°",["Düz çizginin üstü 180°'dir.",`${a} + x = 180`],[`x = 180 − ${a} = ${180-a}°`]);}
],[
 ()=>{const a=5*ri(6,16),v=ri(0,1),x=v?180-a:a;return Qn(fTers(a,v),"İki doğru bir noktada kesişiyor. x kaç derecedir?",x,dn(x,[v?a:180-a,90-a,a+10],5),"°",
   v?["x ile "+a+"° yan yana ve düz çizginin üstündeler.",`${a} + x = 180`]:["x, "+a+"°'lik açının tam karşısında (makasın iki ağzı gibi).","Ters açılar birbirine eşittir."],[v?`x = 180 − ${a} = ${x}°`:`x = ${a}°`]);},
 ()=>{const a=5*ri(6,12),b=5*ri(6,12),x=180-a-b;return Qn(fUc(a,b),"Üç açı düz bir çizginin üzerinde yan yana. x kaç derecedir?",x,dn(x,[180-a,180-b,a+b],5),"°",["Üçü birlikte düz çizgiyi (180°) dolduruyor.",`${a} + x + ${b} = 180`],[`${a} + ${b} = ${a+b}`,`x = 180 − ${a+b} = ${x}°`]);}
],[
 ()=>{const th=pick([50,55,60,65,70,110,115,120,125,130]),t=ri(0,2),a=t===2?180-th:th,x=th;
   const H=[["İki açı aynı yöne bakıyor: ikisi de çizginin üstünde ve sağında (F harfi gibi).","Böyle açılara yöndeş denir. Yöndeş açılar eşittir."],["İki açı paralellerin arasında, çapraz köşelerde (Z harfi gibi).","Z kuralı: iç ters açılar eşittir."],["İki açı paralellerin arasında ve aynı tarafta (U harfi gibi).","U kuralı: bu iki açının toplamı 180°'dir."]][t];
   return Qn(fPar(th,t,deg(a),"x"),"d₁ ve d₂ doğruları paraleldir. x kaç derecedir?",x,dn(x,[180-x,90,Math.abs(x-90),x+10],5),"°",H,[t===2?`x = 180 − ${a} = ${x}°`:`x = ${a}°`]);},
 ()=>{let k,x,c,th;do{k=pick([2,3]);x=ri(10,30);c=5*ri(1,6);th=k*x+c;}while(th<45||th>135||(th>80&&th<100));
   return Qn(fPar(th,0,deg(th),`${k}x + ${c}`),"d₁ ve d₂ doğruları paraleldir. x kaçtır?",x,dn(x,[th,(180-th-c)/k,x+5,Math.round((th+c)/k)],1),"",["İki açı aynı yöne bakıyor (F harfi gibi): yöndeş açılar eşittir.",`${k}x + ${c} = ${th}`],[`${k}x = ${th} − ${c} = ${th-c}`,`x = ${th-c} : ${k} = ${x}`]);}
]],
ucgenaci:[[
 ()=>{let a,b;do{a=5*ri(8,16);b=5*ri(8,16);}while(a+b>150);const x=180-a-b;return Qn(T(tri(a,b),{ang:[deg(a),deg(b),"x"],x:2}),"ABC üçgeninde x kaç derecedir?",x,dn(x,[a+b,180-a,180-b,360-a-b],5),"°",["Bir üçgenin üç açısının toplamı hep 180°'dir.",`${a} + ${b} + x = 180`],[`${a} + ${b} = ${a+b}`,`x = 180 − ${a+b} = ${x}°`]);}
],[
 ()=>{if(ri(0,1)){const b=5*ri(8,15),x=180-2*b;return Qn(T(iso(b),{ang:["x",deg(b),null],x:0,ticks:[0,2]}),"ABC üçgeninde çizgili iki kenar (AB ve AC) eşittir. x kaç derecedir?",x,dn(x,[180-b,b,90-b,2*b],5),"°",["Eşit kenarların karşısındaki açılar da eşittir: C açısı da "+b+"°.",`x + ${b} + ${b} = 180`],[`${b} + ${b} = ${2*b}`,`x = 180 − ${2*b} = ${x}°`]);}
   const t=20*ri(1,5),x=(180-t)/2;return Qn(T(iso(x),{ang:[deg(t),"x",null],x:1,ticks:[0,2]}),"ABC üçgeninde çizgili iki kenar (AB ve AC) eşittir. x kaç derecedir?",x,dn(x,[180-t,t,90-t/2+10,(180-t)],5),"°",["Eşit kenarların karşısındaki açılar eşittir: B ve C aynı, ikisi de x.",`${t} + x + x = 180`],[`2x = 180 − ${t} = ${180-t}`,`x = ${x}°`]);},
 ()=>{let a,c;do{a=5*ri(8,14);c=5*ri(8,14);}while(a+c>125);const x=a+c;return Qn(fDis(a,c,deg(a),deg(c),"x"),"AB kenarı D'ye doğru uzatılmış. x (dış açı) kaç derecedir?",x,dn(x,[180-x,180-a,180-c,Math.abs(a-c)||5],5),"°",["x üçgenin dışında, B köşesinde duruyor.","Dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir."],[`x = ${a} + ${c} = ${x}°`]);}
],[
 ()=>{const k=pick([[1,2,3],[2,3,4],[1,1,2],[2,3,5],[1,2,2],[3,4,5],[1,3,5]]),s=k[0]+k[1]+k[2],x=180/s,L=k.map(v=>v===1?"x":v+"x");
   return Qn(T(tri(k[0]*x,k[1]*x),{ang:L}),"ABC üçgeninin açıları şekildeki gibidir. x kaçtır?",x,dn(x,[180/(s-1)|0,x*2,90/s|0,x+5],1),"",["Üç açının toplamı 180°.",`${L.join(" + ")} = ${s}x = 180`],[`x = 180 : ${s} = ${x}`]);},
 ()=>{const e=5*ri(22,30),b=180-e,x=180-2*b,P=iso(b),[A,B,C]=P,D=add(B,mul(unit(sub(B,C)),46));
   const F=fit([A,B,C,D]),[A2,B2,C2,D2]=F;return Qn(T([A2,B2,C2],{ang:["x",null,null],x:0,ticks:[0,2]})+ln(B2,D2)+arc(B2,A2,D2,deg(e),20)+tx(add(D2,[-4,-12]),"D","vl"),"AB ve AC kenarları eşittir. BC kenarı D'ye doğru uzatılmış. x kaç derecedir?",x,dn(x,[b,180-e+10,e-90,2*b],5),"°",[`Önce üçgenin içindeki B açısını bul: ${e}° ile yan yana, düz çizgide. 180 − ${e} = ${b}°.`,`İkizkenar üçgen: C açısı da ${b}°. Şimdi x + ${b} + ${b} = 180.`],[`B = 180 − ${e} = ${b}°, C = ${b}°`,`x = 180 − ${2*b} = ${x}°`]);}
]],
pisagor:[[
 ()=>{const [a,b,c]=pick(TR);return Qn(T(rightP(a,b),{right:0,sides:[b+" cm","x",a+" cm"],xs:1}),"ABC dik üçgeninde x kaç cm'dir?",c,dn(c,[a+b,c+2,c-1,a*b/2]),"cm",["x, dik açının (küçük karenin) karşısındaki en uzun kenar: hipotenüs.",`x² = ${a}² + ${b}² = ${a*a} + ${b*b}`],[`x² = ${c*c}`,`${c} · ${c} = ${c*c} olduğundan x = ${c} cm`]);}
],[
 ()=>{const [a,b,c]=pick(TR);return Qn(T(rightP(a,b),{right:0,sides:["x",c+" cm",a+" cm"],xs:0}),"ABC dik üçgeninde x kaç cm'dir?",b,dn(b,[c-a,c+a,b+1,b-2]),"cm",["Bu sefer bilinmeyen bir dik kenar. En uzun kenar ("+c+") belli.",`x² = ${c}² − ${a}² = ${c*c} − ${a*a}`],[`x² = ${b*b}`,`${b} · ${b} = ${b*b} olduğundan x = ${b} cm`]);}
],[
 ()=>{const [a,b,c]=pick(TR);return Qn(fRect(a,b,"x"),"Kenarları şekildeki gibi olan dikdörtgenin köşegeni (x) kaç cm'dir?",c,dn(c,[a+b,2*(a+b),a*b,c+1]),"cm",["Köşegen dikdörtgeni iki dik üçgene böler. x bu dik üçgenin hipotenüsüdür.",`x² = ${a}² + ${b}² = ${a*a} + ${b*b}`],[`x² = ${c*c}`,`x = ${c} cm`]);},
 ()=>{const [a,b,c]=pick(TR.slice(0,3));const P=rightP(b,a),[A,B,C]=P;return Qn(pg(P)+rmk(A,B,C)+`<line class="ln" style="stroke-width:5" x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(C[0])}" y2="${f1(C[1])}"/>`+sideLab(A,B,C,a+" m")+sideLab(B,C,A,c+" m")+sideLab(C,A,B,"x",true),`Uzunluğu ${c} m olan bir merdiven duvara dayanmış. Merdivenin ayağı duvardan ${a} m uzakta. Merdiven duvarda kaç m yüksekliğe ulaşır?`,b,dn(b,[c-a,c+a,b+1,b-1]),"m",["Duvar ile yer dik açı yapar. Merdiven bu dik üçgenin en uzun kenarıdır.",`x² = ${c}² − ${a}² = ${c*c} − ${a*a}`],[`x² = ${b*b}`,`x = ${b} m`]);},
 ()=>{const [a,b,c]=pick(TR.slice(0,4));return Qn(fIsoH(c,a,b,c+" cm",2*a+" cm","x"),"AB ve AC kenarları eşit olan üçgende AH yüksekliği (x) kaç cm'dir?",b,dn(b,[c-a,c-2*a,b+1,b-1,c]),"cm",["İkizkenar üçgende tepeden inen yükseklik tabanı tam ortadan ikiye böler.",`BH = ${2*a} : 2 = ${a}. ABH dik üçgeninde x² = ${c}² − ${a}²`],[`x² = ${c*c} − ${a*a} = ${b*b}`,`x = ${b} cm`]);}
]],
alan:[[
 ()=>{let a,b;do{a=ri(3,12);b=ri(3,12);}while(a*b%2||a===b);const x=a*b/2;return Qn(T(rightP(a,b),{right:0,sides:[b+" cm",null,a+" cm"]}),"ABC dik üçgeninin alanı kaç cm²'dir?",x,dn(x,[a*b,a+b,x+a,2*(a+b)]),"cm²",["Dik üçgende dik kenarlardan biri taban, diğeri yüksekliktir.",`Alan = (${a} · ${b}) : 2`],[`${a} · ${b} = ${a*b}`,`${a*b} : 2 = ${x} cm²`]);},
 ()=>{let b,h;do{b=ri(6,16);h=ri(3,10);}while(b*h%2);const x=b*h/2;return Qn(fAlt(b,h,pick([.3,.4,.6,.7]),b+" cm",h+" cm"),"ABC üçgeninde taban ve tabana inen yükseklik (kesikli çizgi) verilmiştir. Üçgenin alanı kaç cm²'dir?",x,dn(x,[b*h,b+h,x+b,x-h]),"cm²",["Alan = (taban · yükseklik) : 2",`(${b} · ${h}) : 2`],[`${b} · ${h} = ${b*h}`,`${b*h} : 2 = ${x} cm²`]);}
],[
 ()=>{let b,h;do{b=ri(4,14);h=ri(3,10);}while(b*h%2);const S=b*h/2;return Qn(fAlt(b,h,pick([.35,.6]),b+" cm","x")+tx([160,14],`Alan = ${S} cm²`),`ABC üçgeninin alanı ${S} cm² ve tabanı ${b} cm'dir. Yükseklik (x) kaç cm'dir?`,h,dn(h,[S/b|0,2*S-b,h+2,h-1,Math.round(S/b*4)]),"cm",["Alan = (taban · yükseklik) : 2. Önce alanı 2 ile çarp.",`${S} · 2 = ${2*S} = ${b} · x`],[`${b} · x = ${2*S}`,`x = ${2*S} : ${b} = ${h} cm`]);},
 ()=>{const [a,b,c]=pick(TR),x=a*b/2;return Qn(T(rightP(a,b),{right:0,sides:[null,c+" cm",a+" cm"]}),"ABC dik üçgeninin alanı kaç cm²'dir?",x,dn(x,[a*c/2,a*b,a*c,x+a]),"cm²",["Alan için iki dik kenar gerekir. Biri eksik; önce onu Pisagor ile bul.",`AB² = ${c}² − ${a}² = ${b*b}, AB = ${b}. Sonra alan = (${a} · ${b}) : 2`],[`AB = ${b} cm`,`Alan = ${a*b} : 2 = ${x} cm²`]);}
],[
 ()=>{const [a,b,c]=pick(TR.slice(0,4)),x=a*b;return Qn(fIsoH(c,a,b,c+" cm",2*a+" cm","h"),"AB ve AC kenarları eşit olan ABC üçgeninin alanı kaç cm²'dir?",x,dn(x,[2*a*b,c*a,c*2*a/2|0,x/2|0,x+a]),"cm²",[`Önce yüksekliği bul. Yükseklik tabanı ortalar: BH = ${a}. ABH dik üçgeninde h² = ${c}² − ${a}².`,`h = ${b}. Alan = (taban · yükseklik) : 2 = (${2*a} · ${b}) : 2`],[`h² = ${c*c} − ${a*a} = ${b*b}, h = ${b}`,`Alan = ${2*a*b} : 2 = ${x} cm²`]);},
 ()=>{let m,n;do{m=ri(2,6);n=ri(2,6);}while(m===n);const k=ri(2,5);return Qn(fOran(m,n,String(m),String(n)),`D noktası BC üzerindedir. |BD| = ${m} cm, |DC| = ${n} cm ve ABD üçgeninin alanı ${m*k} cm²'dir. ADC üçgeninin alanı kaç cm²'dir?`,n*k,dn(n*k,[m*k,m*n,(m+n)*k,n*k+m]),"cm²",["İki üçgenin yüksekliği aynı: ikisi de A köşesinden BC'ye inen dik.",`Yükseklik aynıysa alan tabanla orantılıdır. ${m} cm tabana ${m*k} cm² düşüyor; 1 cm'ye ${k} cm².`],[`1 cm taban → ${k} cm²`,`${n} cm taban → ${n} · ${k} = ${n*k} cm²`]);}
]]
};

/* ---- dersler: {t başlık, h metin, f şekil, i etkileşim, q:[soru, şıklar, doğru, yanlışta açıklama]} ---- */
const ex=s=>`<div class="dex">${s}</div>`,tip=s=>`<div class="dtip">${s}</div>`;
const L={
acilar:[
 {t:"Açı nedir?",h:"İki çizgi bir noktada buluşunca aralarında bir açıklık oluşur. Bu açıklığa <b>açı</b> denir.<br>Kapıyı az açarsan küçük açı, çok açarsan büyük açı olur. Açıyı <b>derece (°)</b> ile ölçeriz.",f:svg(angFig(50)),q:["Şekildeki açının içinde kaç derece yazıyor?",["50°","90°","180°"],0,"Açının içine yazılan sayıya bak: 50° yazıyor."]},
 {t:"Dik açı: 90°",h:"Defterin köşesi, duvarla yerin birleştiği yer… Bunlar <b>dik açı</b>dır ve tam <b>90°</b>'dir.<br>Şekilde köşeye küçük bir <b>kare</b> çizilmişse o açı 90° demektir.",f:svg(fDik()),q:["Köşedeki küçük kare işareti neyi gösterir?",["Açı 90°","Açı 180°","Açı 45°"],0,"Küçük kare her zaman 90° demektir. Defterin köşesini düşün."]},
 {t:"Düz çizgi: 180°",h:"Düz bir çizginin üstü <b>180°</b>'dir. İki dik açıyı yan yana koyarsan düz çizgi olur: 90 + 90 = 180.",f:svg(fDuz()),q:["Düz bir çizginin üstündeki açı kaç derecedir?",["90°","180°","360°"],1,"Düz çizgi iki dik açı eder: 90 + 90 = 180."]},
 {t:"Dar açı, geniş açı",h:"90°'den <b>küçük</b> açılara <b>dar açı</b> denir (sivri görünür).<br>90°'den <b>büyük</b> açılara <b>geniş açı</b> denir (yayvan görünür).",f:svg(angFig(120)),q:["120° nasıl bir açıdır?",["Dar açı","Dik açı","Geniş açı"],2,"120, 90'dan büyük. 90'dan büyük açılar geniş açıdır."]},
 {t:"Birlikte 90 eden açılar",h:"Bir dik açının içine bir çizgi çekersek iki küçük açı oluşur. İkisinin toplamı yine <b>90°</b>'dir."+ex("Biri 30° ise diğeri 90 − 30 = 60°"),f:svg(fTum(30,"30°","x")),q:["Şekilde x kaç derecedir?",["150°","60°","30°"],1,"İkisi birlikte 90 ediyor: 90 − 30 = 60."]},
 {t:"Birlikte 180 eden açılar",h:"Düz bir çizginin üstüne bir çizgi çekersek iki açı oluşur. İkisinin toplamı <b>180°</b>'dir."+ex("Biri 110° ise diğeri 180 − 110 = 70°"),f:svg(fBut(110,"110°","x")),q:["Şekilde x kaç derecedir?",["70°","110°","250°"],0,"İkisi birlikte düz çizgiyi (180°) dolduruyor: 180 − 110 = 70."]},
 {t:"Ters açılar eşittir",h:"İki çizgi kesişince makas gibi dört açı oluşur. <b>Karşı karşıya</b> duran açılar birbirine <b>eşittir</b>. Makası açtıkça iki ağzı da aynı kadar açılır.",f:svg(fTers(40,0)),q:["Şekilde x kaç derecedir?",["140°","50°","40°"],2,"x, 40°'lik açının tam karşısında. Karşılıklı açılar eşittir: 40."]},
 {t:"Paralel doğrular: Z kuralı",h:"Tren rayları gibi hiç kesişmeyen doğrulara <b>paralel</b> denir. Paralelleri bir çizgi keserse <b>Z harfi</b> oluşur. Z'nin iki köşesindeki açılar <b>eşittir</b>.",f:svg(fPar(65,1,"65°","x")),q:["d₁ ve d₂ paralel. x kaç derecedir?",["115°","65°","25°"],1,"İki açı Z harfinin köşelerinde. Z kuralı: eşittirler, x = 65."]},
 {t:"Paralel doğrular: F kuralı",h:"İki açı da <b>aynı yöne</b> bakıyorsa (ikisi de çizginin üstünde ve sağında) <b>F harfi</b> oluşur. Bu açılar da <b>eşittir</b>.",f:svg(fPar(70,0,"70°","x")),q:["d₁ ve d₂ paralel. x kaç derecedir?",["70°","110°","20°"],0,"İki açı aynı yöne bakıyor (F harfi). F kuralı: eşittirler, x = 70."]},
 {t:"Paralel doğrular: U kuralı",h:"İki açı paralellerin <b>arasında</b> ve <b>aynı tarafta</b> ise <b>U harfi</b> oluşur. Bu sefer eşit değiller: <b>toplamları 180°</b>."+tip("Z ve F: eşit. U: toplam 180."),f:svg(fPar(70,2,"110°","x")),q:["d₁ ve d₂ paralel. x kaç derecedir?",["110°","70°","90°"],1,"İki açı arada ve aynı tarafta (U harfi). Toplam 180: 180 − 110 = 70."]}
],
ucgenaci:[
 {t:"Üç açının toplamı",h:"Üçgenin üst köşesindeki mavi noktayı parmağınla tut ve <b>sürükle</b>. Açılar değişiyor. Alttaki toplama dikkat et.",i:"tri180",q:["Köşeyi nereye çekersen çek, üç açının toplamı kaç oluyor?",["90°","180°","360°"],1,"Köşeyi oynat ve alttaki toplama bak: hep 180 yazıyor."]},
 {t:"Eksik açıyı bulmak",h:"Toplam hep <b>180°</b> olduğuna göre iki açıyı biliyorsak üçüncüyü buluruz: bilinenleri topla, 180'den çıkar."+ex("60 + 70 = 130 → 180 − 130 = 50"),f:svg(T(tri(60,70),{ang:["60°","70°","x"],x:2})),q:["Şekilde x kaç derecedir?",["130°","50°","40°"],1,"60 + 70 = 130. 180'e tamamlamak için 180 − 130 = 50."]},
 {t:"Eşkenar üçgen",h:"Üç kenarı da eşit olan üçgendir. Kenarlar eşit olunca <b>açılar da eşit</b> olur. Şekilde eşit kenarlar küçük çizgilerle gösterilir.",f:svg(T(tri(60,60),{ticks:[0,1,2]})),q:["Eşkenar üçgenin her açısı kaç derecedir?",["45°","60°","90°"],1,"Üç açı eşit ve toplam 180: 180 : 3 = 60."]},
 {t:"İkizkenar üçgen",h:"<b>İki</b> kenarı eşit olan üçgendir. Eşit kenarların <b>karşısındaki</b> açılar da birbirine eşittir (tabandaki iki açı).",f:svg(T(iso(70),{ang:[null,"70°","x"],x:2,ticks:[0,2]})),q:["AB ve AC eşit. x kaç derecedir?",["70°","40°","110°"],0,"Eşit kenarların karşısındaki açılar eşittir: B 70° ise C de 70°."]},
 {t:"İkizkenarda tepe açısı",h:"Tabandaki iki açı eşit olduğuna göre birini biliyorsak ikisini de biliriz. Sonra 180'den çıkarırız."+ex("70 + 70 = 140 → 180 − 140 = 40"),f:svg(T(iso(70),{ang:["x","70°",null],x:0,ticks:[0,2]})),q:["AB ve AC eşit. x kaç derecedir?",["110°","70°","40°"],2,"C de 70°. 70 + 70 = 140, 180 − 140 = 40."]},
 {t:"Dik üçgen",h:"Bir açısı <b>90°</b> olan üçgendir. 180'in 90'ı gitti; geriye kalan <b>iki açının toplamı 90°</b>'dir.",f:svg(T(rightP(7,10),{right:0,ang:[null,"35°","x"],x:2})),q:["Şekilde x kaç derecedir?",["55°","145°","35°"],0,"Dik üçgende diğer iki açı birlikte 90 eder: 90 − 35 = 55."]},
 {t:"Dış açı",h:"Bir kenarı uzatırsak üçgenin dışında bir açı oluşur: <b>dış açı</b>.<br>Dış açı, <b>uzaktaki iki iç açının toplamına</b> eşittir."+ex("50 + 60 = 110"),f:svg(fDis(50,60,"50°","60°","x")),q:["Şekilde x kaç derecedir?",["70°","110°","120°"],1,"Dış açı, ona komşu olmayan iki iç açının toplamı: 50 + 60 = 110."]}
],
pisagor:[
 {t:"Dik üçgenin kenarları",h:"Dik açıyı (küçük kareyi) oluşturan iki kenara <b>dik kenar</b> denir.<br>Dik açının <b>tam karşısındaki</b> kenar en uzun olandır; ona <b>hipotenüs</b> denir.",f:svg(T(rightP(3,4),{right:0,sides:["4","5","3"]})),q:["Bu üçgende hipotenüs hangi kenardır?",["3 olan","4 olan","5 olan"],2,"Hipotenüs küçük karenin tam karşısındaki en uzun kenardır: 5."]},
 {t:"Bir sayının karesi",h:"Bir sayıyı <b>kendisiyle</b> çarpmaya karesini almak denir. Üstüne küçük 2 yazılır."+ex("3² = 3 · 3 = 9<br>4² = 4 · 4 = 16<br>10² = 100")+tip("3² demek 3 · 2 demek değildir."),f:svg(fGrid(3,3)),q:["5² kaçtır?",["10","25","7"],1,"5² = 5 · 5 = 25. (5 · 2 değil.)"]},
 {t:"Pisagor kuralı",h:"Dik üçgende:<br><b>dik kenar² + dik kenar² = hipotenüs²</b>"+ex("3² + 4² = 9 + 16 = 25<br>Karesi 25 olan sayı 5 → hipotenüs 5"),f:svg(T(rightP(3,4),{right:0,sides:["4","x","3"],xs:1})),q:["Dik kenarlar 3 ve 4 ise hipotenüs kaçtır?",["7","5","12"],1,"Toplamak yetmez; önce kareleri al: 9 + 16 = 25. Karesi 25 olan sayı 5."]},
 {t:"Bir örnek daha",h:"Üç adım: <b>1)</b> kareleri al <b>2)</b> topla <b>3)</b> karesi o sayı olanı bul."+ex("6² = 36, 8² = 64<br>36 + 64 = 100<br>10 · 10 = 100 → hipotenüs 10"),f:svg(T(rightP(6,8),{right:0,sides:["8","x","6"],xs:1})),q:["Dik kenarlar 6 ve 8 ise hipotenüs kaçtır?",["14","100","10"],2,"36 + 64 = 100 ama cevap 100 değil; karesi 100 olan sayı: 10."]},
 {t:"Dik kenarı bulmak",h:"Hipotenüs belliyse bu sefer <b>çıkarırız</b>:<br>hipotenüs² − bilinen kenar² = aranan kenar²"+ex("13² − 5² = 169 − 25 = 144<br>12 · 12 = 144 → kenar 12"),f:svg(T(rightP(5,12),{right:0,sides:["x","13","5"],xs:0})),q:["Hipotenüs 13, bir dik kenar 5 ise diğer dik kenar kaçtır?",["8","12","18"],1,"169 − 25 = 144. Karesi 144 olan sayı 12."]},
 {t:"Ezberlenecek üçlüler",h:"Bazı dik üçgenler sınavda çok çıkar. Bunları bilirsen hesap yapmadan cevaplarsın:"+ex("<b>3 - 4 - 5</b><br><b>5 - 12 - 13</b><br><b>8 - 15 - 17</b>")+"Katları da olur: 3-4-5'in 2 katı 6-8-10, 3 katı 9-12-15.",f:svg(T(rightP(3,4),{right:0,sides:["4","5","3"]})),q:["3-4-5 üçgeninin her kenarı 2 katına çıkarsa kenarlar ne olur?",["5-6-7","6-8-10","9-16-25"],1,"Her kenarı 2 ile çarp: 6, 8, 10."]},
 {t:"Şimdi sen",h:"Kural yalnızca <b>dik</b> üçgende çalışır. Hipotenüs her zaman tek başına bir tarafta durur.",f:svg(T(rightP(5,12),{right:0,sides:["12","x","5"],xs:1})),q:["Dik kenarları 5 ve 12 olan üçgenin hipotenüsü kaçtır?",["13","17","15"],0,"25 + 144 = 169, karesi 169 olan sayı 13. Bu özel bir üçlü: 5-12-13."]}
],
alan:[
 {t:"Alan nedir?",h:"Bir şeklin <b>kapladığı yer</b>dir. Şeklin içine kaç tane küçük kare sığdığını sayarız.<br>Dikdörtgende saymak kolay: <b>uzun kenar · kısa kenar</b>.",f:svg(fGrid(4,3)),q:["Şekildeki dikdörtgenin içinde kaç kare var?",["7","12","14"],1,"Her sırada 4 kare, 3 sıra var: 4 · 3 = 12."]},
 {t:"Üçgen, dikdörtgenin yarısıdır",h:"Dikdörtgeni köşeden köşeye kesersek <b>iki eş dik üçgen</b> çıkar. Demek ki dik üçgenin alanı, dikdörtgenin alanının <b>yarısı</b>dır.",f:svg(fGrid(4,3,true)),q:["4'e 3'lük dikdörtgenin alanı 12. Boyalı dik üçgenin alanı kaç?",["6","12","24"],0,"Üçgen dikdörtgenin yarısı: 12 : 2 = 6."]},
 {t:"Üçgenin alan kuralı",h:"<b>Alan = (taban · yükseklik) : 2</b><br>Çarp, sonra ikiye böl."+ex("Taban 10, yükseklik 6 → 10 · 6 = 60 → 60 : 2 = 30"),f:svg(fAlt(10,6,.4,"10","6")),q:["Tabanı 10, yüksekliği 6 olan üçgenin alanı kaçtır?",["60","30","16"],1,"İkiye bölmeyi unutma: 10 · 6 = 60, 60 : 2 = 30."]},
 {t:"Yükseklik hangisi?",h:"Yükseklik, tepeden tabana <b>dik</b> inen çizgidir (şekilde kesikli çizgi ve küçük kare). <b>Eğik kenar yükseklik değildir.</b>"+tip("Soruda fazladan sayı verilebilir. Yalnızca taban ve ona dik inen yüksekliği kullan."),f:svg(fAlt(10,4,.3,"10","4","5")),q:["Şekildeki üçgenin alanı kaçtır?",["25","20","40"],1,"5 eğik kenar, yükseklik değil. Yükseklik kesikli çizgi: 4. Alan = 10 · 4 : 2 = 20."]},
 {t:"Dik üçgende alan",h:"Dik üçgende iş kolay: dik kenarlardan biri <b>taban</b>, diğeri <b>yükseklik</b>tir (zaten birbirine dikler)."+ex("Dik kenarlar 6 ve 8 → 6 · 8 = 48 → 48 : 2 = 24"),f:svg(T(rightP(6,8),{right:0,sides:["8",null,"6"]})),q:["Dik kenarları 6 ve 8 olan üçgenin alanı kaçtır?",["48","24","14"],1,"6 · 8 = 48, ikiye böl: 24."]},
 {t:"Alandan yüksekliği bulmak",h:"Bazen alan verilir, yükseklik sorulur. O zaman tersini yaparız: <b>alanı 2 ile çarp, tabana böl</b>."+ex("Alan 20, taban 10 → 20 · 2 = 40 → 40 : 10 = 4"),f:svg(fAlt(10,4,.6,"10","x")+tx([160,14],"Alan = 20")),q:["Alanı 20, tabanı 10 olan üçgenin yüksekliği kaçtır?",["2","4","10"],1,"Önce alanı 2 ile çarp: 40. Sonra tabana böl: 40 : 10 = 4."]},
 {t:"Aynı yükseklik, farklı taban",h:"İki üçgenin tepe noktası aynıysa <b>yükseklikleri de aynıdır</b>. O zaman tabanı büyük olanın alanı da o kadar büyüktür."+ex("Taban 2 katıysa alan da 2 katı."),f:svg(fOran(2,4,"2","4")),q:["ABD üçgeninin alanı 6 ise ADC üçgeninin alanı kaçtır?",["6","12","8"],1,"Yükseklik ortak. DC tabanı BD'nin 2 katı (4 ve 2), alan da 2 katı: 12."]}
]};
const TP=[{id:"acilar",n:"Açılar ve doğrular",e:"📐"},{id:"ucgenaci",n:"Üçgende açılar",e:"🔺"},{id:"pisagor",n:"Dik üçgen ve Pisagor",e:"📏"},{id:"alan",n:"Üçgende alan",e:"🟦"}];
return {G,L,T:TP,triI,SOON:["Benzerlik","Dörtgenler","Çember ve daire","Katı cisimler","Analitik geometri"]};
})();
if(typeof module!=="undefined")module.exports=GEO;
