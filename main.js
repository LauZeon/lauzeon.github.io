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
 active('work')
});
const player=$('.player'),mini=$('.mini-play');

function syncPlayer(){
 const live=player.getAttribute('aria-pressed')==='true';
 player.setAttribute('aria-label',live?t('暂停专注音乐','Pause Focus Mix'):t('播放专注音乐','Play Focus Mix'));
 mini.setAttribute('aria-label',t('暂停专注音乐','Pause Focus Mix'));
 mini.hidden=!live||current==='home';
}
player.addEventListener('score-change',syncPlayer);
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
 const titles={work:['代表作','Selected work'],hall:['作品展厅','Gallery'],home:['多模态情感理解与具身智能','Multimodal AI & Robotics'],paper:['Affective-CoT','Affective-CoT'],journey:['经历与荣誉','Experience & Awards'],life:['实验室之外','Life'],balance:['平衡实验','Balance demo']};
 document.title=t('刘津铭','Jinming Liu')+' · '+t(...(titles[current]||[$("#"+current+" h1")?.textContent,$("#"+current+" h1")?.textContent]))+' | LauZeon'
}
// One selector for each physical bay. All seven use the same source as the list.
const hall=$('#hall'),passage=$('.passage'),home=$('#home');
const labels=[
 ['轮足机器人','Robotics'],['情感推理','Affective-CoT'],['具身交互','Embodiment'],
 ['数字人','Avatar'],['智慧农业','AgriTech'],['视觉云台','Tracking'],['越障救援','Rescue']
];
// The selected wall widens into the foreground. Keep adjacent edges coincident.
const near=[-5,2.8,5.6,8.2,10.6,12.8,14.8],far=[9,12,15,17,19,20.2,21.2];
let chosen=0;
try{const id=Number(sessionStorage.getItem('lz-wing'));if(rows[id])chosen=id}catch{}
let hoverTimer,hoverBlock=0;
const wings=rows.map((row,i)=>{
 const wing=make('div','wing '+row.dataset.frame);
 wing.style.setProperty('--i',i);
 const selector=make('button','shutter');
 selector.id='show-'+i;selector.setAttribute('aria-controls','piece-'+i);
 const label=make('strong'),index=make('span','bay-index','0'+(i+1));
 selector.append(index,label);
 const piece=make('a','exhibit');
 piece.id='piece-'+i;
 piece.href=i===0?'robot.html?from=hall':row.getAttribute('href');
 const art=make('div','artwork'),pic=row.querySelector('img').cloneNode();
 pic.decoding='async';art.append(pic);
 const desc=make('div','exhibit-copy'),title=make('h2'),caption=make('p'),go=make('span','enter-piece');
 const text=make('span');
 go.append(text,row.querySelector('svg').cloneNode(true));
 desc.append(title,caption,go);piece.append(art,desc);
 wing.append(selector,piece);passage.append(wing);
 selector.onclick=e=>{select(i,true);if(e.detail===0)piece.focus({preventScroll:true})};
 selector.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||i===chosen||performance.now()<hoverBlock||!matchMedia('(min-width:761px) and (hover:hover)').matches)return;
  if(hoverTimer)return;
  hoverTimer=setTimeout(()=>{hoverTimer=0;if(selector.matches(':hover'))select(i,true)},160)
 });
 selector.addEventListener('pointerleave',cancelHover);

 return {wing,selector,piece,label,title,caption,text,pic}
});
function cancelHover(){clearTimeout(hoverTimer);hoverTimer=0}
function select(n,animate){
 cancelHover();hoverBlock=performance.now()+440;
 chosen=(n+wings.length)%wings.length;
 try{sessionStorage.setItem('lz-wing',chosen)}catch{}
 const edges=near.slice(0,chosen+1);
 for(let i=chosen;i<wings.length;i++){
  const r=(i-chosen)/(wings.length-1-chosen||1);
  edges.push(far[chosen]+(32-far[chosen])*(1-(1-r)**1.38));
 }
 for(const [i,{wing,selector,piece,pic}] of wings.entries()){
  wing.style.setProperty('--left',edges[i+1]+'%');
  wing.style.setProperty('--right',edges[i]+'%');
  const open=i===chosen;
  wing.classList.toggle('open',open);
  selector.setAttribute('aria-expanded',String(open));selector.tabIndex=open?-1:0;
  piece.inert=!open;piece.setAttribute('aria-hidden',String(!open));
  if(open)pic.loading='eager';
 }
 const order='0'+(chosen+1);
 $('.folio').textContent=order+' / 07';
 $('.folio').setAttribute('aria-label',order+' · '+wings[chosen].title.textContent);
 hall.dataset.piece=rows[chosen].dataset.frame;
 if(animate)updatePreview(rows[chosen])
}
function galleryText(){
 $('.portal').setAttribute('aria-label',t('进入作品展厅','Enter project gallery'));
 $('.prototype').setAttribute('aria-label',t('双轮足机器人 · 3D 拆解','Explore the robot in 3D'));
 wings.forEach(({selector,label,title,caption,text,piece},i)=>{
  label.textContent=t(...labels[i]);title.textContent=rows[i].querySelector('strong').textContent;
  caption.textContent=rows[i].querySelector('small').textContent;
  selector.setAttribute('aria-label',t('展示','Show ')+title.textContent);
  text.textContent=t('查看作品','View project');
  piece.setAttribute('aria-label',text.textContent+' · '+title.textContent)
 });
 $('.steps .previous').setAttribute('aria-label',t('上一件作品','Previous project'));
 $('.steps .next').setAttribute('aria-label',t('下一件作品','Next project'));
 select(chosen,false);
}
function stepWing(delta,focus=false){
 select(chosen+delta,true);
 if(focus)wings[chosen].piece.focus({preventScroll:true})
}
$('.steps .previous').onclick=()=>stepWing(-1);
$('.steps .next').onclick=()=>stepWing(1);
let touchStart;
hall.addEventListener('touchstart',e=>{touchStart=e.touches.length===1?e.touches[0]:null},{passive:true});
hall.addEventListener('touchend',e=>{
 if(!touchStart)return;
 const dx=e.changedTouches[0].clientX-touchStart.clientX,dy=e.changedTouches[0].clientY-touchStart.clientY;
 touchStart=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.25){if(e.cancelable)e.preventDefault();stepWing(dx<0?1:-1)}
},{passive:false});
document.addEventListener('keydown',e=>{
 if(current!=='hall'||document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
  e.preventDefault();stepWing(['ArrowRight','ArrowDown'].includes(e.key)?1:-1,true)
 }else if(e.key==='Escape')navigate('#home');
});
const plane=$('.site-plane');
home.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reduced.matches||entering)return;
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
 plane.style.setProperty('--birdX',x*26+'px');plane.style.setProperty('--birdY',y*18+'px');
 plane.style.setProperty('--sunX',-x*10+'px');plane.style.setProperty('--sunY',-y*7+'px');
},{passive:true});
let entering=false,endWalk;
function tintBar(){
 $('meta[name=theme-color]').content=current==='home'?(dark?'#102a47':'#257fba'):current==='hall'?(dark?'#252530':'#f0dbca'):(dark?'#101010':'#ffffff')
}
// Set the camera origin to the centre of the open door, even after a viewport change.
function walk(){
 if(entering)return;
 const a=$('.portal').getBoundingClientRect(),b=home.getBoundingClientRect();
 const x=a.left+a.width/2-b.left,y=a.top+a.height/2-b.top;
 const v=home.style;
 v.setProperty('--origin',x+'px '+y+'px');
 v.setProperty('--target-x',b.width/2-x+'px');v.setProperty('--target-y',b.height/2-y+'px');
 v.setProperty('--close-up',Math.max(b.width/a.width,b.height/a.height)*1.08);
 entering=true;
 home.classList.add('leaving');
 endWalk=setTimeout(()=>{if(entering)navigate('#hall',true)},865);
}
$('.landscape').addEventListener('animationend',e=>{if(entering&&e.animationName==='walk-in')navigate('#hall',true)});
function route(initial=false){
 const previous=current;
 clearTimeout(endWalk);entering=false;home.classList.remove('leaving');
 const key=location.hash.slice(1),alias={projects:'work',robot:'work',research:'paper',example:'paper',honors:'journey',about:'home',moments:'life'},id=alias[key]||key;
 current=all('[data-panel]').some(p=>p.dataset.panel===id)?id:'home';
 for(const d of [lightbox,contact])if(d.open)d.close();
 root.querySelector('body').dataset.page=current;
 all('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==current);
 active(['journey','life','home','hall'].includes(current)?current:'work');
 setTitle();tintBar();prepareAlbum();syncPlayer();
 if(current==='hall'){
  select(chosen,false);hoverBlock=performance.now()+650
 }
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
 if(current==='work'&&hash==='#hall'&&featured)select(rows.indexOf(featured),false);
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
  const text=fromHall?t('返回展厅','Back to gallery'):t('返回代表作','Selected work');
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
 galleryText();syncBack();syncPlayer();setTitle();prepareAlbum();updatePreview();render();cue(selectedCue);arrows(document);save('lang',lang)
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
