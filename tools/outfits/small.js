(function(){
const {mir,both,sh,X,R,dots,line}=GH,T=G;
const at=(cx,fn,flip)=>x=>{x.save();x.translate(cx,0);if(flip)x.scale(-1,1);fn(x);x.restore()};
const fp=d=>x=>x.fill(new Path2D(d)),lp=(d,w,c)=>x=>{x.lineWidth=w;x.lineCap=c||'butt';for(const q of [].concat(d))x.stroke(new Path2D(q))};
const pair=(cx,list)=>[-1,1].flatMap(s=>list.map(p=>({...p,d:at(450+s*cx,p.d,s<0),ang:(p.ang||0)*s,stitch:p.sd?[]:null,folds:null})));
const SOLE='M4 120 C96 120 140 226 142 346 C144 466 120 556 118 660 C116 800 84 902 2 906 C-78 902 -108 806 -108 684 C-108 566 -128 470 -126 350 C-124 226 -84 120 4 120 Z';
const UP=(k)=>x=>{x.save();x.translate(4,512);x.scale(k,1-(1-k)*.36);x.translate(-4,-512);x.fill(new Path2D(SOLE));x.restore()};
const thread=(d,w,c,k)=>({d:lp(d,w,'round'),fab:'rubber',col:c,edge:2,puff:k??1.6,lift:1,wr:0,spec:0});
// u = 28 px per cm, seen from above, toes up
T.sneaker=o=>{const c=o.col,c2=o.col2||sh(c,1.12),s=o.sole||'#efece4',l=o.lace||'#f2f0ea';return{seed:o.seed||61,u:28,panels:pair(158,[
  {d:fp(SOLE),fab:'rubber',col:s,edge:26,puff:20,lift:14,wr:.2},
  {d:UP(.90),fab:o.mesh||'suede',col:c2,edge:46,puff:34,lift:3,wr:.5},
  {d:fp('M4 146 C82 146 122 236 126 350 C120 372 100 384 84 372 C80 290 60 236 6 232 C-46 236 -66 290 -70 372 C-86 384 -104 372 -110 350 C-106 236 -70 146 4 146 Z'),fab:'suede',col:c,edge:22,puff:14,lift:4,wr:.4},
  {d:fp('M112 470 C104 560 102 640 102 690 C100 800 74 876 2 880 C-70 876 -92 800 -92 690 C-94 640 -98 560 -108 470 C-80 520 -70 600 -66 660 L76 660 C80 600 90 520 112 470 Z'),fab:'suede',col:c,edge:20,puff:13,lift:4,wr:.4},
  {d:fp('M-44 372 C-30 356 38 356 52 372 L58 640 L-50 640 Z'),fab:o.mesh||'suede',col:c2,edge:16,puff:10,lift:3,wr:.4},
  {d:fp('M-82 372 C-70 352 -48 356 -40 372 L-36 640 L-78 650 C-90 560 -96 460 -82 372 Z'),fab:'suede',col:c,edge:14,puff:12,lift:5,wr:.3},
  {d:fp('M92 372 C80 352 58 356 48 372 L44 640 L88 650 C100 560 106 460 92 372 Z'),fab:'suede',col:c,edge:14,puff:12,lift:5,wr:.3},
  ...[0,1,2,3,4,5].map(i=>({d:lp(`M-62 ${392+i*44} Q4 ${406+i*44} 72 ${392+i*44+(i%2?6:-6)}`,15,'round'),fab:'rib',col:l,edge:7,puff:7,lift:5,wr:0,tex:.4})),
  {d:fp('M-66 660 C-64 606 -40 590 4 590 C50 590 74 606 78 660 C82 770 60 842 6 846 C-50 842 -70 770 -66 660 Z'),fab:'jersey',col:sh(c,.42),edge:26,puff:-22,lift:0,wr:.3},
  {d:lp('M-60 664 C-66 770 -46 836 6 840 C58 836 78 770 72 664',26,'round'),fab:'suede',col:sh(c,.96),edge:12,puff:13,lift:4,wr:.2},
  {d:fp('M-24 836 L36 836 L30 884 L-18 884 Z'),fab:'suede',col:sh(c2,.94),edge:9,puff:7,lift:3,wr:.2}])}};
T.derby=o=>{const c=o.col,l=o.lace||sh(c,.8),s=o.sole||sh(c,.55);return{seed:o.seed||62,u:28,panels:pair(154,[
  {d:fp(SOLE),fab:'leather',col:s,edge:14,puff:9,lift:14,wr:.2},
  thread('M4 131 C90 131 131 230 133 346 C135 466 111 556 109 660 C107 795 80 893 2 897 C-74 893 -99 800 -99 684 C-99 566 -119 470 -117 350 C-115 230 -80 131 4 131 Z',3.2,sh(o.welt||'#8a745a',1),1.2),
  {d:UP(.86),fab:'leather',col:c,edge:62,puff:46,lift:3,wr:.5,spec:.42},
  {d:fp('M-92 520 C-84 430 -66 390 -34 384 L-22 640 L-60 660 L-74 860 C-92 800 -94 640 -92 520 Z'),fab:'leather',col:c,edge:22,puff:14,lift:7,wr:.4,spec:.42},
  {d:fp('M102 520 C94 430 76 390 44 384 L32 640 L70 660 L82 860 C102 800 104 640 102 520 Z'),fab:'leather',col:c,edge:22,puff:14,lift:7,wr:.4,spec:.42},
  thread('M-82 520 C-76 440 -62 402 -42 396 L-32 636',2.4,sh(c,1.5),.6),thread('M92 520 C86 440 72 402 52 396 L42 636',2.4,sh(c,1.5),.6),
  ...[0,1,2,3].map(i=>({d:lp(`M-46 ${422+i*56} Q4 ${434+i*56} 56 ${422+i*56}`,12,'round'),fab:'rib',col:l,edge:6,puff:7,lift:5,wr:0,tex:.5})),
  {d:fp('M-60 660 C-58 610 -38 596 4 596 C48 596 68 610 72 660 C76 772 56 842 6 846 C-46 842 -64 772 -60 660 Z'),fab:'leather',col:o.inn||'#6d5946',edge:28,puff:-24,lift:0,wr:.3,spec:.05},
  {d:lp('M-56 664 C-62 772 -42 836 6 840 C54 836 74 772 68 664',15,'round'),fab:'leather',col:sh(c,1.02),edge:7,puff:9,lift:4,wr:.1,spec:.42}])}};
T.loafer=o=>{const c=o.col,s=o.sole||sh(c,.5);return{seed:o.seed||63,u:28,panels:pair(152,[
  {d:fp(SOLE),fab:'leather',col:s,edge:14,puff:9,lift:14,wr:.2},
  {d:UP(.87),fab:o.fab||'leather',col:c,edge:58,puff:42,lift:3,wr:.5,spec:o.spec??.42},
  {d:fp('M4 226 C60 226 84 296 84 380 C84 450 76 480 70 520 L-60 520 C-68 480 -76 450 -76 380 C-76 296 -52 226 4 226 Z'),fab:o.fab||'leather',col:sh(c,1.03),edge:20,puff:9,lift:2,wr:.4,spec:o.spec??.42},
  {d:lp('M-62 520 C-72 480 -78 440 -78 380 C-78 292 -52 222 4 222 C60 222 86 292 86 380 C86 440 80 480 72 520',9,'butt'),fab:'leather',col:sh(c,.92),edge:4,puff:7,lift:3,wr:.6,spec:.2},
  {d:fp('M-100 452 C-60 436 70 436 110 452 L106 524 C70 510 -60 510 -96 524 Z'),fab:o.fab||'leather',col:c,edge:11,puff:9,lift:6,wr:.2,spec:o.spec??.42},
  {d:lp('M-26 480 Q4 492 36 480',9,'round'),fab:'leather',col:sh(c,.35),edge:3,puff:-2,lift:0,wr:0,spec:0},
  {d:fp('M-66 600 C-60 556 -36 544 4 544 C46 544 72 556 78 600 C88 760 62 846 6 850 C-52 846 -76 760 -66 600 Z'),fab:'leather',col:o.inn||'#7a6450',edge:30,puff:-26,lift:0,wr:.3,spec:.05},
  {d:lp('M-62 600 C-56 562 -34 550 4 550 C44 550 68 562 74 600 C84 756 58 840 6 844 C-48 840 -72 756 -62 600 Z',14,'round'),fab:o.fab||'leather',col:sh(c,1.02),edge:7,puff:9,lift:4,wr:.1,spec:o.spec??.42}])}};
// Boots from the side, u = 25
T.boot=o=>{const c=o.col,s=o.sole||'#23211f';const one=(dx,dy,k)=>{const M=f=>x=>{x.save();x.translate(dx,dy);f(x);x.restore()};let lug='M112 798 L112 762 L668 762 L668 850 L560 850 L556 828 ';for(let i=0;i<(o.flat?0:8);i++){const a=530-i*46;lug+=`L${a} 828 L${a-4} 846 L${a-28} 846 L${a-32} 828 `}lug+='L140 826 C124 822 112 812 112 798 Z';return[
  {d:M(fp('M350 210 L614 210 C616 340 656 470 654 640 L654 772 L122 772 C104 700 130 652 200 622 C300 580 366 560 366 460 C368 370 350 300 350 210 Z')),fab:o.fab||'leather',col:sh(c,k),edge:60,puff:36,lift:16,wr:1,spec:o.spec??.3,folds:[['M350 560 C400 580 450 560 500 590',22,7,9],['M340 600 C400 620 440 610 490 640',18,-6,8]].map(f=>[f[0],f[1],f[2],f[3]])},
  {d:M(fp('M420 226 L540 226 C536 330 526 420 482 470 C440 420 424 330 420 226 Z')),fab:'rib',col:sh(o.gore||'#2a2826',k),edge:10,puff:-5,lift:0,wr:.3},
  {d:M(lp('M420 222 C424 330 440 424 482 474 C526 424 536 330 540 222',4)),fab:'rubber',col:sh(c,k*.62),edge:2,puff:1,lift:0,wr:0},
  {d:M(lp('M556 470 C566 560 560 660 566 762',4)),fab:'rubber',col:sh(c,k*.62),edge:2,puff:-1,lift:0,wr:0},
  {d:M(fp('M588 176 C620 170 640 190 636 214 L632 268 L594 268 Z')),fab:'rib',col:sh(o.gore||'#2a2826',k),edge:7,puff:6,lift:5,wr:.2},
  {d:M(fp(lug)),fab:'rubber',col:sh(s,k*1.15),edge:14,puff:12,lift:6,wr:.1},
  {d:M(lp('M122 772 L660 772',9)),fab:'leather',col:sh(o.welt||'#5d4a38',k),edge:4,puff:6,lift:3,wr:0}]};
  return{seed:o.seed||64,u:25,panels:[...one(96,-70,.86),...one(-46,40,1)]}};
T.beanie=o=>{const c=o.col;return{seed:o.seed||65,u:27,panels:[
  {d:'M196 700 C178 470 236 262 450 252 C664 262 722 470 704 700 Z',fab:'rib',col:c,edge:60,puff:34,lift:12,wr:1.2,fs:.62,tex:1.5,folds:both([['M430 258 C400 330 380 420 376 560',20,7,8],['M410 266 C340 330 300 430 290 580',20,6,9]])},
  {d:'M178 664 C176 640 190 634 214 632 Q450 652 686 632 C710 634 724 640 722 664 L726 806 C726 830 708 838 686 840 Q450 862 214 840 C192 838 174 830 174 806 Z',fab:'rib',col:sh(c,1.02),edge:34,puff:26,lift:12,wr:.8,fs:.62,tex:1.5}]}};
// Scarf folded once, u = 12
T.scarf=o=>{const c=o.col,f=o.fab||'fuzzy',fr=(a,b,y,l,s)=>{const q=[];for(let x=a+7;x<b;x+=12)q.push(`M${x} ${y-6} C${x+2} ${y+l*.4} ${x-4+s*(x%5)} ${y+l*.7} ${x+((x*7)%9)-4} ${y+l+((x*3)%11)}`);return q};
  const stp=o.edgeCol?[{y0:0}]:null;
  return{seed:o.seed||66,u:12,panels:[
  {d:lp(fr(360,650,908,62,1),6,'round'),fab:f,col:sh(c,.86),edge:3,puff:4,lift:4,wr:0},{d:'M356 170 C356 130 380 116 420 116 L600 116 C640 116 656 134 656 170 L650 912 L360 912 Z',fab:f,col:sh(c,.9),edge:24,puff:14,lift:10,wr:1.4,folds:[['M560 200 C580 460 550 700 570 900',30,8,13]]},
  ...(o.edgeCol?[{d:'M360 800 L651 800 L650 862 L360 862 Z',fab:f,col:sh(o.edgeCol,.9),edge:4,puff:2,lift:0,wr:.3}]:[]),
  {d:lp(fr(246,540,850,62,1),6,'round'),fab:f,col:c,edge:3,puff:4,lift:5,wr:0},{d:'M240 176 C238 132 262 112 304 112 L500 112 C534 112 548 132 546 172 L542 856 L246 856 Z',fab:f,col:c,edge:28,puff:17,lift:11,wr:1.5,folds:[['M330 170 C346 420 316 640 336 850',34,9,14],['M446 190 C430 420 462 620 444 850',30,8,14]]},
  ...(o.edgeCol?[{d:'M245 742 L543 742 L542 806 L246 806 Z',fab:f,col:o.edgeCol,edge:4,puff:3,lift:0,wr:.3}]:[])]}};
T.gloves=o=>{const c=o.col,f=o.fab||'leather',hand=x=>{x.lineCap='round';const L=(a,b,p,q,w)=>{x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(p,q);x.stroke()};L(-104,520,-122,236,70);L(-26,500,-32,184,72);L(52,508,58,214,70);L(124,540,142,322,60);L(-104,720,-214,470,74);x.beginPath();x.moveTo(-138,520);x.lineTo(152,530);x.bezierCurveTo(160,700,140,760,128,830);x.lineTo(136,980);x.lineTo(-128,980);x.lineTo(-118,830);x.bezierCurveTo(-140,760,-146,640,-138,520);x.fill()};
  const one=(tx,ty,r,fl,k)=>{const M=fn=>x=>{x.save();x.translate(tx,ty);x.rotate(r);if(fl)x.scale(-1,1);fn(x);x.restore()};return[{d:M(hand),fab:f,col:sh(c,k),edge:34,puff:24,lift:12,wr:1.2,spec:o.spec??.2},
    ...[-66,12,88].map(v=>({d:M(lp(`M${v} 560 L${v*.8} 700`,5,'round')),fab:'rubber',col:sh(c,k*.62),edge:2,puff:-1,lift:0,wr:0,spec:0})),
    {d:M(fp('M-130 884 Q0 902 138 884 L142 986 Q0 1004 -134 986 Z')),fab:'rib',col:sh(o.cuff||c,k*.95),edge:16,puff:12,lift:4,wr:.4}]};
  return{seed:o.seed||67,u:30,panels:[...one(600,20,.16,true,.92),...one(330,40,-.10,false,1)]}};
T.sunnies=o=>{const c=o.col||'#2a211b',le='M-150 -86 C-60 -112 70 -110 140 -84 C156 -20 128 96 20 108 C-90 116 -150 40 -150 -86 Z';const M=(s,f)=>x=>{x.save();x.translate(450+s*205,560);if(s>0)x.scale(-1,1);f(x);x.restore()};
  return{seed:68,u:46,panels:[{d:lp(['M112 500 C130 420 300 372 560 392','M788 500 C770 410 600 350 330 366'],20,'round'),fab:'rubber',col:sh(c,.9),edge:9,puff:9,lift:14,wr:0,spec:.4},
  ...[-1,1].flatMap(s=>[{d:M(s,fp(le)),fab:'metal',col:o.lens||'#4a4038',edge:60,puff:16,lift:16,wr:0,spec:.35,fade:(x,y)=>-(y-560)*-.16},{d:M(s,lp(le,26,'round')),fab:'rubber',col:c,edge:13,puff:13,lift:6,wr:0,spec:.6}]),
  {d:lp('M392 520 Q450 476 508 520',24,'round'),fab:'rubber',col:c,edge:12,puff:13,lift:6,wr:0,spec:.6}]}};
// Soft crescent shoulder bag with a wide strap, knotted ends and leather zip pulls. Drawn from a photo, in photo pixels, then scaled
T.hobo=o=>{const c=o.col,q=d=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,a,b)=>(30+a*.565).toFixed(1)+' '+(140+b*.565).toFixed(1)),f='leather',S=[5,3],
  body='M150 632 C230 618 320 660 400 706 C470 748 540 780 640 804 C760 830 860 822 960 800 C1080 772 1200 690 1290 656 C1370 636 1440 640 1484 664 C1484 760 1440 860 1380 950 C1320 1040 1280 1120 1236 1150 C1190 1220 1150 1240 1120 1270 C1080 1330 1060 1362 1010 1364 L570 1364 C520 1350 480 1300 440 1246 C400 1200 350 1180 326 1144 C250 1040 150 900 96 790 C60 720 70 650 150 632 Z',
  seams=['M556 782 C470 880 380 1020 330 1150','M644 806 C580 940 500 1100 440 1246','M710 816 C690 980 640 1180 580 1360','M858 816 C880 980 940 1180 1012 1360','M930 804 C980 940 1070 1100 1146 1238','M1012 780 C1100 880 1190 1010 1246 1146'].map(q),off=(d,k)=>d.replace(/([\d.]+) ([\d.]+)/g,(_,a,b)=>(+a+k)+' '+b);
  return{seed:o.seed||240,u:18,sc:.42,panels:[
  {d:q('M812 6 C850 4 880 24 900 50 C1010 160 1090 250 1180 350 C1270 440 1350 500 1408 560 L1340 584 C1240 520 1130 420 1050 330 C960 240 860 150 764 76 Z'),fab:f,col:sh(c,.86),edge:20,puff:12,lift:8,wr:1.4,folds:[[q('M860 80 C980 210 1130 370 1350 560'),12,-7,7]],spec:.3},
  {d:q('M46 560 C120 470 200 400 280 320 C360 240 520 110 620 60 C690 20 760 0 830 4 C850 20 800 60 764 76 C660 130 560 210 480 280 C380 360 220 440 104 556 Z'),fab:f,col:c,edge:24,puff:15,lift:9,wr:1.6,folds:[[q('M110 530 C260 380 480 220 700 70'),16,6,8],[q('M200 470 C330 380 420 320 480 276'),9,-6,6]],spec:.36},
  {d:q('M34 730 C10 760 4 850 6 880 C10 900 40 896 48 880 C62 820 66 770 56 730 Z'),fab:f,col:sh(c,.95),edge:12,puff:10,lift:6,wr:.8},{d:q('M18 712 L62 706 L64 746 L18 750 Z'),fab:f,col:c,edge:8,puff:8,lift:4,wr:.4},
  {d:q(body),fab:f,col:c,edge:70,puff:34,lift:12,wr:2.1,spec:.38,folds:[[q('M190 720 C260 860 300 980 360 1100'),46,9,20],[q('M1390 720 C1330 860 1270 980 1210 1090'),46,8,20],[q('M780 880 C770 1030 790 1160 780 1290'),70,8,26]],seams,stitch:seams.flatMap(d=>[[off(d,5),S,1.5],[off(d,-5),S,1.5]])},
  {d:q('M306 660 L352 672 L346 690 L322 684 Z'),fab:'metal',col:'#b9babd',edge:3,puff:3,lift:3,wr:0},
  {d:q('M352 660 C380 646 402 660 404 676 C440 684 492 706 498 730 C496 756 460 752 430 734 C400 716 380 700 366 694 C350 690 344 672 352 660 Z'),fab:f,col:sh(c,1.05),edge:14,puff:12,lift:8,wr:.8},
  {d:q('M30 572 C60 546 104 546 112 576 L130 640 C124 676 80 700 40 690 C32 660 26 610 30 572 Z'),fab:f,col:sh(c,1.05),edge:22,puff:18,lift:9,wr:1.2,folds:[[q('M50 580 C70 620 80 650 70 690'),12,-6,6]]},
  {d:q('M1340 584 C1360 556 1400 544 1416 552 C1450 580 1474 620 1478 660 C1440 640 1390 640 1364 646 C1350 630 1338 606 1340 584 Z'),fab:f,col:sh(c,1.05),edge:22,puff:18,lift:9,wr:1.2,folds:[[q('M1376 570 C1410 590 1440 620 1460 650'),12,-6,6]]}]}};
