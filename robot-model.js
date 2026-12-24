/* LauZeon | Photo-based reconstruction. Local coordinates have no measured scale.
   +Y up, +Z forward. Geometry in the electronics group is hypothetical. */
function makeRobot(kind="robot"){
 const groups=[],tau=2*Math.PI;
 let g;
 const add=(x,y)=>x.map((v,i)=>v+y[i]),sub=(x,y)=>x.map((v,i)=>v-y[i]),
 mul=(p,t)=>p.map(a=>a*t),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d],
 unit=v=>mul(v,1/(Math.hypot(...v)||1));
 const W=0xe4e8ed,P=0xf1f3f5,M=0xb0bdc8,A=0x677685,K=0x20242b,B=0x10141a,R=0xb72534,T=0x0f3752,GL=0x27b2d8;
 function part(id,name,shift){g={id,name,shift,verts:[],faces:[]};groups.push(g)}
 function point(p){g.verts.push(p);return g.verts.length-1}
 function face(a,b,c,col){
   const p=g.verts,n=unit(cross(sub(p[b],p[a]),sub(p[c],p[a])));
   g.faces.push([a,b,c,col,...n]);
 }
 function quad(a,b,c,d,col){face(a,b,c,col);face(a,c,d,col)}
 function wall(a,b,col){
   for(let i=0;i<a.length;i++){const j=(i+1)%a.length;quad(a[i],a[j],b[j],b[i],col)}
 }
 function cap(a,col,flip=false){for(let i=1;i<a.length-1;i++)face(a[0],a[flip?i+1:i],a[flip?i:i+1],col)}
 function section(x,y,z,u,v,r,axis,detail){
   const a=[];r=Math.min(r,u*.98,v*.98);
   for(let i=0;i<4;i++)for(let j=0;j<=(r?detail:0);j++){
     const t=(i+j/detail)*Math.PI/2;
     const q=(i===0||i===3?1:-1)*(u-r)+r*Math.cos(t),s=(i<2?1:-1)*(v-r)+r*Math.sin(t);
     a.push(point(axis==='z'?[x+q,y+s,z]:axis==='x'?[x,y+q,z+s]:[x+s,y,z+q]))
   }return a
 }
 function box(x,y,z,w,h,d,col,r=.4,axis='z',bevel=.12){
   const [u,v,l]=axis==='z'?[w/2,h/2,d/2]:axis==='x'?[h/2,d/2,w/2]:[d/2,w/2,h/2];
   let e=Math.min(r*.6,bevel,l*.65,u*.6,v*.6),previous;
   for(const [t,k] of e?[[ -l,e],[-l+e,0],[l-e,0],[l,e]]:[[-l,0],[l,0]]){
    const a=section(x+(axis==='x'?t:0),y+(axis==='y'?t:0),z+(axis==='z'?t:0),u-k,v-k,r-k,axis,r>1?4:1);
    if(previous)wall(previous,a,col);else cap(a,col,true);
    previous=a;
   } cap(previous,col)
 }
 function lathe(x,y,z,axis,profile,col,n=20,close=true){
  let prev;
  for(const [t,r] of profile){
   const ring=[];
   for(let j=0;j<n;j++){
    const a=j*tau/n,u=r*Math.cos(a),v=r*Math.sin(a);
    ring.push(point(axis==='y'?[x+v,y+t,z+u]:axis==='x'?[x+t,y+u,z+v]:[x+u,y+v,z+t]))
   }
   if(prev)wall(prev,ring,col);else if(close)cap(ring,col,true);
   prev=ring
  }if(close)cap(prev,col)
 }
 function disk(x,y,z,r,d,col,axis='z',n=20,b=0){
  const l=d/2;b=Math.min(l*.8,b,r*.5);
  lathe(x,y,z,axis,b?[[-l,r-b],[-l+b,r],[l-b,r],[l,r-b]]:[[-l,r],[l,r]],col,n)
 }
 function strut(a,b,w,h,c,side=[1,0,0],round=0){
   const v=unit(sub(b,a)),t=unit(cross(v,side)),u=cross(t,v);
   const arr=[a,b].map(p=>Array.from({length:round||4},(_,i)=>{
    const theta=(round?0:Math.PI*.25)+tau*i/(round||4),s=round?.5:Math.SQRT1_2;
    return point(add(p,add(mul(u,Math.cos(theta)*w*s),mul(t,Math.sin(theta)*h*s))))
   }));
   wall(...arr,c);cap(arr[0],c,true);cap(arr[1],c)
 }
 function cable(list,c,r=.35){
   for(let j=1;j<list.length;j++){
    const q=unit(sub(list[j],list[j-1]));strut(list[j-1],list[j],r*2,r*2,c,Math.abs(q[0])>.91?[0,1,0]:[1,0,0],7)
   }
 }
 function bolt(x,y,z,axis='z',s=1){
   disk(x,y,z,.65,.32,M,axis,10);
   disk(x+(axis==='x'?.18*s:0),y,z+(axis==='z'?.18:0),.33,.09,K,axis,6)
 }
 function lens(x,y,z,r){
   disk(x,y,z,r,.55,0x3c444e,'z',24,.15);
   disk(x,y,z+.31,r*.8,.26,0x090f18,'z',24);
   disk(x,y,z+.48,r*.54,.18,T);
   disk(x,y,z+.59,r*.29,.07,B);
   disk(x-.19*r,y+.28*r,z+.65,r*.15,.06,GL,'z',10)
 }
 // Isolated visual studies, kept outside the prototype export. Model scale is illustrative.
 if(kind==='motor'){
  part(0,'M3508 P19 · schematic',[0,0,0]);
  const gold=0xbc8351,iron=0x464951,mid=0x818b94;
  lathe(0,53,0,'x',[[-47,15.8],[-45.5,18],[-44,20.8],[-40,21],[-40,19.6],[-37,19.6],[-37,21],[-16,21],[-15,19.6],[-12,19.6],[-12,21],[-6,21],[-5,20.3]],K,64);
  for(let j=0;j<12;j++){
   let th=j*tau/12;const yy=r=>53+r*Math.cos(th),zz=r=>r*Math.sin(th);
   disk(-46.8,yy(12),zz(12),2.45,.6,gold,'x');
   disk(-47.24,yy(12),zz(12),1.8,.6,K,'x');
   disk(-23.5,yy(20.6),zz(20.6),.52,13,iron,'x',8);
  }
  for(const x of [-39,-14,-4])disk(x,53,0,20.68,1.6,M,'x',64,.23);
  lathe(0,53,0,'x',[[-5,20],[-3.6,20.8],[1,20.8],[1.4,20.1],[2.5,20.1],[3,20.8],[25,20.8],[26,20],[26.4,20],[27,20.9],[30,20.9],[31.5,19.4]],iron,64);
  disk(31.7,53,0,19.4,.65,mid,'x',64,.24);
  disk(32.5,53,0,12,1.8,K,'x',48,.45);disk(33.6,53,0,10,1.2,A,'x',40,.38);
  disk(34.5,53,0,8,1.4,B,'x',40);disk(41,53,0,5,15.6,M,'x',36,.42);
  disk(48.85,53,0,2.3,.2,K,'x',24);disk(49,53,0,1.6,.24,B,'x',24);
  for(let j=0;j<8;j++){
    let th=j*tau/8;
    disk(32.04,53+15.91*Math.cos(th),15.91*Math.sin(th),1.56,.6,j%2?K:M,'x',18);
    disk(32.48,53+15.91*Math.cos(th),15.91*Math.sin(th),.88,.32,B,'x',6)
  }
  for(let j=0;j<3;j++)cable([[-46,52+j*2,4],[-51,50+j*2,8],[-55,44+j*2,15],[-54,40+j*2,32],[-45,37+j*2,42]],K,1.04);
  return groups
 }
 if(kind==='kit'){
  part(0,'Jetson · schematic',[0,0,0]);
  const pcb=0x194439,chip=0x292b30,brass=0xd3ae60;
  box(0,42,0,101,2.3,81,pcb,3,'y');
  for(let q of [-1,1])for(let r of [-1,1]){
   disk(46*q,43.2,36*r,2.7,.4,brass,'y');disk(46*q,43.45,36*r,1.69,.25,K,'y');
   disk(45*q,39.3,35*r,2.6,3.6,B,'y')
  }
  for(let i=-6;i<7;i++)for(let j=0;j<6;j++){
   const x=i*7,z=j*10-32;
   box(x,43.3,z,.36,.16,9,0x32645a,0);
   if(Math.sin(i*18.6+j*5)>.2)box(x,44,z,4.9,1.3,3.7,K,.28,'y')
  }
  box(-7,45,-7,69,2.5,51,0x126243,.8,'y');
  box(-7,47,-7,67,2,48,K,.65,'y');
  for(let j=-16;j<=16;j++){
   const flank=Math.abs(j)>=10,size=flank?47:6;
   box(-7+j*2,54,-30+size*.5,1.15,13,size,0x26292f,.19,'y');
   if(!flank)box(-7+j*2,54,14,1.15,13,6,chip,.19,'y')
  }
  disk(-7,53,-7,19,8,B,'y',48);
  disk(-7,57,-7,17,1.2,0x34363b,'y',48);
  for(let j=0;j<11;j++){
   const a=j*tau/11;
   strut([-7+6*Math.cos(a),58,-7+6*Math.sin(a)],[-7+15*Math.cos(a+.43),59,-7+15*Math.sin(a+.43)],4.4,1.8,B,[0,1,0])
  }
  disk(-7,59,-7,7.1,3.5,chip,'y',40,.35);
  disk(-7,60.85,-7,5.5,.34,0x738e43,'y',32);
  for(let i=0;i<2;i++)for(let j=0;j<20;j++){
   box(39.4+i*2.6,45.45,j*2.54-29,2.54,4,2.5,K,.1,'y');
   box(39.4+i*2.6,49.65,j*2.54-29,.81,5.8,.81,brass,.1,'y')
  }
  for(let j=0;j<2;j++)box(32,46,-20+j*24,3.6,4,19,P,.25,'y');
  for(const [x,w,h] of [[-40,11,5],[-24,16,14],[-6.5,15,16],[10,15,16],[26,13,8]]){
   let twin=h===16;
   box(x,43.4+h*.5,33.1,w,h,15.8,M,.55,'z',.3);
   for(const s of twin?[-3.65,3.65]:[0]){
    box(x,43.4+h*.5+s,41.08,w-2,twin?5.5:h-1.8,.5,B,.52);
    box(x,43.4+h*.5+s,41.4,w-4,1.25,.34,twin?0x216999:A,0)
   }
  }
  box(39.5,48.5,33.5,10,10,13,K);
  disk(39.5,48.5,40.5,4.6,2,B);disk(39.5,48.5,41.6,2.8,.3,A);disk(39.5,48.5,41.8,1.8,.22,K);
  return groups
 }
 part(0,'01 - Top LiDAR',[0,39,0]);
 box(0,95,1,15,6,15,0x98a9b4,1.75,'y',.65);
 for(let i=-5;i<=5;i++){
  box(0,95.8,1+i*1.04,16.2,5, .48,M,0);
 }
 box(0,95.6,8.55,13.5,4.8,.6,M,.7);
 lathe(0,98,1,'y',[[0,6.6],[.6,6.6],[.8,6],[2,6],[2.3,5.7]],M,44);
 for(let i=0;i<36;i++){let t=tau*i/36;disk(6*Math.cos(t),99.4,1+6*Math.sin(t),.105,1.15,A,'y',6)}
 lathe(0,100,1,'y',Array.from({length:12},(_,i)=>[5.6*Math.sin(1.55*i/11),5.55*Math.cos(1.55*i/11)]),0x062339,40);
 cable([[6.5,94,-4],[10,94,-6],[13,92,-9],[13,91,-13]],B,.54);
 part(1,'02 - Sensor bar',[0,19,0]);
 box(0,85.8,0,41,11.8,31.5,P,2.3,'z',.75);
 box(0,79.6,0,39.6,1.3,30,M,.58);
 box(0,85.8,15.92,39,8.5,1.3,A,4,'z',.23);
 box(0,85.8,16.52,38.5,8,1.5,B,3.85,'z',.32);
 [-10,1.7,9.3].forEach((x,i)=>lens(x,85.8,17.4,i===1?1.8:1.57));
 for(const x of [-6.3,-14,12.9])disk(x,85.8,17.43,.42,.24,A);
 for(const s of [-1,1])for(const z of [-12,12])bolt(20.57*s,82.4,z,'x',s);
 part(3,'04 - Body enclosure',[0,-4,-42]);
 // Sloped front panel and side walls
 const outline=[[-16,29],[18.5,29],[18.5,65],[15.1,78.5],[-16,78.5]];
 for(const s of [-1,1]){
   const sides=[20,21].map(x=>outline.map(([z,y])=>point([x*s,y,z])));
   wall(...sides,W);cap(sides[0],W);cap(sides[1],W,true);
   box(21.12*s,58,-1,.55,13,12,B,1.7,'x');
   for(let j=-2;j<=2;j++)box(21.46*s,58,-1+2*j,.4,12,.48,0x4d5661,0);
   for(const y of [33,73])for(const z of [-12,11])bolt(21.2*s,y,z,'x',s)
 }
 box(0,47,18,41,36,1.45,W,1.1);
 // Stylized, non-encoded registration label on the front panel.
 box(15.1,34.55,18.84,9.4,9.5,.10,P,.7);
 for(const [x,y] of [[12.05,37.55],[18.15,37.55],[12.05,31.55]]){
  box(x,y,18.92,2.4,2.4,.08,K,.35);
  box(x,y,19,1.65,1.65,.09,W,.35);
  disk(x,y,19.09,.44,.1,K,'z',8);
 }
 for(let i=-5;i<=5;i++) for(let j=-5;j<=5;j++){
  if((Math.abs(i)>2 && Math.abs(j)>2 && (i<0||j>0))||Math.cos(i*14.5+j*9.5+i*j)>.06)continue;
  box(15.1+.74*i,34.55+.74*j,18.98,.40,.40,.09,A,0)
 }
 box(0,53.75,-15.8,41,49.5,1.38,W,1);
 box(0,78,0,41,1,31.8,W,.4);
 strut([0,64.7,18],[0,78.22,14.7],41.6,1.5,W);
 box(12,75,16.9,13,5,2,K,.68);
 disk(12,75,18,2.24,.64,B);disk(12,75,18.42,1.51,.34,0x454a50);
 for(const x of [6.6,17.4])bolt(x,75,18);
 for(let j=-5;j<=5;j++)box(0,53+j*1.5,-16.6,20,.54,.6,K,0);
 part(4,'05 - Compute and power (inferred)',[0,0,8]);
 box(0,24,0,42,2.8,34,K,1,'y');
 for(const s of [-1,1]){
   box(s*18,26,0,4,4,34,A,0);box(s*18,26,17.2,3.2,3,.5,B,0);
   box(s*16.5,49,-9,1.1,44,1.1,M,0)
 }
 box(0,28,12,19,1,10,0x126d5b,0);
 for(let i=-3;i<=3;i++)box(i*2,29,15,1.4,1.6,3,K,0);
 box(0,35,-1,29,12,22,0x262c34,1);
 for(let i=-1;i<=1;i++)box(8*i,35,10.2,.8,11.5,.6,A,0);
 box(0,53,0,29,20,1.6,0x155443,.8);
 box(0,54,2,19,14,3,0x2c3338,.6);
 for(let i=-6;i<=6;i++)box(i*1.36,54,4,.6,13,3,0x596672,0);
 for(let i=0;i<3;i++)box(11.9,47.5+i*5.4,2,3.7,4,4,M,0);
 box(-12,52,1.8,2.3,9,3,0x92b544,0);
 cable([[-11,51,3],[-16,47,9],[-16,35,13],[-9,29,14]],R,.5);
 cable([[12,51,4],[16,49,12],[16,40,12],[8,29,14]],K,.55);
 for(const s of [-1,1]){
  const x=a=>a*s;
  part(2,s<0?'03a - Light gripper':'03b - Dark gripper and camera',[x(34),10,-8]);
  box(x(23),62,0,4,18,16,K,1,'x');
  disk(x(26),62,0,6,3,B,'x',24,.3);
  box(x(37),62,0,20,9,11,K,1.2,'y');
  disk(x(47),62,0,6.6,12,B,'y',24,.4);
  box(x(52),62,6,10,10,19,0x292d34,1.3,'y');
  box(x(56),62,15.6,10,12,8,B,1.4);
  disk(x(59),62,17,3.4,14,0x393e42,'y',18,.2);
  for(const y of [55.2,68.8])box(x(53),y,14,15,1,11,B,.45,'y');
  for(let i=-1;i<=1;i++)bolt(x(56+i*2.4),63,20);
  const grip=s<0?W:K,opening=s<0?1:.38;
  box(x(49),62,21.4,7,12,7,grip,1.5);
  for(const dir of [-1,1]){
    const h=62+dir*(opening*5+.8);
    strut([x(50),h,24],[x(42),h,26],2.8,4.7,grip,[0,1,0]);
    strut([x(42),h,26],[x(32),h-dir*1.57*opening,26.4],2.1,4.45,grip,[0,1,0]);
    bolt(x(48),h,26.5);bolt(x(44),h,27.8)
  }
  cable([[x(21),69,1],[x(30),71,-1],[x(47),70,0],[x(56),68,9],[x(55),63,21],[x(50),60,25]],B,.47);
  cable([[x(19),67,-4],[x(22),74,-6],[x(27),76,-6],[x(37),74,-3],[x(48),70,2],[x(53),67,13]],K,.37);
  cable([[x(23),68,-3],[x(28),68,1],[x(41),69,2],[x(49),68,9],[x(51),64,16]],B,.34);
  cable([[x(28),65,5.7],[x(42),65,6.6],[x(48),67,14],[x(54),59,21],[x(54),54,23]],R,.23);
  cable([[x(28),65.5,5.7],[x(42),65.5,6.6],[x(48),67.6,14],[x(54.6),59,21],[x(54.6),54,23]],P,.22);
  if(s>0){
    box(43,69,14,8,4.7,6,A,.7);
    box(43,74,14,19,6.6,6,K,3,'z',.6);lens(43,74,17.2,2.5);
    cable([[51,74,13],[56,75,10],[64,73,9],[65,68,12],[61,64,18]],B,.48)
  }
  part(5,'06 - '+(s<0?'Left':'Right')+' linkage',[x(6),-19,0]);
  disk(x(22.8),34,0,5.2,5,M,'x',24,.45);
  disk(x(25.6),34,0,3.4,2.15,A,'x',20);
  for(const k of [-1,1]){
    const a=[x(24.5),32,k*15],b=[x(26),13.7,0];
    strut([x(24.5),34,0],a,1.65,4,M);
    strut(a,b,1.65,4.4,M);
    for(const t of [.23,.43,.63]){
     const seam=(u,sign)=>[x(24.5+1.5*u+sign*.87),32-18.3*u,k*15*(1-u)];
     for(const sign of [-1,1])strut(seam(t,sign),seam(t+.135,sign),.16,1.54,0x53606c);
    }
    disk(x(24.5),32,k*15,3.9,3.85,W,'x',24,.36);
    disk(x(26.62),32,k*15,2.45,.65,M,'x');bolt(x(27.05),32,k*15,'x',s)
  }
  disk(x(26),13.7,0,3.6,4.5,A,'x',24,.35);bolt(x(23.65),13.7,0,'x',-s);
  cable([[x(20),36,12],[x(26),36,14],[x(29),31,17],[x(29),22,15],[x(27),14,3]],K,.51);
  part(6,'07 - '+(s<0?'Left':'Right')+' wheel',[x(20),-26,0]);
  lathe(x(33),13.7,0,'x',[[-5.35,10.2],[-5,12.5],[-4,13.27],[-2,13.62],[2,13.62],[4,13.27],[5,12.5],[5.35,10.2]],K,48);
  for(let j=0;j<30;j++){
    const a=j*tau/30;
    for(const k of [-1,1])strut([x(33)+k*.6,13.7+13.62*Math.cos(a),13.62*Math.sin(a)],[x(33)+k*3.7,13.7+13.31*Math.cos(a+.12),13.31*Math.sin(a+.12)],.34,.47,0x080b0e)
  }
  disk(x(38.34),13.7,0,10.65,1.13,W,'x',44,.32);
  disk(x(38.97),13.7,0,9.05,.29,0xc2c7c9,'x',40);
  disk(x(39.2),13.7,0,8.38,.43,P,'x',40);
  disk(x(39.55),13.7,0,1.9,.6,A,'x');
  for(let j=0;j<8;j++){
    const a=j*tau/8;
    disk(x(39.49),13.7+5.6*Math.sin(a),5.6*Math.cos(a),1.24,.35,K,'x',12);
    if(j%2===0)bolt(x(39.03),13.7+9.65*Math.sin(a),9.65*Math.cos(a),'x',s)
  }
 }
 return groups
}

