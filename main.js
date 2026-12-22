(() => {
  "use strict";
  const doc = document.documentElement;
  doc.classList.add("js");
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
  const storage = {
    get(k){try {return localStorage.getItem(k)}catch{return null}},
    set(k,v){try {localStorage.setItem(k,v)}catch{}}
  };
  let lang = storage.get("lz-lang") === "zh" ? "zh" : "en", filter = "all";
  const translatable = $$("[data-zh]");
  translatable.forEach(el=>el.dataset.en=el.textContent);
  const awards = [
    [2025,"international","MER Challenge · DES Track","MER25 全球多模态情感识别锦标赛 DES 赛道","World Champion","全球第一"],
    [2025,"national","18th China College Student Computer Design Competition","第十八届中国大学生计算机设计大赛","National Second Prize","全国二等奖"],
    [2024,"national","4th National College Student Technology Innovation & Entrepreneurship Competition","第四届全国大学生技术创新创业大赛","National First Prize · 1st Place","全国一等奖（全国第一）"],
    [2025,"national","Greater Bay Area IT Application System Development Competition","粤港澳 IT 应用系统开发大赛","National Grand Prize","全国特等奖"],
    [2025,"national","National College Student Olympic Mathematics Competition","全国大学生奥林匹克数学竞赛","National First Prize","全国一等奖"],
    [2025,"national","DigitalCup College Student Innovation & Entrepreneurship Competition","“DigitalCup”大学生创新创业大赛","National Second Prize","全国二等奖"],
    [2025,"national","4th National College Student Technology Innovation & Entrepreneurship Competition","第四届全国大学生技术创新创业大赛","National Third Prize","全国三等奖"],
    [2025,"national","National College Student High Technology Competition","全国大学生高新技术竞赛","National Third Prize","全国三等奖"],
    [2024,"provincial","Guangdong Engineering Student Practical Skills Competition","广东省工科大学生实践综合技能竞赛","Provincial Second Prize","省级二等奖"],
    [2025,"provincial","National Undergraduate Electronics Design Contest · Guangdong","全国电子设计大赛广东赛区","Provincial Third Prize","省级三等奖"],
    [2025,"provincial","Greater Bay Area IT Application System Development Competition","粤港澳 IT 应用系统开发大赛","Provincial First Prize","省级一等奖"]
  ];
  function renderAwards(){
    const list=$("#awardlist");list.replaceChildren();
    const visible=awards.filter(a=>filter==="all"||a[1]===filter);
    visible.forEach(a=>{
      const row=document.createElement("div");row.className="award-row";
      const year=document.createElement("span");year.className="award-year";year.textContent=a[0];
      const name=document.createElement("span");name.className="award-name";name.textContent=a[lang==="zh"?3:2];
      const prize=document.createElement("span");prize.className="award-prize";prize.textContent=a[lang==="zh"?5:4];
      row.append(year,name,prize);list.append(row);
    });
  }
  function updateLanguage(){
    doc.lang=lang;
    translatable.forEach(el=>el.textContent=el.dataset[lang]);
    $("#lang").textContent=lang==="en"?"中文":"EN";
    $("#lang").setAttribute("aria-label",lang==="en"?"切换到中文":"Switch to English");
    storage.set("lz-lang",lang);renderAwards();
  }
  $("#lang").addEventListener("click",()=>{lang=lang==="en"?"zh":"en";updateLanguage()});
  updateLanguage();
  const themeBtn=$("#theme");
  function setTheme(theme){
    doc.dataset.theme=theme;
    themeBtn.setAttribute("aria-label",theme==="dark"?"Switch to light theme":"Switch to dark theme");
    themeBtn.setAttribute("aria-pressed",String(theme==="dark"));
    storage.set("lz-theme",theme);
    $('meta[name="theme-color"]').content=theme==="dark"?"#0e0e10":"#f8f8fa";
  }
  setTheme(storage.get("lz-theme")==="dark"?"dark":"light");
  themeBtn.addEventListener("click",()=>setTheme(doc.dataset.theme==="dark"?"light":"dark"));
  const menu=$("#menu"), nav=$(".navlinks");
  function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}
  menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
  $$(".navlinks a").forEach(a=>a.addEventListener("click",closeMenu));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
  $$(".filter").forEach(b=>b.addEventListener("click",()=>{
    filter=b.dataset.filter;
    $$(".filter").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b))});
    renderAwards();
  }));
  $$(".filter").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter==="all")));
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  if("IntersectionObserver" in window&&!reduced.matches){
    const appear=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");appear.unobserve(e.target)}})},{threshold:.09,rootMargin:"0px 0px -10px 0px"});
    $$(".reveal").forEach(x=>appear.observe(x));
  }else $$(".reveal").forEach(x=>x.classList.add("visible"));
  const sections=$$(".section[id]");
  const launch=$('.launch'), stage=$('.launch-stage'), next=$('#scene-next'), nextLabel=$('#scene-next-label');
  const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
  const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
  let launchProgress=0,lastPhase='', ticking=false;
  function motion(){
    if(!launch||!stage)return;
    const mobile=innerWidth<=760;
    const travel=Math.max(1,launch.offsetHeight-stage.offsetHeight);
    launchProgress=reduced.matches?0:clamp((parseFloat(getComputedStyle(doc).getPropertyValue('--nav-h'))-launch.getBoundingClientRect().top)/travel);
    const p=launchProgress, firstOut=smooth(.10,.48,p), night=smooth(.12,.67,p), secondIn=smooth(.43,.83,p), shift=smooth(.03,.89,p);
    const artX=mobile?0:Math.min(innerWidth*.24,320)*shift;
    const artY=mobile?-Math.min(stage.offsetHeight*.20,158)*shift:-40*shift;
    const phase=p>.50?'night':'day';
    const vars={
      '--intro-alpha':1-firstOut,'--night-alpha':night,'--second-alpha':secondIn,
      '--intro-y':(-42*firstOut)+'px','--dark-y':(38*(1-secondIn))+'px',
      '--art-scale':1+(mobile?.20:.34)*shift,'--art-x':artX+'px','--art-y':artY+'px',
      '--art-glow':(.65*(1-night)),'--art-night':night
    };
    for(const [k,v] of Object.entries(vars))launch.style.setProperty(k,v);
    if(lastPhase!==phase){
      lastPhase=phase;launch.dataset.phase=phase;
      const dots=$$('.scene-dot');dots.forEach((d,i)=>d.classList.toggle('active',i===(phase==='day'?0:1)));
      nextLabel.dataset.en=phase==='day'?'Scroll to discover':'Continue';
      nextLabel.dataset.zh=phase==='day'?'向下探索':'继续探索';
      nextLabel.textContent=nextLabel.dataset[lang];
      $('.launch-second').setAttribute('aria-hidden',String(phase==='day'));
      $('.launch-side').setAttribute('aria-hidden',String(phase==='night'));
    }
  }
  next.addEventListener('click',()=>{
    if(reduced.matches||launchProgress>.5){$('#about').scrollIntoView({behavior:reduced.matches?'auto':'smooth'});return;}
    const y=launch.offsetTop-parseFloat(getComputedStyle(doc).getPropertyValue('--nav-h'))+(launch.offsetHeight-stage.offsetHeight)*.91;
    window.scrollTo({top:y,behavior:'smooth'});
  });
  const counterElements=$$('.metric[data-count]');
  if('IntersectionObserver' in window&&!reduced.matches){
    const countObs=new IntersectionObserver(entries=>entries.forEach(e=>{
      if(!e.isIntersecting)return;countObs.unobserve(e.target);
      const el=e.target,target=Number(el.dataset.count),prefix=el.dataset.prefix||'',begin=performance.now();
      const frame=t=>{const p=clamp((t-begin)/650);el.textContent=prefix+Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(frame)};
      requestAnimationFrame(frame);
    }),{threshold:.5});counterElements.forEach(el=>countObs.observe(el));
  }

  function scrollUpdate(){
    const y=window.scrollY,max=document.documentElement.scrollHeight-window.innerHeight;
    $(".reading-progress").style.width=(max>0?Math.min(100,y/max*100):0)+"%";
    let active="";
    sections.forEach(s=>{if(s.getBoundingClientRect().top<=window.innerHeight*.36)active=s.id;});
    $$(".navlinks a").forEach(a=>a.classList.toggle("active",a.hash==="#"+active));
    motion();
    ticking=false;
  }
  window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(scrollUpdate);ticking=true}},{passive:true}); window.addEventListener("resize",scrollUpdate);scrollUpdate();
  const details = {
    paper:{
      title:"Affective-CoT", type:"ACM MULTIMEDIA 2025 · SECOND AUTHOR",
      en:"Decomposing Multimodal Emotion Reasoning through a Hierarchical Cognitive Workflow. The approach separates visual, acoustic and textual perception from high-level reasoning, with structured evidence, conflict detection and interpretable emotion descriptions.",
      zh:"面向多模态情绪推理的层次化认知工作流：将视觉、音频和文本的感知与高层推理解耦，以结构化证据和冲突检测帮助生成可解释的情绪描述。",
      enItems:["Published in ACM Multimedia 2025 (pp. 13848–13855).","MER 2025 Challenge: first place, DES track.","Authors: Yuesheng Huang, Jinming Liu, Jiajia Chen, Yihang Lin, Yanmei Chen, Jianwei Dong."],
      zhItems:["发表于 ACM Multimedia 2025（13848–13855 页）。","MER 2025 Challenge DES 赛道全球第一。","作者：Yuesheng Huang、Jinming Liu、Jiajia Chen、Yihang Lin、Yanmei Chen、Jianwei Dong。"],
      image:"assets/research-poster.webp",link:"https://doi.org/10.1145/3746027.3762009"
    },
    agri:{
      title:"Smart Agriculture",zhTitle:"智农云鉴",type:"AIoT · COMPUTER VISION",
      en:"An intelligent agricultural monitoring and traceability system, with a focus on combining visual perception, embedded computing and IoT sensing in practical agricultural environments.",
      zh:"以农业实际产业场景为导向，融合视觉感知、嵌入式计算与物联感知，探索智能监控及产业链溯源。",
      enItems:["YOLOv11n and RT-Thread-based monitoring.","IoT sensing and intelligent prediction components.","Recognized in the 2025 China College Student Computer Design Competition."],
      zhItems:["基于 YOLOv11n 与 RT-Thread 的监控方案。","融合物联网感知与智能预测模块。","获 2025 年第十八届中国大学生计算机设计大赛相关奖项。"],
      image:"assets/agriculture-device.webp"
    },
    hardware:{
      title:"Robotics & Hardware",zhTitle:"智能硬件实践",type:"ROBOTICS · EMBEDDED SYSTEMS",
      en:"Hands-on engineering experiences across robotics, electronics, embedded systems and system integration. Competition practice has provided opportunities to work on real prototypes and collaborate under practical constraints.",
      zh:"机器人、电子设计、嵌入式系统及系统集成的实践经历。在真实原型与竞赛中探索工程实现、调试和团队合作。",
      enItems:["2024 Guangdong engineering practical skills competition.","2025 National Undergraduate Electronics Design Contest (Guangdong division).","Prototype development and hardware/software integration."],
      zhItems:["2024 年广东省工科大学生实践综合技能竞赛。","2025 年全国电子设计大赛广东赛区。","原型开发及软硬件集成实践。"],
      image:"assets/robot-lab-photo.webp"
    },
    robot:{
      title:"Wheel-Legged Robot",zhTitle:"双轮足机器人",type:"EMBODIED AI · PLANNED RESEARCH",
      en:"A simulation-first research direction for a two-wheel-legged robot, investigating reinforcement-learning control and low-cost physical prototyping. This is an intended research direction, not a completed system.",
      zh:"面向双轮足机器人的仿真优先研究方向，拟探索强化学习控制与低成本实物原型。该项目为计划开展的研究，而非已完成成果。",
      enItems:["Build a two-wheel-legged mechanical and simulation model.","Explore balance and locomotion with reinforcement learning.","Develop a visual simulation and monitoring interface."],
      zhItems:["建立双轮足机械结构与仿真模型。","探索强化学习平衡与运动控制。","构建可视化仿真与监测界面。"], image:"assets/robot-concept.png"
    }
  };
  const detailDialog=$("#detail-dialog"), galleryDialog=$("#gallery-dialog");
  function showDetails(key){
    const d=details[key];if(!d)return;
    const title=lang==="zh"?(d.zhTitle||d.title):d.title;
    const description=d[lang], items=d[lang+"Items"];
    $("#dialog-content").innerHTML='<div class="section-label">'+d.type+'</div><h2>'+title+'</h2><p>'+description+'</p>'+(d.image?'<img alt="'+title+'" src="'+d.image+'">':'')+'<h3>'+(lang==="zh"?"研究与实践要点":"Highlights")+'</h3><ul>'+items.map(i=>"<li>"+i+"</li>").join("")+'</ul>'+(d.link?'<a class="primary" href="'+d.link+'" target="_blank" rel="noopener">'+(lang==="zh"?"访问论文":"View publication")+'</a>':'');
    detailDialog.showModal();detailDialog.scrollTop=0;
  }
  $$("[data-detail]").forEach(b=>b.addEventListener("click",()=>showDetails(b.dataset.detail)));
  $$("[data-gallery]").forEach(b=>b.addEventListener("click",()=>{
    const caption=lang==="zh"?(b.dataset.captionZh||b.dataset.caption):b.dataset.caption;
    $("#zoom-image").src=b.dataset.gallery;$("#zoom-image").alt=caption;
    $("#zoom-caption").textContent=caption;galleryDialog.showModal();
  }));
  [detailDialog,galleryDialog].forEach(d=>{
    $(".dialog-close",d).addEventListener("click",()=>d.close());
    d.addEventListener("click",e=>{if(e.target===d)d.close()});
  });
})();