// Rings lying on the table: one gold band, or two silver ones. Shown larger than real, or nobody would see them
T.rings=o=>{const ring=(x,y,r,w,col)=>({d:z=>{z.beginPath();z.lineWidth=w;z.ellipse(x,y,r,r*.94,0,0,7);z.stroke()},fab:'metal',col,edge:w/2,puff:w*.55,lift:12,wr:0,spec:.75});
  return{seed:241,u:o.u||32,sc:.24,panels:o.gold?[ring(450,560,128,40,'#d9a441')]:[ring(360,480,122,30,'#c3c6ca'),ring(540,640,122,38,'#c3c6ca')]}};
// Steel chronograph: black bezel, silver dial with three black counters, black strap. No name or logo on it
T.watch=o=>{const cx=450,cy=550,dot=(x,y,r)=>z=>{z.beginPath();z.arc(x,y,r,0,7);z.fill()},ring=(r,w,dash)=>z=>{z.beginPath();z.lineWidth=w;if(dash)z.setLineDash(dash);z.arc(cx,cy,r,0,7);z.stroke();z.setLineDash([])},
  ray=(a,r1,r2,w)=>z=>{const t=a*Math.PI/180;z.lineWidth=w;z.lineCap='butt';z.beginPath();z.moveTo(cx+Math.sin(t)*r1,cy-Math.cos(t)*r1);z.lineTo(cx+Math.sin(t)*r2,cy-Math.cos(t)*r2);z.stroke()},
  all=l=>z=>l.forEach(f=>f(z)),st='#c4c7cb',sub=[[368,582],[532,582],[450,656]],M=(d,c,e,p,l,x={})=>({d,fab:'metal',col:c||st,edge:e||6,puff:p||6,lift:l??4,wr:0,...x}),R=(d,c,e,p,l,x={})=>({d,fab:'rubber',col:c,edge:e||6,puff:p||5,lift:l??4,wr:0,...x});
  return{seed:243,u:o.u||34,sc:.3,panels:[
  R('M356 400 L366 118 Q450 100 534 118 L544 400 Z','#29292c',26,16,10,{folds:[['M398 124 L394 390',10,5,5],['M502 124 L506 390',10,5,5]],spec:.12}),R('M356 700 L366 982 Q450 1000 534 982 L544 700 Z','#29292c',26,16,10,{folds:[['M398 976 L394 710',10,5,5],['M502 976 L506 710',10,5,5]],spec:.12}),
  M(['M640 520 L692 526 L692 574 L640 580 Z','M606 424 L648 396 L668 424 L628 456 Z','M606 676 L648 704 L668 676 L628 644 Z'],'#b4b7bb',8,9,8),
  M(['M318 392 L352 356 L382 356 L382 460 L300 480 Z','M582 392 L548 356 L518 356 L518 460 L600 480 Z','M318 708 L352 744 L382 744 L382 640 L300 620 Z','M582 708 L548 744 L518 744 L518 640 L600 620 Z'],st,12,13,8),
  M(dot(cx,cy,212),st,16,16,10),R(dot(cx,cy,199),'#202124',12,10,3,{spec:.5}),R(ring(179,13,[3.4,20.03]),'#e6e6e3',1,0,0,{spec:0}),
  M(dot(cx,cy,158),'#e4e4e2',4,2,0),R(dot(cx,cy,152),'#cfcfcb',6,1,0,{spec:.12}),
  M(all([0,30,60,90,120,150,180,210,240,270,300,330].map(a=>ray(a,118,143,8))),'#77797d',2,3,2),
  ...sub.flatMap(([x,y])=>[M(dot(x,y,45),'#dcdcda',4,3,2),R(dot(x,y,40),'#222327',5,-2,0,{spec:.2}),R(z=>{z.lineWidth=4;z.beginPath();z.moveTo(x,y);z.lineTo(x+4,y-28);z.stroke()},'#efefec',1,1,0)]),
  R(all([ray(302,-10,84,17),ray(56,-10,128,14)]),'#5d6064',4,5,4),R(all([ray(302,22,78,8),ray(56,22,122,6)]),'#f6f6f3',2,2,0,{spec:0}),M(dot(cx,cy,12),'#a9acb0',5,6,3)]}};
