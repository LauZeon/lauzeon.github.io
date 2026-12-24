(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const read=k=>{try{return localStorage.getItem('lz-'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('lz-'+k,v)}catch{}};
const root=document.documentElement,query=new URL(location.href),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lang=(query.searchParams.get('lang')||read('lang')||'zh')==='en'?'en':'zh',dark=read('appearance')==='dark';
const t=(a,b)=>lang==='zh'?a:b;
const items=all('[data-en]');
items.forEach(e=>e.dataset.zh=e.textContent);
const photoNames={
 'research-poster':['Affective-CoT 研究海报','Affective-CoT research poster'],
 'mer-certificate':['MER 2025 · DES 赛道第一名','MER 2025 · First place in DES'],
 drummer:['飞行黄油 · 鼓手刘津铭','Jinming Liu on drums · 飞行黄油'],
 choir:['2021 年清远市第七届中小学生艺术展演 · 合唱一等奖','Qingyuan school arts festival · First prize in choir, 2021'],
 'robot-lab-photo':['越障救援机器人 · 机械臂','Rescue robot · Gripper'],
};
// Each date is tied to its event. The project and competition links describe their own records.
const entries=[
 ['2026.10.16–19','practice',['“宏志助航计划”就业能力培训','Hongzhi employment skills program'],['学生代表','Student representative'],['作为学生代表参加广东技术师范大学培训基地的活动。集中培训涵盖求职准备、岗位实训和企业参访。','I represented students in the national graduate employment program at GPNU, covering job preparation, practical training and company visits.'],'https://www.gpnu.edu.cn/info/1037/66924.htm'],
 ['2026.08','practice',['广州青年大学生职业生涯研习交流营','Guangzhou youth career study camp'],['学生代表','Student representative'],['作为学生代表参与广州青年大学生职业生涯研习交流营，了解企业岗位与个人发展方向。','I participated as a student representative, exploring career paths and the skills employers look for.']],
 ['2026.07','award',['第十九届中国大学生计算机设计大赛','19th Chinese Collegiate Computing Competition'],['全国一等奖','National first prize'],['作品聚焦情感理解与具身交互，7 月参赛。第十九届全国决赛评审在 7 至 8 月进行，组委会于 9 月 14 日发布获奖公告。','Our project on emotion-aware robotics competed in July. National judging ran through July and August, and the organizers published results on September 14.'],'https://jsjds.blcu.edu.cn/info/1041/2914.htm'],
 ['2026.03','practice',['数字人角色设计','Digital human design'],['多视角与表情研究','Character study'],['通过三套全身图和两套面部特写，对照角色在不同表情、发型与视角下的外观。','Three body turnarounds and two facial studies explore consistency across changes of expression, hair and viewpoint.']],
 ['2026.01.20–02.28','practice',['嵌入式控制系统开发实习','Embedded control internship'],['开发与调试','Development'],['参与嵌入式控制系统的开发和调试，完成控制模块的功能实现与集成验证。','I developed and debugged embedded control functions, then checked the control module as part of the integrated system.']],
 ['2025.11.22','award',['第十届粤港澳大湾区 IT 应用系统开发大赛','10th Greater Bay Area IT Application Development Competition'],['总决赛特等奖（铜奖）','Grand prize · Bronze'],['团队作品《智链农判》将 YOLOv11n 与电泳识别结合，用于农产品溯源。总决赛和颁奖典礼在广州南沙举行。','Our traceability platform combined YOLOv11n and electrophoresis recognition. The final and awards ceremony were held in Nansha, Guangzhou.'],'https://cse.sysu.edu.cn/gdhpcs/docs/20251126153424209102.pdf'],
 ['2025.10.27','award',['MER 2025 全球多模态情感识别挑战赛','MER 2025 Multimodal Emotion Recognition Challenge'],['DES 赛道全球冠军','DES world champions'],['团队以 Affective-CoT 获描述式情感理解赛道第一名。10 月 27 日，获胜方案列入都柏林 ACM Multimedia 的 MRAC 工作坊议程。我是同名 ACM MM 论文的第二作者。','Our Affective-CoT team won the DES track. The winner presentation was on the October 27 MRAC workshop program in Dublin. I was second author of the ACM MM paper.'],'https://zeroqiaoba.github.io/MER2025-website/img/schedule.pdf','mer-certificate','#paper'],
 ['2025.09–2026','roles',['广东技术师范大学就业服务团队','GPNU student employment service'],['学生主任','Student director'],['协调三个校区约 120 名同学的工作，参与开发就业服务系统，优化求职补贴申请流程，参与组织招聘会和就业宣讲会。','I coordinated a 120-student team across three campuses, helped build an employment service system, streamlined subsidy applications and organized recruiting events.']],
 ['2025.08.08–12','award',['第十八届中国大学生计算机设计大赛','18th Chinese Collegiate Computing Competition'],['全国二等奖','National second prize'],['团队作品《智农云鉴》围绕智慧农业与区块链溯源，进入物联网应用全国总决赛。我把 YOLOv8n 部署到 MaixCAM，针对弱光下识别不稳定的问题，加入图像预处理并在设备上反复测试。','Our smart farming and blockchain traceability system competed in the national IoT final. I deployed YOLOv8n to MaixCAM and tested image preprocessing on the device to improve low-light detection.'],'https://www.gpnu.edu.cn/info/1037/62841.htm'],
 ['2025.07.30–08.02','award',['全国大学生电子设计竞赛 · 广东赛区','National Undergraduate Electronics Design Contest · Guangdong'],['省级三等奖','Provincial third prize'],['负责小车结构和自主瞄准云台设计，通过静态瞄准和行驶中连续瞄准测试，检查视觉、车体与云台的配合。','I designed the chassis and aiming gimbal, then tested how vision and motion worked together on a stationary and moving platform.'],'https://www.nuedc-training.com.cn/index/news/details/new_id/333'],
 ['2025.07.23–08.30','practice',['具身智能机器人调试实习','Robotics testing internship'],['整机联调','Systems integration'],['参与机器人调试、功能验证和场景测试，跟进系统联调中出现的问题。','I worked on robot commissioning, functional verification and scenario tests, investigating issues across subsystems.']],
 ['2025.05','practice',['大学生创新创业训练计划','Undergraduate Innovation and Entrepreneurship Training Program'],['国家级立项 · 第一负责人','National project · Lead'],['从老年人收到提醒后仍可能忘记确认用药的问题出发，团队做了结合 RFID 药品识别与个性化提醒的原型。我作为第一负责人推进项目立项、开发和结项。','We built a prototype combining RFID medication identification with personalized reminders for older adults. I led the project from proposal and prototyping to completion.']],
 ['2025.05–2026','roles',['广东技术师范大学智联 AIoT Lab','GPNU AIoT Lab'],['学生负责人','Student lead'],['协助老师组织实验室工作与学科竞赛，协调调研和研发进度，跟进同学的项目。','I helped faculty coordinate student projects, field research, development and competitions across the lab.']],
 ['2024.10.27','award',['广东省工科大学生实验综合技能竞赛','Guangdong Engineering Laboratory Skills Competition'],['省级二等奖','Provincial second prize'],['设计和测试救援机器人机械臂。在实验环境里，抓取彩色球体和柱状目标的成功率为 90%，从启动到放置平均约 30 秒。数据来自这一版救援小车。','I designed and tested a rescue robot arm. In lab trials on colored balls and cylindrical objects, this earlier mobile robot achieved a 90% grasp success rate and averaged about 30 seconds from start to placement.'],'https://www.sgu.edu.cn/info/1010/8711.htm','robot-lab-photo'],
 ['2023.09–2027.06','roles',['广东技术师范大学','Guangdong Polytechnic Normal University'],['本科在读','Undergraduate'],['计算机科学与技术（师范）专业，预计 2027 年 6 月毕业。','Computer Science and Technology (Teacher Education). Expected graduation in June 2027.']],
 ['2021.07.08','award',['清远市第七届中小学生艺术展演','7th Qingyuan School Arts Showcase'],['合唱一等奖','First prize · Choir'],['暨清远市第三届中小学生美育节，合唱城市学校专场高中组一等奖。日期取自奖牌落款。','Also part of the third Qingyuan school arts education festival. First prize in the urban high school choir category. Date from the plaque.'],null,'choir']
];
let filter='all',newest=true,opened=new Set();
function make(tag,cls,txt){
 const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e
}
function arrows(node){
 for(const a of node.querySelectorAll('a,button,b')){
  const z=a.lastChild;
  if(z?.nodeType===3&&z.textContent.endsWith('↗')){
   z.textContent=z.textContent.slice(0,-1);const icon=make('span','ext');icon.setAttribute('aria-hidden','true');a.append(icon);
  }
 }
}
function render(){
 const list=$('#timeline');list.replaceChildren();
 let year='';
 for(const [date,type,name,rank,copy,url,pic,more] of (newest?entries:[...entries].reverse())){
  if(filter!=='all'&&filter!==type)continue;
  if(date.slice(0,4)!==year){year=date.slice(0,4);list.append(make('h3','year',year))}
  const row=make('details'),summary=make('summary'),desc=make('div','detail');
  row.open=opened.has(date);row.ontoggle=()=>{if(row.isConnected){if(row.open)opened.add(date);else opened.delete(date)}};
  summary.append(make('span','date',date),make('span','item-title',t(...name)),make('span','result',t(...rank)));
  desc.append(make('p','',t(...copy)));
  if(url){
   const a=make('a','',t('活动资料 ↗','Event source ↗'));a.href=url;a.target='_blank';a.rel='noopener';desc.append(a)
  }
  if(pic){
   const a=make('button','',t('查看图片 ↗','View image ↗'));a.dataset.image=pic;desc.append(a)
  }
  const projectLink={'2026.07':'embodied','2026.03':'avatar','2025.08.08–12':'agri','2025.07.30–08.02':'tracking','2024.10.27':'rescue'}[date];
  if(projectLink){const a=make('a','',t('作品详情 →','Project →'));a.href='#'+projectLink;desc.append(a)}
  if(more){const a=make('a','',t('研究详情 →','Research →'));a.href=more;desc.append(a)}
  row.append(summary,desc);list.append(row)
 }
 arrows(list);
 $('.sort span').textContent=newest?t('从新到旧','Newest first'):t('从旧到新','Oldest first');
 all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)))
}
all('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render();returnToHistory()});
function returnToHistory(){if($('.history').getBoundingClientRect().top<60)$('.history').scrollIntoView()}
$('.sort').onclick=()=>{newest=!newest;render();returnToHistory()};
const cues=[
 ['“我没事。”只看文字，既可能是如实回答，也可能是在安慰对方。','“I’m fine.” The speaker may be answering honestly or reassuring someone.'],
 ['他说话前停了两秒，音量也比刚才低。迟疑是一种解释，疲惫也有可能。','He pauses for two seconds and speaks more quietly. He might be hesitant or simply tired.'],
 ['他短暂地笑了笑，随后低下头。结合停顿和语气，可以试着描述为“想让对方放心，但有些迟疑”。','He smiles briefly and looks down. The pause and change in tone suggest he may be trying to reassure someone while feeling hesitant.']
];
let selectedCue=0;
function cue(i){selectedCue=i;all('.cue-controls button').forEach((a,k)=>a.setAttribute('aria-pressed',String(k===i)));$('#cue').textContent=t(...cues[i])}
all('.cue-controls button').forEach((b,i)=>b.onclick=()=>cue(i));
const contact=$('#contact'),lightbox=$('#lightbox');
function preview(key){
 if(!photoNames[key])return;
 const title=t(...photoNames[key]);$('#lightbox img').src='assets/'+key+'.webp';$('#lightbox img').alt=title;$('#lightbox p').textContent=title;lightbox.setAttribute('aria-label',title);lightbox.showModal()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-image]');if(a)preview(a.dataset.image);
 const link=e.target.closest('a[href="#connect"]');if(link){e.preventDefault();$('#copy-status').textContent='';contact.showModal()}
});
[contact,lightbox].forEach(d=>{
 d.querySelector('button.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})
});
all('[data-copy]').forEach(b=>b.onclick=async()=>{
 const v=b.dataset.copy;
 try{await navigator.clipboard.writeText(v);$('#copy-status').textContent=t('已复制 ','Copied ')+v}
 catch{const r=document.createRange();r.selectNodeContents(b.previousElementSibling.lastElementChild);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);$('#copy-status').textContent=t('已选中，请使用系统复制。','Selected. Use the system copy command.')}
});
// A shared, keyboard-accessible contact sheet. The chosen preview does not move the index.
const topics=all('[data-topic-filter]'),rows=all('.project-row'),proof=$('.proof');
let featured=rows[0];
function updatePreview(row=featured){
 featured=row;
 rows.forEach(a=>a.classList.toggle('selected',a===row));
 proof.href=row.href;
 proof.querySelector('span').textContent=row.querySelector('strong').textContent;
 proof.querySelector('b').textContent='0'+row.dataset.index+' / 07';
 if(proof.dataset.frame!==row.dataset.frame){
  const img=row.querySelector('img').cloneNode();
  img.loading='eager';img.decoding='async';
  proof.dataset.frame=row.dataset.frame;
  $('.proof-art').replaceChildren(img)
 }
}
rows.forEach(a=>{
 a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')updatePreview(a)});
 a.addEventListener('focus',()=>updatePreview(a));
});
topics.forEach(b=>b.onclick=()=>{
 const key=b.dataset.topicFilter;
 topics.forEach(tab=>tab.setAttribute('aria-pressed',String(tab===b)));
 rows.forEach(row=>row.hidden=key!=='all'&&key!==row.dataset.topic);
 updatePreview(rows.find(row=>!row.hidden));
 active('hall')
});
all('.variants button').forEach((b,n)=>b.onclick=()=>{
 all('.variants button').forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i)));
 all('.response').forEach((el,i)=>el.hidden=n!==i)
});
let activeAlbum=null;
function updateAlbum(gallery,index){
 const slides=[...gallery.querySelectorAll('[data-shot]')],i=(index+slides.length)%slides.length,el=slides[i];
 const label=t(el.dataset.cn,el.dataset.us),src='assets/'+el.dataset.shot+'.webp';
 const image=gallery.querySelector('.focus-image img');
 image.src=src; image.alt=label;
 gallery.querySelector('.focus-image').setAttribute('aria-label',t('放大查看 · ','Enlarge · ')+label);
 slides.forEach((b,k)=>{b.setAttribute('aria-pressed',String(i===k));b.setAttribute('aria-label',t(b.dataset.cn,b.dataset.us))});
 gallery.querySelector('.choices small').textContent=label;
 if(lightbox.open&&gallery===activeAlbum)showLarge(gallery)
}
function showLarge(gallery){
 const img=gallery.querySelector('.focus-image img'),thumbs=[...gallery.querySelectorAll('[data-shot]')];
 const index=thumbs.findIndex(b=>b.getAttribute('aria-pressed')==='true');
 activeAlbum=gallery;
 $('#lightbox img').src=img.src;$('#lightbox img').alt=img.alt;
 $('#lightbox p').textContent=img.alt+(thumbs.length>1?'　'+(index+1)+' / '+thumbs.length:'');
 lightbox.setAttribute('aria-label',img.alt);
 all('.step-photo').forEach(b=>b.hidden=thumbs.length<2);
 if(!lightbox.open)lightbox.showModal()
}
function shiftPhoto(gallery,direction){
 const slides=[...gallery.querySelectorAll('[data-shot]')];
 updateAlbum(gallery,slides.findIndex(s=>s.getAttribute('aria-pressed')==='true')+direction)
}
function prepareAlbum(){
 $('.prototype').setAttribute('aria-label',t('双轮足机器人 · 3D 拆解','Explore the robot in 3D'));
 $('.work-filters').setAttribute('aria-label',t('筛选作品','Filter projects'));
 const gallery=$('.project:not([hidden]) .album');
 if(!gallery)return;
 updateAlbum(gallery,[...gallery.querySelectorAll('[data-shot]')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
 all('.step-photo').forEach((b,i)=>b.setAttribute('aria-label',i===0?t('上一张','Previous image'):t('下一张','Next image')))
}
function swipeOn(el,resolve){
 let point;
 el.addEventListener('touchstart',e=>point=e.touches.length===1?e.touches[0]:null,{passive:true});
 el.addEventListener('touchend',e=>{
  const album=resolve();if(!point||!album)return;
  const dx=e.changedTouches[0].clientX-point.clientX,dy=e.changedTouches[0].clientY-point.clientY;
  point=null;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){if(e.cancelable)e.preventDefault();shiftPhoto(album,dx<0?1:-1)}
 },{passive:false})
}
all('.album').forEach(g=>{
 g.querySelectorAll('button[data-shot]').forEach((b,i)=>b.onclick=()=>updateAlbum(g,i));
 const big=g.querySelector('.focus-image');
 big.onclick=()=>showLarge(g);swipeOn(big,()=>g)
});
for(const n of [-1,1]){
 const b=make('button','step-photo '+(n===1?'next':'prev'),n===1?'›':'‹');b.hidden=true;
 b.onclick=()=>shiftPhoto(activeAlbum,n);lightbox.append(b)
}
lightbox.addEventListener('keydown',e=>{if(activeAlbum&&['ArrowRight','ArrowLeft'].includes(e.key))shiftPhoto(activeAlbum,e.key==='ArrowRight'?1:-1)});
lightbox.addEventListener('close',()=>{activeAlbum=null;all('.step-photo').forEach(b=>b.hidden=true)});
swipeOn($('#lightbox img'),()=>activeAlbum);

let current='home';
function active(name){
 all('nav a').forEach(a=>{if(a.hash==='#'+name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
}
function setTitle(){
 const titles={work:['作品列表','Project index'],hall:['作品集','Selected work'],home:['多模态情感理解与具身智能','Multimodal AI & Robotics'],paper:['Affective-CoT','Affective-CoT'],journey:['经历与荣誉','Experience & Awards'],life:['实验室之外','Life'],balance:['平衡实验','Balance demo']};
 document.title=t('刘津铭','Jinming Liu')+' · '+t(...(titles[current]||[$("#"+current+" h1")?.textContent,$("#"+current+" h1")?.textContent]))+' | LauZeon'
}
// The slip opens directly into the prototype, bypassing the collection.
const home=$('#home'),hall=$('#hall'),rail=$('.rooms'),wechat=$('#wxcopy');
const guangzhou=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function tellTime(){if(!document.hidden&&current==='home')$('#localtime').textContent=guangzhou.format(new Date())}
setInterval(tellTime,1000);
document.addEventListener('visibilitychange',tellTime);
let clearCopy;
wechat.onclick=async()=>{
 const code=wechat.querySelector('b'),status=wechat.querySelector('.copied');
 try{await navigator.clipboard.writeText(code.textContent);status.textContent=t('已复制','Copied')}
 catch{
  const selection=window.getSelection(),range=document.createRange();
  range.selectNodeContents(code);selection.removeAllRanges();selection.addRange(range);
  status.textContent=t('已选中，请复制','Select & copy')
 }
 clearTimeout(clearCopy);clearCopy=setTimeout(()=>status.textContent='',2200)
};
// From the back of the room to the near edge, narrow walls share a vanishing point.
// The two small walls occupy one bay, above and below the horizon.
const exhibits=[
 {slot:5,key:'motion',cn:'双轮足机器人',en:'Robotics',lines:['两轮、双臂与一套感知系统','旋转样机，拆开七组结构']},
 {slot:4,key:'affect',cn:'情感推理',en:'Affective-CoT',lines:['听语气，也看神情','用多模态线索理解情绪']},
 {slot:3,key:'embody',cn:'具身交互',en:'Interaction',lines:['听到「我没事」时','机器人该如何回应？']},
 {slot:2,key:'human',cn:'数字人',en:'Avatar',lines:['从正面到侧面','同一角色的表情与姿态']},
 {slot:1,key:'field',cn:'智农云鉴',en:'AgriTech',lines:['从田间数据出发','用区块链追溯农产品']},
 {slot:1,key:'vision',cn:'视觉云台',en:'Tracking',lines:['小车在移动','云台如何跟住目标？']},
 {slot:0,key:'rescue',cn:'越障救援',en:'Rescue',lines:['穿过障碍，靠近目标','看底盘与机械臂的配合']}
];
const handset=matchMedia('(max-width:720px) and (orientation:portrait), (max-aspect-ratio:4/5)');
const compact=matchMedia('(max-width:900px), (max-height:520px)');
const roomLink=$('.open-room'),hint=$('.instruction');
let chosen=-1,entering=false,endWalk,hoverTimer,leaveTimer,pointerType='',tracking=null,skipTap=false;
const panels=exhibits.map((item,i)=>{
 const a=make('a','plane '+item.key);
 a.href=i===0?'robot.html?from=hall':rows[i].getAttribute('href');
 const text=make('span','wall-label'),title=make('strong'),extra=make('span','wall-notes');
 const lineA=make('span','verse',item.lines[0]),lineB=make('span','verse',item.lines[1]);
 const arrow=rows[i].querySelector('svg').cloneNode(true);
 extra.append(lineA,lineB,arrow);extra.setAttribute('aria-hidden','true');
 text.append(title,extra);a.append(text);rail.append(a);
 a.style.setProperty('--delay',Math.round((6-i)*46)+'ms');
 a.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||tracking||chosen===i||hoverTimer||current!=='hall')return;
  clearTimeout(leaveTimer);
  hoverTimer=setTimeout(()=>{hoverTimer=0;if(a.matches(':hover')&&current==='hall')select(i,'mouse')},115)
 });
 a.addEventListener('pointerenter',()=>clearTimeout(leaveTimer));
 a.addEventListener('pointerleave',()=>{clearTimeout(hoverTimer);hoverTimer=0});
 a.addEventListener('focus',()=>{if(a.matches(':focus-visible')&&pointerType==='')select(i,'keys')});
 a.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(skipTap&&e.detail){e.preventDefault();return}
  if(e.detail&&['touch','pen'].includes(e.pointerType||pointerType)&&chosen!==i){
   e.preventDefault();select(i,'touch');return
  }
  remember(i)
 });
 return {a,title,lineA,lineB}
});
function remember(i){
 if(!rows[i])return;
 try{sessionStorage.setItem('lz-room',String(i))}catch{}
}
function lastRoom(){
 try{const key=sessionStorage.getItem('lz-room');return key!==null&&rows[+key]?Number(key):-1}catch{return -1}
}
function layoutRoom(){
 const pocket=handset.matches,small=compact.matches;
 // Six contiguous bays. The nearer planes mask the right edges of the farther ones.
 let edges=pocket?[0,18.5,37,51.5,66.5,82.5,100]:small?[0,16.7,25.2,34.5,45,60.4,100]:[0,16.6,23.2,30.6,39.3,55.3,100];
 const slot=exhibits[chosen]?.slot;
 if(!pocket&&slot!=null){
  const choices=[
   [0,30,37,44,52,66,100],
   [0,12,36,43,51,65,100],
   [0,12,19,44,52,66,100],
   [0,12,19,26,51,65,100],
   [0,12,19,26,34,66,100],
   [0,14,21,28,36,50,100]
  ];
  edges=choices[slot];
 }
 const normal=[
  [9,-20,104,130,56], [30,21,86,97,57], [36,31,81,86,57.5],
  [39.5,36.7,78,81,57], [43.4,41.6,68,68,51.3],
  [59.3,59.3,73.8,76.4,66.7], [33,35,75,73.8,55]
 ];
 const portrait=[
  [22,15,84,89,53], [27.5,22.5,81,84,54], [33,29,77,81,55],
  [38,34,74,77,55], [43,40,65,65,50.5],
  [59,59,71,74,65.7], [33,35,73,71,54]
 ];
 panels.forEach(({a},i)=>{
  const s=exhibits[i].slot;
  const active=i===chosen;
  let [tl,tr,bl,br,label]=(pocket?portrait:normal)[i];
  let x=edges[s],end=edges[s+1];
  if(i===5)x-=pocket?4:2.35;
  if(i===6&&slot===1&&!pocket)end+=.2;
  if(!pocket){
   if(small&&i===4){tl=40;tr=38;label=49}
   if(small&&i===5){tl=tr=58;bl=76;br=78;label=67}
   if(active&&i===4){tl=28;tr=23;label=43}
   if(active&&i===5){tl=53;tr=53;bl=82;br=89;label=68}
   if(chosen===5&&i===4){tl=34;tr=32;label=43.5}
   if(active&&i===6){tl=26;tr=31;bl=82;br=77}
   if(active&&i===3){tl=34;tr=24;bl=80;br=88}
   if(active&&i===2){tl=33;tr=23;bl=83;br=93}
   if(active&&i===1){tl=27;tr=14;bl=89;br=100}
   if(active&&i===0){tl=7;tr=-25}
  }else if(active){
   tl-=2;tr-=2;bl+=2;br+=2;
  }
  const style=a.style;
  style.left=x+'%';style.width='calc('+(end-x)+'% + 1px)';
  style.clipPath='polygon(0 '+tl+'%,100% '+tr+'%,100% '+br+'%,0 '+bl+'%)';
  style.setProperty('--label-y',label+'%');
  a.classList.toggle('lit',active)
 });
}
function select(i,via){
 clearTimeout(hoverTimer);hoverTimer=0;clearTimeout(leaveTimer);
 chosen=i;
 hall.dataset.method=via||'';
 hall.classList.toggle('has-selection',!!rows[i]);
 if(rows[i]){
  const row=rows[i],title=row.querySelector('strong').textContent;
  roomLink.href=panels[i].a.getAttribute('href');
  roomLink.querySelector('strong').textContent=title;
  roomLink.querySelector('small').textContent=row.querySelector('small').textContent;
  roomLink.setAttribute('aria-label',t('查看作品','Open project')+' · '+title);
 }
 hint.hidden=!!rows[i];roomLink.hidden=!rows[i];
 layoutRoom()
}
function galleryText(){
 panels.forEach(({a,title,lineA,lineB},i)=>{
  const row=rows[i],item=exhibits[i];
  title.textContent=t(item.cn,item.en);
  lineA.textContent=t(item.lines[0],row.querySelector('strong').textContent);
  lineB.textContent=t(item.lines[1],row.querySelector('small').textContent);
  a.setAttribute('aria-label',row.querySelector('strong').textContent+' · '+row.querySelector('small').textContent);
 });
 select(chosen,hall.dataset.method)
}
function enterLobby(previous,initial){
 clearTimeout(leaveTimer);clearTimeout(hoverTimer);hoverTimer=0;tracking=null;
 if(current!=='hall')return;
 const returning=previous==='work'||rows.some(r=>r.hash==='#'+previous)||initial&&new URL(document.referrer||location.href).pathname.endsWith('robot.html');
 const i=returning?lastRoom():-1;
 select(i,i>=0?'return':'')
}
handset.addEventListener('change',layoutRoom);
compact.addEventListener('change',layoutRoom);
roomLink.addEventListener('click',()=>remember(chosen));
hall.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&hall.dataset.method==='mouse')select(-1)});
rail.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||e.target!==rail||chosen<0||hall.dataset.method!=='mouse')return;
 clearTimeout(leaveTimer);leaveTimer=setTimeout(()=>{if(!rail.querySelector('.plane:hover'))select(-1)},115)
});
rail.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 pointerType=e.pointerType;skipTap=false;
 if(e.target===rail)select(-1);
 tracking={x:e.clientX,y:e.clientY,id:e.pointerId}
});
document.addEventListener('pointerup',e=>{
 if(!tracking||e.pointerId!==tracking.id)return;
 const dx=e.clientX-tracking.x,dy=e.clientY-tracking.y;tracking=null;
 if(current==='hall'&&Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.25){
  skipTap=true;
  select((chosen<0?0:(chosen+(dx<0?1:6))%7),'touch')
 }
});
document.addEventListener('pointercancel',()=>tracking=null);
document.addEventListener('keydown',e=>{
 pointerType='';
 if(current!=='hall'||document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
  e.preventDefault();
  const next=chosen<0?0:(chosen+(['ArrowRight','ArrowUp'].includes(e.key)?6:1))%7;
  select(next,'keys');panels[next].a.focus({preventScroll:true})
 }else if(e.key==='Escape'){
  if(e.defaultPrevented)return;
  if(chosen<0)navigate('#home');
  else{select(-1);hall.focus({preventScroll:true})}
 }
});
function tintBar(){
 $('meta[name=theme-color]').content=current==='hall'?(dark?'#252722':'#ead6c1'):(dark?'#101010':'#f9f9f7');
 tellTime()
}
function walk(){
 if(entering)return;
 entering=true;home.classList.add('leaving');
 endWalk=setTimeout(()=>{if(entering)navigate('#hall',true)},315)
}

