// Fabric relief engine: every garment is built from panels. Each panel gets a height map
// (rounded edges + folds + weave), then the whole piece is lit like a photo taken from above.
(function(){
const W=900,H=1100;
const cv=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
const hex=h=>{h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// --- noise
function rng(seed){let s=seed>>>0||1;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512),G=new Float32Array(512);{const r=rng(7);const p=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++){P[i]=p[i&255];G[i]=r()*2-1}}
function vn(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),X=xi&255,Y=yi&255;
  const a=G[P[X+P[Y]]],b=G[P[(X+1&255)+P[Y]]],c=G[P[X+P[Y+1&255]]],d=G[P[(X+1&255)+P[Y+1&255]]];return a+(b-a)*u+(c-a+(a-b-c+d)*u)*v}
const fbm=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*vn(x,y);x=x*2.03+17.1;y=y*2.03+9.2;a*=.5}return s};
// --- distance transform (inside distance to the edge)
function edt(mask){const INF=1e9,f=new Float32Array(W*H);for(let i=0;i<W*H;i++)f[i]=mask[i]>.5?INF:0;
  const run=(n,get,set)=>{const v=new Int32Array(n),z=new Float32Array(n+1),g=new Float32Array(n);for(let i=0;i<n;i++)g[i]=get(i);let k=0;v[0]=0;z[0]=-INF;z[1]=INF;
    for(let q=1;q<n;q++){let s=((g[q]+q*q)-(g[v[k]]+v[k]*v[k]))/(2*q-2*v[k]);while(s<=z[k]){k--;s=((g[q]+q*q)-(g[v[k]]+v[k]*v[k]))/(2*q-2*v[k])}k++;v[k]=q;z[k]=s;z[k+1]=INF}
    k=0;for(let q=0;q<n;q++){while(z[k+1]<q)k++;set(q,(q-v[k])*(q-v[k])+g[v[k]])}};
  for(let x=0;x<W;x++)run(H,i=>f[i*W+x],(i,v)=>f[i*W+x]=v);
  for(let y=0;y<H;y++){const o=y*W;run(W,i=>f[o+i],(i,v)=>f[o+i]=v)}
  for(let i=0;i<W*H;i++)f[i]=Math.sqrt(f[i]);return f}
function raster(draw,blur){const c=cv(),x=c.getContext('2d',{willReadFrequently:true});if(blur)x.filter=`blur(${blur}px)`;x.fillStyle='#fff';x.strokeStyle='#fff';x.lineCap='round';x.lineJoin='round';draw(x);
  const d=x.getImageData(0,0,W,H).data,o=new Float32Array(W*H);for(let i=0;i<W*H;i++)o[i]=d[i*4+3]/255;return o}
function blurF(a,r){ // separable box blur x3
  let s=a,t=new Float32Array(W*H);for(let n=0;n<3;n++){for(let y=0;y<H;y++){let sum=0,o=y*W;for(let x=-r;x<=r;x++)sum+=s[o+clamp(x,0,W-1)];for(let x=0;x<W;x++){t[o+x]=sum/(2*r+1);sum+=s[o+Math.min(W-1,x+r+1)]-s[o+Math.max(0,x-r)]}}
    const u=new Float32Array(W*H);for(let x=0;x<W;x++){let sum=0;for(let y=-r;y<=r;y++)sum+=t[clamp(y,0,H-1)*W+x];for(let y=0;y<H;y++){u[y*W+x]=sum/(2*r+1);sum+=t[Math.min(H-1,y+r+1)*W+x]-t[Math.max(0,y-r)*W+x]}}s=u}return s}
