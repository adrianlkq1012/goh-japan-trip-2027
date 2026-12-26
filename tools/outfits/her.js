// Patterns for her real clothes. Same rules as own.js: 9 px = 1 cm, X = left of the middle, R = right.
(function(){
const {mir,both,sh,X,R,dots,line,block}=GH,T=G;
const mf=f=>f.map(q=>[mir(q[0]),q[1]*1.05,q[2]*.95,q[3]]);
// Fills a shape and grows short hairs out of its outline: fur, or the frayed edge of a tweed
const hairy=(d,len,step,w,down,seed)=>x=>{x.fill(new Path2D(d));const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const L=p.getTotalLength(),pts=[];for(let i=0;i<L;i+=step)pts.push(p.getPointAtLength(i));
  let area=0;pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length];area+=a.x*b.y-b.x*a.y});const s=area>0?1:-1;let q=seed||7;const r=()=>(q=(q*16807)%2147483647)/2147483647;x.lineWidth=w;x.lineCap='round';
  pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length],l=Math.hypot(b.x-a.x,b.y-a.y)||1,nx=s*(b.y-a.y)/l,ny=-s*(b.x-a.x)/l,k=len*(.35+r()*.9),j=(r()-.5)*.9;x.beginPath();x.moveTo(a.x-nx*4,a.y-ny*4);x.quadraticCurveTo(a.x+nx*k*.6,a.y+ny*k*.6,a.x+(nx+j)*k,a.y+(ny+down)*k);x.stroke()})};
