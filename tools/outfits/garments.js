// Garment patterns, 9 px = 1 cm for clothes. Small things are drawn bigger (px per cm in `u`).
(function(){
const mir=d=>{let i=0;return d.replace(/-?\d+(?:\.\d+)?/g,n=>(i++%2?n:String(+(900-n).toFixed(1))))};
const both=a=>a.flatMap(f=>Array.isArray(f)?[f,[mir(f[0]),...f.slice(1)]]:[f,mir(f)]);
const sh=(c,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(c.slice(i,i+2),16)*k))).toString(16).padStart(2,'0')).join('');
const X=v=>+(450-v).toFixed(1),R=v=>+(450+v).toFixed(1);
const dots=(pts,r)=>x=>{for(const[a,b]of pts){x.beginPath();x.arc(a,b,r,0,7);x.fill()}};
const line=(d,w,cap)=>x=>{x.lineWidth=w;x.lineCap=cap||'butt';for(const q of [].concat(d))x.stroke(new Path2D(q))};
// ---- shared block for every top
function block(o){const g=Object.assign({w:246,len:640,sh:214,drop:44,nk:80,nd:64,arm:285,y:120,sl:566,out:196,cuff:92,fl:-6},o),y=g.y,S=y+g.drop;g.S=S;
  const ox=X(g.sh+g.out),oy=S+g.sl,ix=ox+g.cuff,iy=oy+g.cuff*.24;Object.assign(g,{ox,oy,ix,iy});
  g.sleeve=`M${X(g.sh-40)} ${S+16} L${X(g.sh-8)} ${S-3} C${X(g.sh+32)} ${S+12} ${X(g.sh+72)} ${S+96} ${X(g.sh+g.out*.62)} ${S+g.sl*.48} L${ox} ${oy} L${ix} ${iy} C${ix+62} ${iy-190} ${X(g.w+6)} ${y+g.arm+140} ${X(g.w-22)} ${y+g.arm-20} Z`;
  g.nf=g.vee?`L450 ${y+g.vee} L${X(g.nk)} ${y}`:`C${R(g.nk-2)} ${y+g.nd*.62} ${R(g.nk*.56)} ${y+g.nd} 450 ${y+g.nd} C${X(g.nk*.56)} ${y+g.nd} ${X(g.nk-2)} ${y+g.nd*.62} ${X(g.nk)} ${y}`;
  const hw=g.w+g.fl,H=y+g.len;g.hw=hw;g.H=H;
  const side=(s)=>s>0;
  g.body=`M${X(g.nk)} ${y} C${X(g.nk+40)} ${y+10} ${X(g.sh-40)} ${S-12} ${X(g.sh)} ${S} C${X(g.sh-22)} ${S+80} ${X(g.w-18)} ${y+g.arm-70} ${X(g.w)} ${y+g.arm} C${X(g.w-3)} ${y+g.arm+120} ${X(hw)} ${H-160} ${X(hw)} ${H} Q450 ${H+(g.hc??12)} ${R(hw)} ${H} C${R(hw)} ${H-160} ${R(g.w-3)} ${y+g.arm+120} ${R(g.w)} ${y+g.arm} C${R(g.w-18)} ${y+g.arm-70} ${R(g.sh-22)} ${S+80} ${R(g.sh)} ${S} C${R(g.sh-40)} ${S-12} ${R(g.nk+40)} ${y+10} ${R(g.nk)} ${y} ${g.nf} Z`;
  g.back=`M${X(g.nk+4)} ${y+2} Q450 ${y+(g.bd??16)} ${R(g.nk+4)} ${y+2} L${R(g.nk*.7)} ${y+(g.vee||g.nd)+14} L${X(g.nk*.7)} ${y+(g.vee||g.nd)+14} Z`;
  const k=g.fold??1,mx=(g.ox+g.sh)/2;
  const el=t=>{const ax=X(g.sh+20+g.out*t*.98),bx=X(g.w+4+(g.out-g.cuff+g.sh-g.w+0)*t);return[ax,S+g.sl*t,bx,y+g.arm+(iy-y-g.arm)*t]};
  g.sf=[];for(const[t,h,wd]of[[.42,6,17],[.50,-5,15],[.57,7,18],[.66,5,14],[.80,5,13]]){const ax=X(g.sh+16+g.out*t),ay=S+g.sl*t-8;g.sf.push([`M${ax} ${ay} C${ax+26} ${ay+26} ${ax+48} ${ay+20} ${ax+78} ${ay+48}`,wd,h*k,7])}
  g.sf.push([`M${X(g.w+4)} ${y+g.arm-10} C${X(g.w+34)} ${y+g.arm+50} ${X(g.w+48)} ${y+g.arm+130} ${X(g.w+66)} ${y+g.arm+230}`,20,6*k,10]);
  g.bf=[[`M${X(g.w-16)} ${y+g.arm+4} C${X(g.w-60)} ${y+g.arm+70} ${X(g.w-96)} ${y+g.arm+160} ${X(g.w-112)} ${H-60}`,30,8*k,14],
        [`M${R(g.w-14)} ${y+g.arm+10} C${R(g.w-74)} ${y+g.arm+60} ${R(g.w-124)} ${y+g.arm+120} ${R(g.w-150)} ${y+g.arm+230}`,28,8*k,14],
        [`M${R(g.w-60)} ${y+g.arm+150} C${R(g.w-70)} ${y+g.arm+220} ${R(g.w-54)} ${H-90} ${R(g.w-66)} ${H-10}`,24,6*k,12],
        [`M${X(40)} ${y+g.arm+110} C${X(20)} ${y+g.arm+190} ${X(44)} ${H-110} ${X(26)} ${H-8}`,30,5*k,15],
        [`M${X(g.sh-34)} ${S+30} C${X(g.sh-60)} ${S+110} ${X(g.sh-92)} ${S+160} ${X(g.sh-120)} ${S+190}`,26,5*k,13],
        [`M${R(g.sh-34)} ${S+36} C${R(g.sh-56)} ${S+100} ${R(g.sh-80)} ${S+170} ${R(g.sh-128)} ${S+214}`,26,5*k,13]];
  g.sleeves=(p)=>[{d:g.sleeve,ang:15,folds:g.sf,...p},{d:mir(g.sleeve),ang:-15,folds:g.sf.map(f=>[mir(f[0]),f[1]*1.06,f[2],f[3]]),...p}];
  const cu=(n)=>{const vx=(ox-X(g.sh+g.out*.62)),vy=(oy-(S+g.sl*.48)),l=Math.hypot(vx,vy),dx=vx/l*n,dy=vy/l*n;return`M${ox-dx-3} ${oy-dy} L${ox-1} ${oy+3} Q${(ox+ix)/2} ${(oy+iy)/2+8} ${ix+1} ${iy+3} L${ix-dx+4} ${iy-dy} Q${(ox+ix)/2-dx} ${(oy+iy)/2-dy+7} ${ox-dx-3} ${oy-dy} Z`};
  g.cuffs=(n,p)=>[{d:cu(n),ang:15,...p},{d:mir(cu(n)),ang:-15,...p}];
  g.hem=(n,p,i=0)=>({d:`M${X(hw+2-i)} ${H-n} Q450 ${H-n+12} ${R(hw+2-i)} ${H-n} L${R(hw-4-i)} ${H+4} Q450 ${H+16} ${X(hw-4-i)} ${H+4} Z`,...p});
  g.neckline=`M${X(g.nk)} ${y} ${g.nf.replace(/^/,'')}`; // right-to-left handled below
  g.nl=g.vee?`M${X(g.nk)} ${y} L450 ${y+g.vee} L${R(g.nk)} ${y}`:`M${X(g.nk)} ${y} C${X(g.nk-2)} ${y+g.nd*.62} ${X(g.nk*.56)} ${y+g.nd} 450 ${y+g.nd} C${R(g.nk*.56)} ${y+g.nd} ${R(g.nk-2)} ${y+g.nd*.62} ${R(g.nk)} ${y}`;
  g.bn=`M${X(g.nk+2)} ${y+4} Q450 ${y+(g.bd??16)+2} ${R(g.nk+2)} ${y+4}`;
  return g}
