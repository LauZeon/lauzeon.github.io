'use strict';window.createPassage=function({navigate,t,indexOf,scene,legacy,reduced,panels,select}){
/* Display labels are original exhibit copy. The longer technical notes stay in the article. */
function exhibits(id,t,root){
 const q=s=>root.querySelector(s), read=s=>q(s)?.textContent.trim()||'';
 const label=read('.placard h1'),alt=read('.secondary');
 const stop=(name,title,body,art,target='',cta='',meta='')=>({name,title,body,art,target,cta,meta});
 const intro=(art,target='')=>stop(t('序厅','Entry'),label,read('.intro p'),art,target,t('作品档案','Project file'),read('.recognition'));
 const proof=(title,body,art,target='')=>stop(t('现场','Field'),title,body,art,target,t('查看记录','Field notes'));
 const last=()=>stop(t('研究','Research'),t('下一步验证','Next experiment'),read('.hypo p'),'@references','research',t('查看相关研究','Research notes'));
 switch(id){
 case 'robot':return [
  stop(t('整机','Prototype'),label,t('我在探索双轮足机器人如何辅助独居老人。两只轮子保持平衡，两侧夹爪各自伸向目标。','I’m exploring how a two-wheeled robot could help older adults living alone. Two grippers reach for objects as the wheels balance the body.'),'@robot','robot',t('操作三维模型','Explore the model'),t('毕业设计  ·  具身智能','Graduation project  ·  Embodied AI')),
  stop(t('拆解','Assembly'),t('机身之内','Inside the shell'),t('从顶部雷达到轮腿连杆，样机分成七组结构。外形依据五张实拍重建，计算板和电源的位置为推测示意。','Seven groups connect the lidar to the wheels. The model follows five photographs. The placement of the board and power supply is inferred.'),'@exploded','apart',t('逐件拆解','Inspect the parts')),
  stop(t('硬件','Hardware'),t('计算与驱动','Compute & drive'),t('Jetson Orin Nano Super 8 GB 负责机载推理，稀疏 INT8 峰值达 67 TOPS。轮端采用 24 V 大疆 RoboMaster M3508 P19 无刷减速电机。','The Jetson Orin Nano Super 8 GB delivers up to 67 sparse INT8 TOPS. The wheels use 24 V DJI RoboMaster M3508 P19 geared brushless motors.'),'@hardware','hardware',t('查看两组硬件','Compare hardware')),
  proof(t('双臂之间','Two grippers'),t('从斜前方看，白色夹爪的两片夹指清晰可见。另一侧夹爪的上方多了一只摄像头。','Look at the two fingers of the white gripper. An extra camera sits above the gripper on the opposite side.'),'robot/view-4.webp','gallery'),
  stop(t('平衡','Balance'),t('伸手之后','Reaching out'),t('夹爪向前伸，重心也随之前移。相同质量的物体，拿得越远，绕轮轴的附加力矩就越大。试着改变负载和力臂。','Reaching forward shifts the center of mass. The farther a load sits from the axle, the greater its torque. Try adjusting the mass and reach.'),'@force','analysis',t('进入力矩实验','Torque experiment')),
  last()];
 case 'paper':return [
  stop(t('论文','Paper'),'Affective-CoT',t('一张笑脸和一段低落的语气放在一起，人究竟在表达什么？这项研究把情感推理拆成可逐步核对的线索。','What happens when a smile conflicts with a subdued voice? We break emotion reasoning into steps that can be checked against individual cues.'),'emotion.webp','',t('阅读论文档案','Paper & links'),'ACM Multimedia 2025  /  CCF A'),
  stop(t('推理','Reasoning'),t('“我没事。”','“I’m fine.”'),read('.paper-cards article p'),'research-poster.webp','example',t('试着加入语气','Try the example')),
  proof(t('实验与赛场','The challenge'),read('.paper-cards article p+p'),'mer-certificate.webp','certificate'),last()];
 case 'embodied':return [
  intro('voices.svg'),stop(t('回应','Response'),t('停顿的两秒','A short pause'),t('假设对方说“我没事”之前停顿了两秒，声音也变轻了。机器人可以先问一句，给对方选择陪伴或独处的机会。','Imagine a two-second pause and a quieter voice before “I’m fine.” The robot could ask a question and leave the choice of company to the person.'),'@speech','scenario',t('切换三种情境','Try three scenarios')),
  stop(t('距离','Distance'),t('给人留出空间','Making space'),t('如果对方举手示意暂停并转过身，机器人应当停止靠近。这个情境用来讨论动作线索如何改变回应。','If someone raises a hand and turns away, the robot should stop approaching. This hypothetical scene shows how a gesture changes a response.'),'@pause','scenario',t('查看交互示例','View interaction')),last()];
 case 'avatar':return [
  intro('work/avatar5.webp'),stop(t('头部','Head'),t('从正面到侧面','Three angles'),t('把头发束起，眼角、鼻梁与下颌线的关系变得更清楚。沿着人物轮廓，看三个视角能否对得上。','Tying the hair back reveals the lines connecting eyes, nose and jaw. Trace the silhouette across all three views.'),'work/avatar4.webp','album',t('查看角色图集','Open character studies')),
  stop(t('比例','Proportion'),t('全身三视图','Body proportions'),read('.intro p+p'),'work/avatar2.webp','album',t('对照五组设定','Compare all five')),last()];
 case 'agri':return [
  intro('mer-team.webp'),stop(t('识别','Vision'),t('弱光下的判断','In low light'),read('.intro p+p'),'@field','',t('查看项目细节','Project details')),
  stop(t('溯源','Traceability'),t('追溯一个批次','Trace a batch'),t('从采集图像到写入批次记录，需要区分两个问题。图像判断是否可靠？记录出错时，能否找到最初的采集设备和时间？','Two questions follow an image into a batch record. Was the prediction reliable? Can we trace an error back to its capture device and time?'),'@chain','research',t('查看研究思路','Research notes')),last()];
 case 'tracking':return [
  intro('work/063.webp'),stop(t('结构','Chassis'),t('给转动留出余量','Room to turn'),t('从轴测图看云台的安装位置，再对照侧视图检查高度。布线既要绕开运动部件，也要给转向留出余量。','The isometric view locates the gimbal. The side view reveals its height and the clearance needed for the cables.'),'work/063.webp','album',t('放大结构图','Enlarge drawing')),
  proof(t('移动中的视野','Tracking in motion'),read('.intro p+p'),'work/064.webp','album'),last()];
 case 'rescue':return [
  intro('robot-lab-photo.webp'),stop(t('夹持','Grasp'),t('球体与柱体','Two shapes'),t('球体容易滚出夹爪，柱体需要稳定落在指定位置。调试机械臂时，我分别观察夹爪接近、闭合和释放的过程。','A sphere can roll away. A cylinder must be placed precisely. I examined the approach, grip and release separately.'),'@grip','album',t('放大机械臂','Inspect the arm')),
  stop(t('测试','Test'),t('从启动到放置','Start to placement'),read('.intro p+p'),'@results','',t('查看测试说明','Test notes')),last()];
 }
}

// Right, down, forward are the positive axes. Each element is a surface in
// world space. Its two basis vectors provide the first two columns of the
// model transform. Perspective division happens in the browser compositor.
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),mix=(a,b,u)=>a+(b-a)*u,
 ease=(n,a=0,b=1)=>{let u=clamp((n-a)/(b-a));return u*u*(3-2*u)},
 num=i=>String(i+1).padStart(2,'0');