function route(initial=false){
 const previous=current;
 clearTimeout(endWalk);entering=false;home.classList.remove('leaving');
 const key=location.hash.slice(1),alias={projects:'work',robot:'work',research:'paper',example:'paper',honors:'journey',about:'home',moments:'life'},id=alias[key]||key;
 current=all('[data-panel]').some(p=>p.dataset.panel===id)?id:'home';
 for(const d of [lightbox,contact])if(d.open)d.close();
 root.querySelector('body').dataset.page=current;
 all('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==current);
 active(['journey','life','home','hall'].includes(current)?current:'hall');
 setTitle();tintBar();prepareAlbum();
 enterLobby(previous,initial);
 if(current==='work'&&featured.hidden)updatePreview(rows.find(row=>!row.hidden));
 syncBack();
 if(key==='connect')contact.showModal();
 if(key==='honors'){filter='award';render()}
 if(key==='example')$('#example').scrollIntoView({behavior:'instant'});
 else window.scrollTo({top:0,behavior:'instant'});
 if(!initial&&previous!==current){
  const panel=$('[data-panel]:not([hidden])');
  panel.tabIndex=-1;panel.focus({preventScroll:true})
 }
}
function navigate(hash,inside=false){
 if(current==='work'&&hash==='#hall'&&featured)remember(rows.indexOf(featured));
 if(current==='home'&&hash==='#hall'&&!inside&&!reduced.matches){walk();return}
 if(hash!==location.hash)history.pushState({fromHall:current==='hall'},'',hash);
 route()
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('hashchange',()=>route(false));
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||!a.hash||e.defaultPrevented||a.target||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 navigate(a.hash)
});