const T={};
// Crew neck: tee, sweatshirt, sweater
T.crew=o=>{const g=block(o),c=o.col,f=o.fab||'knit',rb=o.rib||'rib',kn=o.knit!==false;return{seed:o.seed||5,panels:[
  {d:g.back,fab:f,col:sh(c,.80),lift:0,edge:4,puff:1,wr:.3},{d:line(g.bn,22),fab:rb,col:sh(c,.93),edge:8,puff:4,lift:2,wr:.2},
  ...g.sleeves({fab:f,col:c,edge:26,puff:11,lift:8}),...(kn?g.cuffs(o.cu||52,{fab:rb,col:sh(c,.985),edge:14,puff:9,lift:3,wr:.4}):[]),
  {d:g.body,fab:f,col:c,edge:22,puff:11,lift:7,folds:g.bf,stitch:kn?null:[[`M${X(g.hw-2)} ${g.H-20} Q450 ${g.H-8} ${R(g.hw-2)} ${g.H-20}`,[5,3],1.6]]},
  ...(kn?[g.hem(o.hm||50,{fab:rb,col:sh(c,.985),edge:12,puff:10,lift:2,wr:.4})]:[]),
  {d:line(g.nl,o.nw||22),fab:rb,col:sh(c,.985),edge:9,puff:6,lift:3,wr:.2}]}};
T.tee=o=>{const g=block({sl:190,out:92,cuff:176,w:248,len:650,...o}),c=o.col;
  const s=`M${X(170)} ${g.S-14} C${X(232)} ${g.S+4} ${X(262)} ${g.S+60} ${X(344)} ${g.S+190} L${X(212)} ${g.S+262} C${X(222)} ${g.S+240} ${X(232)} ${g.y+g.arm} ${X(228)} ${g.y+g.arm-6} Z`,sf=[[`M${X(258)} ${g.S+70} C${X(250)} ${g.S+120} ${X(250)} ${g.S+170} ${X(262)} ${g.S+222}`,20,6,9],[`M${X(236)} ${g.S+120} C${X(262)} ${g.S+150} ${X(290)} ${g.S+180} ${X(306)} ${g.S+206}`,16,5,8]];
  return{seed:o.seed||5,panels:[{d:g.back,fab:'jersey',col:sh(c,.80),lift:0,edge:4,puff:1,wr:.3},{d:line(g.bn,18),fab:'jersey',col:sh(c,.93),edge:6,puff:3,lift:2,wr:.2},
  {d:s,fab:'jersey',col:c,ang:30,edge:14,puff:7,folds:sf,stitch:[[`M${X(334)} ${g.S+180} L${X(208)} ${g.S+248}`,[5,3],1.6]]},{d:mir(s),fab:'jersey',col:c,ang:-30,edge:14,puff:7,folds:sf.map(f=>[mir(f[0]),...f.slice(1)]),stitch:[[mir(`M${X(334)} ${g.S+180} L${X(208)} ${g.S+248}`),[5,3],1.6]]},
  {d:g.body,fab:'jersey',col:c,edge:14,puff:8,folds:g.bf,stitch:[[`M${X(g.hw-2)} ${g.H-20} Q450 ${g.H-8} ${R(g.hw-2)} ${g.H-20}`,[5,3],1.6]]},
  {d:line(g.nl,20),fab:'jersey',col:sh(c,.985),edge:8,puff:4,lift:3,wr:.2}]}};
// High neck: mock (n≈56) or roll neck (n≈104, folded)
T.high=o=>{const g=block({nk:76,nd:46,...o}),c=o.col,f=o.fab||'fine',n=o.n||58,y=g.y,rb=o.rib||'rib';
  const tube=(a,b,k)=>`M${X(g.nk+k)} ${y+b} C${X(g.nk-6+k)} ${y-a*.3} ${X(g.nk-10+k)} ${y-a*.8} ${X(g.nk-9+k)} ${y-a} Q450 ${y-a-13} ${R(g.nk-9+k)} ${y-a} C${R(g.nk-10+k)} ${y-a*.8} ${R(g.nk-6+k)} ${y-a*.3} ${R(g.nk+k)} ${y+b} Q450 ${y+b+52} ${X(g.nk+k)} ${y+b} Z`;
  return{seed:o.seed||9,panels:[...g.sleeves({fab:f,col:c,edge:26,puff:11,lift:8}),...g.cuffs(o.cu||54,{fab:rb,col:sh(c,.985),edge:14,puff:9,lift:3,wr:.4}),
  {d:g.body.replace(g.nf,`Q450 ${y+20} ${X(g.nk)} ${y}`),fab:f,col:c,edge:22,puff:11,lift:7,folds:g.bf},g.hem(o.hm||52,{fab:rb,col:sh(c,.985),edge:12,puff:10,lift:2,wr:.4}),
  {d:tube(n,14,0),fab:rb,col:sh(c,.99),edge:18,puff:13,lift:5,wr:.6,folds:n>80?[]:[[`M${X(50)} ${y+18} Q450 ${y+40} ${R(56)} ${y+14}`,12,4,7]]},
  ...(n>80?[{d:tube(n+2,-8,5).replace(/Z$/,'Z'),fab:rb,col:c,edge:20,puff:16,lift:6,wr:.8}]:[]),
  {d:`M${X(g.nk-16)} ${y-n+1} Q450 ${y-n-11} ${R(g.nk-16)} ${y-n+1} Q450 ${y-n+13} ${X(g.nk-16)} ${y-n+1} Z`,fab:rb,col:sh(c,.62),edge:5,puff:1,lift:0,wr:.1}]}};