function el(type,cls,parent,txt){
 const node=document.createElement(type);
 if(cls)node.className=cls;
 if(txt!=null)node.textContent=txt;
 if(parent)parent.append(node);
 return node
}
function button(parent,cls,label,fn,text){
 const n=el('button',cls,parent,text);n.type='button';n.setAttribute('aria-label',label);n.onclick=fn;return n
}
function arrow(n,rev=false){
 n.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"'+(rev?' style="transform:rotate(180deg)"':'')+'><path d="M2 12h19m-7-7 7 7-7 7"/></svg>');
}
const meshCache={};
function galleryWorld(container,id,stops,open,focus){
 const w=innerWidth,h=innerHeight,ratio=w/h;
 const portrait=ratio<1.13,W=portrait?800:1440,H=W/ratio;
 const F=Math.max(.89*W,.70*H),bay=1.58*F;
 const outer=(portrait?.526:.50)*W;
 const tip=(portrait?.326:.238)*W,camX=(portrait?.184:.142)*W;
 const ceiling=-(portrait?.368:.36)*H,floor=(portrait?.345:.34)*H;
 const height=floor-ceiling;
 const angle=Math.atan(camX/F);
 const world=el('div','atrium'+(portrait?' tall-floor':''),container);
 world.style.cssText='--vw:'+W/100+'px;--vh:'+H/100+'px;transform:scale('+w/W+')';
 const surfaces=[],rooms=[],statuary=[];
 const front=[[1,0,0],[0,1,0]],side=[[0,0,1],[0,1,0]],flat=[[1,0,0],[0,0,1]];
 // The route is monotone in depth. Drawing far bays first gives closed
 // partitions true occlusion and leaves the aisle transparent.
 let room;
 function plane(cls,x,y,z,width,ht,axis=front,tag='div'){
  const node=el(tag,'slab '+cls,world);
  node.style.width=width+'px';node.style.height=ht+'px';
  node.dataset.bay=room;const end=z+axis[0][2]*width+axis[1][2]*ht;
  surfaces.push({node,x,y,z,end,axis,room,width,ht});
  return node
 }
 function architecture(i,d,z){
  const start=z-(i?bay:3.2*F),len=z-start,wide=2*outer;
  const ceilingTile=plane('soffit',-outer,ceiling,start,wide,len,flat);
  const lights=el('div','skylight',ceilingTile);
  lights.style.left=(d>0?'39%':'9%');lights.style.top=i?'47%':'74%';
  lights.style.height=(F*.68)+'px';
  const ground=plane('stones',-outer,floor,start,wide,len,flat);
  ground.style.setProperty('--slab',bay/5+'px');
  const spill=el('div','sun-path',ground);spill.style.right=d>0?'0':'48%';
  const seam=el('div','at-wall',ground);seam.style[d>0?'left':'right']=0;
  for(const dir of [-1,1]){
   let flank=plane('flank'+(d===dir?' lit-flank':''),outer*dir,ceiling,start,len,height,side);
   const wash=el('div','side-wash',flank);wash.style.width=F*.9+'px';
   if(dir===d){
    const sign=plane('marker',outer*dir-dir*.45,-height*.105,z-F*.36,F*.22,height*.185,side);
    if(dir>0)sign.classList.add('flipped');
    const inside=el('div','waymark',sign);
    el('b','',inside,i===stops.length-1?'↩':num(i+1));
    el('small','',inside,i===stops.length-1?'EXIT':dir>0?'←':'→');
   }
  }
  const thick=.042*W;
  const edge=plane('reveal',tip*d,ceiling,z,thick,height,side);
  if(i%2)edge.classList.add('limestone');
  const startX=d===1?-outer:-tip, span=outer+tip;
  const wall=plane('partition'+(i%2?' limestone':''),startX,ceiling,z,span,height);
  wall.style.setProperty('--wall',i%2?'var(--ivory)':'var(--tint-wall)');
  const spot=el('div','downlight',wall);
  const centered=portrait?0:(d===1?.04:-.04)*W;
  spot.style.left=(centered-startX)+'px';
  const line=el('div','plate-order',wall);
  line.style[d===1?'right':'left']='2.6%';line.textContent=num(i);
  return {startX,span,wall}
 }
 function plinth(x,y,z,width,dep){
  const shadow=plane('p-shade',x-width*.89,floor-.1,z-dep*.99,width*1.78,dep*1.98,flat);
  plane('p-side',x-width/2,y,z-dep/2,dep,floor-y,side).dataset.face='left';
  plane('p-side',x+width/2,y,z-dep/2,dep,floor-y,side).dataset.face='right';
  plane('p-top',x-width/2,y,z-dep/2,width,dep,flat);
  const base=plane('p-front',x-width/2,y,z-dep/2,width,floor-y);
  el('span','engrave',base,'L A U Z E O N');
  return base
 }
 function sculpture(x,y,z,s,kind,rot,tilt,apart){
  const m=meshCache[kind]??=makeRobot(kind);
  const width=Math.ceil(s*(apart?355:kind==='robot'?212:195));
  const ht=Math.ceil(s*(apart?264:kind==='robot'?165:164));
  const cv=plane('statue',x-width/2,y-ht/2,z,width,ht,front,'canvas');
  cv.onclick=()=>open(Number(cv.dataset.bay));
  cv.setAttribute('aria-hidden','true');
  const draw=robotViewport(cv,m).draw;
  statuary.push({cv,draw,s,x,y,z,rot,tilt,apart,room})
 }
 function model(i,x,z,kind){
  const hardware=kind==='@hardware',apart=kind==='@exploded',side=i%2?-1:1;
  const width=portrait?.49*W:.263*W,dep=.095*W;
  const y=portrait?floor-.088*H:floor-.179*H;
  const cz=z-W*(portrait?.067:.073);
  plinth(x,y,cz,width,dep);
  if(hardware){
   const scale=Math.min(width/250,height/414);
   sculpture(x-width*.222,y-scale*30,cz,scale,'kit',.49,.51,0);
   sculpture(x+width*.244,y-scale*25,cz,scale,'motor',-.57,.1,0);
  }else{
   const scale=Math.min(width/(apart?188:131),height*(portrait?.40:.50)/(apart?174:106));
   sculpture(x,y-scale*(apart?83:53),cz,scale,'robot',apart?.66:.63,.04,apart?1:0);
  }
 }
 function formatPlate(parent,kind){
  if(kind==='@references'){
   const refs=root.querySelectorAll('.citation');
   const list=el('div','fo-biblio',parent);
   el('small','',list,t('相关研究','RELATED WORK'));
   for(const ref of refs){
    const line=el('div','',list);
    el('span','',line,ref.querySelector('span').textContent);
    const title=ref.querySelector('strong').textContent;
    el('b','',line,title);
   }
   return
  }
  const items={
    '@force':['τ = mgd','0.39 N·m','200 g   ×   9.8 m/s²   ×   0.20 m'],
    '@speech':['02″',t('停顿','Pause'),t('「想让我陪你一会儿吗？」','“Should I stay a while?”')],
    '@pause':['Ⅱ',t('停止靠近','Stop'),t('手势   /   转身   /   等待','Gesture   /   Turn   /   Wait')],
    '@chain':['01 → 02 → 03',t('批次溯源','Traceability'),t('采集     /     识别     /     存证','Capture    /    Detect    /    Record')],
    '@field':['YOLOv8n','MaixCAM',t('图像预处理   /   端侧推理','Preprocessing    /    Edge inference')],
    '@grip':['●     ▮',t('两种目标','Two objects'),t('接近      /      闭合      /      释放','Approach    /    Grip    /    Release')],
    '@results':['90%','≈ 30 s',t('抓取成功率    /    平均用时','Grasp success    /    Mean time')]
  }[kind];
  const g=el('div','fo-chart',parent);
  el('b','',g,items[0]);el('strong','',g,items[1]);el('small','',g,items[2])
 }
 function hanging(i,cx,cy,z,kind,width,ht){
  const frameZ=z-.011*W,margin=.008*W;
  const hook=plane('box-shadow',cx-width/2,cy-ht/2,z-.02,width,ht);
  const sheet=plane('wall-art',cx-width/2,cy-ht/2,frameZ,width,ht,front,'button');
  sheet.type='button';sheet.style.setProperty('--mat',margin+'px');
  sheet.tabIndex=-1;sheet.setAttribute('aria-label',stops[i].cta);sheet.onclick=()=>open(i);
  if(kind.startsWith('@'))formatPlate(sheet,kind);
  else{
   const picture=el('img','',sheet);picture.alt='';
   picture.draggable=false;picture.src='assets/'+kind;
   if(/avatar[45]/.test(kind))picture.style.objectFit='contain';
   if(kind==='mer-team.webp'||kind==='robot-lab-photo.webp'||kind.startsWith('robot/'))picture.style.objectFit='cover'
  }
  for(let dir of [-1,1]){
   plane('rim',cx+dir*width/2,cy-ht/2,frameZ,z-frameZ,ht,side).dataset.face=dir===1?'right':'left'
  }
 }
 const root=document.getElementById(id);
 // An alternating set of free-standing walls with a clear way round the end.
 const endZ=F+bay*(stops.length-1);
 room=stops.length;
 const endPanel=plane('backdrop',-outer,ceiling,endZ+.88*F,outer*2,height);
 el('div','end-exit',endPanel,'↩  '+t('出口','EXIT'));
 plane('soffit',-outer,ceiling,endZ,outer*2,.88*F,flat);
 plane('stones',-outer,floor,endZ,outer*2,.88*F,flat).style.setProperty('--slab',bay/5+'px');
 for(const d of [-1,1])plane('flank',d*outer,ceiling,endZ,.88*F,height,side);
 for(let i=stops.length-1;i>=0;i--){
  room=i;
  const spec=stops[i],d=i%2?-1:1,z=F+i*bay;
  const {wall,startX,span}=architecture(i,d,z);
  const content=el('div','lettering',wall);
  if(portrait){content.style.left='7.7%';content.style.width='85%'}
  else{
   content.style.left=i%2?'52.6%':'7.8%';content.style.width=i%2?'41%':'39.7%';
  }
  el('div','small-line',content,(i?num(i)+'   /   '+spec.name:spec.meta)||spec.name);
  el('h2','',content,spec.title);
  el('p','',content,spec.body);
  const act=button(content,'art-link',spec.cta,()=>open(i),spec.cta);arrow(act);
  rooms[i]={wall,act,content};
  const artX=(portrait?-.076:.047)*W*d;
  if(['@hardware','@robot','@exploded'].includes(spec.art))model(i,artX,z,spec.art);
  else{
   const photoH=(portrait?.39:.672)*height;
   let width=(portrait?.592:.302)*W,ht=photoH;
   if(['emotion.webp','work/063.webp'].includes(spec.art))width=ht=Math.min(width,ht);
   if(/avatar[123]/.test(spec.art))width=Math.min(width,ht*.71);
   if(/avatar[45]/.test(spec.art))ht=Math.min(ht,width*.446);
   if(spec.art==='mer-team.webp')ht=Math.min(ht,width*.677);
   if(spec.art==='@references')ht=height*(portrait?.42:.66);
   hanging(i,artX,portrait?ceiling+.71*height:-.007*H,z,spec.art,width,ht)
  }
 }
 function pos(p){
  if(p<=0)return {x:camX,y:0,z:p*F,theta:-angle};
  let j=Math.floor(p),u=p-j,d=j%2?-1:1;
  const aisle=tip+(outer-tip)*.49;
  const x=mix(camX,aisle,ease(u,0,.52))-(aisle+camX)*ease(u,.555,1);
  const theta=-angle+angle*2.01*ease(u,0,.305)-angle*2.33*ease(u,.305,.705)+angle*2.32*ease(u,.705,1);
  return {x:x*d,y:-.012*H*Math.sin(Math.PI*u)**2,z:p*bay,theta:d*theta}
 }
 function project(cam,moving){
  const c=Math.cos(cam.theta),s=Math.sin(cam.theta);
  for(const b of surfaces){
   const {node,x,y,z,end,axis,width}=b;
   const xx=x-cam.x,zz=z-cam.z,yy=y-cam.y;
   const depth=xx*s+zz*c;
   const visible=end>cam.z+.005*F && z<cam.z+4.85*F &&
    !(node.dataset.face==='left'&&xx<0||node.dataset.face==='right'&&xx>0);
   if(visible===b.off){node.style.visibility=visible?'':'hidden';b.off=!visible}
   if(b.off==null){b.off=!visible;if(!visible)node.style.visibility='hidden'}
   if(!visible)continue;
   const a=axis[0],v=axis[1];
   node.style.transform='matrix3d('+[a[0]*c-a[2]*s,a[1],0,(a[0]*s+a[2]*c)/F,v[0]*c-v[2]*s,v[1],0,(v[0]*s+v[2]*c)/F,0,0,1,0,xx*c-zz*s,yy,0,depth/F].join(',')+')';
  }
  for(const obj of statuary){
   const {cv,x,y,z,s:scale,draw,rot,tilt,apart}=obj;
   const dx=cam.x-x,dy=y-cam.y,d=z-cam.z;
   const off=d<F*.17||d>F*3.25||Math.abs(dx/d+Math.tan(cam.theta))>W/F*.96;
   if(off){cv.style.display='none';continue}
   if(cv.style.display)cv.style.display='';
   // Objects behind the current wall can stay at preview resolution.
   if(moving&&obj.ready){
    const view=(dx/d)*scale;
    // Only rasterise again once the viewing angle actually changes.
    if(d>1.65*F||Math.abs(view-obj.view)<.004*scale&&Math.abs(d-obj.d)<F*.014)continue;
   }
   obj.view=(dx/d)*scale;obj.d=d;
   draw(rot,tilt,apart,-1,1,moving||d>1.65*F,{x:dx/scale,y:dy/scale,d:d/scale,scale});obj.ready=true
  }
 }
 return {world,rooms,project,pos,F,W,H,w,h,camX,angle}
}