// Thin chain necklace, laid in a loop with the clasp at the top
T.neck=o=>{const p='M430 190 C230 260 150 470 210 690 C260 860 370 930 450 930 C530 930 640 860 690 690 C750 470 670 260 470 190';
  const chain=(w,dash,off,k)=>({d:z=>{z.lineWidth=w;z.lineCap='round';z.setLineDash(dash);z.lineDashOffset=off;z.stroke(new Path2D(p));z.setLineDash([])},fab:'metal',col:sh(o.col,k),edge:w/2,puff:w*.6,lift:9,wr:0,spec:.8});
  return{seed:242,u:o.u||34,sc:.26,panels:[chain(13,[],0,.62),chain(17,[9,17],0,.86),{d:z=>{z.beginPath();z.lineWidth=9;z.arc(450,186,20,0,7);z.stroke()},fab:'metal',col:o.col,edge:6,puff:6,lift:6,wr:0,spec:.8}]}};
T.socks=o=>{const c=o.col;const one=(dx,dy,k)=>{const M=f=>x=>{x.save();x.translate(dx,dy);f(x);x.restore()};return[
  {d:M(fp('M470 190 L650 190 C656 360 640 470 650 560 C664 690 610 750 520 760 C420 780 330 800 240 800 C160 796 150 700 216 672 C330 640 450 600 462 480 C474 400 466 300 470 190 Z')),fab:'rib',col:sh(c,k),edge:34,puff:22,lift:11,wr:1.1,fs:.8},
  {d:M(fp('M466 180 Q560 196 654 180 L654 262 Q560 280 466 262 Z')),fab:'rib',col:sh(o.top||c,k),edge:16,puff:12,lift:4,wr:.3,fs:.8},
  {d:M(fp('M216 672 C290 652 300 640 330 640 C300 700 310 760 326 796 C290 800 262 800 240 800 C160 796 150 700 216 672 Z')),fab:'fine',col:sh(o.top||c,k*.97),edge:20,puff:14,lift:2,wr:.3}]};
  return{seed:69,u:26,panels:[...one(110,40,.93),...one(-40,-20,1)]}};