// Button shirt / overshirt
T.shirt=o=>{const g=block({nk:78,nd:58,len:690,cuff:92,hc:-26,w:252,...o}),c=o.col,f=o.fab||'poplin',c2=o.col2,y=g.y,bt=o.btn||'#f4f1ea',b=[];for(let i=0;i<(o.nb||6);i++)b.push([450,y+118+i*(o.bs||96)]);
  const hem=`M${X(g.hw)} ${g.H-70} C${X(g.hw-6)} ${g.H-10} ${X(g.hw-60)} ${g.H+4} 450 ${g.H+6} C${R(g.hw-60)} ${g.H+4} ${R(g.hw-6)} ${g.H-10} ${R(g.hw)} ${g.H-70}`;
  const body=o.straight?g.body:g.body.replace(`${X(g.hw)} ${g.H} Q450 ${g.H-26} ${R(g.hw)} ${g.H}`,`${X(g.hw)} ${g.H-70} C${X(g.hw-6)} ${g.H-10} ${X(g.hw-60)} ${g.H+4} 450 ${g.H+6} C${R(g.hw-60)} ${g.H+4} ${R(g.hw-6)} ${g.H-10} ${R(g.hw)} ${g.H-70}`);
  const leaf=`M${X(4)} ${y+62} C${X(40)} ${y+44} ${X(70)} ${y+16} ${X(g.nk+2)} ${y-22} C${X(g.nk+18)} ${y-14} ${X(g.nk+34)} ${y+18} ${X(g.nk+38)} ${y+40} L${X(58)} ${y+124} C${X(40)} ${y+104} ${X(16)} ${y+78} ${X(4)} ${y+62} Z`;
  return{seed:o.seed||11,panels:[
  {d:`M${X(g.nk+2)} ${y-20} Q450 ${y-46} ${R(g.nk+2)} ${y-20} L${R(50)} ${y+70} L${X(50)} ${y+70} Z`,fab:f,col:sh(c,.82),col2:c2&&sh(c2,.82),edge:5,puff:2,lift:0,wr:.3,ang:90},
  ...g.sleeves({fab:f,col:c,col2:c2,edge:18,puff:9,lift:7}),...g.cuffs(62,{fab:f,col:sh(c,.985),col2:c2,edge:8,puff:5,lift:3,wr:.3}),
  {d:body,fab:f,col:c,col2:c2,edge:16,puff:9,folds:g.bf,seams:[`M${X(g.sh-6)} ${g.S+26} L${X(g.nk+20)} ${y+34}`,`M${R(g.sh-6)} ${g.S+26} L${R(g.nk+20)} ${y+34}`]},
  {d:`M${X(17)} ${y+60} L${R(17)} ${y+60} L${R(17)} ${g.H+5} L${X(17)} ${g.H+5} Z`,fab:f,col:sh(c,.99),col2:c2,edge:5,puff:3,lift:3,wr:.4,stitch:[[`M${X(12)} ${y+70} L${X(12)} ${g.H}`,[5,3],1.3],[`M${R(12)} ${y+70} L${R(12)} ${g.H}`,[5,3],1.3]]},
  ...(o.pocket?[{d:`M${R(72)} ${y+190} L${R(168)} ${y+190} L${R(168)} ${y+286} L${R(120)} ${y+306} L${R(72)} ${y+286} Z`,fab:f,col:sh(c,.99),col2:c2,edge:5,puff:3,lift:2,wr:.3,stitch:[[`M${R(76)} ${y+200} L${R(164)} ${y+200}`,[5,3],1.3]]}]:[]),
  {d:leaf,fab:f,col:sh(c,1),col2:c2,edge:9,puff:7,lift:5,wr:.3,ang:-38,stitch:[[`M${X(12)} ${y+70} L${X(58)} ${y+116} L${X(g.nk+31)} ${y+38}`,[5,3],1.3]]},
  {d:mir(leaf),fab:f,col:sh(c,1),col2:c2,edge:9,puff:7,lift:5,wr:.3,ang:38,stitch:[[mir(`M${X(12)} ${y+70} L${X(58)} ${y+116} L${X(g.nk+31)} ${y+38}`),[5,3],1.3]]},
  ...(o.bd?[{d:dots([[X(56),y+106],[R(56),y+106]],6),fab:'rubber',col:bt,edge:3,puff:3,lift:3,wr:0}]:[]), // button-down collar
  {d:dots(b,8),fab:'rubber',col:bt,edge:3,puff:3,lift:3,wr:0},{d:dots(b.flatMap(([a,q])=>[[a-2.4,q],[a+2.4,q]]),1.3),fab:'rubber',col:sh(bt,.5),edge:1,puff:0,lift:0,wr:0}]}};
// Knit polo
T.polo=o=>{const g=block({nk:76,nd:52,...o}),c=o.col,f=o.fab||'fine',y=g.y,rb=o.rib||'rib',b=Array.from({length:o.nb||3},(_,i)=>[450,y+88+i*(o.bs||46)]);
  const leaf=`M${X(2)} ${y+50} C${X(36)} ${y+36} ${X(66)} ${y+10} ${X(g.nk+2)} ${y-20} C${X(g.nk+18)} ${y-12} ${X(g.nk+38)} ${y+22} ${X(g.nk+42)} ${y+42} C${X(100)} ${y+80} ${X(80)} ${y+100} ${X(62)} ${y+118} C${X(40)} ${y+94} ${X(18)} ${y+66} ${X(2)} ${y+50} Z`;
  return{seed:o.seed||4,panels:[{d:`M${X(g.nk+2)} ${y-18} Q450 ${y-40} ${R(g.nk+2)} ${y-18} L${R(50)} ${y+66} L${X(50)} ${y+66} Z`,fab:rb,col:sh(c,.72),edge:6,puff:2,lift:0,wr:.3},
  ...g.sleeves({fab:f,col:c,col2:o.col2,col3:o.col3,edge:26,puff:11,lift:8}),...g.cuffs(50,{fab:rb,col:sh(c,.97),edge:14,puff:9,lift:3,wr:.4}),
  {d:g.body,fab:f,col:c,col2:o.col2,col3:o.col3,edge:22,puff:11,folds:g.bf},g.hem(48,{fab:rb,col:sh(c,.97),edge:12,puff:10,lift:2,wr:.4}),
  {d:`M${X(17)} ${y+48} L${R(17)} ${y+48} L${R(17)} ${b[b.length-1][1]+34} L${X(17)} ${b[b.length-1][1]+34} Z`,fab:rb,col:sh(c,.97),edge:6,puff:4,lift:3,wr:.3},
  {d:leaf,fab:rb,col:c,edge:12,puff:10,lift:6,wr:.4,ang:-40},{d:mir(leaf),fab:rb,col:c,edge:12,puff:10,lift:6,wr:.4,ang:40},
  {d:dots(b,8),fab:'rubber',col:o.btn||sh(c,.6),edge:4,puff:4,lift:3,wr:0,spec:.3}]}};