const front=(g,y,H,mid=0)=>`M${X(mid)} ${y+62} C${X(38)} ${y+52} ${X(g.nk-6)} ${y+28} ${X(g.nk)} ${y} C${X(g.nk+40)} ${y+10} ${X(g.sh-40)} ${g.S-12} ${X(g.sh)} ${g.S} C${X(g.sh-22)} ${g.S+80} ${X(g.w-18)} ${y+g.arm-70} ${X(g.w)} ${y+g.arm} C${X(g.w+2)} ${y+g.arm+120} ${X(g.hw+3)} ${H-120} ${X(g.hw)} ${H-2} Q${X(120)} ${H+8} ${X(mid)} ${H+8} Z`;
const leaf=(g,y,k=1,q=0)=>`M${X(4)} ${y+64} C${X(38)} ${y+48} ${X(68)} ${y+14} ${X(g.nk+2)} ${y-28} C${X(g.nk+22)} ${y-16} ${X(g.nk+42+q)} ${y+18} ${X(g.nk+50+q)} ${y+48} L${X(70*k)} ${y+142+q} C${X(48)} ${y+116+q*.6} ${X(20)} ${y+86} ${X(4)} ${y+64} Z`;
const neck=(g,y,c,f)=>({d:`M${X(g.nk+2)} ${y-22} Q450 ${y-46} ${R(g.nk+2)} ${y-22} L${R(46)} ${y+78} L${X(46)} ${y+78} Z`,fab:f||'nylon',col:c,edge:6,puff:2,lift:0,wr:.3});
const folds=(g,y,H,k=1)=>[[`M${X(g.w-20)} ${y+g.arm} C${X(g.w-66)} ${y+g.arm+80} ${X(g.w-88)} ${H-160} ${X(g.w-80)} ${H-60}`,32,8*k,15],[`M${X(g.sh-30)} ${g.S+30} C${X(g.sh-60)} ${g.S+120} ${X(g.sh-90)} ${g.S+180} ${X(g.sh-100)} ${g.S+240}`,28,6*k,14]];
const gold=(pts,r)=>[{d:dots(pts,r),fab:'metal',col:'#b98f45',edge:r*.7,puff:r*.75,lift:4,wr:0,spec:.55},{d:dots(pts,r*.45),fab:'metal',col:'#d9b56c',edge:3,puff:2,lift:0,wr:0,spec:.5}];
const horn=(pts,r)=>[{d:dots(pts,r),fab:'rubber',col:'#3b2a1d',edge:r*.5,puff:7,lift:5,wr:0,spec:.4},{d:x=>{x.lineWidth=r*.34;for(const[a,b]of pts){x.beginPath();x.arc(a,b,r*.62,.6,3.4);x.stroke()}},fab:'rubber',col:'#b99a6c',edge:2,puff:0,lift:0,wr:0,spec:.3},{d:dots(pts.flatMap(([a,q])=>[[a-3,q-3],[a+3,q-3],[a-3,q+3],[a+3,q+3]]),1.5),fab:'rubber',col:'#120c08',edge:1,puff:0,lift:0,wr:0}];
// Long A-line coat, one row of big horn buttons, pointed collar
T.mac=o=>{const g=block({w:262,len:1000,sh:228,nk:80,nd:58,arm:300,out:158,cuff:122,sl:560,fl:52,y:52,...o}),c=o.col,f=o.fab||'twill',y=g.y,H=g.H;
  const side=`C${X(g.nk+40)} ${y+10} ${X(g.sh-40)} ${g.S-12} ${X(g.sh)} ${g.S} C${X(g.sh-22)} ${g.S+80} ${X(g.w-18)} ${y+g.arm-70} ${X(g.w)} ${y+g.arm} C${X(g.w+10)} ${y+g.arm+160} ${X(g.hw-6)} ${H-220} ${X(g.hw)} ${H} Q${X(150)} ${H+14}`;
  const under=`M450 ${y+60} C${X(38)} ${y+52} ${X(g.nk-6)} ${y+28} ${X(g.nk)} ${y} ${side} ${R(10)} ${H+12} L${R(10)} ${y+60} Z`,over=mir(`M${R(30)} ${y+62} L450 ${y+60} C${X(38)} ${y+52} ${X(g.nk-6)} ${y+28} ${X(g.nk)} ${y} ${side} ${R(30)} ${H+11} Z`);
  const ff=[[`M${X(g.w-20)} ${y+g.arm} C${X(g.w-60)} ${y+g.arm+140} ${X(g.w-66)} ${H-280} ${X(g.w-30)} ${H-10}`,36,11,18],[`M${X(120)} ${y+g.arm+200} C${X(104)} ${H-300} ${X(150)} ${H-140} ${X(140)} ${H-6}`,42,9,20],[`M${X(g.sh-30)} ${g.S+30} C${X(g.sh-60)} ${g.S+130} ${X(g.sh-90)} ${g.S+200} ${X(g.sh-96)} ${g.S+260}`,30,6,15]];
  const pr=`M${X(150)} ${g.S+4} C${X(142)} ${y+300} ${X(150)} ${H-340} ${X(182)} ${H-4}`,pk=`M${X(236)} ${y+g.arm+150} L${X(196)} ${y+g.arm+300}`,bs=[0,1,2,3,4].map(i=>[448,y+98+i*132]);
  return{seed:o.seed||91,panels:[neck(g,y,sh(c,.62),f),...g.sleeves({fab:f,col:c,edge:30,puff:15,lift:10}),...g.cuffs(5,{fab:f,col:sh(c,.95),edge:6,puff:4,lift:2,wr:.2}),
   {d:under,fab:f,col:c,edge:26,puff:14,lift:9,folds:ff,seams:[pr]},{d:over,fab:f,col:c,edge:22,puff:13,lift:8,folds:mf(ff),seams:[mir(pr)],stitch:[[`M${X(23)} ${y+76} L${X(23)} ${H}`,[6,3],1.3]],stitchCol:sh(c,.72)},
   {d:line(both([pk]),15),fab:f,col:sh(c,.97),edge:6,puff:6,lift:4,wr:.2},{d:line(both([pk]),2.6),fab:f,col:sh(c,.5),edge:2,puff:0,lift:0,wr:0},
   ...[0,1].map(m=>{const d=leaf(g,y),s=`M${X(13)} ${y+76} L${X(69)} ${y+131} L${X(g.nk+42)} ${y+46}`;return{d:m?mir(d):d,fab:f,col:sh(c,1.02),edge:12,puff:10,lift:7,wr:.4,ang:m?38:-38,stitch:[[m?mir(s):s,[6,3],1.3]],stitchCol:sh(c,.72)}}),...horn(bs,13.5)]}};