// Software rasterizer with parallel and off-axis perspective projections. Depth and component picking share one buffer.
// The same meshes work on mobile devices with WebGL disabled.
function robotViewport(canvas,groups){
 const ctx=canvas.getContext('2d');
 let width=0,height=0,image,rgba,zBuffer,partAt;
 const draw=(yaw,pitch,explode,selected,zoom,moving,eye)=>{
   const px=eye?parseFloat(canvas.style.width):canvas.clientWidth,py=eye?parseFloat(canvas.style.height):canvas.clientHeight;
   if(!px||!py)return;
   const dpr=Math.min(moving?1:2.3,(moving?eye?448:560:1440)/Math.max(px,py));
   const w=Math.round(px*dpr),h=Math.round(py*dpr);
   if(w!==width||h!==height){
     width=canvas.width=w;height=canvas.height=h;
     image=ctx.createImageData(w,h);rgba=new Uint32Array(image.data.buffer);
     zBuffer=new Float32Array(w*h);partAt=new Int8Array(w*h);
   }
   rgba.fill(0);zBuffer.fill(-1e6);partAt.fill(-1);
   const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
   const scale=eye?eye.scale*w/px:zoom*Math.min(.94*w/(144+70*explode),.94*h/(122+68*explode));
   for(const g of groups){
     const key=g.id,hilite=selected===key,muted=selected>=0&&!hilite;
     const X=g.shift[0]*explode,Y=g.shift[1]*explode-53-explode*6,Z=g.shift[2]*explode;
     const v=g.projected||(g.projected=g.verts.map(()=>[0,0,0]));
     for(let j=0;j<v.length;j++){
       const a=g.verts[j],b=v[j],x=a[0]+X,y=a[1]+Y,z=a[2]+Z;
       const zz=cy*z-sy*x;
       const vx=cy*x+sy*z,vy=cp*y-sp*zz,vz=cp*zz+sp*y;
       // Off-axis projection onto a world plane. The shared hallway camera sets
       // the eye in model coordinates, including its displacement from the axis.
       if(eye){
        const z=Math.max(.01,eye.d-vz),k=scale/z;
        b[0]=w*.5+k*(eye.d*vx-eye.x*vz);b[1]=h*.5-k*(eye.d*vy-eye.y*vz);b[2]=1/z;
       }else{b[0]=w*.5+scale*vx;b[1]=h*.5-scale*vy;b[2]=vz}
     }
     for(let j=0;j<g.faces.length;j++){
       const f=g.faces[j],a=v[f[0]],b=v[f[1]],c=v[f[2]];
       const ax=a[0],ay=a[1],bx=b[0],by=b[1],cx=c[0],yy=c[1];
       const minX=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),maxX=Math.min(w-1,Math.floor(Math.max(ax,bx,cx))),
       minY=Math.max(0,Math.ceil(Math.min(ay,by,yy))),maxY=Math.min(h-1,Math.floor(Math.max(ay,by,yy)));
       if(maxX<minX||maxY<minY)continue;
       const d=(bx-ax)*(yy-ay)-(by-ay)*(cx-ax);
       if(Math.abs(d)<.001)continue;
       const ux=(yy-ay)/d,uy=(ax-cx)/d,vx=(ay-by)/d,vy=(bx-ax)/d;
       const dz1=b[2]-a[2],dz2=c[2]-a[2],nx=f[4],ny=f[5],nz=f[6],col=f[3];
       const zz=cy*nz-sy*nx,sign=d<0?1:-1;
       const Xn=sign*(cy*nx+sy*nz),Yn=sign*(cp*ny-sp*zz),Zn=sign*(cp*zz+sp*ny);
       const metal=col===0xb0bdc8||col===0x98a9b4||col===0x677685;
       const spec=Math.pow(Math.max(0,-Xn*.37+Yn*.52+Zn*.77),metal?9:23);
       const diffuse=.68+.34*Math.max(0,-Xn*.41+Yn*.68+Zn*.64)+.10*Yn+.105*Zn;
       const shine=(metal?80:col===0x062339?137:26)*spec+(metal?15:7)*Math.pow(1-Zn,3);
       let r=(col>>16)*diffuse+shine,gc=((col>>8)&255)*diffuse+shine,bl=(col&255)*diffuse+shine*1.08;
       if(hilite){r=r*.53+92;gc=gc*.47+51;bl=bl*.62+109}
       if(muted){r=r*.64+22;gc=gc*.64+25;bl=bl*.64+31}
       const color=0xff000000|(Math.min(255,bl)<<16)|(Math.min(255,gc)<<8)|Math.min(255,r);
       for(let y=minY;y<=maxY;y++){
         const p=y*w;let u=(minX-ax)*ux+(y-ay)*uy,vv=(minX-ax)*vx+(y-ay)*vy;
         for(let x=minX;x<=maxX;x++,u+=ux,vv+=vx){
           if(u<-.00001||vv<-.00001||u+vv>1.00001)continue;
           const z=a[2]+u*dz1+vv*dz2,i=p+x;
           if(z>zBuffer[i]){zBuffer[i]=z;rgba[i]=color;partAt[i]=key}
         }
       }
     }
   }
   ctx.putImageData(image,0,0);
 };
 return {draw,pick(x,y){
  const rect=canvas.getBoundingClientRect();
  return partAt?.[Math.floor((y-rect.top)*height/rect.height)*width+Math.floor((x-rect.left)*width/rect.width)]??-1
 }}
}