// V cardigan, buttoned
T.cardi=o=>{const g=block({nk:72,vee:232,w:240,len:590,...o}),c=o.col,f=o.fab||'knit',y=g.y,b=[0,1,2,3].map(i=>[450,y+266+i*88]);
  return{seed:o.seed||6,panels:[{d:g.back,fab:f,col:sh(c,.74),edge:5,puff:2,lift:0,wr:.3},{d:line(g.bn,24),fab:'rib',col:sh(c,.9),edge:8,puff:5,lift:2,wr:.2},
  ...g.sleeves({fab:f,col:c,edge:26,puff:12,lift:8}),...g.cuffs(56,{fab:'rib',col:sh(c,.985),edge:14,puff:9,lift:3,wr:.4}),
  {d:g.body,fab:f,col:c,edge:22,puff:12,folds:g.bf},g.hem(54,{fab:'rib',col:sh(c,.985),edge:12,puff:10,lift:2,wr:.4}),
  {d:line(`M${R(g.nk)} ${y} L450 ${y+g.vee+6}`,30),fab:'rib',col:sh(c,.985),edge:10,puff:8,lift:3,wr:.2,ang:20},{d:line(`M${X(g.nk)} ${y} L450 ${y+g.vee+6}`,30),fab:'rib',col:sh(c,.985),edge:10,puff:8,lift:4,wr:.2,ang:-20},
  {d:`M${X(16)} ${y+g.vee-2} L${R(16)} ${y+g.vee-2} L${R(16)} ${g.H+8} L${X(16)} ${g.H+8} Z`,fab:'rib',col:sh(c,.985),edge:9,puff:8,lift:4,wr:.3},
  {d:dots(b,10),fab:'rubber',col:o.btn||'#efe9dc',edge:5,puff:5,lift:3,wr:0,spec:.35}]}};
// Half zip
T.halfzip=o=>{const g=block({nk:78,nd:44,...o}),c=o.col,f=o.fab||'fine',y=g.y,n=86;
  const col=(s)=>`M450 ${y+58} C${X(30)} ${y+48} ${X(64)} ${y+34} ${X(g.nk+2)} ${y+10} C${X(g.nk-2)} ${y-30} ${X(g.nk-8)} ${y-60} ${X(g.nk-10)} ${y-n} Q${X(52)} ${y-n+2} ${X(34)} ${y-n+14} C${X(24)} ${y-40} ${X(8)} ${y+10} 450 ${y+58} Z`;
  return{seed:o.seed||8,panels:[{d:`M${X(g.nk-10)} ${y-n+2} Q450 ${y-n-16} ${R(g.nk-10)} ${y-n+2} L${R(30)} ${y+66} L${X(30)} ${y+66} Z`,fab:'rib',col:sh(c,.72),edge:6,puff:2,lift:0,wr:.3},
  ...g.sleeves({fab:f,col:c,edge:26,puff:11,lift:8}),...g.cuffs(52,{fab:'rib',col:sh(c,.985),edge:14,puff:9,lift:3,wr:.4}),
  {d:g.body.replace(g.nf,`Q450 ${y+26} ${X(g.nk)} ${y}`),fab:f,col:c,edge:22,puff:11,folds:g.bf},g.hem(50,{fab:'rib',col:sh(c,.985),edge:12,puff:10,lift:2,wr:.4}),
  {d:col(),fab:'rib',col:c,edge:16,puff:12,lift:5,wr:.5},{d:mir(col()),fab:'rib',col:c,edge:16,puff:12,lift:5,wr:.5},
  {d:line([`M${X(34)} ${y-n+18} C${X(24)} ${y-40} ${X(8)} ${y+10} 450 ${y+58}`,`M${R(34)} ${y-n+18} C${R(24)} ${y-40} ${R(8)} ${y+10} 450 ${y+58}`,`M450 ${y+56} L450 ${y+212}`],8),fab:'metal',col:o.zip||'#a9a9a6',edge:3,puff:3,lift:2,wr:0,spec:.35},
  {d:`M${X(5)} ${y+56} L${R(5)} ${y+56} L${R(4)} ${y+92} L${X(4)} ${y+92} Z`,fab:'metal',col:o.zip||'#b9b9b6',edge:3,puff:4,lift:4,wr:0}]}};