// Short quilted jacket in a small check, corduroy collar, flap pockets
T.quiltjk=o=>{const g=block({w:276,len:556,sh:228,nk:84,nd:58,out:190,cuff:118,sl:552,y:130,fl:0,...o}),y=g.y,H=g.H,k={fab:'check',col:o.col,col2:o.col2,col3:o.col3},dim=(q)=>({fab:'check',col:sh(o.col,q),col2:sh(o.col2,q),col3:sh(o.col3,q)});
  const q=[];for(let i=-6;i<16;i++){q.push(`M${i*92-300} 1000 L${i*92+300} 100`,`M${i*92+300} 1000 L${i*92-300} 100`)}
  const fr=front(g,y,H,6),fl=`M${X(232)} ${y+g.arm+26} L${X(96)} ${y+g.arm+22} L${X(98)} ${y+g.arm+88} Q${X(160)} ${y+g.arm+96} ${X(230)} ${y+g.arm+92} Z`,ff=folds(g,y,H,1);
  const P=(d,m,p)=>({d:m?mir(d):d,...k,...p}),sl=g.sleeves({...k,edge:12,puff:7,lift:10,wr:1.4,quilt:q});
  return{seed:o.seed||92,panels:[neck(g,y,'#4a3a30'),...sl,...g.cuffs(14,{...dim(.94),edge:7,puff:7,lift:3,wr:.4}),P(fr,0,{edge:12,puff:7,lift:9,wr:1.4,quilt:q,folds:ff}),P(fr,1,{edge:12,puff:7,lift:9,wr:1,quilt:q,folds:mf(ff)}),
   ...[0,1].map(m=>P(fl,m,{...dim(1.03),edge:10,puff:9,lift:7,wr:.4})),{d:dots([[X(164),y+g.arm+76],[R(164),y+g.arm+76]],7),fab:'metal',col:'#3d2f28',edge:4,puff:4,lift:3,wr:0,spec:.4},
   {d:`M${X(13)} ${y+62} L${R(13)} ${y+62} L${R(13)} ${H+9} L${X(13)} ${H+9} Z`,fab:'twill',col:'#6d5546',edge:4,puff:4,lift:3,wr:.2},{d:line(`M450 ${y+64} L450 ${H+8}`,7),fab:'metal',col:'#57463b',edge:3,puff:3,lift:1,wr:0,spec:.35},
   {d:dots([0,1,2,3].map(i=>[X(34),y+110+i*142]),7.5),fab:'metal',col:'#3d2f28',edge:4,puff:4,lift:3,wr:0,spec:.4},
   ...[0,1].map(m=>({d:m?mir(leaf(g,y,1.05,6)):leaf(g,y,1.05,6),fab:'cord',col:o.ccol,edge:13,puff:12,lift:8,wr:.4,ang:m?38:-38}))]}};
