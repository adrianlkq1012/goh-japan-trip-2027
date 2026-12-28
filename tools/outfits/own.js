// Patterns for real clothes that the basic set in garments.js does not cover. Same rules: 9 px = 1 cm, X = left of the middle, R = right.
(function(){
const {mir,both,sh,X,R,dots,line}=GH,T=G;
const leafD=(g,y,k=1)=>`M${X(5)} ${y+66} C${X(38)} ${y+50} ${X(68)} ${y+16} ${X(g.nk+2)} ${y-26} C${X(g.nk+20)} ${y-16} ${X(g.nk+40)} ${y+18} ${X(g.nk+46)} ${y+44} L${X(66*k)} ${y+142} C${X(46)} ${y+116} ${X(20)} ${y+86} ${X(5)} ${y+66} Z`;
const leafS=(g,y)=>`M${X(14)} ${y+76} L${X(66)} ${y+132} L${X(g.nk+38)} ${y+42}`;
const frontD=(g,y,H,hem=0)=>`M450 ${y+66} C${X(38)} ${y+54} ${X(g.nk-6)} ${y+28} ${X(g.nk)} ${y} C${X(g.nk+40)} ${y+10} ${X(g.sh-40)} ${g.S-12} ${X(g.sh)} ${g.S} C${X(g.sh-22)} ${g.S+80} ${X(g.w-18)} ${y+g.arm-70} ${X(g.w)} ${y+g.arm} C${X(g.w+2)} ${y+g.arm+120} ${X(g.hw+3)} ${H-120} ${X(g.hw)} ${H-2} Q${X(120)} ${H+8} 450 ${H+8} Z`;
const foldsD=(g,y,H,k=1)=>[[`M${X(g.w-20)} ${y+g.arm} C${X(g.w-66)} ${y+g.arm+80} ${X(g.w-88)} ${H-160} ${X(g.w-80)} ${H-60}`,32,8*k,15],[`M${X(g.sh-30)} ${g.S+30} C${X(g.sh-60)} ${g.S+120} ${X(g.sh-90)} ${g.S+180} ${X(g.sh-100)} ${g.S+240}`,28,6*k,14],[`M${X(70)} ${H-230} C${X(58)} ${H-160} ${X(84)} ${H-110} ${X(66)} ${H-50}`,26,6*k,12],[`M${X(150)} ${y+150} C${X(120)} ${y+220} ${X(90)} ${y+250} ${X(70)} ${y+320}`,26,5*k,13]];
const mf=f=>f.map(q=>[mir(q[0]),q[1]*1.05,q[2]*.95,q[3]]);
// Zip jacket with a shirt collar. leather:1 = front seams and sleeve zips, chest:1 = zip pocket on the chest
T.zipjk=o=>{const g=block2({w:270,len:590,sh:228,nk:80,nd:56,out:190,cuff:108,sl:562,y:130,fl:-2,...o}),c=o.col,f=o.fab||'twill',y=g.y,H=g.H,z=o.zip||'#b4b4b0',cc=o.ccol||c,cf=o.cfab||f,sp=o.spec,st=o.stc||sh(c,.62);
  const fr=frontD(g,y,H),ff=foldsD(g,y,H,o.fk||1),fd=o.fade?(x,Y,d)=>o.fade*(d<9?(9-d)*1.5:0)+o.fade*14*Math.exp(-(((Y-(y+190))/170)**2)):null;
  const seam=[`M${X(g.w-34)} ${y+g.arm-96} C${X(g.w-74)} ${y+g.arm-20} ${X(g.w-86)} ${y+g.arm+90} ${X(g.w-84)} ${H-40}`],hs=`M${X(g.hw)} ${H-36} Q${X(120)} ${H-26} 450 ${H-26}`;
  const pk=o.leather?`M${X(g.w-86)} ${y+g.arm+30} L${X(g.w-84)} ${y+g.arm+176}`:`M${X(g.w-60)} ${y+g.arm+50} L${X(g.w-72)} ${y+g.arm+196}`;
  const ss=[g.sf[0],g.sf[2],g.sf[4]].map(q=>[q[0],q[1],q[2]*(o.leather?.9:1),q[3]]),sl=g.sleeves({fab:f,col:c,edge:28,puff:15,lift:9,spec:sp,fade:fd});sl[0].folds=sl[0].folds.concat(o.leather?ss:[]);sl[1].folds=sl[1].folds.concat(o.leather?ss.map(q=>[mir(q[0]),...q.slice(1)]):[]);
  const cx=(g.ox+g.ix)/2,sz=`M${cx+4} ${g.oy-4} L${cx+34} ${g.oy-128}`;
  const stitch=a=>o.leather||o.plain?null:a.map(d=>[d,[6,3],1.5]);
  const F1=(flip)=>({d:flip?mir(fr):fr,fab:f,col:c,edge:26,puff:14,lift:8,spec:sp,folds:flip?mf(ff):ff,fade:fd,seams:(o.leather?[...seam,hs]:[hs]).map(d=>flip?mir(d):d),stitch:stitch([hs.replace(/M(\S+) (\S+)/,(_,a,b)=>`M${a} ${+b-6}`)].map(d=>flip?mir(d):d)),stitchCol:st});
  return{seed:o.seed||81,panels:[
   {d:`M${X(g.nk+2)} ${y-22} Q450 ${y-46} ${R(g.nk+2)} ${y-22} L${R(46)} ${y+76} L${X(46)} ${y+76} Z`,fab:o.leather?'nylon':f,col:o.lin||sh(c,.6),edge:6,puff:2,lift:0,wr:.3},
   ...sl,...(o.leather?g.cuffs(30,{fab:f,col:sh(c,.98),edge:9,puff:7,lift:3,wr:.4,spec:sp}):g.cuffs(56,{fab:f,col:sh(c,.95),edge:9,puff:7,lift:3,wr:.4})),
   ...(o.leather?[{d:line(both([sz]),13),fab:f,col:sh(c,.7),edge:4,puff:2,lift:1,wr:0,spec:.1},{d:line(both([sz]),5.5),fab:'metal',col:z,edge:2,puff:3,lift:1,wr:0,spec:.4},{d:line(both([`M${cx+34} ${g.oy-128} L${cx+30} ${g.oy-98}`]),9,'round'),fab:'metal',col:z,edge:3,puff:4,lift:3,wr:0,spec:.6}]:[]),
   ...(!o.leather&&!o.plain&&!o.patch?[{d:dots([[g.ox+26,g.oy-22],[900-g.ox-26,g.oy-22]],8),fab:'metal',col:'#6f6a66',edge:4,puff:4,lift:3,wr:0}]:[]),
   F1(false),F1(true),
   ...(o.patch?[false,true].flatMap(m=>{const a=y+232,b=y+398,M=d=>m?mir(d):d;return[ // two rounded patch pockets with rivets
     {d:M(`M${X(208)} ${a+2} L${X(56)} ${a} L${X(56)} ${b-34} Q${X(57)} ${b} ${X(88)} ${b} L${X(178)} ${b+1} Q${X(209)} ${b} ${X(209)} ${b-34} Z`),fab:f,col:sh(c,1.03),edge:6,puff:5,lift:4,wr:.4,stitch:[[M(`M${X(203)} ${a+16} L${X(61)} ${a+14}`),[6,3],1.5],[M(`M${X(202)} ${a+22} L${X(202)} ${b-34} Q${X(201)} ${b-7} ${X(176)} ${b-7} L${X(90)} ${b-8} Q${X(64)} ${b-7} ${X(63)} ${b-36} L${X(63)} ${a+20}`),[6,3],1.5]],stitchCol:st},
     {d:dots([[m?900-X(200):X(200),a+8],[m?900-X(64):X(64),a+7]],5.5),fab:'metal',col:'#c9c7c2',edge:3,puff:4,lift:3,wr:0,spec:.5}]}):[]),
   ...(o.patch?[]:[{d:line(both([pk]),o.leather?11:17),fab:f,col:sh(c,.94),edge:5,puff:6,lift:4,wr:.2,spec:sp},{d:line(both([pk]),2.6),fab:f,col:sh(c,.4),edge:2,puff:0,lift:0,wr:0,spec:0}]),
   ...(o.chest?[{d:`M${R(72)} ${y+176} L${R(196)} ${y+158} L${R(199)} ${y+184} L${R(75)} ${y+203} Z`,fab:f,col:sh(c,.93),edge:5,puff:5,lift:3,wr:.2,stitch:[[`M${R(77)} ${y+180} L${R(192)} ${y+163}`,[5,3],1.3],[`M${R(79)} ${y+198} L${R(194)} ${y+181}`,[5,3],1.3]],stitchCol:st},{d:line(`M${R(84)} ${y+188} L${R(188)} ${y+173}`,5),fab:'metal',col:z,edge:2,puff:2,lift:1,wr:0,spec:.4},{d:line(`M${R(84)} ${y+188} L${R(86)} ${y+206}`,7,'round'),fab:'metal',col:z,edge:3,puff:4,lift:3,wr:0,spec:.5}]:[]),
   {d:`M${X(12)} ${y+66} L${R(12)} ${y+66} L${R(12)} ${H+9} L${X(12)} ${H+9} Z`,fab:f,col:sh(c,.78),edge:4,puff:3,lift:3,wr:.2,spec:sp},
   {d:line(`M450 ${y+66} L450 ${H+6}`,7),fab:'metal',col:z,edge:3,puff:3,lift:1,wr:0,spec:.45},
   {d:`M${X(5)} ${y+74} L${R(5)} ${y+74} L${R(4)} ${y+110} L${X(4)} ${y+110} Z`,fab:'metal',col:z,edge:3,puff:5,lift:4,wr:0,spec:.6},
   ...(o.two?[{d:`M${X(6)} ${H-34} L${R(6)} ${H-34} L${R(5)} ${H+4} L${X(5)} ${H+4} Z`,fab:'metal',col:z,edge:3,puff:5,lift:4,wr:0,spec:.6}]:[]),
   ...[false,true].map(m=>{const d=leafD(g,y),s=leafS(g,y);return{d:m?mir(d):d,fab:cf,col:cc,edge:11,puff:9,lift:7,wr:.4,ang:m?38:-38,spec:sp,stitch:[[m?mir(s):s,[6,3],1.4]],stitchCol:sh(cc,.72)}})]}};
// Short field jacket: hidden buttons, two big pockets with flaps, corduroy collar
T.field=o=>{const g=block2({w:276,len:600,sh:232,nk:82,nd:58,out:188,cuff:112,sl:560,y:126,fl:0,...o}),c=o.col,f=o.fab||'twill',y=g.y,H=g.H,cc=o.ccol||sh(c,.85);
  const fr=frontD(g,y,H),ff=foldsD(g,y,H,1.1),py=y+g.arm+8,hs=`M${X(g.hw)} ${H-32} Q${X(120)} ${H-22} 450 ${H-22}`;
  const pk=`M${X(236)} ${py+26} L${X(88)} ${py+26} L${X(88)} ${H-40} Q${X(160)} ${H-36} ${X(236)} ${H-42} Z`,fl=`M${X(242)} ${py} L${X(82)} ${py-2} L${X(82)} ${py+66} Q${X(160)} ${py+72} ${X(242)} ${py+68} Z`;
  const P=(d,m,p)=>({d:m?mir(d):d,fab:f,col:c,...p});
  return{seed:o.seed||82,panels:[
   {d:`M${X(g.nk+2)} ${y-22} Q450 ${y-46} ${R(g.nk+2)} ${y-22} L${R(46)} ${y+78} L${X(46)} ${y+78} Z`,fab:'nylon',col:sh(c,.62),edge:6,puff:2,lift:0,wr:.3},
   ...g.sleeves({fab:f,col:c,edge:34,puff:20,lift:10,wr:1.4}),...g.cuffs(16,{fab:f,col:sh(c,.95),edge:7,puff:6,lift:3,wr:.4}),
   P(fr,0,{edge:30,puff:18,lift:9,wr:1.4,folds:ff,seams:[hs]}),P(fr,1,{edge:30,puff:18,lift:9,wr:1.4,folds:mf(ff),seams:[mir(hs)]}),
   ...[0,1].flatMap(m=>[P(pk,m,{col:sh(c,1.02),edge:12,puff:8,lift:5,wr:.8,stitch:[[m?mir(`M${X(230)} ${py+70} L${X(230)} ${H-47} Q${X(160)} ${H-42} ${X(94)} ${H-46} L${X(94)} ${py+70}`):`M${X(230)} ${py+70} L${X(230)} ${H-47} Q${X(160)} ${H-42} ${X(94)} ${H-46} L${X(94)} ${py+70}`,[6,3],1.3]],stitchCol:sh(c,.7)}),P(fl,m,{col:sh(c,1.04),edge:10,puff:9,lift:6,wr:.4,seams:[m?mir(`M${X(240)} ${py+11} L${X(84)} ${py+9}`):`M${X(240)} ${py+11} L${X(84)} ${py+9}`]})]),
   {d:`M${X(38)} ${y+58} L${R(34)} ${y+58} L${R(34)} ${H+9} L${X(38)} ${H+9} Z`,fab:f,col:sh(c,1.02),edge:9,puff:9,lift:7,wr:.6,folds:[[`M${X(8)} ${y+160} C${X(16)} ${y+300} ${X(0)} ${H-180} ${X(10)} ${H-20}`,14,4,8]],stitch:[[`M${R(27)} ${y+80} L${R(27)} ${H}`,[6,3],1.4]],stitchCol:sh(c,.7)},
   {d:dots([[X(24),H-12],[X(24),y+112]],6),fab:'metal',col:'#8b8078',edge:3,puff:3,lift:2,wr:0,spec:.5},
   ...[false,true].map(m=>{const d=leafD(g,y,1.05);return{d:m?mir(d):d,fab:'cord',col:cc,edge:12,puff:11,lift:8,wr:.4,ang:m?38:-38}})]}};
// Long double-breasted coat with peak lapels
T.dbcoat=o=>{const g=block2({w:266,len:1024,sh:232,nk:80,nd:60,arm:300,out:162,cuff:114,sl:584,fl:30,y:44,...o}),c=o.col,f=o.fab||'wool',y=g.y,H=g.H,V=y+352,bt=o.btn||sh(c,1.5);
  const side=`C${X(g.nk+40)} ${y+10} ${X(g.sh-40)} ${g.S-12} ${X(g.sh)} ${g.S} C${X(g.sh-22)} ${g.S+80} ${X(g.w-18)} ${y+g.arm-70} ${X(g.w)} ${y+g.arm} C${X(g.w+8)} ${y+g.arm+160} ${X(g.hw)} ${H-200} ${X(g.hw)} ${H} Q${X(150)} ${H+12}`;
  const under=`M450 ${V-20} L${X(g.nk-10)} ${y+6} L${X(g.nk)} ${y} ${side} ${R(20)} ${H+10} L${R(20)} ${V} Z`,over=mir(`M${R(84)} ${V+6} L${X(g.nk-10)} ${y+6} L${X(g.nk)} ${y} ${side} ${R(84)} ${H+9} L${R(84)} ${V+6} Z`);
  const ff=[[`M${X(g.w-20)} ${y+g.arm} C${X(g.w-60)} ${y+g.arm+140} ${X(g.w-70)} ${H-280} ${X(g.w-46)} ${H-10}`,34,10,17],[`M${X(130)} ${y+g.arm+220} C${X(112)} ${H-300} ${X(140)} ${H-140} ${X(120)} ${H-6}`,40,8,19],[`M${X(g.sh-30)} ${g.S+30} C${X(g.sh-60)} ${g.S+130} ${X(g.sh-90)} ${g.S+200} ${X(g.sh-96)} ${g.S+260}`,30,5,15]];
  // lapel for the front on the right side of the picture; `q` = how far it crosses the middle
  const lap=q=>`M${X(q)} ${V+10} C${R(30)} ${V-20} ${R(146)} ${V-120} ${R(158)} ${y+150} L${R(176)} ${y+86} L${R(96)} ${y+100} L${R(62)} ${y+30} C${R(52)} ${y+140} ${X(q-40)} ${V-90} ${X(q)} ${V+10} Z`;
  const col=`M${X(6)} ${y+30} C${X(40)} ${y+20} ${X(62)} ${y+2} ${X(g.nk-4)} ${y-26} C${X(g.nk+16)} ${y-14} ${X(g.nk+40)} ${y+28} ${X(g.nk+44)} ${y+62} L${X(96)} ${y+106} C${X(76)} ${y+84} ${X(52)} ${y+56} ${X(42)} ${y+28} C${X(30)} ${y+32} ${X(16)} ${y+34} ${X(6)} ${y+30} Z`;
  const fp=`M${X(228)} ${y+g.arm+214} L${X(112)} ${y+g.arm+208} L${X(110)} ${y+g.arm+256} L${X(228)} ${y+g.arm+262} Z`,bs=[0,1,2].flatMap(i=>[[X(62),V+44+i*128],[R(84),V+44+i*128]]);
  return{seed:o.seed||83,panels:[
   {d:`M${X(g.nk)} ${y-22} Q450 ${y-44} ${R(g.nk)} ${y-22} L${R(40)} ${V} L${X(40)} ${V} Z`,fab:'nylon',col:sh(c,.62),edge:8,puff:3,lift:0,wr:.4},
   ...g.sleeves({fab:f,col:c,edge:30,puff:16,lift:10}),...g.cuffs(4,{fab:f,col:sh(c,.95),edge:6,puff:4,lift:2,wr:.2}),
   {d:under,fab:f,col:c,edge:26,puff:14,lift:9,folds:ff},{d:mir(lap(4)),fab:f,col:sh(c,1.06),edge:12,puff:9,lift:7,wr:.4,ang:14},
   {d:over,fab:f,col:c,edge:22,puff:14,lift:9,folds:mf(ff)},
   {d:fp,fab:f,col:sh(c,1.03),edge:8,puff:7,lift:5,wr:.3},{d:mir(fp),fab:f,col:sh(c,1.03),edge:8,puff:7,lift:5,wr:.3},
   {d:`M${R(176)} ${y+236} L${R(214)} ${y+226} L${R(217)} ${y+250} L${R(150)} ${y+268} L${R(147)} ${y+244} Z`,fab:f,col:sh(c,1.05),edge:6,puff:5,lift:3,wr:.2},
   {d:lap(66),fab:f,col:sh(c,1.08),edge:12,puff:10,lift:8,wr:.4,ang:-14},
   {d:col,fab:f,col:sh(c,1.05),edge:13,puff:11,lift:7,wr:.4,ang:-36},{d:mir(col),fab:f,col:sh(c,1.05),edge:13,puff:11,lift:7,wr:.4,ang:36},
   {d:dots(bs,12),fab:'rubber',col:bt,edge:6,puff:6,lift:4,wr:0,spec:.35},{d:dots(bs.flatMap(([a,q])=>[[a-3.5,q-3],[a+3.5,q-3],[a-3.5,q+3],[a+3.5,q+3]]),1.5),fab:'rubber',col:sh(bt,.35),edge:1,puff:0,lift:0,wr:0}]}};
// Hoodie with the hood laid flat behind the neck
T.hoodie=o=>{const g=block2({y:236,w:262,len:618,sh:224,nk:84,nd:60,out:190,cuff:96,sl:560,...o}),c=o.col,f=o.fab||'melange',y=g.y,H=g.H;
  const pk=`M${X(112)} ${H-236} L${R(112)} ${H-236} L${R(168)} ${H-128} L${R(168)} ${H-54} L${X(168)} ${H-54} L${X(168)} ${H-128} Z`;
  const lip=`M${R(18)} ${y+104} C${X(30)} ${y+84} ${X(80)} ${y+26} ${X(86)} ${y-40} C${X(90)} ${y-110} ${X(66)} ${y-158} ${R(6)} ${y-172} L${R(6)} ${y-140} C${X(44)} ${y-128} ${X(56)} ${y-92} ${X(52)} ${y-40} C${X(48)} ${y+10} ${X(14)} ${y+52} ${R(28)} ${y+74} Z`;
  return{seed:o.seed||84,panels:[
   {d:`M${X(112)} ${y+36} C${X(134)} ${y-60} ${X(126)} ${y-164} ${X(48)} ${y-190} Q450 ${y-204} ${R(48)} ${y-190} C${R(126)} ${y-164} ${R(134)} ${y-60} ${R(112)} ${y+36} Q450 ${y+80} ${X(112)} ${y+36} Z`,fab:f,col:sh(c,.97),edge:30,puff:18,lift:8,wr:1.1,seams:[`M450 ${y-198} L450 ${y-160}`]},
   {d:`M${X(56)} ${y-36} C${X(62)} ${y-100} ${X(44)} ${y-146} 450 ${y-152} C${R(44)} ${y-146} ${R(62)} ${y-100} ${R(56)} ${y-36} C${R(48)} ${y+20} ${R(20)} ${y+60} 450 ${y+70} C${X(20)} ${y+60} ${X(48)} ${y+20} ${X(56)} ${y-36} Z`,fab:f,col:sh(c,.66),edge:18,puff:-10,lift:0,wr:.5},
   ...g.sleeves({fab:f,col:c,edge:28,puff:13,lift:8}),...g.cuffs(56,{fab:'rib',col:sh(c,.985),edge:14,puff:9,lift:3,wr:.4}),
   {d:g.body,fab:f,col:c,edge:24,puff:13,lift:7,folds:g.bf},g.hem(54,{fab:'rib',col:sh(c,.985),edge:12,puff:10,lift:2,wr:.4}),
   {d:pk,fab:f,col:sh(c,1),edge:10,puff:7,lift:4,wr:.6,stitch:[[`M${X(105)} ${H-228} L${R(105)} ${H-228}`,[5,3],1.4],[`M${X(110)} ${H-226} L${X(160)} ${H-128}`,[5,3],1.4],[`M${R(110)} ${H-226} L${R(160)} ${H-128}`,[5,3],1.4]]},
   {d:mir(lip),fab:f,col:c,edge:14,puff:12,lift:6,wr:.5},{d:lip,fab:f,col:c,edge:14,puff:12,lift:7,wr:.5}]}};
// Smooth knit cardigan cut like a shirt: collar, chest pocket, plain hem and cuffs
T.knitshirt=o=>{const g=block2({nk:80,nd:58,w:262,len:640,sh:226,out:186,cuff:104,sl:566,fl:2,hc:14,...o}),c=o.col,f=o.fab||'fine',y=g.y,H=g.H,b=[0,1,2,3,4,5].map(i=>[450,y+76+i*(g.len-124)/5]);
  const leaf=`M${X(12)} ${y+70} C${X(42)} ${y+50} ${X(70)} ${y+16} ${X(g.nk+2)} ${y-28} C${X(g.nk+20)} ${y-18} ${X(g.nk+34)} ${y+10} ${X(g.nk+38)} ${y+30} L${X(44)} ${y+112} C${X(34)} ${y+98} ${X(22)} ${y+82} ${X(12)} ${y+70} Z`;
  const pk=`M${R(62)} ${y+176} L${R(176)} ${y+176} L${R(174)} ${y+312} L${R(64)} ${y+312} Z`;
  return{seed:o.seed||85,panels:[
   {d:`M${X(g.nk+2)} ${y-26} Q450 ${y-48} ${R(g.nk+2)} ${y-26} L${R(50)} ${y+74} L${X(50)} ${y+74} Z`,fab:f,col:sh(c,.74),edge:6,puff:2,lift:0,wr:.3},
   ...g.sleeves({fab:f,col:c,edge:28,puff:14,lift:8}),...g.cuffs(14,{fab:f,col:sh(c,.97),edge:6,puff:5,lift:2,wr:.3}),
   {d:g.body,fab:f,col:c,edge:22,puff:13,folds:g.bf},
   {d:pk,fab:f,col:sh(c,1.02),edge:6,puff:4,lift:2,wr:.3,seams:[`M${R(62)} ${y+186} L${R(176)} ${y+186}`]},
   {d:`M${X(20)} ${y+62} L${R(20)} ${y+62} L${R(20)} ${H+9} L${X(20)} ${H+9} Z`,fab:f,col:sh(c,.98),edge:6,puff:5,lift:3,wr:.3},
   {d:leaf,fab:f,col:sh(c,1.02),edge:10,puff:9,lift:6,wr:.4,ang:-38},{d:mir(leaf),fab:f,col:sh(c,1.02),edge:10,puff:9,lift:6,wr:.4,ang:38},
   {d:dots(b,10.5),fab:'rubber',col:o.btn||'#17171a',edge:5,puff:5,lift:3,wr:0,spec:.4},{d:dots(b.flatMap(([a,q])=>[[a-3,q],[a+3,q]]),1.6),fab:'rubber',col:'#55555a',edge:1,puff:0,lift:0,wr:0}]}};
// Cropped henley: round neck, short button placket plain hem at the waist
T.henley=o=>{const g=block2({nk:80,nd:50,w:246,len:530,sh:220,out:184,cuff:94,sl:560,fl:4,...o}),c=o.col,f=o.fab||'fine',y=g.y,H=g.H,e=y+218,n=y+g.nd,bs=[0,1,2,3].map(i=>[450,y+76+i*40]);
  return{seed:o.seed||87,panels:[{d:g.back,fab:f,col:sh(c,.76),edge:4,puff:1,lift:0,wr:.3},{d:line(g.bn,20),fab:'rib',col:sh(c,.95),edge:8,puff:4,lift:2,wr:.2},
   ...g.sleeves({fab:f,col:c,edge:26,puff:11,lift:8}),...g.cuffs(44,{fab:'rib',col:sh(c,1.03),edge:13,puff:8,lift:3,wr:.4}),
   {d:g.body,fab:f,col:c,edge:22,puff:11,lift:7,folds:g.bf,stitch:[[`M${X(g.hw-2)} ${H-20} Q450 ${H-8} ${R(g.hw-2)} ${H-20}`,[5,3],1.5]],stitchCol:sh(c,1.6)},
   {d:line(g.nl,19),fab:'rib',col:sh(c,1.05),edge:9,puff:6,lift:3,wr:.2},
   {d:`M${X(18)} ${n-2} L${R(18)} ${n-2} L${R(18)} ${e} L${X(18)} ${e} Z`,fab:f,col:sh(c,1.08),edge:6,puff:6,lift:4,wr:.3,stitch:[[`M${X(12)} ${n+8} L${X(12)} ${e-8} L${R(12)} ${e-8} L${R(12)} ${n+8}`,[5,3],1.4]],stitchCol:sh(c,1.7)},
   {d:dots(bs,8.5),fab:'rubber',col:o.btn||'#4c4b4d',edge:4,puff:5,lift:3,wr:0,spec:.45},{d:dots(bs.flatMap(([a,q])=>[[a-2.6,q],[a+2.6,q]]),1.4),fab:'rubber',col:'#141415',edge:1,puff:0,lift:0,wr:0}]}};
// Thin down vest, no collar
T.vest=o=>{const g=block2({w:240,sh:166,drop:30,nk:80,vee:150,len:570,arm:270,y:120,fl:-4,...o}),c=o.col,y=g.y,H=g.H,q=[];for(let i=1;i<11;i++)q.push(`M100 ${y+40+i*50} C300 ${y+50+i*50} 380 ${y+36+i*50} 460 ${y+44+i*50}`);
  const half=`M450 ${y+150} C${X(20)} ${y+110} ${X(g.nk-8)} ${y+50} ${X(g.nk)} ${y} C${X(g.nk+30)} ${y+6} ${X(g.sh-20)} ${g.S-8} ${X(g.sh)} ${g.S} C${X(g.sh-10)} ${g.S+90} ${X(g.sh-6)} ${y+g.arm-60} ${X(g.w)} ${y+g.arm} C${X(g.w-2)} ${y+g.arm+120} ${X(g.hw)} ${H-160} ${X(g.hw)} ${H-6} Q${X(120)} ${H+4} 450 ${H+4} Z`,n={fab:'nylon',spec:.09};
  const bind=`M450 ${y+150} C${X(20)} ${y+110} ${X(g.nk-8)} ${y+50} ${X(g.nk)} ${y}`,arm=`M${X(g.sh)} ${g.S} C${X(g.sh-10)} ${g.S+90} ${X(g.sh-6)} ${y+g.arm-60} ${X(g.w)} ${y+g.arm}`;
  return{seed:o.seed||86,panels:[{d:`M${X(g.nk+2)} ${y} Q450 ${y+18} ${R(g.nk+2)} ${y} L${R(30)} ${y+150} L${X(30)} ${y+150} Z`,...n,col:sh(c,.62),edge:8,puff:4,lift:0},
   {d:half,quilt:q,col:c,edge:24,puff:19,lift:8,...n,wr:1.8},{d:mir(half),quilt:q.map(mir),col:c,edge:24,puff:19,lift:8,...n,wr:1.8},
   {d:line(both([arm]),12),...n,col:sh(c,.86),edge:5,puff:5,lift:3,wr:.2},{d:line(both([bind]),14),...n,col:sh(c,.86),edge:6,puff:6,lift:3,wr:.2},
   {d:`M${X(8)} ${y+146} L${R(8)} ${y+146} L${R(8)} ${H+7} L${X(8)} ${H+7} Z`,...n,col:sh(c,.82),edge:4,puff:5,lift:3,wr:.3},{d:dots([0,1,2,3].map(i=>[450,y+186+i*112]),8),fab:'metal',col:'#7d7d7b',edge:4,puff:4,lift:3,wr:0,spec:.5}]}};
// Pull-on boots from above are hard to read, so these stand side by side like the grip boots
function block2(o){return GH.block(o)}
// White running shoes from the side: black padded collar, thick sole with nine slots. Paths are in an 822-wide frame (toe right, then mirrored), u = 28
T.slotrun=o=>{const c=o.col,s=o.sole,b=o.black,l=o.lace,K=.98,fp=d=>x=>x.fill(new Path2D(d)),lp=(d,w)=>x=>{x.lineWidth=w;x.lineCap='round';for(const q of [].concat(d))x.stroke(new Path2D(q))};
  const one=(dx,dy,k)=>{const M=f=>x=>{x.save();x.translate(dx+822*K,dy);x.scale(-K,K);f(x);x.restore()},A=(d,fab,col,p)=>({d:M(typeof d==='function'?d:fp(d)),fab,col:sh(col,k),edge:14,puff:9,lift:3,wr:.3,...p});return[
   A('M236 150 C240 110 244 80 252 62 C262 52 308 60 346 82 L372 128 L330 170 L240 180 Z','jersey',b,{edge:16,puff:12,lift:8}),
   A('M806 236 C822 240 826 262 824 300 C818 336 796 366 752 386 C700 408 640 432 560 446 L540 420 L760 330 Z','rubber',b,{edge:8,puff:6,lift:10}),
   A('M60 86 C44 120 40 190 22 268 C100 318 300 344 480 344 C640 344 760 320 818 292 C824 262 818 246 800 236 C740 218 640 214 570 196 C500 176 440 140 392 108 C366 92 330 92 300 98 C268 106 250 124 242 150 C234 178 220 190 196 188 C150 182 112 152 98 116 C92 96 78 78 60 86 Z',o.fab||'jersey',c,{edge:60,puff:30,lift:12,wr:.5,tex:.55}),
   A('M286 112 C300 98 340 92 372 104 C430 140 500 182 572 202 L560 232 C500 226 440 206 396 186 C356 170 316 162 290 158 C276 146 276 126 286 112 Z','jersey',sh(c,1.02),{edge:12,puff:5,lift:2,tex:.4}),
   A(lp('M66 90 C80 84 92 98 100 122 C114 156 150 182 198 186 C226 186 234 168 242 144 C252 116 276 102 306 98 C326 95 342 100 356 112',17),'jersey',b,{edge:9,puff:10,lift:4,wr:.3}),
   A(x=>{for(const[a,q,r]of[[297,141,8],[366,154,5.5],[414,172,5.5],[456,190,5.5],[504,208,5]]){x.beginPath();x.arc(a,q,r,0,7);x.fill()}},'rubber','#4a4a4a',{edge:4,puff:-4,lift:0,wr:0}),
   A(lp(['M300 130 C306 116 326 118 326 134 C326 146 314 150 306 146','M346 92 C376 96 388 122 368 152','M384 112 C412 118 430 146 416 170','M424 142 C452 146 470 168 458 188','M470 168 C498 174 514 190 506 206','M322 134 C350 144 392 140 414 126','M372 158 C410 168 440 160 462 150'],11),'rib',l,{edge:5,puff:8,lift:5,wr:0,tex:.4}),
   A(lp(['M528 226 L552 196','M552 196 L578 234','M526 208 C548 220 566 218 584 208'],10),'rib',l,{edge:5,puff:7,lift:5,wr:0,tex:.4}),
   A('M12 250 C70 268 150 290 252 300 C380 314 520 324 620 318 C700 312 770 298 820 282 C826 322 802 368 758 388 C700 412 640 436 566 450 L548 443 L520 454 L420 454 L404 443 L382 454 L330 452 L312 441 L292 452 L246 450 L228 439 L206 448 C116 444 38 430 6 402 C-14 374 -10 290 12 250 Z','rubber',s,{edge:38,puff:26,lift:9,wr:.5}),
   A(lp('M20 290 C100 310 190 320 300 330 C440 344 560 346 640 338 C710 330 770 316 812 302',4),'rubber',sh(s,.93),{edge:2,puff:-2,lift:0,wr:0}),
   ...[[46,366,23,10,-8],[125,386,28,13,-24],[203,386,26,13,-34],[282,393,29,12,-20],[370,394,29,12,-14],[459,395,28,11,3],[547,400,28,12,16],[621,388,26,11,14],[692,368,24,9,2]].map(([a,q,w,h,r])=>A(x=>{x.beginPath();x.ellipse(a,q,w,h,r*Math.PI/180,0,7);x.fill()},'rubber','#3a3936',{edge:8,puff:-11,lift:0,wr:0}))]};
  return{seed:o.seed||119,u:28,panels:[...one(74,120,.9),...one(14,330,1)]}};
})();