// Short puffer: every baffle is its own pillow
T.puffer=o=>{const g=block({w:272,len:o.len||610,sh:228,nk:88,nd:40,out:184,cuff:110,sl:548,fold:0,y:150,...o}),c=o.col,y=g.y,q=[],qs=[],st=o.step||72;
  for(let i=1;i<9;i++){const Y=y+60+i*st-20;if(Y<g.H-34)q.push(`M120 ${Y+3} C300 ${Y+15} 380 ${Y-2} 450 ${Y+7} C540 ${Y+16} 640 ${Y-1} 780 ${Y+5}`)}
  for(let i=1;i<9;i++){const t=i/8.4,ax=X(g.sh+30+g.out*t),ay=g.S+g.sl*t-10;qs.push(`M${ax-40} ${ay-10} C${ax} ${ay} ${ax+60} ${ay+36} ${ax+170} ${ay+44}`)}
  const collar=`M${X(g.nk+4)} ${y+22} C${X(g.nk+2)} ${y-24} ${X(g.nk-2)} ${y-46} ${X(g.nk-5)} ${y-60} Q${X(40)} ${y-72} 450 ${y-60} L450 ${y+58} C${X(40)} ${y+52} ${X(70)} ${y+40} ${X(g.nk+4)} ${y+22} Z`,cq=[`M${X(100)} ${y-16} Q${X(40)} ${y-6} 450 ${y+2}`];
  const half=`M450 ${y+38} C${X(40)} ${y+36} ${X(g.nk-6)} ${y+20} ${X(g.nk)} ${y} C${X(g.nk+40)} ${y+10} ${X(g.sh-40)} ${g.S-12} ${X(g.sh)} ${g.S} C${X(g.sh-22)} ${g.S+80} ${X(g.w-18)} ${y+g.arm-70} ${X(g.w)} ${y+g.arm} C${X(g.w-1)} ${y+g.arm+120} ${X(g.hw)} ${g.H-160} ${X(g.hw)} ${g.H-8} Q${X(120)} ${g.H+4} 450 ${g.H+4} Z`;
  const nyl={fab:'nylon',spec:o.spec??.07,wr:1.5};
  return{seed:o.seed||12,panels:[{d:`M${X(g.nk-6)} ${y-56} Q450 ${y-82} ${R(g.nk-6)} ${y-56} L${R(60)} ${y+40} L${X(60)} ${y+40} Z`,fab:'nylon',col:sh(c,.6),edge:10,puff:5,lift:0},
  {d:g.sleeve,quilt:qs,col:c,edge:30,puff:24,lift:9,...nyl,wr:2.2},{d:mir(g.sleeve),quilt:qs.map(mir),col:c,edge:30,puff:24,lift:9,...nyl,wr:2.2},
  ...g.cuffs(20,{fab:'nylon',col:sh(c,.9),edge:8,puff:7,lift:3,wr:.6}),
  {d:half,quilt:q,col:c,edge:34,puff:28,lift:8,...nyl,wr:2.2},{d:mir(half),quilt:q.map(mir),col:c,edge:34,puff:28,lift:8,...nyl,wr:2.2},
  g.hem(22,{fab:'nylon',col:sh(c,.92),edge:9,puff:8,lift:2,wr:.7}),
  {d:collar,quilt:cq,col:c,edge:22,puff:18,lift:6,...nyl},{d:mir(collar),quilt:cq.map(mir),col:c,edge:22,puff:18,lift:6,...nyl},
  {d:`M${X(9)} ${y-59} L${R(9)} ${y-59} L${R(9)} ${g.H+8} L${X(9)} ${g.H+8} Z`,fab:'nylon',col:sh(c,.82),edge:5,puff:6,lift:3,wr:.3},
  {d:line(`M450 ${y-55} L450 ${g.H+4}`,5),fab:'metal',col:o.zip||sh(c,.6),edge:2,puff:2,lift:0,wr:0,spec:.3},
  {d:`M${X(5)} ${y-52} L${R(5)} ${y-52} L${R(4)} ${y-18} L${X(4)} ${y-18} Z`,fab:'metal',col:o.zip||'#8f8f8c',edge:3,puff:4,lift:4,wr:0}]}};
// Coats. kind: 'bal' (round collar, hidden buttons) or 'lapel'
T.coat=o=>{const g=block({w:262,len:o.len||930,sh:224,nk:80,nd:60,arm:300,out:160,cuff:112,sl:580,fl:o.fl??26,y:96,...o}),c=o.col,f=o.fab||'wool',y=g.y,H=g.H,bt=o.btn||sh(c,.62);
  const lap=o.kind==='lapel',V=lap?y+330:y+66;
  const L=`M450 ${V-6} ${lap?`L${X(g.nk-10)} ${y+6}`:`C${X(40)} ${y+56} ${X(g.nk-6)} ${y+30} ${X(g.nk)} ${y}`} C${X(g.nk+40)} ${y+10} ${X(g.sh-40)} ${g.S-12} ${X(g.sh)} ${g.S} C${X(g.sh-22)} ${g.S+80} ${X(g.w-18)} ${y+g.arm-70} ${X(g.w)} ${y+g.arm} C${X(g.w+8)} ${y+g.arm+160} ${X(g.hw)} ${H-200} ${X(g.hw)} ${H} Q${X(150)} ${H+12} ${R(26)} ${H+10} L${R(26)} ${V+20} Z`;
  const Rr=mir(L);
  const ff=[[`M${X(g.w-20)} ${y+g.arm} C${X(g.w-60)} ${y+g.arm+120} ${X(g.w-70)} ${H-240} ${X(g.w-50)} ${H-10}`,34,9,17],[`M${X(110)} ${y+g.arm+180} C${X(100)} ${H-260} ${X(120)} ${H-120} ${X(104)} ${H-6}`,38,7,19],[`M${X(g.sh-30)} ${g.S+30} C${X(g.sh-60)} ${g.S+130} ${X(g.sh-90)} ${g.S+200} ${X(g.sh-96)} ${g.S+260}`,30,5,15]];
  const pk=`M${X(222)} ${y+g.arm+232} L${X(118)} ${y+g.arm+206} L${X(112)} ${y+g.arm+238} L${X(216)} ${y+g.arm+266} Z`;
  const collar=lap?`M${X(6)} ${y+34} C${X(40)} ${y+24} ${X(62)} ${y+4} ${X(g.nk-4)} ${y-26} C${X(g.nk+16)} ${y-14} ${X(g.nk+44)} ${y+34} ${X(g.nk+48)} ${y+66} L${X(76)} ${y+112} C${X(64)} ${y+92} ${X(44)} ${y+60} ${X(40)} ${y+30} C${X(30)} ${y+34} ${X(16)} ${y+36} ${X(6)} ${y+34} Z`
   :`M${X(3)} ${y+66} C${X(38)} ${y+50} ${X(68)} ${y+18} ${X(g.nk+2)} ${y-26} C${X(g.nk+22)} ${y-14} ${X(g.nk+46)} ${y+30} ${X(g.nk+48)} ${y+58} C${X(112)} ${y+92} ${X(90)} ${y+124} ${X(74)} ${y+138} C${X(48)} ${y+118} ${X(18)} ${y+88} ${X(3)} ${y+66} Z`;
  const rev0=`M450 ${V} C${X(60)} ${V-70} ${X(128)} ${y+190} ${X(138)} ${y+110} L${X(92)} ${y+96} L${X(118)} ${y+58} C${X(60)} ${y+110} ${X(20)} ${V-120} 450 ${V} Z`;
  const rev2=`M452 ${V+8} C${X(56)} ${V-40} ${X(132)} ${V-120} ${X(150)} ${y+126} L${X(96)} ${y+112} L${X(108)} ${y+78} L${X(66)} ${y+34} C${X(58)} ${y+130} ${X(30)} ${V-110} 452 ${V+8} Z`;
  const bs=lap?(o.db?[[X(62),V+36],[R(62),V+36],[X(62),V+176],[R(62),V+176]]:[[450,V+30],[450,V+170],[450,V+310]].slice(0,H-V>500?3:2)):(o.hidden===false?[0,1,2,3].map(i=>[450,y+150+i*148]):[[450,y+112]]);
  return{seed:o.seed||21,panels:[
  {d:`M${X(g.nk)} ${y-22} Q450 ${y-44} ${R(g.nk)} ${y-22} L${R(40)} ${V} L${X(40)} ${V} Z`,fab:lap?'nylon':f,col:sh(o.lin||c,.6),edge:8,puff:3,lift:0,wr:.4},
  ...g.sleeves({fab:f,col:c,edge:30,puff:15,lift:10}),
  ...g.cuffs(4,{fab:f,col:sh(c,.95),edge:6,puff:4,lift:2,wr:.2}),
  {d:L,fab:f,col:c,edge:26,puff:14,lift:9,folds:ff},{d:Rr,fab:f,col:c,edge:26,puff:14,lift:8,folds:ff.map(q=>[mir(q[0]),q[1],q[2]*1.1,q[3]]),stitch:o.hidden===false||lap?null:[[`M${R(28)} ${y+150} L${R(28)} ${H-150}`,[6,3],1.4]]},
  {d:pk,fab:f,col:sh(c,.985),edge:7,puff:6,lift:4,wr:.3},{d:mir(pk),fab:f,col:sh(c,.985),edge:7,puff:6,lift:4,wr:.3},
  ...(lap?[{d:mir(rev2),fab:f,col:sh(c,.99),edge:12,puff:9,lift:7,wr:.4,ang:14},{d:rev2,fab:f,col:sh(c,.99),edge:12,puff:9,lift:7,wr:.4,ang:-14}]:[]),
  {d:collar,fab:f,col:sh(c,.985),edge:13,puff:11,lift:7,wr:.4,ang:-36},{d:mir(collar),fab:f,col:sh(c,.985),edge:13,puff:11,lift:7,wr:.4,ang:36},
  {d:dots(bs,12),fab:'rubber',col:bt,edge:6,puff:6,lift:4,wr:0,spec:.35},{d:dots(bs.flatMap(([a,q])=>[[a-3.5,q-3],[a+3.5,q-3],[a-3.5,q+3],[a+3.5,q+3]]),1.5),fab:'rubber',col:sh(bt,.4),edge:1,puff:0,lift:0,wr:0}]}};