// Short faux fur jacket with a big soft collar
T.furjk=o=>{const g=block({w:282,len:548,sh:236,nk:86,nd:56,out:176,cuff:122,sl:530,y:150,fl:-8,...o}),c=o.col,y=g.y,H=g.H,F=(d,s,p)=>({d:hairy(d,17,1.5,1.7,.55,s),fab:'fur',col:c,edge:34,puff:22,lift:11,wr:2,...p}),fr=front(g,y,H,3);
  const cl=`M${X(2)} ${y+74} C${X(44)} ${y+44} ${X(76)} ${y+6} ${X(g.nk+4)} ${y-46} C${X(g.nk+44)} ${y-44} ${X(g.nk+82)} ${y+4} ${X(g.nk+78)} ${y+66} C${X(g.nk+66)} ${y+122} ${X(98)} ${y+158} ${X(66)} ${y+152} C${X(40)} ${y+138} ${X(16)} ${y+106} ${X(2)} ${y+74} Z`;
  return{seed:o.seed||93,panels:[{d:`M${X(g.nk)} ${y-40} Q450 ${y-66} ${R(g.nk)} ${y-40} L${R(46)} ${y+84} L${X(46)} ${y+84} Z`,fab:'nylon',col:sh(c,.8),edge:8,puff:3,lift:0,wr:.3},
   F(g.sleeve,11,{ang:12}),F(mir(g.sleeve),23,{ang:-12}),{d:`M${X(9)} ${y+60} L${R(9)} ${y+60} L${R(9)} ${H+4} L${X(9)} ${H+4} Z`,fab:'nylon',col:sh(c,.7),edge:3,puff:2,lift:0,wr:.1},{d:line(`M450 ${y+62} L450 ${H+2}`,8),fab:'metal',col:'#96918b',edge:3,puff:3,lift:1,wr:0,spec:.5},
   {...F(fr,31),folds:folds(g,y,H,1.4)},{...F(mir(fr),47),folds:mf(folds(g,y,H,1.4))},{d:`M${X(6)} ${y+78} L${R(6)} ${y+78} L${R(5)} ${y+124} L${X(5)} ${y+124} Z`,fab:'metal',col:'#a39e97',edge:3,puff:6,lift:5,wr:0,spec:.6},
   F(cl,59,{ang:-24,edge:40,puff:26,lift:13}),F(mir(cl),71,{ang:24,edge:40,puff:26,lift:13})]}};
// Short collarless tweed jacket with gold buttons
T.tweed=o=>{const g=block({w:244,len:500,sh:212,nk:84,nd:70,out:176,cuff:102,sl:540,y:140,fl:4,...o}),c=o.col,y=g.y,H=g.H,F=(d,s,p)=>({d:hairy(d,6,2.2,1.8,.1,s),fab:'boucle',col:c,edge:22,puff:13,lift:9,wr:1.1,...p}),pk=`M${X(196)} ${y+262} L${X(74)} ${y+262} L${X(74)} ${y+396} L${X(196)} ${y+396} Z`;
  return{seed:o.seed||94,panels:[{d:g.back,fab:'nylon',col:sh(c,.7),edge:4,puff:1,lift:0,wr:.3},F(g.sleeve,5,{ang:15,folds:g.sf}),F(mir(g.sleeve),15,{ang:-15,folds:mf(g.sf)}),F(g.body,25,{folds:g.bf}),
   ...[0,1].map(m=>F(m?mir(pk):pk,35+m*9,{col:sh(c,1.05),edge:9,puff:6,lift:5,wr:.4})),F(`M${X(20)} ${y+64} L${R(16)} ${y+64} L${R(16)} ${H+9} L${X(20)} ${H+9} Z`,53,{col:sh(c,1.06),edge:8,puff:7,lift:6,wr:.3}),
   {d:hairy(`M${X(g.nk+8)} ${y-2} C${X(g.nk)} ${y+48} ${X(g.nk*.6)} ${y+82} 450 ${y+82} C${R(g.nk*.6)} ${y+82} ${R(g.nk)} ${y+48} ${R(g.nk+8)} ${y-2} L${R(g.nk-8)} ${y-2} C${R(g.nk-14)} ${y+38} ${R(g.nk*.5)} ${y+62} 450 ${y+62} C${X(g.nk*.5)} ${y+62} ${X(g.nk-14)} ${y+38} ${X(g.nk-8)} ${y-2} Z`,5,2.4,1.8,0,63),fab:'boucle',col:sh(c,1.12),edge:7,puff:6,lift:4,wr:.2},
   ...gold([0,1,2,3].map(i=>[448,y+104+i*108]),11.5),...gold([[X(135),y+284],[R(135),y+284]],10)]}};
