'use strict';
window.createProjects = function (options) {
 const {t}=options;
 const projects=[
  {
   id:'robot',topic:'eng',label:['双轮足机器人','Wheel-legged robot'],short:['双轮足机器人','Robotics'],code:'Wheel-Legged',
   field:['具身智能 · 毕业设计','Embodied AI · Graduation project'],
   note:['实体样机 · 交互式 3D 拆解','Working prototype · Exploded 3D view'],
   summary:['从顶部雷达到轮腿连杆，拆开七组结构，对照样机实拍。','Explore seven assemblies, from LiDAR to wheel linkages, alongside prototype photos.'],
   tint:'#535e4e',accent:'#efb868'
  },
  {
   id:'paper',topic:'ai',label:['Affective-CoT','Affective-CoT'],short:['情感推理','Affective-CoT'],code:'Affective-CoT',
   field:['多模态情感推理 · 论文第二作者','Emotion reasoning · Second author'],
   note:['ACM MM 2025 · MER 描述赛道全球冠军','ACM MM 2025 · MER DES winner'],
   summary:['一句“我没事”，加上语气和画面之后，理解会改变吗？','How does “I’m fine” change when you add tone of voice and a facial expression?'],
   motif:'affective-cot',tint:'#513b49',accent:'#efae89'
  },
  {
   id:'embodied',topic:'ai',label:['情感理解与具身交互','Emotion-aware robotics'],short:['具身交互','Interaction'],code:'Interaction',
   field:['人机交互 · 2026.07','Human–robot interaction · 2026.07'],
   note:['2026 计设 · 全国一等奖','2026 Computing Competition · National 1st'],
   credit:['第十九届中国大学生计算机设计大赛 · 全国一等奖','19th Chinese Collegiate Computing Competition · National first prize'],
   summary:['结合语气、停顿和手势，探索机器人何时回应、何时停下。','Explore when a robot should respond or pause based on speech and gestures.'],
   tint:'#914c40',accent:'#f1b481'
  },
  {
   id:'avatar',topic:'ai',label:['数字人角色设计','Digital human design'],short:['数字人','Avatar'],code:'Avatar',
   field:['角色设计 · 2026.03','Character design · 2026.03'],
   note:['多视角设定与表情设计 · 2026','Turnarounds and facial expressions · 2026'],
   credit:['角色设定 · 全身三视图与面部细节','Character study · Turnarounds and facial details'],
   summary:['用三套全身视图和两组头部特写，对照人物的比例与表情。','Compare proportions and expressions in three body turnarounds and two facial studies.'],
   tint:'#735e43',accent:'#e9bb87'
  },
  {
   id:'agri',topic:'agri',label:['智农云鉴','Smart agriculture'],short:['智农云鉴','AgriTech'],code:'AgriTech',
   field:['智慧农业与区块链 · 2025.08','Smart farming and blockchain · 2025.08'],
   note:['2025 计设 · 全国二等奖','2025 Computing Competition · National 2nd'],
   credit:['第十八届中国大学生计算机设计大赛 · 全国二等奖','18th Chinese Collegiate Computing Competition · National second prize'],
   summary:['将田间巡检的图像识别结果关联到农产品批次，追溯生产与流通记录。','Link field observations to produce batches and trace them through the supply chain.'],
   tint:'#3f6662',accent:'#eabd6c'
  },
  {
   id:'tracking',topic:'eng',label:['运动小车与视觉云台','Mobile vision platform'],short:['视觉云台','Tracking'],code:'Tracking',
   field:['视觉跟踪与运动控制 · 2025.07–08','Visual tracking and motion control · 2025.07–08'],
   note:['全国大学生电子设计竞赛 · 广东赛区三等奖','Electronic Design Contest · Guangdong 3rd'],
   credit:['全国大学生电子设计竞赛 · 广东赛区三等奖','National Undergraduate Electronics Design Contest · Guangdong third prize'],
   summary:['比较静止和行驶两种状态，排查车体振动与转向引起的跟踪偏差。','Compare tracking at rest and in motion to isolate errors from vibration and turns.'],
   tint:'#485760',accent:'#e7a574'
  },
  {
   id:'rescue',topic:'eng',label:['越障救援机器人','Rescue robot'],short:['越障救援','Rescue'],code:'Rescue',
   field:['机械臂设计与调试 · 2024.10','Robot arm design and tuning · 2024.10'],
   note:['广东省工科赛 · 省级二等奖','Engineering Skills · Provincial 2nd'],
   credit:['广东省工科大学生实验综合技能竞赛 · 省级二等奖','Guangdong Engineering Laboratory Skills Competition · Provincial second prize'],
   summary:['让机械臂越过障碍，抓住容易滚动的球体，再把它放到指定位置。','Reach past obstacles, grasp a rolling ball and place it on a target.'],
   tint:'#7f483b',accent:'#ffc06f'
  }
 ];
 return window.createCatalogue(options,{
  root:document.querySelector('#work'),records:projects,label:['作品目录','Projects'],
  topics:{all:['全部作品','All projects'],eng:['机器人与控制','Robotics'],ai:['情感与交互','Interaction'],agri:['智慧农业','AgriTech']},
  link:p=>'#'+p.id,caption:p=>t(...p.note),summary:p=>t(...p.summary),heading:p=>t(...(p.credit||p.note)),
  renderBody(content,p){
   for(const section of content.children)section.hidden=section.id!==p.id;
  }
 });
};