// Short jacket: stand collar (or shirt collar), zip or buttons
T.jacket=o=>{const g=block({w:262,len:o.len||600,sh:222,nk:84,nd:46,out:186,cuff:104,sl:556,y:140,fl:o.band===false?0:-16,...o}),c=o.col,f=o.fab||'wool',y=g.y,H=g.H,z=o.zip||'#9a9a98';
  const half=`M450 ${y+44} C${X(40)} ${y+40} ${X(g.nk-6)} ${y+24} ${X(g.nk)} ${y} C${X(g.nk+40)} ${y+10} ${X(g.sh-40)} ${g.S-12} ${X(g.sh)} ${g.S} C${X(g.sh-22)} ${g.S+80} ${X(g.w-18)} ${y+g.arm-70} ${X(g.w)} ${y+g.arm} C${X(g.w+2)} ${y+g.arm+120} ${X(g.hw+6)} ${H-120} ${X(g.hw)} ${H-4} Q${X(120)} ${H+8} 450 ${H+8} Z`;
  const n=o.n||56,stand=`M450 ${y+60} C${X(40)} ${y+54} ${X(70)} ${y+40} ${X(g.nk+4)} ${y+20} C${X(g.nk+2)} ${y-20} ${X(g.nk-4)} ${y-n+16} ${X(g.nk-8)} ${y-n} Q${X(44)} ${y-n-8} ${X(o.gap??10)} ${y-n+6} C${X((o.gap??10)*.8)} ${y-10} 450 ${y+30} 450 ${y+60} Z`;
  const pk=`M${X(186)} ${y+g.arm+58} L${X(128)} ${y+g.arm+196}`,wb=o.band===false?0:o.band||56,qf=o.quilt?{quilt:o.quilt(g)}:{};
  const slv=o.quilt?{quilt:o.quilt(g,1)}:{};
  const ff=both([[`M${X(g.w-20)} ${y+g.arm} C${X(g.w-70)} ${y+g.arm+80} ${X(g.w-90)} ${H-160} ${X(g.w-80)} ${H-70}`,32,9,15],[`M${X(g.sh-30)} ${g.S+30} C${X(g.sh-60)} ${g.S+120} ${X(g.sh-90)} ${g.S+180} ${X(g.sh-100)} ${g.S+240}`,28,5,14],[`M${X(80)} ${H-210} C${X(70)} ${H-150} ${X(90)} ${H-110} ${X(76)} ${H-60}`,24,6,12]]);
  const e=o.quilt?14:28,pf=o.quilt?9:14;
  return{seed:o.seed||31,panels:[{d:`M${X(g.nk-8)} ${y-n+4} Q450 ${y-n-18} ${R(g.nk-8)} ${y-n+4} L${R(40)} ${y+60} L${X(40)} ${y+60} Z`,fab:o.quilt?'cord':f,col:sh(c,.62),edge:8,puff:3,lift:0,wr:.4},
  {...g.sleeves({fab:f,col:c,edge:e,puff:pf+2,lift:9,...slv,spec:o.spec})[0]},{...g.sleeves({fab:f,col:c,edge:e,puff:pf+2,lift:9,spec:o.spec})[1],...(o.quilt?{quilt:o.quilt(g,1).map(mir)}:{})},
  ...g.cuffs(o.cu||46,{fab:o.trim||f,col:sh(c,o.trimk||.95),edge:10,puff:8,lift:4,wr:.4}),
  {d:half,fab:f,col:c,edge:e,puff:pf,lift:8,folds:ff,spec:o.spec,...qf},{d:mir(half),fab:f,col:c,edge:e,puff:pf,lift:8,folds:ff,spec:o.spec,...(o.quilt?{quilt:o.quilt(g).map(mir)}:{})},
  ...(wb?[g.hem(wb,{fab:o.trim||f,col:sh(c,o.trimk||.95),edge:11,puff:10,lift:4,wr:.6})]:[]),
  {d:line(both([pk]),15),fab:f,col:sh(c,.93),edge:6,puff:6,lift:4,wr:.2},{d:line(both([pk]),3),fab:f,col:sh(c,.45),edge:2,puff:0,lift:0,wr:0},
  {d:stand,fab:o.trim||f,col:sh(c,.97),edge:15,puff:12,lift:6,wr:.5},{d:mir(stand),fab:o.trim||f,col:sh(c,.97),edge:15,puff:12,lift:6,wr:.5},
  ...(o.buttons?[{d:`M${X(20)} ${y+34} L${R(20)} ${y+34} L${R(20)} ${H+10} L${X(20)} ${H+10} Z`,fab:f,col:c,edge:7,puff:7,lift:5,wr:.4,stitch:[[`M${R(14)} ${y+50} L${R(14)} ${H}`,[6,3],1.4]]},{d:dots([0,1,2,3].map(i=>[450,y+74+i*(g.len-120)/3.2]),11),fab:'rubber',col:o.btn||sh(c,.6),edge:5,puff:5,lift:4,wr:0,spec:.35}]
    :[{d:`M${X(11)} ${y+30} L${R(11)} ${y+30} L${R(11)} ${H+10} L${X(11)} ${H+10} Z`,fab:f,col:sh(c,.8),edge:4,puff:3,lift:3,wr:.2},{d:line([`M450 ${y+40} L450 ${H+8}`,`M${X(o.gap??10)} ${y-n+10} C${X((o.gap??10)*.8)} ${y-10} 450 ${y+30} 450 ${y+60}`,`M${R(o.gap??10)} ${y-n+10} C${R((o.gap??10)*.8)} ${y-10} 450 ${y+30} 450 ${y+60}`],7),fab:'metal',col:z,edge:3,puff:3,lift:1,wr:0,spec:.4},{d:`M${X(5)} ${y+52} L${R(5)} ${y+52} L${R(4)} ${y+90} L${X(4)} ${y+90} Z`,fab:'metal',col:z,edge:3,puff:5,lift:4,wr:0}])]}};