// Belted jacket with full sleeves and a flared hem
T.belted=o=>{const g=block({w:226,len:556,sh:212,nk:82,nd:58,arm:276,y:120,...o}),c=o.col,f=o.fab||'twill',y=g.y,H=g.H,S=g.S,wy=y+392,st=sh(c,.74);
  const sl=`M${X(170)} ${S-8} C${X(262)} ${S-2} ${X(334)} ${S+110} ${X(378)} ${S+290} C${X(398)} ${S+390} ${X(384)} ${S+500} ${X(366)} ${S+578} L${X(264)} ${S+598} C${X(268)} ${S+470} ${X(240)} ${S+350} ${X(204)} ${S+238} Z`;
  const hf=`M450 ${y+62} C${X(38)} ${y+52} ${X(g.nk-6)} ${y+28} ${X(g.nk)} ${y} C${X(g.nk+40)} ${y+10} ${X(g.sh-40)} ${S-12} ${X(g.sh)} ${S} C${X(g.sh-20)} ${S+80} ${X(g.w-16)} ${y+g.arm-70} ${X(g.w)} ${y+g.arm} C${X(g.w-6)} ${y+330} ${X(200)} ${wy-30} ${X(198)} ${wy} C${X(206)} ${wy+50} ${X(246)} ${H-70} ${X(266)} ${H-6} Q${X(130)} ${H+18} 450 ${H+14} Z`;
  const sf=[[`M${X(330)} ${S+240} C${X(300)} ${S+262} ${X(276)} ${S+268} ${X(244)} ${S+300}`,18,8,8],[`M${X(372)} ${S+330} C${X(340)} ${S+350} ${X(306)} ${S+352} ${X(270)} ${S+388}`,17,-6,8],[`M${X(380)} ${S+430} C${X(346)} ${S+446} ${X(310)} ${S+450} ${X(276)} ${S+474}`,18,7,9],[`M${X(262)} ${S+60} C${X(290)} ${S+170} ${X(320)} ${S+280} ${X(330)} ${S+420}`,34,6,16]];
  const pr=`M${X(156)} ${S+6} C${X(128)} ${y+240} ${X(112)} ${wy-60} ${X(110)} ${wy}`,pr2=`M${X(110)} ${wy} C${X(114)} ${wy+60} ${X(128)} ${H-50} ${X(134)} ${H+8}`,ff=[[`M${X(g.w-18)} ${y+g.arm} C${X(190)} ${y+320} ${X(160)} ${wy-60} ${X(150)} ${wy}`,26,7,13],[`M${X(170)} ${wy+20} C${X(180)} ${wy+70} ${X(196)} ${H-60} ${X(204)} ${H-4}`,30,10,13],[`M${X(70)} ${wy+20} C${X(66)} ${wy+70} ${X(74)} ${H-60} ${X(70)} ${H+4}`,26,6,12]];
  const t1=`M${X(92)} ${wy+10} L${X(50)} ${wy+14} C${X(58)} ${wy+90} ${X(66)} ${wy+170} ${X(62)} ${wy+252} L${X(92)} ${wy+282} L${X(110)} ${wy+246} C${X(112)} ${wy+160} ${X(102)} ${wy+80} ${X(92)} ${wy+10} Z`,t2=`M${X(74)} ${wy+8} L${X(38)} ${wy+4} C${X(22)} ${wy+70} ${X(10)} ${wy+130} ${R(6)} ${wy+196} L${X(16)} ${wy+232} L${X(44)} ${wy+204} C${X(54)} ${wy+140} ${X(66)} ${wy+70} ${X(74)} ${wy+8} Z`;
  const B=(d,p)=>({d,fab:f,col:c,edge:9,puff:8,lift:6,wr:.5,...p}),cs=`M${X(374)} ${S+536} Q${X(318)} ${S+562} ${X(262)} ${S+560}`;
  return{seed:o.seed||95,panels:[neck(g,y,sh(c,.66),f),{d:sl,fab:f,col:c,ang:14,edge:32,puff:18,lift:10,folds:sf,seams:[`M${X(232)} ${S+12} C${X(300)} ${S+160} ${X(338)} ${S+330} ${X(322)} ${S+584}`,cs]},{d:mir(sl),fab:f,col:c,ang:-14,edge:32,puff:18,lift:10,folds:mf(sf),seams:[mir(`M${X(232)} ${S+12} C${X(300)} ${S+160} ${X(338)} ${S+330} ${X(322)} ${S+584}`),mir(cs)]},
   {d:hf,fab:f,col:c,edge:24,puff:14,lift:9,folds:ff,seams:[pr,pr2]},{d:mir(hf),fab:f,col:c,edge:24,puff:14,lift:9,folds:mf(ff),seams:[mir(pr),mir(pr2)]},
   {d:`M${X(16)} ${y+60} L${R(40)} ${y+62} L${R(40)} ${H+16} L${X(16)} ${H+18} Z`,fab:f,col:sh(c,1.01),edge:8,puff:7,lift:6,wr:.4,stitch:[[`M${X(8)} ${y+84} L${X(8)} ${H+10}`,[6,3],1.4],[`M${R(31)} ${y+84} L${R(31)} ${H+8}`,[6,3],1.4]],stitchCol:st},{d:dots([[X(2),y+100]],7),fab:'metal',col:'#a8a49d',edge:4,puff:4,lift:3,wr:0,spec:.6},
   B(`M${X(202)} ${wy-18} Q450 ${wy+6} ${R(202)} ${wy-18} L${R(202)} ${wy+18} Q450 ${wy+42} ${X(202)} ${wy+18} Z`,{stitch:[[`M${X(198)} ${wy-11} Q450 ${wy+13} ${R(198)} ${wy-11}`,[6,3],1.2],[`M${X(198)} ${wy+11} Q450 ${wy+35} ${R(198)} ${wy+11}`,[6,3],1.2]],stitchCol:st}),
   {d:line(both([`M${X(186)} ${wy-30} L${X(186)} ${wy+28}`]),9),fab:f,col:sh(c,.95),edge:3,puff:5,lift:4,wr:.1},B(t2,{lift:8}),B(t1,{lift:9,col:sh(c,1.02)}),B(`M${X(96)} ${wy-16} Q${X(66)} ${wy-26} ${X(38)} ${wy-12} Q${X(30)} ${wy+10} ${X(42)} ${wy+34} Q${X(70)} ${wy+44} ${X(94)} ${wy+32} Q${X(106)} ${wy+8} ${X(96)} ${wy-16} Z`,{edge:16,puff:13,lift:8,wr:.8}),
   ...[0,1].map(m=>{const d=leaf(g,y,1.2,16),s=`M${X(14)} ${y+80} L${X(80)} ${y+144} L${X(g.nk+56)} ${y+50}`;return{d:m?mir(d):d,fab:f,col:sh(c,1.03),edge:12,puff:11,lift:8,wr:.4,ang:m?38:-38,stitch:[[m?mir(s):s,[7,3],1.5]],stitchCol:st}})]}};
