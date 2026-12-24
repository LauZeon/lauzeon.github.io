'use strict';
// Bibliographic fields follow the spelling and byline of each publication.
// Text for all views (including the copyable reference) comes from this one index.
window.createResearch = function ({t,read,save,reduced}) {
 const publications = [
  {
   id:'eeg', label:['单通道脑电','Single-channel EEG'], code:'EEG', stamp:'2026.11.12',
   field:['生物医学信号处理','Biomedical signal processing'],
   title:'Integrating wavelet signal processing and machine learning for EEG-based detection of brain diseases with representative channel selection',
   by:'Jia Wen Li, Xi Ming Ren, Jin Ming Liu, Wei Bin Lin, Yue Heng Peng, Yue Sheng Huang, Yue Yu, Shuang Zhang, Xin Liu, Rong Jun Chen',
   venue:'Technology and Health Care', cite:'Technology and Health Care. 2026. Online ahead of print.',
   issue:['在线发表 · PMID 43017924','Online ahead of print · PMID 43017924'],
   doi:'10.1177/09287329261504269', pdf:'https://journals.sagepub.com/doi/pdf/10.1177/09287329261504269',
   record:'https://pubmed.ncbi.nlm.nih.gov/43017924/', source:['PubMed 摘要','PubMed abstract'],
   note:['SAGE 全文可能需要机构权限。','SAGE may require institutional access.'],
   question:['只用一个脑电通道，能区分患者和对照组吗？','What can a single EEG channel tell us?'],
   method:['研究者用离散小波包变换把脑电拆成不同节律，再提取近似熵、节律能量比、C0 复杂度和过零率。比较六种分类器后，团队用决策树逐个评估通道，每次留出一位受试者的数据做测试。','Wavelet packets split EEG into rhythms. The team measured approximate entropy, energy ratio, C0 complexity and zero-crossing rate. After comparing six classifiers, they tested each channel with a decision tree, leaving one participant out at a time.'],
   finding:['三个公开数据集各自对应一项分类任务。精神分裂症和帕金森病任务都选出了 F4 通道，抑郁症任务选出了 Fp1。这三项准确率来自各数据集的交叉验证，不能直接用于判断个人是否患病。','Each public dataset covered one classification task. F4 was selected for schizophrenia and Parkinson’s disease, and Fp1 for depression. These are cross-validation results for separate datasets and cannot establish an individual diagnosis.'],
   stats:[['84.52%','SCHIZ · F4','SCHIZ · F4'],['86.54%','UNM · F4','UNM · F4'],['93.10%','MPHCE · Fp1','MPHCE · Fp1']],
   tint:'#3f6662', accent:'#edb96b'
  },
  {
   id:'ibc',label:['人体通信','Body communication'],code:'GC-IBC',stamp:'2026.07',
   field:['模拟电路与人体信道','Analog electronics and body channels'],
   title:'Design and Experimental Evaluation of an Analog Transceiver Circuit for Galvanic Coupling Intra-Body Communication',
   by:'Jiawen Li, Weidong Zhang, Shengzhao Xiao, Weibin Lin, Jinming Liu, Guanyuan Feng',
   venue:'Engineering Letters',cite:'Engineering Letters. 2026, 34(7), 2701–2709.',
   issue:['第 34 卷第 7 期 · 2701–2709 页','Vol. 34, no. 7 · pp. 2701–2709'],
   record:'https://www.engineeringletters.com/issues_v34/issue_7/index.html',source:['期刊目录','Journal issue'],
   pdf:'https://www.engineeringletters.com/issues_v34/issue_7/EL_34_7_19.pdf',
   question:['信号沿手臂传输，距离会怎样影响衰减？','What happens to a signal as it travels along a limb?'],
   method:['发射端用恒流源减小电极与皮肤接触阻抗变化带来的影响。接收端先放大两只电极之间的微弱电压差，再滤波并调节增益。团队先在电阻和阻容网络上验证电路，再对五位志愿者的前臂和小腿进行测量。','A constant-current transmitter compensates for changes at the skin–electrode interface. The receiver amplifies the voltage difference between electrodes, filters it and adjusts gain. The team tested resistive and RC loads, then took forearm and lower-leg measurements in five volunteers.'],
   finding:['在实验测量范围内，传输距离越长，信号衰减越大，两者呈近似线性关系。不同志愿者的衰减曲线斜率相近。论文还报告了发射电流误差和接收端增益，给出了收发电路的实测性能。','Within the distances tested, attenuation increased approximately linearly with electrode separation. The slopes were similar across the five participants. The paper also reports transmitter current error and measured receiver gain.'],
   stats:[['30–100 kHz','系统工作频段','Operating band'],['60.93 dB','接收端总增益约值','Approx. receiver gain'],['5','志愿者人数','Volunteers']],
   tint:'#914c40',accent:'#d9b38a'
  },
  {
   id:'prism-obi',label:['甲骨文识别','Oracle bone recognition'],code:'Prism-OBI',stamp:'2026.04.07',
   field:['计算机视觉与数字人文','Computer vision and digital humanities'],
   title:'Prism-OBI: a novel framework for oracle bone inscription recognition via visual perception and feature decoupling',
   by:'Jia Wen Li, Jia Rui He, Jing Ru Wu, Jin Ming Liu, Wei Bin Lin, Yue Sheng Huang, Lei Jun Wang, Ju Jian Lv, Xian Xian Zeng, Rong Jun Chen',
   venue:'npj Heritage Science',cite:'npj Heritage Science. 2026, 14, 218.',
   issue:['第 14 卷 · 文章编号 218','Vol. 14 · Article 218'],doi:'10.1038/s40494-026-02493-9',
   pdf:'https://www.nature.com/articles/s40494-026-02493-9.pdf',record:'https://www.nature.com/articles/s40494-026-02493-9',source:['期刊原文','Journal article'],
   question:['拓片上的裂纹和笔画，怎样分开？','How do you tell a crack from a stroke?'],
   method:['当拓片上的笔画已经模糊，骨面裂纹也可能被识别成字。Prism-OBI 把任务分成两步。先用多尺度特征和空间信息定位字形，尽量排除背景干扰，再把裁出的单字交给分类器区分相似字形。','Cracks in a rubbing can resemble faded strokes. Prism-OBI uses spatial cues and features at several scales to locate the characters and suppress background noise. A separate classifier then distinguishes similar shapes in the cropped images.'],
   finding:['定位阶段的 mAP50 为 91.21%。接入 ResNet-50 分类器后，整套流程的平均识别准确率为 83.64%。前者衡量能否找到字，后者还要求认对字。','The detector reached 91.21% mAP50. With ResNet-50 as the classifier, the complete pipeline achieved 83.64% average recognition accuracy. Finding a character and identifying it are measured separately.'],
   role:['我与 Wei Bin Lin 共同完成论文实验。','I conducted the experiments with Wei Bin Lin.'],
   stats:[['91.21%','定位 mAP50','Detection mAP50'],['83.64%','平均识别准确率','Mean recognition accuracy']],
   tint:'#735e43',accent:'#e7b678'
  },
  {
   id:'affective-cot',label:['多模态情感推理','Emotion reasoning'],code:'Affective-CoT',stamp:'2025.10',
   field:['多模态学习与情感计算','Multimodal learning and affective computing'],
   title:'Affective-CoT: Decomposing Multimodal Emotion Reasoning through a Hierarchical Cognitive Workflow',
   by:'Yuesheng Huang, Jinming Liu, Jiajia Chen, Yihang Lin, Yanmei Chen, Jianwei Dong',
   venue:'ACM Multimedia', cite:'Proceedings of the 33rd ACM International Conference on Multimedia (MM ’25). ACM, 2025, 13848–13855.',
   issue:['第 33 届 ACM 国际多媒体会议 · 13848–13855 页','33rd ACM International Conference on Multimedia · pp. 13848–13855'],
   doi:'10.1145/3746027.3762009',record:'https://dl.acm.org/doi/10.1145/3746027.3762009',source:['ACM 原文','ACM record'],
   pdf:'https://dl.acm.org/doi/epdf/10.1145/3746027.3762009',note:['ACM 阅读器可能需要登录。','The ACM reader may require sign-in.'],
   question:['嘴上说“我没事”，语气却很低落，该相信哪条线索？','“I’m fine.” What if the voice suggests otherwise?'],
   method:['Affective-CoT 把观察和推理分开。感知模型分别记录画面、声音和话语里的线索，语言模型再对照这些证据，判断它们在哪里相互支持、在哪里冲突，最后用自然语言描述情绪并解释判断依据。','Affective-CoT separates observation from inference. Perception models gather clues from video, voice and words. A language model weighs agreement and conflict across those clues, then describes the emotion and explains what supports the interpretation.'],
   finding:['团队在 MER 2025 描述式情感理解赛道获得第一名。这个任务要求模型用自己的话描述复杂情绪，让读者能对照原始片段，检查描述有没有遗漏关键线索。','The team placed first in the MER 2025 Descriptive Emotion Understanding challenge. The task asks for open-ended descriptions that readers can check against the original clip, including clues that a single emotion label might omit.'],
   role:['我负责约两万条视频样本的清洗和预处理。','I cleaned and preprocessed roughly 20,000 video samples.'],
   stats:[['MER 2025','描述式情感理解赛道','Descriptive Emotion Understanding'],['01','赛道排名','Challenge rank']],
   tint:'#513b49',accent:'#efae89'
  }
 ];
 const root=document.querySelector('#research'),view=root.querySelector('.reading'),back=root.querySelector('.back');
 const icon = (path)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
 const arrow=icon('M4 12h16m-7-7 7 7-7 7'),out=icon('M5 19 19 5M6 5h13v13');
 const grid=icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'),lines=icon('M3 5h18M3 12h18M3 19h18');
 const num=i=>String(i+1).padStart(2,'0');
 const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 // These four graphic motifs are decorative, not scientific recordings.
 function print(p,i){
  const art={
   eeg:()=>'<circle cx="280" cy="82" r="63" fill="var(--sun)" stroke="none"/>'+series(18,k=>{
    const wave=series(137,j=>{
     const x=j*3.6-50,u=x-(210+3*k),z=Math.exp(-u*u/5400),y=23+6.6*k+z*(28*Math.sin(u/14+k*.15)+10*Math.cos(u/6.2));
     return (j?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)
    });
    return '<path stroke="'+(k===8?'#281d17':k===7?'#fff3d7':'currentColor')+'" stroke-width="'+(k===8?2.4:1.2)+'" d="'+wave+'"/>'
   }),
   ibc:()=>'<g transform="translate(260 88) rotate(-21)">'+series(13,k=>'<rect x="'+(-97-k*6)+'" y="'+(-19-k*4.5)+'" rx="'+(19+k*4.5)+'" width="'+(194+12*k)+'" height="'+(38+k*9)+'"/>')+'<path stroke="var(--sun)" stroke-width="3.5" d="M-71 0H-31L-21 -14L-8 14L6 -14L20 14L30 0H69"/><g fill="var(--sun)" stroke="none"><circle cx="-76" r="11"/><circle cx="76" r="11"/></g></g>',
   'prism-obi':()=>'<g transform="rotate(-9 265 85)"><path fill="var(--sun)" stroke="none" d="M185 3L234 -13L312 0L350 39L330 73L348 86L301 160L253 182L170 133L192 83L177 52Z"/><g stroke="var(--tint)" stroke-width="1.7"><path d="M155 145l65 -61 29 -9 11 -20 25 -4 12 -70M210 96l-17 -38M259 56l-20 -24 -5 -33M286 51l17 20 29 7 18 30M323 74l17 -31M276 181l-7 -37 27 -13 8 -20 17 -8"/></g><g stroke="#382d21" stroke-width="5.5" stroke-linecap="square"><path d="M255 30Q269 78 249 133M221 56Q244 73 299 50M207 108L255 66L305 97M255 89L221 129M259 97L290 121"/></g></g><path stroke-width="2" d="M183 45V18H210M311 18H338V45M338 120V147H311M210 147H183V120"/>',
   'affective-cot':()=>'<circle cx="265" cy="83" r="66" fill="var(--sun)" stroke="none"/>'+series(13,k=>'<path stroke="'+(k<7?'currentColor':'#442f3a')+'" stroke-width="1.5" transform="translate('+(k*9-45)+' 0)" d="M190 -9 C246 2 252 18 253 53 Q252 61 266 77 Q277 88 259 90 L261 99 L255 104 L260 111 L254 117 Q260 134 231 131 Q207 125 202 180"/>')+'<g stroke="currentColor" stroke-width="2">'+series(14,k=>{const l=Math.sin(k*.63)*12+18;return '<path d="M'+(338+6*k)+' '+(102-l)+'v'+(2*l)+'"/>'})+'</g>'
  };
  return '<div class="r-print r-'+p.id+'" style="--tint:'+p.tint+';--sun:'+p.accent+'" aria-hidden="true"><svg viewBox="0 0 400 164" preserveAspectRatio="xMidYMid slice"><g>'+art[p.id]()+'</g></svg><span>'+num(i)+'</span><b>'+p.code+'</b></div>'
 }
 const deep=p=>'#research/'+p.id;
 const authors=p=>p.by.replace(/Jin ?[Mm]ing Liu/,'<strong>$&</strong>');
 const source=p=>p.doi?'https://doi.org/'+p.doi:p.pdf;
 const reference=p=>p.by+'. '+p.title+'. '+p.cite+' '+source(p);
 const external=(url,txt,cls='',label='')=>'<a target="_blank" rel="noopener noreferrer" class="'+cls+'" href="'+url+'"'+(label?' aria-label="'+label+'" title="'+label+'"':'')+'>'+txt+out+'</a>';
 const pdf=p=>external(p.pdf,'PDF','r-pdf',t('打开 ','Open ')+p.code+' PDF'+(p.note?' · '+t(...p.note):''));
 let mode=read('shelf')==='list'?'list':'grid',selected=null,lastScroll=0;
 const dom=s=>view.querySelector(s);
 const title=()=>selected?t(...selected.label):t('研究领域','Research');
 function catalogue(){
  const buttons=[['grid',grid,t('图览','Gallery')],['list',lines,t('列表','List')]];
  const tabs=buttons.map(([k,svg,label])=>'<button type="button" data-layout="'+k+'" aria-pressed="'+(mode===k)+'">'+svg+label+'</button>').join('');
  const cards=publications.map((p,i)=>{
   const label=t(...p.label);
   return '<article class="r-entry"><a class="r-open" href="'+deep(p)+'">'+print(p,i)+'<div class="r-caption"><div class="r-entry-title"><h3>'+label+'</h3>'+arrow+'</div><span class="r-fulltitle" lang="en">'+p.title+'</span><div class="r-small">'+p.venue+' · '+p.stamp.slice(0,4)+'</div></div></a>'+pdf(p)+'</article>'
  }).join('');
  view.innerHTML='<div class="r-head"><h2 tabindex="-1">'+t('论文目录','Publications')+' <sup>04</sup></h2><div class="r-views" role="group" aria-label="'+t('显示方式','View as')+'">'+tabs+'</div></div><div class="r-shelf" data-mode="'+mode+'">'+cards+'</div>';
  for(const b of view.querySelectorAll('[data-layout]'))b.onclick=()=>{
   if(mode===b.dataset.layout)return;
   mode=b.dataset.layout;save('shelf',mode);
   dom('.r-shelf').dataset.mode=mode;
   for(const x of view.querySelectorAll('[data-layout]'))x.setAttribute('aria-pressed',String(x===b));
   reveal(dom('.r-shelf'),1)
  }
 }
 function detail(p){
  const i=publications.indexOf(p),next=publications[(i+1)%publications.length],prev=publications[(i+publications.length-1)%publications.length];
  const role=p.role?'<p class="r-role">'+t(...p.role)+'</p>':'';
  const stats=p.stats.map(([x,cn,en])=>'<div><dt>'+t(cn,en)+'</dt><dd>'+x+'</dd></div>').join('');
  const doi=p.doi?external(source(p),'DOI · '+p.doi,'r-doi'):'';
  const project=p.id==='affective-cot'?'<a class="r-feature" href="#paper">'+t('进入情感推理展厅','Visit the emotion gallery')+arrow+'</a>':'';
  view.innerHTML='<div class="r-detail"><div class="r-top"><a href="#research">'+grid+t('论文目录','Publications')+'</a><span>'+num(i)+' / 04</span></div>'+
    '<article><div class="r-heading"><div><div class="r-hint">'+t(...p.field)+'</div><h2 tabindex="-1">'+t(...p.label)+'</h2><div class="r-journal">'+p.venue+' · '+p.stamp+'</div></div>'+print(p,i)+'</div>'+
    '<h3 class="r-question">'+t(...p.question)+'</h3><p>'+t(...p.method)+'</p><dl class="r-stats">'+stats+'</dl><p>'+t(...p.finding)+'</p>'+role+project+
    '<div class="r-record"><h3 lang="en">'+p.title+'</h3><p class="r-authors" lang="en">'+authors(p)+'</p><p>'+p.venue+' · '+p.stamp+' · '+t(...p.issue)+'</p>'+doi+
    '<div class="r-sources">'+pdf(p)+external(p.record,t(...p.source))+'<button type="button" class="r-cite">'+icon('M8 8h12v13H8zM5 16H3V3h12v2')+'<span aria-live="polite">'+t('复制引用','Copy citation')+'</span></button></div>'+
    (p.note?'<small>'+t(...p.note)+'</small>':'')+'<p class="r-fallback" lang="en" hidden></p></div></article>'+
    '<div class="r-ends"><a href="'+deep(prev)+'">'+arrow+'<span>'+prev.code+'</span></a><a href="'+deep(next)+'"><span>'+next.code+'</span>'+arrow+'</a></div></div>';
  const b=dom('.r-cite'),status=b.querySelector('span');
  b.onclick=async()=>{
   try{await navigator.clipboard.writeText(reference(p));status.textContent=t('已复制','Copied')}
   catch{
    const text=dom('.r-fallback');text.hidden=false;text.textContent=reference(p);
    const range=document.createRange(),selection=getSelection();range.selectNodeContents(text);selection.removeAllRanges();selection.addRange(range);
    status.textContent=t('已选中，请复制','Selected, copy now')
   }
   setTimeout(()=>status.textContent=t('复制引用','Copy citation'),2300)
  }
 }
 function reveal(el,sign){
  if(!el.animate||reduced.matches||document.hidden)return;
  el.animate([{opacity:0,transform:'perspective(1300px) translate3d('+(sign*2.6)+'vw,0,-48px) rotateY('+(-sign*3)+'deg)'},{opacity:1,transform:'none'}],{duration:440,easing:'cubic-bezier(.21,.78,.16,1)'})
 }
 function render(){
  back.href=selected?'#research':'#home';
  back.querySelector('span').textContent=selected?t('返回目录','Publications'):t('返回首页','Home');
  if(selected)detail(selected);else catalogue()
 }
 function show(key,inside){
  const old=selected;
  selected=publications.find(p=>deep(p)==='#'+key)||null;
  if(!inside)lastScroll=0;
  else if(!old&&selected)lastScroll=window.scrollY;
  render();
  if(!inside)return;
  const restore=old&&!selected;
  const focus=restore?dom('a[href="'+deep(old)+'"]'):dom('h2');
  window.scrollTo({top:restore?lastScroll:0,behavior:'instant'});
  focus?.focus({preventScroll:true});
  if(restore&&focus&&(focus.getBoundingClientRect().top<0||focus.getBoundingClientRect().bottom>innerHeight))focus.scrollIntoView({block:'center',behavior:'instant'});
  reveal(view,restore?-1:1)
 }
 return {show,title,translate:render}
};