// Bags. u = 20 (crossbody, tote), 15 (duffel)
T.crossbody=o=>{const c=o.col,f=o.fab||'nylon';return{seed:70,u:20,panels:[{d:lp('M196 560 C120 300 240 150 450 150 C660 150 780 300 704 560',24,'round'),fab:'twill',col:sh(c,.92),edge:9,puff:8,lift:10,wr:.3},
  {d:'M176 560 C172 510 200 486 250 484 L650 484 C700 486 728 510 724 560 L736 800 C738 862 706 890 650 892 L250 892 C194 890 162 862 164 800 Z',fab:f,col:c,edge:60,puff:34,lift:16,wr:2,spec:o.spec??.14,folds:[['M210 640 C330 670 520 650 690 690',26,6,12]]},
  {d:'M196 660 C196 640 210 630 232 630 L668 630 C690 630 704 640 704 660 L710 800 C710 842 690 860 654 862 L246 862 C210 860 190 842 190 800 Z',fab:f,col:sh(c,1.03),edge:34,puff:18,lift:7,wr:1.6,spec:o.spec??.14},
  {d:lp('M232 560 L668 560',12),fab:'metal',col:'#8c8b88',edge:5,puff:4,lift:3,wr:0,spec:.3},{d:lp('M246 560 L246 612',13,'round'),fab:'leather',col:sh(c,.7),edge:6,puff:7,lift:5,wr:0}]}};