// Export named subassemblies with assembled and separated poses. Scene units
// are normalized for display. The dimensions are not manufacturing dimensions.
function robotGLB(groups){
 const bins=[],encoder=new TextEncoder();
 let length=0;
 const f={asset:{version:'2.0',generator:'LauZeon · photo-based approximate model',extras:{scale:'Normalized height. No measured dimensions.',note:'Interior and rear details are schematic.'}},scene:0,scenes:[{nodes:[]}],buffers:[],bufferViews:[],accessors:[],materials:[{name:'Studio',doubleSided:true,pbrMetallicRoughness:{roughnessFactor:.48,metallicFactor:.14}}],nodes:[],meshes:[],animations:[{name:'Exploded view',channels:[],samplers:[]}]};
 function attr(values,n,type,min,max){
   const data=new Float32Array(values),k=bins.length;
   bins.push(new Uint8Array(data.buffer));f.bufferViews.push({buffer:0,byteOffset:length,byteLength:data.byteLength});length+=data.byteLength;
   f.accessors.push({bufferView:k,count:values.length/n,type,componentType:5126,min,max});return k
 }
 const tm=attr([0,1.4,2.1,3.5],1,'SCALAR',[0],[3.5]),anim=f.animations[0];
 for(const g of groups){
   const vertex=[],norm=[],color=[],lo=[Infinity,Infinity,Infinity],hi=lo.map(()=>-Infinity);
   for(const [a,b,c,col,x,y,z] of g.faces){
     for(const k of [a,b,c]){
       const v=g.verts[k];
       for(let j=0;j<3;j++){
         let t=Math.fround(v[j]/106);
         lo[j]=Math.min(lo[j],t);hi[j]=Math.max(hi[j],t);vertex.push(t);
       }
       norm.push(x,y,z);
       for(const q of [16,8,0])color.push(Math.pow(((col>>q)&255)/255,2.2))
     }
   }
   let node=f.nodes.length;
   f.meshes.push({name:g.name,primitives:[{material:0,attributes:{POSITION:attr(vertex,3,'VEC3',lo,hi),NORMAL:attr(norm,3,'VEC3'),COLOR_0:attr(color,3,'VEC3')}}]});
   f.nodes.push({name:g.name,mesh:node});f.scenes[0].nodes.push(node);
   const d=g.shift.map(q=>q/106);
   anim.samplers.push({input:tm,output:attr([0,0,0,...d,...d,0,0,0],3,'VEC3'),interpolation:'LINEAR'});
   anim.channels.push({sampler:node,target:{node,path:'translation'}})
 }
 f.buffers.push({byteLength:length});
 const data=encoder.encode(JSON.stringify(f)),size=Math.ceil(data.length/4)*4;
 const head=new Uint32Array([0x46546c67,2,28+size+length,size,0x4e4f534a]);
 return new Blob([head,data,new Uint8Array(size-data.length).fill(32),new Uint32Array([length,0x004e4942]),...bins],{type:'model/gltf-binary'})
}