// Round-neck cardigan with small gold buttons
T.cardic=o=>{const g=block({nk:84,nd:64,w:232,len:500,sh:204,out:178,cuff:92,sl:536,...o}),c=o.col,f=o.fab||'melange',y=g.y,n=o.nb||7;
  return{seed:o.seed||96,panels:[{d:g.back,fab:f,col:sh(c,.74),edge:5,puff:2,lift:0,wr:.3},{d:line(g.bn,20),fab:'rib',col:sh(c,.92),edge:8,puff:5,lift:2,wr:.2},...g.sleeves({fab:f,col:c,edge:26,puff:12,lift:8}),...g.cuffs(56,{fab:'rib',col:sh(c,.985),edge:14,puff:9,lift:3,wr:.4}),
   {d:g.body,fab:f,col:c,edge:22,puff:12,folds:g.bf},g.hem(54,{fab:'rib',col:sh(c,.985),edge:12,puff:10,lift:2,wr:.4}),{d:line(g.nl,17),fab:'rib',col:sh(c,.985),edge:8,puff:6,lift:3,wr:.2},
   {d:`M${X(15)} ${y+58} L${R(15)} ${y+58} L${R(15)} ${g.H+8} L${X(15)} ${g.H+8} Z`,fab:'rib',col:sh(c,.985),edge:7,puff:6,lift:4,wr:.3,ang:90},...gold(Array.from({length:n},(_,i)=>[450,y+74+i*(g.len-96)/(n-1)]),8.5)]}};