// Trousers: wide = hem half-width
T.trouser=o=>{const c=o.col,f=o.fab||'twill',y=o.y||80,len=o.len||955,hw=o.hem||94,wa=o.waist||160,hip=o.hip||216,cr=y+(o.rise||286),H=y+len,mx=o.mid||118; // mx = centre of the leg at the hem
  const leg=`M${X(wa)} ${y+30} C${X(wa+26)} ${y+110} ${X(hip)} ${y+190} ${X(hip)} ${cr+10} C${X(hip-2)} ${cr+200} ${X(mx+hw+4)} ${H-260} ${X(mx+hw)} ${H} Q${X(mx)} ${H+10} ${X(mx-hw)} ${H} C${X(mx-hw-2)} ${H-260} ${X(8)} ${cr+170} ${R(6)} ${cr} L${R(6)} ${y+30} Z`;
  const jean=f==='denim',crease=`M${X(wa*.56)} ${y+60} C${X(118)} ${y+200} ${X(mx+4)} ${cr+100} ${X(mx)} ${H-4}`;
  const fo=[[`M${X(20)} ${cr+6} C${X(80)} ${cr-20} ${X(140)} ${cr-10} ${X(196)} ${cr+22}`,18,6,9],[`M${X(24)} ${cr+40} C${X(76)} ${cr+40} ${X(120)} ${cr+64} ${X(150)} ${cr+104}`,18,6,10],[`M${X(hip-16)} ${cr+250} C${X(150)} ${cr+236} ${X(110)} ${cr+270} ${X(60)} ${cr+262}`,18,4,11],[`M${X(mx+hw-10)} ${H-120} C${X(mx+20)} ${H-96} ${X(mx-20)} ${H-110} ${X(mx-hw+10)} ${H-84}`,20,5,11],[`M${X(mx+hw-10)} ${H-60} C${X(mx+20)} ${H-40} ${X(mx-20)} ${H-54} ${X(mx-hw+10)} ${H-36}`,18,5,10]];
  if(!jean&&o.crease!==false)fo.push([crease,7,5,2.2]);
  if(o.pleat)fo.push([`M${X(wa*.56)} ${y+44} C${X(100)} ${y+110} ${X(112)} ${y+170} ${X(116)} ${y+230}`,9,-7,4],[`M${X(wa*.56-15)} ${y+44} C${X(82)} ${y+110} ${X(92)} ${y+160} ${X(96)} ${y+200}`,16,6,7]);
  const fade=jean?(x,Y,d)=>{const t=(o.wash??1);let q=0;for(const s of[-1,1]){const cx=450+s*(hip*.56),e=Math.exp(-(((x-cx)/58)**2)-(((Y-(cr+90))/210)**2));q+=34*e;const k=Math.exp(-(((x-(450+s*mx*1.02))/50)**2)-(((Y-(cr+330))/110)**2));q+=14*k}if(d<7)q-=8*(1-d/7);return q*t}:null;
  const sc=jean?(o.thread||'#b98b52'):null,tuck=o.cuffUp;
  const pk=jean?`M${X(wa*.62)} ${y+40} C${X(wa*.66)} ${y+80} ${X(wa+10)} ${y+104} ${X(hip-16)} ${y+108}`:`M${X(wa*.86)} ${y+46} L${X(hip-14)} ${y+186}`;
  const loops=[-130,-62,62,130].map(v=>`M${450+v} ${y-4} L${450+v} ${y+48}`);
  const P=(d,flip,k)=>({d,fab:f,col:c,edge:22,puff:13,lift:7,folds:(flip?fo.map(q=>[mir(q[0]),q[1]*(1+k),q[2]*(1-k),q[3]]):fo),fade,ang:flip?-2:2,stitch:jean?[[flip?mir(pk):pk,[7,4],2.2],[flip?mir(`M${X(hip-10)} ${y+190} C${X(hip-12)} ${cr+200} ${X(mx+hw-8)} ${H-260} ${X(mx+hw-11)} ${H-30}`):`M${X(hip-10)} ${y+190} C${X(hip-12)} ${cr+200} ${X(mx+hw-8)} ${H-260} ${X(mx+hw-11)} ${H-30}`,[7,4],1.6],[flip?mir(`M${X(mx+hw)} ${H-16} Q${X(mx)} ${H-6} ${X(mx-hw)} ${H-16}`):`M${X(mx+hw)} ${H-16} Q${X(mx)} ${H-6} ${X(mx-hw)} ${H-16}`,[7,4],2]]:null,stitchCol:sc,seams:[flip?mir(pk):pk]});
  return{seed:o.seed||41,panels:[{d:`M${X(wa-4)} ${y+4} Q450 ${y-12} ${R(wa-4)} ${y+4} L${R(wa-20)} ${y+40} L${X(wa-20)} ${y+40} Z`,fab:f,col:sh(c,.62),edge:6,puff:2,lift:0,wr:.3},
  P(mir(leg),true,.12),P(leg,false,0),
  {d:`M450 ${y+44} L${R(30)} ${y+44} L${R(30)} ${y+170} C${R(28)} ${y+206} ${R(12)} ${y+222} 450 ${y+228} Z`,fab:f,col:c,edge:4,puff:2,lift:1,wr:.4,stitch:jean?[[`M${R(24)} ${y+50} L${R(24)} ${y+168} C${R(22)} ${y+198} ${R(10)} ${y+212} 450 ${y+218}`,[7,4],1.9]]:[[`M${R(24)} ${y+50} L${R(24)} ${y+168} C${R(22)} ${y+198} ${R(10)} ${y+212} 450 ${y+218}`,[5,3],1.3]],stitchCol:sc},
  ...(tuck?[-1,1].map(s=>({d:s<0?`M${X(mx+hw+3)} ${H-46} Q${X(mx)} ${H-36} ${X(mx-hw-3)} ${H-46} L${X(mx-hw-3)} ${H+4} Q${X(mx)} ${H+14} ${X(mx+hw+3)} ${H+4} Z`:mir(`M${X(mx+hw+3)} ${H-46} Q${X(mx)} ${H-36} ${X(mx-hw-3)} ${H-46} L${X(mx-hw-3)} ${H+4} Q${X(mx)} ${H+14} ${X(mx+hw+3)} ${H+4} Z`),fab:f,col:tuck,edge:9,puff:7,lift:4,wr:.4})):[]),
  {d:`M${X(wa)} ${y} Q450 ${y+18} ${R(wa)} ${y} L${R(wa+6)} ${y+40} Q450 ${y+60} ${X(wa+6)} ${y+40} Z`,fab:f==='cord'?'twill':f,col:c,edge:8,puff:7,lift:4,wr:.4,ang:90,stitch:jean?[[`M${X(wa-2)} ${y+7} Q450 ${y+25} ${R(wa-2)} ${y+7}`,[7,4],1.8],[`M${X(wa+2)} ${y+34} Q450 ${y+53} ${R(wa+2)} ${y+34}`,[7,4],1.8]]:null,stitchCol:sc},
  {d:line(loops,11),fab:f==='cord'?'twill':f,col:sh(c,.97),edge:4,puff:5,lift:3,wr:.2},
  {d:dots([[454,y+31]],jean?11:8),fab:jean?'metal':'rubber',col:jean?'#a88a5f':sh(c,.6),edge:5,puff:5,lift:3,wr:0,spec:.4}]}};