T.tote=o=>{const c=o.col,h=o.handle||c;return{seed:71,u:20,panels:[{d:lp('M320 400 C318 190 380 110 450 110 C520 110 582 190 580 400',26),fab:'twill',col:sh(h,.88),edge:9,puff:8,lift:9,wr:.3},
  {d:'M126 360 Q450 384 774 360 L790 930 C790 960 776 972 750 974 Q450 990 150 974 C124 972 110 960 110 930 Z',fab:o.fab||'twill',col:c,edge:30,puff:20,lift:16,wr:2.4,folds:[['M200 420 C240 600 190 760 230 960',36,9,16],['M690 430 C650 620 706 800 664 960',36,9,16]],stitch:[['M130 396 Q450 420 772 396',[7,4],2]]},
  {d:lp('M318 520 L320 380 C330 200 390 140 450 140 C510 140 570 200 580 380 L582 520',28),fab:'twill',col:h,edge:10,puff:9,lift:8,wr:.3}]}};
T.duffel=o=>{const c=o.col;return{seed:72,u:15,panels:[{d:lp('M300 470 C300 280 380 220 450 220 C520 220 600 280 600 470',24),fab:'twill',col:sh(c,.85),edge:9,puff:8,lift:9,wr:.3},
  {d:'M150 470 C190 420 260 408 450 408 C640 408 710 420 750 470 C800 540 806 700 780 800 C764 850 730 866 690 868 L210 868 C170 866 136 850 120 800 C94 700 100 540 150 470 Z',fab:'nylon',col:c,edge:90,puff:52,lift:18,wr:2.6,spec:.16,folds:[['M220 500 C260 620 220 740 250 850',30,9,14],['M680 500 C640 620 690 740 650 850',30,9,14]]},
  {d:lp('M176 470 C260 442 640 442 724 470',12),fab:'metal',col:'#8c8b88',edge:5,puff:4,lift:3,wr:0,spec:.3},
  {d:lp(['M318 866 L318 470 C318 320 390 262 450 262 C510 262 582 320 582 470 L582 866'],28),fab:'twill',col:sh(c,.9),edge:10,puff:9,lift:8,wr:.3},
  {d:'M400 246 L500 246 C510 246 514 254 514 264 L514 286 C514 296 508 302 498 302 L402 302 C392 302 386 296 386 286 L386 264 C386 254 390 246 400 246 Z',fab:'leather',col:sh(c,.8),edge:12,puff:10,lift:6,wr:.2}]}};