function syncBack(){
 const fromHall=history.state?.fromHall;
 const back=$('[data-panel]:not([hidden]) .back[href^="#"]');
 if(back){
  back.href=fromHall?'#hall':'#work';
  const text=fromHall?t('返回作品集','Back to gallery'):t('返回列表','Back to list');
  if(back.querySelector('span'))back.querySelector('span').textContent=text;
  else back.textContent='← '+text;
 }
}

function theme(){
 root.dataset.theme=dark?'dark':'light';tintBar();
 $('#theme').setAttribute('aria-pressed',String(dark));$('#theme').setAttribute('aria-label',dark?t('浅色模式','Light mode'):t('深色模式','Dark mode'))
}
function translate(){
 root.lang=lang;items.forEach(e=>e.textContent=e.dataset[lang]);
 $('#lang').textContent=t('EN','中文');$('#lang').setAttribute('aria-label',t('Switch to English','切换为中文'));
 $('#theme').setAttribute('aria-label',dark?t('浅色模式','Light mode'):t('深色模式','Dark mode'));$('nav').setAttribute('aria-label',t('主导航','Main navigation'));
 $('aside .filters').setAttribute('aria-label',t('筛选经历','Filter events'));$('.enlarge').setAttribute('aria-label',t('查看演出照片','Enlarge performance photo'));
 all('.close').forEach(b=>b.setAttribute('aria-label',t('关闭','Close')));
 galleryText();syncBack();setTitle();prepareAlbum();updatePreview();render();cue(selectedCue);arrows(document);save('lang',lang)
}
$('#lang').onclick=()=>{lang=t('en','zh');translate();if(query.searchParams.has('lang')){query.searchParams.set('lang',lang);query.hash=location.hash;history.replaceState(history.state,'',query)}};
$('#theme').onclick=()=>{dark=!dark;save('appearance',dark?'dark':'light');theme()};
theme();translate();route(true);
  const gain=$('#gain'),arm=$('.arm'),angle=$('#angle');
  let theta=0,velocity=0,frame=0,last=0,phase=0;
  function paint(){
    arm.style.transform='rotate('+theta+'rad)';
    angle.textContent=Math.round(theta*180/Math.PI)+'°';
    const message=(lang==='zh'?['就绪','运动中','已恢复','已倾倒','临界状态']:['Ready','Moving','Balanced','Fallen','Marginal'])[phase];if($("#state").textContent!==message)$("#state").textContent=message;
  }
  function step(now){
    let dt=Math.min(.05,(now-last)/1000);last=now;
    while(dt>0){
      const h=Math.min(.005,dt);
      velocity+=(8*theta-Number(gain.value)*theta-2.8*velocity)*h;
      theta+=velocity*h;dt-=h;
    }
    if(Math.abs(theta)>=Math.PI/2){theta=Math.sign(theta)*Math.PI/2;velocity=0;phase=3}
    else if(Math.abs(theta)<.005&&Math.abs(velocity)<.01){theta=velocity=0;phase=2}
    else if(+gain.value===8&&Math.abs(velocity)<.002){phase=4}
    paint();
    if(phase===1)frame=requestAnimationFrame(step);
  }
  function start(){cancelAnimationFrame(frame);phase=1;last=performance.now();frame=requestAnimationFrame(step)}
  $('#push').onclick=()=>{theta=0;velocity=1.8;start()};
  $('#restart').onclick=()=>{cancelAnimationFrame(frame);theta=velocity=phase=0;paint()};
  gain.oninput=()=>{$('#gainvalue').textContent=gain.value;if(phase===4)start()};
  $('#lang').addEventListener('click',paint);paint();
})();