// A single scalar measures distance along the same rail in both directions.
// Negative distances are in the lobby, zero is the first viewing position.
let visit=null,raf=0,last=0,runner=null,settle=0,drag=null,blockTap=false;
const backToWalk=button(document.body,'read-again','',resume);
backToWalk.hidden=true;
const outline='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19V6l7-3v18zm7-16 11 3v13l-11 2m5-16.5v15.9"/></svg>';
const book='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14"/></svg>';
const wheel='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="1.8" width="14" height="20.4" rx="7"/><path d="M12 6v5"/></svg>';
function door(index){
 const hall=document.querySelector('#hall');
 if(hall.hidden||!hall.offsetWidth)return null;
 const wrap=el('div','threshold');
 wrap.setAttribute('aria-hidden','true');wrap.inert=true;
 const sky=getComputedStyle(hall);
 wrap.style.background=sky.backgroundImage;
 wrap.style.setProperty('--lit',sky.getPropertyValue('--lit'));
 const w=innerWidth,h=innerHeight;
 const faces=panels.map(({a},i)=>{
  const r=a.getBoundingClientRect(),css=getComputedStyle(a);
  const pts=css.clipPath.slice(8,-1).split(',').map(c=>c.trim().split(/\s+/)[1]).map(y=>parseFloat(y)*(y.endsWith('%')?r.height/100:1));
  const hi=Math.min(pts[2],pts[3]),lo=Math.max(pts[0],pts[1]);
  const clone=a.cloneNode(true);
  clone.removeAttribute('href');clone.removeAttribute('id');
  clone.style.cssText='top:0;left:0;bottom:auto;width:'+r.width+'px;height:'+r.height+'px;clip-path:'+css.clipPath+';background:'+css.backgroundColor+';color:'+css.color+';filter:'+css.filter+';z-index:'+css.zIndex;
  for(const [j,n] of [...a.querySelectorAll('.wall-label,.wall-label *')].entries()){
   const other=clone.querySelectorAll('.wall-label,.wall-label *')[j],style=getComputedStyle(n);
   for(const key of ['display','fontSize','transform','transformOrigin','opacity','letterSpacing','left','top','marginLeft','color'])other.style[key]=style[key];
  }
  wrap.append(clone);
  return {clone,x:r.x,y:r.y,width:r.width,mid:clamp((lo+hi)/2,.25*h,.72*h),height:hi-lo,depth:.72+1.55/(.50+(hi-lo)/h)}
 });
 const active=faces[index];
 const cut=active.depth;
 const cx=active.x+active.width*.5,cy=active.mid;
 // The jambs are visible between two projected rectangles. Their depth
 // increases in screen space as the eye passes the door.
 const jambs=el('div','door-return');
 jambs.setAttribute('aria-hidden','true');
 const hud=el('div','',wrap);hud.style.cssText='position:absolute;inset:0;z-index:10';
 const bar=document.querySelector('header.topbar').cloneNode(true);
 bar.style.color=sky.getPropertyValue('--sky-ink');bar.querySelector('.actions').style.color=getComputedStyle(document.querySelector('.actions')).color;
 const rail=hall.querySelector('.list-mode').cloneNode(true);
 rail.style.cssText='position:absolute;bottom:0;left:0;background:'+sky.getPropertyValue('--sky')+';color:'+sky.getPropertyValue('--sky-ink')+';border-radius:50%;justify-content:center;flex-direction:column;transform:translateX(-23%);width:'+hall.querySelector('.list-mode').offsetWidth+'px;aspect-ratio:1;gap:6px;padding-left:14px;font-size:14px';
 hud.append(bar,rail,hall.querySelector('.legend').cloneNode(true));
 hud.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
 return {wrap,jambs,w,h,render(g,p){
  const travel=p*(cut+.55),align=ease(p,0,.66);
  const ox=(cx-w/2)*cut,oy=(cy-h/2)*cut;
  const cam={x:g.camX-(1-align)*ox*g.W/w,y:-(1-align)*oy*g.H/h,z:(travel-cut-.55)*g.F,theta:-g.angle*ease(p,.83,1)};
  // Projection reuses the measured perspective of the lobby. Rays from
  // the original camera define the location and depth of each facade.
  if(travel>=cut-.0001){wrap.hidden=jambs.hidden=true;return cam}
  wrap.hidden=false;hud.style.opacity=1-ease(p,0,.18);
  for(const b of faces){
   const depth=b.depth-travel;
   if(depth<.001){b.clone.hidden=true;continue}
   const x=w/2+((b.x-w/2)*b.depth-ox*align)/depth;
   const y=h/2+((b.y-h/2)*b.depth-oy*align)/depth;
   b.clone.hidden=false;
   b.clone.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+b.depth/depth+')';
   b.clone.style.opacity=b===active?1:1-ease(p,.39,.72);
  }
  const depth=cut-travel,open=ease(p,.255,.72);
  const centerX=w/2+ox*(1-align)/depth,centerY=h/2+oy*(1-align)/depth;
  const dx=Math.min(w,active.width*cut/depth*.405*open),dy=Math.min(h,active.height*cut/depth*.437*ease(p,.255,.60));
  const left=centerX-dx,top=centerY-dy,right=centerX+dx,bottom=centerY+dy;
  jambs.hidden=dx<1.5;
  if(!jambs.hidden){
   const lip=Math.min(dx*.13,dy*.12,Math.max(4,Math.min(w,h)*.018)*cut/depth);
   jambs.style.cssText='left:'+left+'px;top:'+top+'px;width:'+2*dx+'px;height:'+2*dy+'px;border-width:'+lip+'px';
  }
  wrap.style.clipPath=!open?'none':'polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,'+
   left+'px '+top+'px,'+right+'px '+top+'px,'+right+'px '+bottom+'px,'+left+'px '+bottom+'px,'+left+'px '+top+'px)';
  active.clone.querySelector('.wall-label').style.opacity=1-ease(p,.16,.385);
  return cam
 }}
}
function controls(v){
 const hud=v.hud=el('div','walk-hud',v.node),top=el('div','walk-top',hud);
 const back=v.root.querySelector('.back');
 const ret=button(top,'walk-key',back.textContent.trim(),()=>depart());
 arrow(ret,true);el('span','',ret,back.textContent.trim());
 const heading=el('div','walk-info',top);
 el('span','',heading,num(indexOf(v.id))+' / 07');heading.append(v.root.querySelector('h1').textContent);
 const read=button(top,'walk-key',t('阅读模式','Read'),()=>article(v.active,true));
 read.innerHTML=book;el('span','',read,t('阅读模式','Read'));
 const bottom=el('div','walk-bottom',hud);
 const guide=el('div','walk-guide',bottom);guide.innerHTML=wheel;el('span','',guide,t('滚动漫游','Scroll to explore'));
 const track=el('div','walk-stops',bottom);
 track.setAttribute('role','group');track.setAttribute('aria-label',t('展位导航','Gallery stops'));
 v.labels=v.stops.map((s,i)=>{
  const b=button(track,'',num(i)+' '+s.name,()=>aim(i),s.name);b.dataset.number=num(i);return b
 });
 const meter=el('div','walk-track',track);
 v.bar=el('i','',meter);
 const keys=el('div','walk-travel',bottom);v.count=el('small','',keys);
 v.prev=button(keys,'',t('上一站','Previous stop'),()=>step(-1));arrow(v.prev,true);
 v.next=button(keys,'',t('下一站','Next stop'),()=>step(1));arrow(v.next);
 v.note=el('div','walk-note',hud,t('上滑漫游','Swipe up to explore'));
 v.announce=el('div','out-of-view',hud);v.announce.setAttribute('aria-live','polite');
 backToWalk.innerHTML=outline;el('span','',backToWalk,t('继续漫游','Resume tour'));
 backToWalk.setAttribute('aria-label',backToWalk.textContent);
}
function build(v){
 v.node.replaceChildren();v.offsets=null;
 v.stops=exhibits(v.id,t,v.root);v.end=v.stops.length-1;v.active=-1;
 v.g=galleryWorld(v.node,v.id,v.stops,article,aim);
 el('div','footage',v.node);
 controls(v);
 if(v.entry)v.node.append(v.entry.jambs,v.entry.wrap);
 v.node.setAttribute('aria-label',v.root.querySelector('h1').textContent+t(' · 三维展厅',' · 3D gallery'));
}
function display(v,moving){
 const p=v.p,u=clamp(p,0,v.end),idx=Math.round(u);
 const g=v.g;
 let cam=g.pos(u);
 if(v.entry){
  if(p<0)cam=v.entry.render(g,p+1);else v.entry.wrap.hidden=v.entry.jambs.hidden=true;
 }else if(p<0){
  cam=g.pos(p*.24);v.node.style.opacity=1-ease(-p,.42,1)*.32
 }else v.node.style.opacity='';
 v.hud.style.opacity=String(ease(p,-.26,0));
 v.hud.inert=p<-.23&&!v.exiting;
 v.g.project(cam,moving);
 if(v.active!==idx){
  v.active=idx;
  v.labels.forEach((btn,i)=>{
   const visible=idx===i;
   if(visible)btn.setAttribute('aria-current','step');else btn.removeAttribute('aria-current');
  });
  v.g.world.querySelectorAll('.slab').forEach(n=>{n.inert=n.dataset.bay!==String(idx)});
  v.prev.setAttribute('aria-label',idx===0?t('返回','Exit'):t('上一站','Previous stop'));
  v.next.setAttribute('aria-label',idx===v.end?t('返回','Exit'):t('下一站','Next stop'));
  v.next.classList.toggle('exit-step',idx===v.end);
  v.count.textContent=num(idx)+' / '+num(v.end);
  v.note.textContent=idx===v.end?t('结束参观 · 返回','End · Return'):idx===0?t('上滑漫游','Swipe up to explore'):v.count.textContent;
 }
 if(!moving)v.announce.textContent=v.count.textContent+' '+v.stops[idx].title;
 if(!moving||!v.offsets)v.offsets=v.labels.map(n=>n.offsetLeft+n.offsetWidth*.5);
 const at=i=>v.offsets[i];
 const k=Math.floor(u);
 v.bar.style.width=mix(at(k),at(Math.min(v.end,k+1)),u-k)+'px';
}
function halt(){
 if(raf)cancelAnimationFrame(raf);
 clearTimeout(settle);settle=0;raf=0;runner=null;last=0;drag=null;if(visit)visit.speed=0
}
function cleanup(){
 halt();backToWalk.hidden=true;
 visit?.node.remove();visit=null;
 document.body.classList.remove('in-passage');
 for(const el of document.querySelectorAll('[data-walk-suspended]')){el.inert=false;delete el.dataset.walkSuspended}
}
function immersive(v,on){
 document.body.classList.toggle('in-passage',on);
 v.node.hidden=!on;
 if(on&&location.hash!=='#'+v.id&&!v.exiting&&legacy(location.hash.slice(1))===v.id){
  history.replaceState(history.state,'','#'+v.id)
 }
 if(on&&v.id==='robot')document.querySelector('#spin[aria-pressed=true]')?.click();v.reading=!on;backToWalk.hidden=on;
 for(const n of document.querySelectorAll('body>main,body>header,body>footer')){
  n.inert=on;if(on)n.dataset.walkSuspended='';else delete n.dataset.walkSuspended
 }
 if(on)v.node.focus({preventScroll:true})
}
function request(){
 if(!raf)raf=requestAnimationFrame(frame)
}
function frame(now){
 raf=0;
 const v=visit;if(!v||v.reading)return;
 const dt=Math.min(42,Math.max(1,last?now-last:16.667))*.001;last=now;
 if(runner){
  const task=runner;
  const dt0=now-task.start,t=clamp(dt0/task.time);
  if(task.aisle){
   // Match velocity where the corridor meets the threshold, even on long exits.
   const a=task.aisle,b=task.time-a,k=.32;
   if(dt0<a){
    const u=clamp(dt0/a);
    v.p=task.from*(1-ease(u))+k*.001*a*u*u*(1-u)
   }else{
    const u=clamp((dt0-a)/b);
    v.p=-ease(u)-k*.001*b*u*(1-u)*(1-u)
   }
  }else v.p=mix(task.from,task.to,ease(t));
  if(t===1){
   runner=null;last=0;
   if(task.done){task.done();return}
   display(v,false);
   if(v.goal!==v.p)request();return
  }
 }else{
  const error=v.goal-v.p;
  // Analytic critically damped spring in distance coordinates. Opposite
  // wheel deltas brake first, without skipping the turn on a slow frame.
  const k=drag?23:13,decay=Math.exp(-k*dt),speed=v.speed||0;
  const term=(speed-k*error)*dt;
  const cap=drag?2.2:1.23;
  v.speed=clamp((speed-k*term)*decay,-cap,cap);
  v.p=clamp(v.p+clamp(error+(term-error)*decay,-cap*dt,cap*dt),0,v.end);
  if(Math.abs(error)<.00055&&Math.abs(v.speed)<.012){v.speed=0;v.p=v.goal;display(v,false);last=0;return}
 }
 display(v,true);request()
}
function fly(to,time,done){
 const aisle=to===-1&&visit.p>.07?Math.max(420,Math.round(visit.p*745+280)):0;
 halt();runner={from:visit.p,to,aisle,time:time+aisle,start:performance.now(),done};request()
}
function aim(j){
 const v=visit;if(!v||v.exiting||v.reading)return;
 clearTimeout(settle);settle=0;v.goal=clamp(j,0,v.end);
 if(!runner)request()
}
function step(dir){
 const v=visit;if(!v||v.exiting)return;
 const i=Math.round(v.goal)+dir;
 if((i<0&&v.p<.005)||(i>v.end&&v.p>v.end-.005))depart();
 else aim(i)
}
function scrub(dx){
 const v=visit;if(!v||v.exiting||v.reading)return;
 clearTimeout(settle);
 if(!drag&&(v.goal-v.p)*dx<0&&v.p>=0){
  v.goal=v.p;v.activeOrigin=Math.round(v.p);v.speed*=.25
 }
 v.goal=clamp(v.goal+dx,0,v.end);request();
}
function park(){
 const v=visit;if(!v||v.exiting||v.reading)return;
 clearTimeout(settle);settle=setTimeout(()=>{
  settle=0;
  if(v!==visit||drag)return;
  const drift=v.goal-v.activeOrigin;
  const nearest=Math.round(v.goal);
  const to=nearest===v.activeOrigin&&Math.abs(drift)>.072?nearest+Math.sign(drift):nearest;
  aim(to);v.activeOrigin=clamp(to,0,v.end)
 },175)
}
function depart(){
 if(!visit)return;
 if(visit.exiting){const done=runner?.done;if(done)done();return}
 navigate(visit.root.querySelector('.back').hash)
}
function article(i,atTop=false){
 const v=visit;if(!v||v.exiting||v.p<-.22||blockTap||i!==v.active)return;
 halt();v.goal=v.p=i;
 const target=atTop?'':v.stops[i].target;
 immersive(v,false);
 const robot=v.id==='robot';
 const tab=robot&&target==='research'?'analysis':robot&&['hardware','analysis','gallery'].includes(target)?target:v.id;
 if(location.hash!=='#'+tab)navigate('#'+tab);
 window.scrollTo({top:0,behavior:'instant'});
 v.root.focus({preventScroll:true});
 requestAnimationFrame(()=>{
  if(visit!==v||!v.reading)return;
  const aim=target==='research'?'.further':target==='scenario'?'.scenario':target==='example'?'#example':target==='album'?'.album':null;
  if(target==='apart'){v.root.querySelector('#apart').click()}
  if(target==='robot')v.root.querySelector('#whole').click();
  if(target==='certificate')v.root.querySelector('[data-image="mer-certificate"]').click();
  if(target==='album'){
   const shot=v.stops[i].art.split('.webp')[0];
   v.root.querySelector('button[data-shot="'+shot+'"]')?.click();
  }
  if(aim)v.root.querySelector(aim)?.scrollIntoView({behavior:'instant',block:'center'});
  if(target==='album'&&(v.id==='rescue'||v.id==='tracking'&&i===1))v.root.querySelector('.focus-image')?.click();
  if(target==='analysis')v.root.querySelector('.experiment')?.scrollIntoView({behavior:'instant',block:'center'});
 })
}
function resume(){
 const v=visit;if(!v||!v.reading)return;
 immersive(v,true);
 if(v.g.w!==innerWidth||v.g.h!==innerHeight)build(v);
 display(v,false)
}
function bind(v){
 const node=v.node;
 node.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)return;
  e.preventDefault();if(v.exiting)return;
  const delta=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX;
  if(!delta)return;
  if(!settle)v.activeOrigin=Math.round(v.goal);
  const px=delta*(e.deltaMode===1?26:e.deltaMode===2?innerHeight:1);
  scrub(clamp(px/Math.min(860,Math.max(565,innerHeight*.82)),-1,1));park()
 },{passive:false});
 node.addEventListener('pointerdown',e=>{
  blockTap=false;
  if(v.exiting||v.p<-.22||e.button!==0||!e.isPrimary||e.target.closest('.walk-hud'))return;
  clearTimeout(settle);settle=0;
  drag={x:e.clientX,y:e.clientY,p:v.goal,id:e.pointerId};
  v.activeOrigin=Math.round(v.goal)
 });
 node.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
  if(!blockTap&&Math.hypot(dx,dy)<8)return;
  blockTap=true;
  if(!node.hasPointerCapture(drag.id))node.setPointerCapture(drag.id);
  const amount=Math.abs(dy)>Math.abs(dx)?dy/Math.max(280,innerHeight*.68):dx/Math.max(266,innerWidth*.68);
  scrub(drag.p+amount-v.goal)
 });
 const release=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  drag=null;if(blockTap)park();
  setTimeout(()=>blockTap=false,125)
 };
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])node.addEventListener(ev,release);
 node.addEventListener('click',e=>{if(blockTap){e.preventDefault();e.stopPropagation()}},true);
}
addEventListener('keydown',e=>{
 if(!visit||visit.reading||e.metaKey||e.ctrlKey||e.altKey)return;
 const key=e.key;
 if(key==='Escape')depart();
 else if(key==='Home')aim(0);
 else if(key==='End')aim(visit.end);
 else if(['ArrowDown','ArrowRight','PageDown'].includes(key)||key===' '&&e.target.tagName!=='BUTTON')step(e.shiftKey?-1:1);
 else if(['ArrowLeft','ArrowUp','PageUp'].includes(key))step(-1);
 else return;
 e.preventDefault();e.stopImmediatePropagation()
},true);
let resizeFrame;
addEventListener('resize',()=>{
 if(!visit||visit.reading)return;
 cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{
  const v=visit;if(!v||v.reading||v.exiting)return;
  if(v.g.w===innerWidth&&v.g.h===innerHeight)return;
  v.entry=null;v.p=Math.max(0,v.p);halt();build(v);display(v,false);request()
 })
});
function change({id,key,previous,initial,show}){
 if(visit){
  const v=visit;
  if(id===v.id){
   if(!v.reading&&id===previous&&key!==v.id)immersive(v,false);
   show();return true
  }
  if(v.exiting){cleanup();show();return true}
  if((id==='hall'||['home','work','journey'].includes(id)&&id===v.root.querySelector('.back').hash.slice(1))&&!reduced.matches&&!document.hidden){
   if(v.reading)resume();
   v.exiting=true;
   // Only construct a portal on exit when entering via a deep link or after resize.
   if(id==='hall'&&(!v.entry||v.entry.w!==innerWidth||v.entry.h!==innerHeight)){
    show();v.entry=door(indexOf(v.id));if(v.entry)v.node.append(v.entry.jambs,v.entry.wrap)
   }
   const end=()=>{
    cleanup();
    if(scene()!==id)show();
    if(id!=='hall')return;
    select(indexOf(previous),'return');
    document.querySelector('#hall').focus({preventScroll:true})
   };
   fly(-1,Math.max(175,(1+Math.min(0,v.p))*(v.entry?1620:770)),end);return true
  }
  cleanup()
 }
 if(indexOf(id)<0||key!==id||document.hidden||reduced.matches||!CSS.supports('transform','matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)'))return false;
 const index=indexOf(id),entry=previous==='hall'?door(index):null;
 show();
 const root=document.getElementById(id),node=el('div','passage',document.body);
 node.setAttribute('role','region');node.tabIndex=-1;node.dataset.work=id;
 node.style.setProperty('--pigment',root.style.getPropertyValue('--paint'));
 node.style.setProperty('--inscription',root.style.getPropertyValue('--letter'));
 const v=visit={id,root,node,entry,p:entry?-1:0,goal:0,activeOrigin:0,exiting:false};
 try{
  build(v);bind(v);immersive(v,true);display(v,false);
  if(entry)fly(0,1680)
 }catch(e){cleanup();console.error(e)}
 return true
}
reduced.addEventListener('change',()=>{if(visit&&reduced.matches)cleanup()});
return {change,translate(){
 if(!visit)return;
 visit.entry=null;build(visit);if(!visit.reading)display(visit,false)
}};

};