// Running shoes from the side: ribbed mesh, a wide stripe to the heel, thick sole with open pods. Paths are in a 984-wide frame, u = 28
T.runside=o=>{const c=o.col,l=o.col2,s=o.sole,t=o.stripe,z=o.out,K=.82,fp=d=>x=>x.fill(new Path2D(d)),lp=(d,w)=>x=>{x.lineWidth=w;x.lineCap='round';for(const q of [].concat(d))x.stroke(new Path2D(q))};
  const one=(dx,dy,k)=>{const M=f=>x=>{x.save();x.translate(dx,dy);x.scale(K,K);f(x);x.restore()},A=(d,fab,col,p)=>({d:M(typeof d==='function'?d:fp(d)),fab,col:sh(col,k),edge:14,puff:9,lift:3,wr:.3,...p});return[
   A('M556 214 C556 160 590 140 630 150 C672 162 700 196 696 250 L600 262 Z','suede',o.tongue,{edge:20,puff:14,lift:8}),
   A('M130 356 C190 326 250 318 310 292 C390 258 460 224 522 188 C566 166 604 172 632 200 C664 232 694 268 748 268 C806 266 842 244 858 212 C868 194 888 188 906 194 C932 240 946 310 950 420 L210 446 L110 420 Z','rib',c,{ang:82,fs:.8,tex:.7,edge:46,puff:28,lift:14,wr:.7}),
   A('M272 330 C350 298 440 250 520 200 L560 184 L628 206 L640 258 C560 250 470 288 392 322 L300 346 Z','suede',o.lace,{edge:10,puff:7}),
   A('M200 440 C330 430 430 402 545 370 C650 340 760 324 846 292 C858 252 866 214 884 198 L906 196 C930 236 942 290 946 336 L820 366 C740 386 640 406 560 420 C450 440 320 446 200 440 Z','rib',t,{ang:82,fs:.8,tex:.6,edge:10,puff:7,lift:4}),
   A('M946 330 L952 392 L780 424 L640 412 C740 388 850 356 946 330 Z','suede',o.heel,{edge:10,puff:7,lift:4}),
   A('M46 356 C84 344 122 344 142 352 L162 386 L190 418 L206 446 C140 440 76 420 36 396 C34 376 38 362 46 356 Z','suede',l,{edge:16,puff:11,lift:5}),
   A('M546 206 L618 202 L632 246 L566 256 Z','suede',l,{edge:7,puff:6,lift:4}),A(x=>{for(const[a,b]of[[583,218],[604,234]]){x.beginPath();x.arc(a,b,6.5,0,7);x.fill()}},'rubber','#6b5f55',{edge:4,puff:-4,lift:0,wr:0}),
   A('M300 322 L386 284 L392 296 L374 320 L312 338 Z','suede',l,{edge:6,puff:6,lift:4}),
   A(lp(['M500 196 L468 222','M470 214 L436 240','M438 232 L404 256'],12),'rib',l,{edge:5,puff:7,lift:5,wr:0,tex:.4}),
   A(lp('M522 192 C566 168 602 174 632 202 C664 234 694 270 748 270 C806 268 842 246 858 214 C868 197 888 192 904 198',17),'jersey',l,{edge:8,puff:9,lift:4}),
   A(lp(['M38 400 C34 440 62 484 104 500','M160 542 L228 556','M270 574 L376 578','M612 572 L726 576','M800 574 L946 552'],16),'rubber',z,{edge:6,puff:5,lift:3,wr:0}),
   A('M40 388 C90 414 160 436 240 442 C370 450 510 428 640 406 C700 398 750 414 792 418 C842 414 900 388 952 382 L960 430 L966 502 L954 544 L900 566 L822 572 L794 548 L734 568 L638 570 L608 550 L564 552 L508 576 L440 570 L392 556 L344 572 L272 570 L240 540 L206 548 L156 534 L132 502 L92 490 L52 446 Z','rubber',s,{edge:24,puff:18,lift:10,wr:.3}),
   A(lp('M60 412 C120 440 200 458 260 460 C390 464 520 444 640 424 C700 416 750 432 792 436 C850 430 900 410 948 402',4),'rubber',sh(s,.86),{edge:2,puff:-2,lift:0,wr:0}),
   ...[[130,482,15,12],[186,511,20,14],[246,512,21,14],[315,535,23,14],[394,518,21,15],[482,532,25,17],[572,510,23,16],[668,528,29,17],[762,502,21,15],[863,512,27,19]].map(([a,b,p,q])=>A(`M${a-p*.62} ${b-q} L${a+p*.62} ${b-q} L${a+p} ${b} L${a+p*.62} ${b+q} L${a-p*.62} ${b+q} L${a-p} ${b} Z`,'rubber','#5a4f46',{edge:9,puff:-10,lift:0,wr:0}))]};
  return{seed:o.seed||97,u:28,panels:[...one(104,150,.9),...one(20,310,1)]}};
