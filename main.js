(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const read=k=>{try{return localStorage.getItem('lz-'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('lz-'+k,v)}catch{}};
const root=document.documentElement,query=new URL(location.href),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lang=(query.searchParams.get('lang')||read('lang')||'zh')==='en'?'en':'zh',dark=read('theme')==='dark';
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
 ['2026.07','award',['第十九届中国大学生计算机设计大赛','19th Chinese Collegiate Computing Competition'],['全国一等奖','National first prize'],['7 月参赛。第十九届全国决赛评审在 7 至 8 月进行，组委会于 9 月 14 日发布获奖公告。','I competed in July. National judging ran through July and August, and the organizers published results on September 14.'],'https://jsjds.blcu.edu.cn/info/1041/2914.htm'],
 ['2026.01.20–02.28','practice',['嵌入式控制系统开发实习','Embedded control internship'],['开发与调试','Development'],['参与嵌入式控制系统的开发和调试，完成控制模块的功能实现与集成验证。','I developed and debugged embedded control functions, then checked the control module as part of the integrated system.']],
 ['2025.11.22','award',['第十届粤港澳大湾区 IT 应用系统开发大赛','10th Greater Bay Area IT Application Development Competition'],['总决赛特等奖（铜奖）','Grand prize · Bronze'],['团队作品《智链农判》将 YOLOv11n 与电泳识别结合，用于农产品溯源。总决赛和颁奖典礼在广州南沙举行。','Our traceability platform combined YOLOv11n and electrophoresis recognition. The final and awards ceremony were held in Nansha, Guangzhou.'],'https://cse.sysu.edu.cn/gdhpcs/docs/20251126153424209102.pdf'],
 ['2025.10.27','award',['MER 2025 全球多模态情感识别挑战赛','MER 2025 Multimodal Emotion Recognition Challenge'],['DES 赛道全球冠军','DES world champions'],['团队以 Affective-CoT 获描述式情感理解赛道第一名。10 月 27 日，获胜方案列入都柏林 ACM Multimedia 的 MRAC 工作坊议程。我是同名 ACM MM 论文的第二作者。','Our Affective-CoT team won the DES track. The winner presentation was on the October 27 MRAC workshop program in Dublin. I was second author of the ACM MM paper.'],'https://zeroqiaoba.github.io/MER2025-website/img/schedule.pdf','mer-certificate','#paper'],
 ['2025.09–2026','roles',['广东技术师范大学就业服务团队','GPNU student employment service'],['学生主任','Student director'],['协调三个校区约 120 名同学的工作，参与开发就业服务系统，优化求职补贴申请流程，参与组织招聘会和就业宣讲会。','I coordinated a 120-student team across three campuses, helped build an employment service system, streamlined subsidy applications and organized recruiting events.']],
 ['2025.08.08–12','award',['第十八届中国大学生计算机设计大赛','18th Chinese Collegiate Computing Competition'],['全国二等奖','National second prize'],['团队作品《智农云鉴》进入物联网应用全国总决赛。我把 YOLOv8n 部署到 MaixCAM，针对弱光下识别不稳定的问题，加入图像预处理并在设备上反复测试。','Our agricultural monitoring system competed in the national IoT final. I deployed YOLOv8n to MaixCAM and tested image preprocessing on the device to improve low-light detection.'],'https://www.gpnu.edu.cn/info/1037/62841.htm'],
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
// Line fields respond to the pointer. Frames stop when the pointer settles.
function field(canvas,hero){
 const ctx=canvas.getContext('2d'),host=canvas.closest(hero?'.hero':'.feature');
 let pos=.5,goal=.5,raf=0;
 function draw(){
  const w=canvas.width,h=canvas.height;if(!w||!h)return;
  ctx.clearRect(0,0,w,h);
  const inks=hero?(dark?['#f5a6b2','#efbc8c']:['#9a2645','#b17b49']):['#ff91aa','#efc399','#ccc0ff'];
  inks.forEach((ink,k)=>{
   const gradient=ctx.createLinearGradient(0,0,w,0);
   gradient.addColorStop(0,'transparent');gradient.addColorStop(.17,ink);gradient.addColorStop(.8,ink);gradient.addColorStop(1,'transparent');
   ctx.strokeStyle=gradient;ctx.lineWidth=Math.max(.85,w/1250);
   for(let j=0;j<23;j++){
    const layer=j/22,ph=(pos-.5)*2+layer*2+k*2.1;
    ctx.globalAlpha=(hero?.13:.34)*(.42+.58*Math.sin(layer*Math.PI));ctx.beginPath();
    for(let i=0;i<=360;i++){
     const u=i/360,f=hero?(.9*Math.exp(-Math.pow(u-.23,2)*70)+.91*Math.exp(-Math.pow(u-.72,2)*68)):1-.86*Math.exp(-Math.pow(u-.5,2)*31);
     const y=(hero?.56:.5)+f*((hero?.20:.245)*Math.sin(u*16+ph)+.117*Math.sin(u*27-ph)+.039*Math.sin(u*44+ph));
     ctx.lineTo(u*w,y*h)
    }
    ctx.stroke()
   }
  })
 }
 function tick(){pos+=(goal-pos)*.12;draw();raf=Math.abs(goal-pos)>.002?requestAnimationFrame(tick):0}
 function move(p){if(reduced.matches)return;goal=p;if(!raf)raf=requestAnimationFrame(tick)}
 host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();move((e.clientX-r.left)/r.width)},{passive:true});
 host.addEventListener('pointerleave',()=>move(.5));host.addEventListener('pointerup',e=>{if(e.pointerType==='touch')move(.5)});
 function resize(){const dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(canvas.clientWidth*dpr);canvas.height=Math.round(canvas.clientHeight*dpr);draw()}
 new ResizeObserver(resize).observe(canvas);resize();return draw
}
const wave=field($('#signal'),true);field($('#evidence'),false);
let current='home';
function active(name){
 all('nav a').forEach(a=>{if(a.hash==='#'+name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
}
function mark(){
 if(current!=='home')return;
 active($('#work').getBoundingClientRect().top<Math.max(118,innerHeight*.45)||scrollY>45&&innerHeight+scrollY>=document.documentElement.scrollHeight-8?'work':'home')
}
function setTitle(){
 const titles={home:['多模态情感理解与具身智能','Multimodal AI & Robotics'],paper:['Affective-CoT','Affective-CoT'],journey:['经历与荣誉','Experience & Awards'],life:['实验室之外','Life'],balance:['平衡实验','Balance demo']};
 document.title=t('刘津铭','Jinming Liu')+' · '+t(...titles[current])+' | LauZeon'
}
function route(initial=false){
 const key=location.hash.slice(1),alias={projects:'work',robot:'work',research:'paper',example:'paper',honors:'journey',about:'home',moments:'life'},id=alias[key]||key;
 const prev=current;current=['paper','journey','life','balance'].includes(id)?id:'home';
 for(const d of [lightbox,contact])if(d.open)d.close();
 all('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==current);
 active(current==='paper'||current==='balance'||id==='work'?'work':current);setTitle();
 if(key==='connect')contact.showModal();
 if(key==='honors'){filter='award';render()}
 if(key==='journey'&&prev!==current){filter='all';render()}
 if(id==='work'||key==='example'){
  const target=key==='example'?$('#example'):$('#work');
  target.scrollIntoView({behavior:!initial&&prev===current&&!reduced.matches?'smooth':'instant'})
 }else window.scrollTo({top:0,behavior:'instant'});
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('hashchange',()=>route(false));addEventListener('scroll',mark,{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash&&a.href===location.href&&!e.defaultPrevented){e.preventDefault();route()}});
function theme(){
 root.dataset.theme=dark?'dark':'light';$('meta[name=theme-color]').content=dark?'#101013':'#fff';
 $('#theme').setAttribute('aria-pressed',String(dark));wave()
}
function translate(){
 root.lang=lang;items.forEach(e=>e.textContent=e.dataset[lang]);
 $('#lang').textContent=t('EN','中文');$('#lang').setAttribute('aria-label',t('Switch to English','切换为中文'));
 $('#theme').setAttribute('aria-label',t('切换外观','Toggle appearance'));$('nav').setAttribute('aria-label',t('主导航','Main navigation'));
 $('aside .filters').setAttribute('aria-label',t('筛选经历','Filter events'));$('.enlarge').setAttribute('aria-label',t('查看演出照片','Enlarge performance photo'));
 all('.close').forEach(b=>b.setAttribute('aria-label',t('关闭','Close')));
 setTitle();render();cue(selectedCue);arrows(document);save('lang',lang)
}
$('#lang').onclick=()=>{lang=t('en','zh');translate();if(query.searchParams.has('lang')){query.searchParams.set('lang',lang);query.hash=location.hash;history.replaceState({},'',query)}};
$('#theme').onclick=()=>{dark=!dark;save('theme',dark?'dark':'light');theme()};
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