// --- fabrics: micro height + colour change at (u,v) in panel space
const F={
  jersey:(u,v)=>({h:.10*Math.sin(u*2.1)*Math.sin(v*2.1)+.05*vn(u*.7,v*.7),c:vn(u*.35,v*.35)*2.2}),
  poplin:(u,v)=>({h:.05*vn(u*.9,v*.9),c:vn(u*.5,v*.12)*1.6}),
  stripe:(u,v)=>{const s=((u%15)+15)%15;return{h:.05*vn(u*.9,v*.9),c:vn(u*.5,v*.12)*1.2,mix:s<4.2?ss(0,.8,s)*ss(4.2,3.4,s):0}},
  oxstripe:(u,v)=>{const s=((u%12)+12)%12;return{h:.09*Math.sin(u*2.1)*Math.sin(v*2.1)+.05*vn(u*.9,v*.9),c:vn(u*.5,v*.2)*2,mix:s<6.2?ss(0,1,s)*ss(6.2,5.2,s):0}}, // even Oxford stripes
  // fine knit with a dark line and a cream line under it, every 6 cm
  linestripe:(u,v)=>{const f=F.fine(u,v),s=(((v-14)%54)+54)%54;return{...f,mix:ss(0,1,s)*ss(7.6,6.6,s),mix3:ss(6.6,7.6,s)*ss(13.6,12.4,s)}},
  wool:(u,v)=>({h:.34*fbm(u*.16,v*.16,3)+.22*vn(u*.8,v*.8),c:9*fbm(u*.09,v*.09,4)+7*vn(u*.75,v*.75)}),
  melange:(u,v)=>({h:.26*fbm(u*.16,v*.16,3)+.2*vn(u*.8,v*.8),c:22*vn(u*.42,v*.30)+12*vn(u*.95,v*.9)}),
  herring:(u,v)=>{const k=Math.floor(u/22),d=(k&1?1:-1),t=Math.sin((v+d*(u-k*22))*.62);return{h:.22*t+.2*vn(u*.8,v*.8),c:t*9+8*vn(u*.7,v*.7)}},
  twill:(u,v)=>{const t=Math.sin((u*.8+v)*1.15);return{h:.13*t,c:t*2.2+3*vn(u*.3,v*.3)}},
  denim:(u,v)=>{const t=Math.sin((u*.75+v)*1.5);return{h:.16*t,c:t*6+9*vn(u*.8,v*.18)+7*vn(u*.12,v*.02)}},
  cord:(u,v)=>{const t=Math.sin(u*.72);return{h:1.05*t+.1*vn(u,v),c:t*8+4*vn(u*.6,v*.5)}},
  rib:(u,v)=>{const t=Math.sin(u*.58);return{h:1.1*t+.18*Math.sin(v*1.3+(t>0?0:1.6)),c:t*5+3*vn(u*.7,v*.7)}},
  knit:(u,v)=>{const a=((u%9)+9)%9-4.5,row=((v+Math.abs(a)*1.15)%8+8)%8/8,sv=Math.sin(row*Math.PI),col=1-Math.pow(Math.abs(a)/4.5,3);return{h:.95*sv*col+.12*vn(u*.9,v*.9),c:(sv*col-.55)*13+4*vn(u*.4,v*.4)}},
  fine:(u,v)=>{const a=((u%5)+5)%5-2.5,row=((v+Math.abs(a)*1.1)%4.6+4.6)%4.6/4.6,sv=Math.sin(row*Math.PI);return{h:.32*sv+.1*vn(u*.8,v*.8),c:(sv-.6)*6+2.5*vn(u*.35,v*.35)}},
  fuzzy:(u,v)=>({h:.8*fbm(u*.22,v*.14,4)+.5*vn(u*.7,v*.42),c:12*fbm(u*.12,v*.09,4)+8*vn(u*.8,v*.4)}),
  fleece:(u,v)=>{const n=fbm(u*.11,v*.11,3);return{h:2.6*Math.abs(n)+.5*vn(u*.5,v*.5),c:26*(Math.abs(n)-.16)+6*vn(u*.6,v*.6)}},
  nylon:(u,v)=>({h:.02*vn(u,v),c:vn(u*.3,v*.3)*1.2}),
  leather:(u,v)=>({h:.34*Math.abs(fbm(u*.26,v*.26,3)),c:5*fbm(u*.06,v*.06,3)}),
  suede:(u,v)=>({h:.2*vn(u*.9,v*.9),c:10*fbm(u*.05,v*.05,3)+5*vn(u*.9,v*.9)}),
  // small check in three colours: ground, col2 and col3
  check:(u,v)=>{const st=q=>{const s=((q%22)+22)%22;return s<6.2?1:s>=11&&s<17.2?2:0},a=st(u),b=st(v);return{h:.10*Math.sin((u+v)*1.1),c:2.5*vn(u*.5,v*.5),mix:(a===1?.5:0)+(b===1?.5:0),mix3:(a===2?.5:0)+(b===2?.5:0)}},
  fur:(u,v)=>{const w=5*vn(u*.018,v*.012),n=vn(u*.24+w,v*.028+w*.3),m=vn(u*.62+w*2,v*.055);return{h:2.6*n+1.7*m,c:20*n+13*m+9*fbm(u*.012,v*.016,3)}},
  boucle:(u,v)=>{const n=Math.abs(fbm(u*.19,v*.19,3)),m=vn(u*.55,v*.55);return{h:3.4*n+1.1*m,c:30*(n-.17)+7*m+(m>.62?16:0)}},
  rubber:(u,v)=>({h:.03*vn(u,v),c:0}),metal:()=>({h:0,c:0})
};
const SPEC={nylon:[.30,26],leather:[.34,34],metal:[.9,60],rubber:[.10,14],denim:[.02,8],poplin:[.05,10]};
// A piece = list of panels painted back to front.
// panel: {d:path or fn, fab, col, col2, edge:roundness px, puff:height, folds:[[path,width,height(+/-),blur]], quilt:[paths], ang, wr:wrinkle amount, lift:shadow under it, stitch:[[path,color?]], shade}
function render(piece){
  const r=rng(piece.seed||3),N=W*H;
  const hgt=new Float32Array(N),alb=new Float32Array(N*3),alpha=new Float32Array(N),spec=new Float32Array(N),sp=new Float32Array(N),occ=new Float32Array(N).fill(1);
  const tr=x=>{if(piece.tf){x.translate(W/2,H/2);if(piece.tf.r)x.rotate(piece.tf.r*Math.PI/180);x.scale(piece.tf.s||1,piece.tf.s||1);x.translate(-W/2+(piece.tf.x||0),-H/2+(piece.tf.y||0))}};
  piece.panels.forEach((p,pi)=>{
    const fillPath=x=>{tr(x);if(typeof p.d==='function')p.d(x);else for(const d of [].concat(p.d))x.fill(new Path2D(d))};
    const m=raster(fillPath),strokes=(list,def)=>{const o=new Float32Array(N);for(const f of list){const [d,w,h,b]=f,a=raster(x=>{tr(x);x.lineWidth=w;x.stroke(new Path2D(d))},b??def);for(let i=0;i<N;i++)o[i]+=a[i]*h}return o};
    let qm=null;if(p.quilt){const q=raster(x=>{tr(x);x.lineWidth=2.2;for(const d of p.quilt)x.stroke(new Path2D(d))});qm=new Float32Array(N);for(let i=0;i<N;i++)qm[i]=m[i]>.5&&q[i]<.4?1:0}
    const D=edt(qm||m),edge=p.edge??16,puff=p.puff??7,fo=p.folds?strokes(p.folds,9):null,wr=p.wr??1,fab=F[p.fab||'wool'],col=hex(p.col),c2=p.col2?hex(p.col2):null,c3=p.col3?hex(p.col3):null;
    const ca=Math.cos((p.ang||0)*Math.PI/180),sa=Math.sin((p.ang||0)*Math.PI/180),ox=r()*90,oy=r()*90,sc=p.fs||1;
    // soft shadow of this panel on what is under it
    const lift=p.lift??7;if(lift){const sh=blurF(m,Math.max(2,Math.round(lift*.9)));const dx=Math.round(lift*.45),dy=Math.round(lift*.9);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,yy=y-dy,xx=x-dx;const s=yy>=0&&xx>=0?sh[yy*W+xx]:0;occ[i]*=1-.42*s*(1-m[i])}}
    const st=p.stitch?raster(x=>{tr(x);for(const s of p.stitch){x.lineWidth=s[2]||2.2;x.setLineDash(s[1]||[8,4.5]);x.stroke(new Path2D(s[0]))}}):null,stc=p.stitchCol?hex(p.stitchCol):null;
    const seam=p.seams?raster(x=>{tr(x);x.lineWidth=2.4;for(const s of p.seams)x.stroke(new Path2D(s))},1.1):null;
    const spv=SPEC[p.fab]||[0,10],base=(p.z??0)+pi*.0;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,a=m[i];if(a<=.003)continue;
      const u=(x*ca+y*sa)*sc,v=(-x*sa+y*ca)*sc,f=fab(u,v),d=D[i];
      let h=puff*Math.sqrt(1-Math.pow(1-clamp(d/edge,0,1),2));
      if(p.quilt)h+=wr*(2.6*vn(x*.075+ox,y*.012+oy)*ss(0,4,d)*(1-ss(edge*.25,edge*1.05,d))+1.5*fbm(x*.02+ox,y*.03+oy,2)*ss(0,edge*.8,d));
      h+=wr*5*fbm(x*.0085+ox,y*.0055+oy,3)*ss(0,30,d);
      if(fo)h+=fo[i]; if(seam)h-=seam[i]*2.2; if(st)h+=st[i]*.8;
      h+=f.h*(p.tex??1);
      hgt[i]=hgt[i]*(1-a)+(h+base)*a;
      let C=col;if(c2&&f.mix)C=[0,1,2].map(k=>col[k]+(c2[k]-col[k])*f.mix);if(c3&&f.mix3)C=[0,1,2].map(k=>C[k]+(c3[k]-C[k])*Math.min(1,f.mix3/(1-Math.min(.99,(f.mix||0)*.5))));
      let cv0=f.c*(p.ctex??1);
      if(p.fade)cv0+=p.fade(x,y,d)||0;
      for(let k=0;k<3;k++){let q=C[k]+cv0;if(st&&stc)q=q*(1-st[i]*.85)+stc[k]*st[i]*.85;else if(st)q-=st[i]*7;alb[i*3+k]=alb[i*3+k]*(1-a)+q*a}
      spec[i]=spec[i]*(1-a)+(p.spec??spv[0])*a;sp[i]=spv[1];occ[i]=occ[i]*(1-a)+a;alpha[i]=alpha[i]+a*(1-alpha[i]);
    }
  });
  // lighting: big soft window light from the top left
  const hb=blurF(hgt,9),L=[-.46,-.60,.655],V=[0,0,1],hv=[L[0],L[1],L[2]+1];{const l=Math.hypot(...hv);hv[0]/=l;hv[1]/=l;hv[2]/=l}
  const out=cv(),ox=out.getContext('2d'),im=ox.createImageData(W,H),q=im.data;
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,a=alpha[i];if(a<=.003)continue;
    let gx=(hgt[i+1]-hgt[i-1])*.5,gy=(hgt[i+W]-hgt[i-W])*.5;if(a<.9||alpha[i+1]<.6||alpha[i-1]<.6||alpha[i+W]<.6||alpha[i-W]<.6){gx*=.25;gy*=.25}
    gx=clamp(gx,-1.6,1.6);gy=clamp(gy,-1.6,1.6);
    const l=Math.hypot(gx,gy,1.25),nx=-gx/l,ny=-gy/l,nz=1.25/l;
    const df=Math.max(0,nx*L[0]+ny*L[1]+nz*L[2]),ao=clamp(1+(hgt[i]-hb[i])*.030,.72,1.12);
    const sh=(.40+.92*df)*ao*occ[i]*(1.04-.10*(y/H));
    const s=spec[i]*Math.pow(Math.max(0,nx*hv[0]+ny*hv[1]+nz*hv[2]),sp[i]||10)*255*occ[i];
    const gy2=.3*alb[i*3]+.59*alb[i*3+1]+.11*alb[i*3+2];for(let k=0;k<3;k++){let c=alb[i*3+k];c+=(gy2-c)*.2;c=c*sh+s*(.8+.2*c/255);if(sh<.75)c+=(k===2?3:0)*(1-sh);q[i*4+k]=clamp(c,0,255)}q[i*4+3]=a*255}
  ox.putImageData(im,0,0);return out}
// final PNG/WebP: trims, scales and adds the shadow on the table
function finish(c,scale,pad=26){const x=c.getContext('2d').getImageData(0,0,W,H).data;let a=W,b=H,e=0,f=0;for(let y=0;y<H;y++)for(let X=0;X<W;X++)if(x[(y*W+X)*4+3]>20){if(X<a)a=X;if(X>e)e=X;if(y<b)b=y;if(y>f)f=y}
  const w=e-a+1,h=f-b+1,o=document.createElement('canvas');o.width=Math.round((w+pad*2)*scale);o.height=Math.round((h+pad*2)*scale);const g=o.getContext('2d');g.imageSmoothingQuality='high';
  g.scale(scale,scale);
  g.save();g.filter=`blur(${11*scale}px) brightness(0)`;g.globalAlpha=.30;g.drawImage(c,a,b,w,h,pad+5,pad+10,w,h);g.restore();
  g.save();g.filter=`blur(${3*scale}px) brightness(0)`;g.globalAlpha=.34;g.drawImage(c,a,b,w,h,pad+1.5,pad+3,w,h);g.restore();
  g.drawImage(c,a,b,w,h,pad,pad,w,h);return o}
window.Relief={render,finish,W,H};
})();
