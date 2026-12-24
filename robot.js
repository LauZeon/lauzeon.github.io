(()=>{
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const read=k=>{try{return localStorage.getItem('lz-'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('lz-'+k,v)}catch{}};
const query=new URL(location.href),requested=query.searchParams.get('lang');
let zh=(requested||read('lang')||'zh')!=='en',dark=read('appearance')==='dark';
const tr=(a,b)=>zh?a:b;
if(query.searchParams.get('from')==='hall'){
 const back=$('.return'),label=back.querySelector('span');
 back.href='./#hall';label.textContent='返回作品集';label.dataset.en='Back to gallery';
}
if(query.searchParams.get('from')==='home'){
 const back=$('.return'),label=back.querySelector('span');
 back.href='./#home';label.textContent='返回首页';label.dataset.en='Back home';
}
const labels=all('[data-en]');
labels.forEach(e=>e.dataset.zh=e.textContent);
const data=[
 [['整机概览','Overview'],['两只轮子，两侧夹爪','Two wheels, two grippers'],['实物样机 · 外形重建','Physical prototype · reconstruction'],['机身上方是雷达和前向视觉模组，左右各有一支机械臂，下方靠两组连杆连接车轮。点选模型中的部件，或拖动滑杆把七组结构分开。','The sensor head sits above two arms with grippers. A pair of linkages connects the body to the wheels. Select a part on the model, or move the slider to separate all seven assemblies.'],3,'50% 50%',110],
 [['顶部雷达','LiDAR'],['Livox MID-360','Livox MID-360'],['实拍可见 · 顶部铭牌','Visible · top label'],['蓝色穹顶下方是有散热鳍片的雷达本体。安装在机身最高处，有助于避开两侧夹爪的遮挡。要把测得的点云转换到车体坐标系，还需要标定安装位置和朝向。','The blue dome sits above a finned LiDAR housing. Mounting it high reduces occlusion by the arms. Its position and orientation must be calibrated to express the point cloud in the body frame.'],3,'52% 10%',465],
 [['前向视觉','Vision'],['黑色视窗里的镜头','Behind the front window'],['实拍可见 · 规格待核对','Visible · sensor type unknown'],['白色头部正面有一条黑色视窗，能看到多个光学窗口。它们朝向行进方向。仅凭开孔无法确定深度测量方式，也不能判断每个窗口的功能。','Several optical elements face forward behind the dark strip in the head. Their appearance alone does not establish the depth-sensing method or the function of each aperture.'],3,'52% 22%',335],
 [['双臂夹爪','Grippers'],['两种夹爪，一个近景视角','A closer view of a grasp'],['实拍可见 · 末端机构','Visible · end effectors'],['从正面看，左侧是张开的白色夹爪，右侧黑色夹爪上方有标着 HIKVISION 的相机。这个视角适合检查夹爪与物体的相对位置。伸臂时还要考虑重心前移。','In the front view, the open white gripper is on the left. A HIKVISION camera sits above the dark gripper on the right. It could show the gap to an object as a reach shifts the center of mass.'],2,'48% 43%',255],
 [['机身外壳','Shell'],['从斜面到下舱','The enclosure'],['正面可见 · 背面推测','Visible front · inferred rear'],['上部斜面把前向视窗过渡到白色机壳。下沿留有开口，能看到支撑件和线束。模型将外壳整体后移，方便看清内部，真实拆装顺序需以实物为准。','A sloping panel meets the white body. The bottom opening exposes a support plate and wires. The model slides the cover back for visibility. The actual disassembly sequence is unknown.'],4,'55% 44%',205],
 [['计算与供电','Compute'],['Jetson Orin Nano Super','Jetson Orin Nano Super'],['核心已确认 · 内部布局推测','Core confirmed · layout inferred'],['8 GB 开发套件承担机载计算，INT8 稀疏峰值算力为 67 TOPS。拆解图用板卡和供电块示意功能分区，安装方向、电池位置和实际走线仍需开盖确认。','The 8 GB kit provides up to 67 sparse INT8 TOPS. The board and power block illustrate a possible layout. Mounting orientation, battery location and wiring remain unverified.'],3,'53% 76%',305],
 [['轮腿连杆','Linkages'],['机身和轮轴之间','Between chassis and axle'],['实拍可见 · 运动学推断','Visible · inferred kinematics'],['样机选用 DJI RoboMaster M3508 P19 无刷减速电机。金属杆在轮轴附近汇合，杆件夹角影响力的传递。具体电机安装点和主动关节无法从外观确认。','The prototype uses DJI RoboMaster M3508 P19 gear motors. Link angles affect force transfer between the wheels and body. Exact motor mounts and driven joints cannot be inferred from exterior photos.'],1,'73% 78%',245],
 [['车轮轮毂','Wheels'],['仅有两处接地','Two contact patches'],['实拍可见 · 轮组','Visible · wheel assemblies'],['轮胎表面有斜纹，浅色轮毂外圈可见紧固件。两轮若能独立驱动，同向加减速可调节前后运动，左右轮速差可用于转向。实际可用牵引力受地面摩擦限制。','The tires have diagonal tread and the hubs show perimeter fasteners. With independent drives, common wheel speed controls travel and a speed difference produces a turn. Available traction depends on the surface.'],5,'29% 94%',310]
];
const photos=[
 [4,['整机与双臂','Whole prototype'],['从斜前方看，能同时看到顶部雷达、正面视窗和两侧夹爪。手臂伸出机身两侧，轮胎和连杆集中在较窄的下半部。','This three-quarter view shows the top LiDAR, front window and grippers. The arms extend beyond the narrower stance of the wheels.']],
 [3,['正面布局','Front view'],['正面最容易比较左右两侧的差异。白色夹爪张开，另一侧相机高于黑色夹爪。机身下缘的缝隙露出了部分板件和线束。','The white gripper is open. On the opposite side, a camera sits above the dark gripper. A gap below the shell reveals wiring and a board edge.']],
 [2,['白色夹爪','White gripper'],['上下夹指和转动连接处清晰可见。手臂上方的线束留出了弯曲余量，臂下还能看到轮腿上端的铰接位置。','The finger profiles and joints are visible here. Cable loops allow for movement above the arm, with the leg pivots just below it.']],
 [1,['相机与轮腿','Camera and linkage'],['换到另一侧，可以沿着黑色夹爪向后看相机安装位置。下方两根斜杆在轮轴附近汇合，侧面的铰接关系更容易辨认。','From this side the camera mount is visible above the dark gripper. Two angled links below the shell converge at the wheel axle.']],
 [5,['轮毂与底板','Hub and base plate'],['近侧车轮能看到浅色轮毂、外圈螺钉与轮胎纹路。往机身内侧看，底板下沿与连杆之间保留了活动空间。','The near wheel shows its pale hub, perimeter screws and tread. There is clearance between the edge of the underbody and the leg links.']]
];
const src=i=>'assets/robot/view-'+i+'.webp';
let selected=-1,photo=0;
const parts=data.map((d,i)=>{
 const b=document.createElement('button');b.onclick=()=>select(i-1,true);$('#parts').append(b);return b
});
const thumbnails=photos.map(([n],i)=>{
 const b=document.createElement('button'),image=new Image();image.alt='';image.loading='lazy';image.src=src(n);b.append(image);b.onclick=()=>showPhoto(i);
 $('#thumbs').append(b);return b
});
function badge(){
 const el=$('#partBadge');
 el.hidden=selected<0&&amount<.34;
 el.textContent=selected===4||selected<0?tr('内部布局为推测','Inferred layout'):('0'+(selected+1)+'  '+tr(...data[selected+1][0]))
}
function partText(){
 badge();
 const d=data[selected+1];
 parts.forEach((b,i)=>{
  b.setAttribute('aria-pressed',String(i===selected+1));
  const n=document.createElement('span');n.textContent=i?'0'+i:'◎';b.replaceChildren(n,tr(...data[i][0]))
 });
 $('#evidence').textContent=tr(...d[2]);$('#partTitle').textContent=tr(...d[1]);$('#explain').textContent=tr(...d[3]);
 $('#crop').style.background='url('+src(d[4])+') '+d[5]+' / '+d[6]+'% no-repeat';
 $('#compare').textContent=selected===4?tr('查看底部开口实拍','See the lower opening'):tr('对照样机实拍','Compare with photo')
}
function showPhoto(i){
 photo=(i+photos.length)%photos.length;
 const [n,t,c]=photos[photo],title=tr(...t);
 for(const image of [$('#photo'),$('#full')]){image.src=src(n);image.alt=title}
 $('#photoTitle').textContent=title;$('#caption').textContent=tr(...c);$('#counter').textContent='0'+(photo+1)+' / 05';$('#fullCaption').textContent=title+'　'+$('#counter').textContent;
 thumbnails.forEach((b,k)=>{b.setAttribute('aria-label',tr(...photos[k][1]));b.setAttribute('aria-pressed',String(k===photo))})
}
const box=$('#lightbox');
$('#inspect').onclick=()=>{showPhoto(photos.findIndex(p=>p[0]===data[selected+1][4]));box.showModal()};
$('#heroPhoto').onclick=()=>box.showModal();
$('#close').onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};
all('.next').forEach(b=>b.onclick=()=>showPhoto(photo+1));all('.prev').forEach(b=>b.onclick=()=>showPhoto(photo-1));
box.onkeydown=e=>{if(e.key==='ArrowLeft')showPhoto(photo-1);if(e.key==='ArrowRight')showPhoto(photo+1)};
let touch=null;
for(const el of [$('#full'),$('#heroPhoto')]){
 el.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{if(!touch)return;const end=e.changedTouches[0],dx=end.clientX-touch.clientX;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(end.clientY-touch.clientY)){if(e.cancelable)e.preventDefault();showPhoto(photo+(dx<0?1:-1))}touch=null},{passive:false})
}
const model=$('#model'),groups=makeRobot(),view=robotViewport(model,groups);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let yaw=.59,pitch=.14,amount=0,zoom=1,anim=null,spin=false,frame=0,previous=0,drag=null,visible=true,settle;
function modes(){
 badge();
 $('#whole').setAttribute('aria-pressed',String(amount===0));$('#apart').setAttribute('aria-pressed',String(amount===1));
 $('#amount').value=Math.round(amount*100);$('#percent').textContent=$('#amount').value+'%';
 $('.shadow').style.opacity=String(Math.max(0,1-amount*1.8))
}
function paint(moving=false){view.draw(yaw,pitch,amount,selected,zoom,moving)}
function schedule(){if(!frame&&visible)frame=requestAnimationFrame(loop)}
function loop(now){
 frame=0;if(!visible)return;
 if(anim){
  const f=Math.min(1,Math.max(0,(now-anim.start)/anim.duration)),t=f*f*(3-2*f);
  amount=anim.from*(1-t)+anim.to*t;
  yaw=anim.y0+anim.dy*t;pitch=anim.p0+(anim.p1-anim.p0)*t;zoom=anim.z0+(1-anim.z0)*t;
  if(f===1)anim=null;modes()
 }else if(spin)yaw+=Math.min(55,now-previous)*.00042;
 previous=now;paint(!!(anim||spin||drag?.moved));
 if(anim||spin)schedule()
}
function setSpin(value){
 spin=value;$('#spin').setAttribute('aria-pressed',String(spin));
 $('#spin span').textContent=spin?tr('暂停旋转','Pause'):tr('自动旋转','Auto-rotate');
 if(spin)schedule()
}
function transition(to,angle=yaw,tilt=pitch){
 setSpin(false);const dy=Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw));
 anim={start:performance.now(),duration:reduced.matches?1:680,from:amount,to,y0:yaw,dy,p0:pitch,p1:tilt,z0:zoom};schedule()
}
function select(id,fromMenu=false){
 selected=id;partText();setSpin(false);anim=null;
 if(id===4&&amount<.94)transition(1,.69,.2);
 else if(fromMenu&&id>=0)transition(amount,[.47,-.18,.37,.68,.69,-.94,.85][id],[.22,.065,.16,.18,.22,.14,.11][id]);
 else schedule()
}
$('#whole').onclick=()=>{select(-1);transition(0,.59,.14)};
$('#apart').onclick=()=>transition(1,.69,.2);
$('#reset').onclick=()=>{select(-1);transition(0,.59,.14)};
$('#spin').onclick=()=>setSpin(!spin);
function changeZoom(k){anim=null;zoom=Math.max(.7,Math.min(2.25,zoom*k));schedule()}
$('#plus').onclick=()=>changeZoom(1.16);$('#minus').onclick=()=>changeZoom(1/1.16);
$('#amount').oninput=e=>{
 anim=null;setSpin(false);amount=Number(e.target.value)/100;
 if(selected===4&&amount<.15){selected=-1;partText()}
 modes();paint(true);clearTimeout(settle);settle=setTimeout(schedule,85)
};
function rotate(x,y){
 yaw+=x;pitch=Math.max(-1.33,Math.min(1.33,pitch+y));schedule()
}
model.onpointerdown=e=>{
 if(drag||e.button!==0)return;
 anim=null;setSpin(false);drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};model.setPointerCapture(e.pointerId)
};
model.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(dx,dy)<4)return;
 drag.moved=true;rotate(dx*.011,dy*.009);drag.x=e.clientX;drag.y=e.clientY
};
model.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 if(!drag.moved)select(view.pick(e.clientX,e.clientY));drag=null;schedule()
};
model.onlostpointercapture=model.onpointercancel=e=>{if(e.pointerId===drag?.id){drag=null;schedule()}};
model.onkeydown=e=>{
 const delta={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowDown:[0,.1],ArrowUp:[0,-.1]}[e.key];
 if(delta){e.preventDefault();anim=null;setSpin(false);rotate(...delta)}
 if(e.key==='Home'){e.preventDefault();$('#reset').click()}
};
new ResizeObserver(schedule).observe(model);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)schedule()}).observe(model);
all('.jump').forEach(b=>b.onclick=()=>{history.pushState({},'','#studio');switchPage();select(Number(b.dataset.id));if(Number(b.dataset.id)!==4)transition(1,.73,.2);$('#studio').scrollIntoView({block:'start'})});
$('#download').onclick=()=>{
 const link=document.createElement('a'),url=URL.createObjectURL(robotGLB(groups));
 link.href=url;link.download='LauZeon-wheel-legged-robot.glb';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
};
function moment(){
 const g=Number($('#mass').value),cm=Number($('#reach').value);
 $('#massValue').textContent=g+' g';$('#reachValue').textContent=cm+' cm';$('#moment').textContent=(g*cm*9.81/100000).toFixed(2)
}
$('#mass').oninput=$('#reach').oninput=moment;
function translate(){
 document.documentElement.lang=zh?'zh':'en';document.title=tr('双轮足机器人 · 刘津铭','Wheel-legged robot · Jinming Liu')+' / LauZeon';
 labels.forEach(e=>e.textContent=e.dataset[zh?'zh':'en']);$('#lang').textContent=zh?'EN':'中文';
 const entries={'#theme':(dark?['浅色模式','Light mode']:['深色模式','Dark mode']),'#reset':['复原模型与视角','Reset model and view'],'#plus':['放大','Zoom in'],'#minus':['缩小','Zoom out'],'#close':['关闭','Close'],'.prev':['上一张','Previous photo'],'.next':['下一张','Next photo'],'#heroPhoto':['放大照片','Enlarge photo'],'#model':['旋转三维模型','Rotate 3D model'],'#lang':['Switch to English','切换到中文']};
 for(const [q,t] of Object.entries(entries))all(q).forEach(b=>{b.title=tr(...t);b.setAttribute('aria-label',tr(...t))});
 setSpin(spin);partText();showPhoto(photo);schedule()
}
function theme(){document.documentElement.dataset.theme=dark?'dark':'light';$('#theme').setAttribute('aria-pressed',String(dark));$('#theme').title=dark?tr('浅色模式','Light mode'):tr('深色模式','Dark mode');$('#theme').setAttribute('aria-label',$('#theme').title);$('meta[name=theme-color]').content=dark?'#101010':'#ffffff'}
$('#lang').onclick=()=>{zh=!zh;translate();save('lang',zh?'zh':'en');if(requested){query.searchParams.set('lang',zh?'zh':'en');query.hash=location.hash;try{history.replaceState({},'',query)}catch{}}};
$('#theme').onclick=()=>{dark=!dark;theme();save('appearance',dark?'dark':'light')};
const studies=[];
function drawStudy(kind,yaw,pitch,scale){
 const c=$('#'+kind),view=robotViewport(c,makeRobot(kind));let start=null,frame=0;
 function draw(){frame=0;if(c.clientWidth)view.draw(yaw,pitch,0,-1,scale,!!start)}
 function update(){if(!frame)frame=requestAnimationFrame(draw)}
 c.onpointerdown=e=>{if(start)return;c.setPointerCapture(e.pointerId);start={x:e.clientX,y:e.clientY,id:e.pointerId}};
 c.onpointermove=e=>{
  if(!start||e.pointerId!==start.id)return;
  yaw+=(e.clientX-start.x)*.012;pitch=Math.max(-1.54,Math.min(1.54,pitch+(e.clientY-start.y)*.011));
  start.x=e.clientX;start.y=e.clientY;update()
 };
 c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{if(e.pointerId===start?.id){start=null;update()}};
 c.onkeydown=e=>{const dir={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowDown:[0,.14],ArrowUp:[0,-.14]}[e.key];if(dir){e.preventDefault();yaw+=dir[0];pitch=Math.max(-1.54,Math.min(1.54,pitch+dir[1]));update()}}
 new ResizeObserver(update).observe(c);update();return update
}
function switchPage(){
 const id=['hardware','gallery','analysis'].includes(location.hash.slice(1))?location.hash.slice(1):'studio';
 const key=id==='studio'?'overview':id;
 for(const pane of ['overview','hardware','gallery','analysis'])$('#'+pane).hidden=pane!==key;
 all('.links a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(id==='hardware'&&!studies.length)studies.push(drawStudy('kit',.58,.63,1.11),drawStudy('motor',-.65,.43,1.46));
 if(id!=='studio')setSpin(false);else schedule();
 window.scrollTo({top:0,behavior:'instant'})
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('hashchange',switchPage);addEventListener('load',()=>requestAnimationFrame(switchPage));switchPage();
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{if(a.hash===location.hash){e.preventDefault();switchPage()}}));

if(requested)save('lang',zh?'zh':'en');theme();translate();modes();moment();paint()
})();