T.cap=o=>{const c=o.col;return{seed:73,u:26,panels:[{d:'M230 610 C210 380 300 250 450 246 C600 250 690 380 670 610 Q450 560 230 610 Z',fab:'twill',col:c,edge:70,puff:40,lift:12,wr:1,seams:['M450 246 L450 580','M450 246 C360 300 320 420 322 590','M450 246 C540 300 580 420 578 590']},
  {d:'M226 604 C300 560 600 560 674 604 C720 680 690 760 640 780 C540 740 360 740 260 780 C210 760 180 680 226 604 Z',fab:'twill',col:sh(c,.97),edge:24,puff:18,lift:10,wr:.4,stitch:[['M250 640 C330 604 570 604 650 640',[6,4],1.8],['M246 680 C330 644 570 644 654 680',[6,4],1.8],['M246 720 C330 684 570 684 654 720',[6,4],1.8]]},{d:dots([[450,250]],12),fab:'twill',col:sh(c,.95),edge:8,puff:8,lift:3,wr:0}]}};
// Thermal leggings: close to the leg, ribbed waistband, no fly. Same scale as the clothes (9 px = 1 cm)
T.leggings=o=>{const c=o.col,y=100,L=o.len||850,cr=y+(o.rise||230),H=y+L,wa=o.waist||132,hp=o.hip||164,m=o.mid||74,h=o.hem||38,
  leg=`M${X(wa)} ${y+30} C${X(wa+18)} ${y+100} ${X(hp)} ${y+160} ${X(hp)} ${cr} C${X(hp-4)} ${cr+150} ${X(m+h+26)} ${H-330} ${X(m+h+14)} ${H-230} C${X(m+h+12)} ${H-130} ${X(m+h)} ${H-60} ${X(m+h)} ${H} L${X(m-h)} ${H} C${X(m-h-4)} ${H-160} ${X(m-h-22)} ${H-300} ${X(20)} ${cr+160} C${X(12)} ${cr+90} ${X(4)} ${cr+40} ${R(4)} ${cr} L${R(4)} ${y+30} Z`,
  fo=[[`M${X(16)} ${cr+8} C${X(70)} ${cr-16} ${X(110)} ${cr-4} ${X(150)} ${cr+24}`,16,5,8],[`M${X(m+h+4)} ${H-250} C${X(m+10)} ${H-236} ${X(m-10)} ${H-246} ${X(m-h)} ${H-226}`,14,5,8],[`M${X(m+h-2)} ${H-70} C${X(m)} ${H-58} ${X(m-10)} ${H-66} ${X(m-h+4)} ${H-50}`,12,4,7]],
  P=(d,f)=>({d,fab:'fine',col:c,edge:24,puff:15,lift:7,wr:.8,folds:f?fo.map(q=>[mir(q[0]),q[1],q[2],q[3]]):fo}),
  cuff=`M${X(m+h+1)} ${H-34} L${X(m-h-1)} ${H-34} L${X(m-h)} ${H+3} L${X(m+h)} ${H+3} Z`;
  return{seed:o.seed||53,panels:[{d:`M${X(wa-4)} ${y+4} Q450 ${y-12} ${R(wa-4)} ${y+4} L${R(wa-16)} ${y+40} L${X(wa-16)} ${y+40} Z`,fab:'fine',col:sh(c,.66),edge:6,puff:2,lift:0,wr:.3},P(mir(leg),1),P(leg),
   ...[cuff,mir(cuff)].map(d=>({d,fab:'rib',col:sh(c,.98),edge:8,puff:6,lift:3,wr:.3})),
   {d:`M${X(wa)} ${y} Q450 ${y+16} ${R(wa)} ${y} L${R(wa+4)} ${y+42} Q450 ${y+60} ${X(wa+4)} ${y+42} Z`,fab:'rib',col:c,edge:10,puff:9,lift:4,wr:.4}]}};
})();