T.skirt=o=>{const c=o.col,f=o.fab||'wool',y=70,len=o.len||760,wa=148,hip=206,hm=o.hem||214,H=y+len;
  const d=`M${X(wa)} ${y+30} C${X(wa+30)} ${y+90} ${X(hip)} ${y+170} ${X(hip)} ${y+250} L${X(hm)} ${H} Q450 ${H+16} ${R(hm)} ${H} L${R(hip)} ${y+250} C${R(hip)} ${y+170} ${R(wa+30)} ${y+90} ${R(wa)} ${y+30} Z`;
  return{seed:o.seed||44,panels:[{d:`M${X(wa-4)} ${y+4} Q450 ${y-12} ${R(wa-4)} ${y+4} L${R(wa-20)} ${y+40} L${X(wa-20)} ${y+40} Z`,fab:f,col:sh(c,.6),edge:6,puff:2,lift:0,wr:.3},
  {d,fab:f,col:c,edge:26,puff:14,lift:8,wr:1.2,folds:[[`M${X(120)} ${y+150} C${X(150)} ${y+330} ${X(120)} ${H-200} ${X(140)} ${H-6}`,30,9,14],[`M${X(20)} ${y+260} C${X(40)} ${y+400} ${X(10)} ${H-160} ${X(34)} ${H-6}`,34,8,16],[`M${R(110)} ${y+190} C${R(80)} ${y+360} ${R(120)} ${H-190} ${R(96)} ${H-6}`,32,9,15],[`M${R(170)} ${y+300} C${R(150)} ${y+400} ${R(180)} ${H-150} ${R(164)} ${H-6}`,24,7,12]],seams:[`M${X(70)} ${y+46} L${X(84)} ${y+170}`,`M${R(70)} ${y+46} L${R(84)} ${y+170}`,`M${R(120)} ${H-210} L${R(122)} ${H+6}`]},
  {d:`M${X(wa)} ${y} Q450 ${y+18} ${R(wa)} ${y} L${R(wa+7)} ${y+44} Q450 ${y+64} ${X(wa+7)} ${y+44} Z`,fab:f,col:sh(c,.98),edge:9,puff:8,lift:4,wr:.4}]}};
// Folded base layer (28 x 36 cm), u=18 px/cm
T.folded=o=>{const c=o.col,f=o.fab||'fine',y=250,hi=o.high,v=o.v,b=`M200 ${y+26} C198 ${y+8} 214 ${y} 236 ${y} L664 ${y} C686 ${y} 702 ${y+8} 700 ${y+26} L706 ${y+590} C706 ${y+612} 692 ${y+622} 672 ${y+622} L228 ${y+622} C208 ${y+622} 194 ${y+612} 194 ${y+590} Z`;
  const nl=v?`M322 ${y-2} C344 ${y+50} 396 ${y+122} 450 ${y+176} C504 ${y+122} 556 ${y+50} 578 ${y-2}`:`M322 ${y-2} C330 ${y+70} 388 ${y+108} 450 ${y+108} C512 ${y+108} 570 ${y+70} 578 ${y-2}`;
  return{seed:o.seed||51,u:18,panels:[{d:b.replace(/(\d+)( |$)/g,(m)=>m),fab:f,col:sh(c,.9),edge:26,puff:16,lift:14,wr:.8},
   {d:`M206 ${y+10} L694 ${y+10} L700 ${y+600} L200 ${y+600} Z`,fab:f,col:c,edge:20,puff:12,lift:5,wr:1,folds:[[`M250 ${y+60} C262 ${y+240} 244 ${y+400} 256 ${y+590}`,26,6,13],[`M640 ${y+80} C626 ${y+260} 648 ${y+420} 636 ${y+590}`,26,6,13],[`M300 ${y+430} C400 ${y+410} 500 ${y+446} 610 ${y+420}`,24,4,14]]},
   {d:v?`M322 ${y-6} Q450 ${y+24} 578 ${y-6} L578 ${y+6} C556 ${y+54} 504 ${y+122} 450 ${y+174} C396 ${y+122} 344 ${y+54} 322 ${y+6} Z`:`M322 ${y-6} Q450 ${y+24} 578 ${y-6} L578 ${y+6} C566 ${y+72} 510 ${y+106} 450 ${y+106} C390 ${y+106} 334 ${y+72} 322 ${y+6} Z`,fab:f,col:sh(c,.74),edge:8,puff:2,lift:0,wr:.3},
   {d:line(`M322 ${y} Q450 ${y+34} 578 ${y}`,26),fab:'rib',col:sh(c,.9),edge:9,puff:6,lift:3,wr:.2},
   {d:line(nl,hi?54:30),fab:'rib',col:sh(c,.985),edge:hi?18:11,puff:hi?14:8,lift:4,wr:.3}]}};
window.G=T;window.GH={mir,both,sh,X,R,dots,line,block};
})();