// Square-toe ankle boots from the side: a seam down the toe, a zip on the inside, low block heel. u = 25
T.sqboot=o=>{const c=o.col,s=o.sole,fp=d=>x=>x.fill(new Path2D(d)),lp=(d,w)=>x=>{x.lineWidth=w;x.lineCap='round';x.stroke(new Path2D(d))};
  const one=(dx,dy,k)=>{const M=f=>x=>{x.save();x.translate(dx,dy);f(x);x.restore()},A=(d,fab,col,p)=>({d:M(typeof d==='function'?d:fp(d)),fab,col:sh(col,k),edge:10,puff:6,lift:3,wr:.2,...p});return[
   A('M364 214 Q490 192 616 214 L612 250 Q490 232 368 250 Z','leather',sh(c,.55),{edge:6,puff:2,lift:0}),
   A('M362 222 Q490 252 618 222 C618 340 652 460 652 640 L654 770 L108 770 C96 716 104 676 132 654 C176 626 250 610 306 576 C362 540 382 470 378 390 C376 330 364 280 362 222 Z',o.fab||'leather',c,{edge:46,puff:32,lift:16,wr:1.1,spec:o.spec??.3,folds:[['M356 548 C410 566 460 548 512 580',22,7,9],['M340 590 C400 612 446 600 498 632',18,-6,8],['M380 420 C430 436 500 424 560 446',20,5,10]]}),
   A(lp('M136 664 C196 640 290 622 350 566 C392 524 402 460 398 384',4),'rubber',sh(c,.6),{edge:2,puff:-1,lift:0,wr:0}),
   A(lp('M536 246 C540 380 556 520 556 700',5),'metal',o.zip||sh(c,.7),{edge:2,puff:2,lift:1,wr:0,spec:.35}),A(lp('M536 250 L532 286',9),'metal',o.zip||sh(c,.8),{edge:3,puff:4,lift:3,wr:0,spec:.4}),
   A('M96 764 L664 764 L664 846 L520 846 L514 806 L118 806 C100 804 92 790 96 764 Z','rubber',s,{edge:12,puff:10,lift:6,wr:.1}),A(lp('M110 772 L654 772',6),'leather',sh(s,1.15),{edge:3,puff:4,lift:2,wr:0})]};
  return{seed:o.seed||98,u:25,panels:[...one(96,-74,.86),...one(-40,40,1)]}};
})();
