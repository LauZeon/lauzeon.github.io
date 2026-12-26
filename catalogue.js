'use strict';
// Project and publication cards share their layout, artwork and reading controls.
window.createCatalogue = function ({t,read,save,reduced}, config) {
 const {root, records, link, caption, summary, heading, renderBody, extra, topics}=config;
 const view=root.querySelector('.reading'),back=root.querySelector('.back');
 const content=view.querySelector('.r-content');
 const container=(cls)=>{const node=document.createElement('div');node.className=cls;return node};
 const index=container('r-index'),detail=container('r-detail'),intro=container('r-intro'),ends=container('r-ends');
 detail.append(intro,content,ends);
 view.replaceChildren(index,detail);
 const icon = (path)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
 const arrow=icon('M4 12h16m-7-7 7 7-7 7');
 const grid=icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'),lines=icon('M3 5h18M3 12h18M3 19h18');
 const num=i=>String(i).padStart(2,'0');
 const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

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
   'affective-cot':()=>'<circle cx="265" cy="83" r="66" fill="var(--sun)" stroke="none"/>'+series(13,k=>'<path stroke="'+(k<7?'currentColor':'#442f3a')+'" stroke-width="1.5" transform="translate('+(k*9-45)+' 0)" d="M190 -9 C246 2 252 18 253 53 Q252 61 266 77 Q277 88 259 90 L261 99 L255 104 L260 111 L254 117 Q260 134 231 131 Q207 125 202 180"/>')+'<g stroke="currentColor" stroke-width="2">'+series(14,k=>{const l=Math.sin(k*.63)*12+18;return '<path d="M'+(338+6*k)+' '+(102-l)+'v'+(2*l)+'"/>'})+'</g>',
   // A twin-wheel chassis with the sensor window and two opposed grippers.
   robot:()=>'<circle cx="267" cy="82" r="67" fill="var(--sun)" stroke="none"/>'+
    series(7,k=>'<ellipse cx="267" cy="34" rx="'+(44+14*k)+'" ry="'+(10+6*k)+'" opacity=".8"/>')+
    '<g transform="translate(267 0)" stroke="#28342e" stroke-width="2.1" fill="var(--tint)">'+
    '<path fill="var(--lit)" d="M-9 29v-6a9 9 0 0 1 18 0v6M-15 35v-7h30v7"/>'+
    '<rect x="-31" y="33" width="62" height="21" rx="6" fill="var(--lit)"/><rect x="-26" y="39" width="52" height="9" rx="5"/>'+
    '<path fill="var(--lit)" d="M-26 54h52l6 16v42h-64V70Z"/><path d="M-32 69h64M-17 103h34" fill="none"/>'+
    series(2,k=>'<g transform="scale('+(k?1:-1)+' 1)"><circle cx="17" cy="43.5" r="2.5" fill="var(--sun)" stroke="none"/>'+
     '<path d="M32 72h30v10H32zM58 71l14-17 5 4-12 18M72 54l-1-14 13-5-6 9 2 7 8 2 10-5-9 12-12-2" fill="var(--lit)"/>'+
     '<circle cx="61" cy="77" r="7"/><path d="M31 97l15 11-11 26h-7l10-24-11-7Z" fill="var(--lit)"/>'+
     '<circle cx="30" cy="99" r="5"/><rect x="23" y="122" width="17" height="31" rx="7"/><path d="M29 124v27m5-27v27" stroke="var(--lit)" stroke-width="1.2"/></g>')+'</g>',
   embodied:()=>'<circle cx="266" cy="82" r="61" fill="var(--sun)" stroke="none"/>'+
    series(9,k=>'<path transform="translate('+(-k*7)+' 0)" d="M238 -12Q183 10 207 59L225 81Q228 87 216 88L216 99L211 104L218 111Q219 138 192 132L182 177"/>')+
    series(9,k=>'<path transform="translate('+(k*7)+' 0)" d="M351 -12V19L308 27Q299 29 299 44V67L283 88L297 91V120L324 125V175"/>')+
    '<g stroke="#342a23" stroke-width="2.5">'+series(13,k=>{const h=[4,10,15,7,20,30,15,8,18,11,5,10,3][k];return '<path d="M'+(231+3.75*k)+' '+(82-h)+'v'+h*2+'"/>'})+'</g><path stroke="var(--sun)" stroke-width="4" d="M303 58h48"/>',
   avatar:()=>'<circle cx="266" cy="82" r="66" fill="var(--sun)" stroke="none"/>'+
    '<g transform="translate(264 84) rotate(-9)" stroke="#423932" stroke-width="1.55">'+
    series(15,k=>{const a=k-7;return '<path d="M0 -70 C'+(a*10)+' -70 '+(a*10.6)+' -47 '+(a*10)+' 0 Q'+(a*9)+' 59 0 71"/>'})+
    series(10,k=>{const w=[40,60,68,70,69,65,59,50,37,21][k],y=k*13-62;return '<path d="M-'+w+' '+y+'Q0 '+(y+22)+' '+w+' '+y+'"/>'})+
    '</g><path d="M147 82H398M266 0V164" stroke-dasharray="3 4"/><path stroke-width="2.2" d="M190 46V13H223M310 13H343V46M343 118V151H310M223 151H190V118"/>',
   agri:()=>'<circle cx="276" cy="77" r="58" fill="var(--sun)" stroke="none"/>'+
    '<g fill="var(--tint)" stroke="#213e34" stroke-width="2"><path d="M266 111Q250 47 335 27Q342 104 266 111ZM266 111Q212 111 200 57Q265 56 266 111Z"/></g>'+
    '<path stroke-width="2" d="M266 149V105Q282 78 326 38M266 111L209 63"/>'+
    series(11,k=>'<path d="M128 '+(83+k*7)+'Q232 '+(91+k*10)+' 316 '+(185+k*9)+'M265 '+(131+k*10)+'Q327 '+(86+k*9)+' 418 '+(88+k*6)+'"/>')+
    '<path d="M155 23H194V41H232" stroke-width="2"/><circle cx="155" cy="23" r="4" fill="var(--lit)"/><circle cx="232" cy="41" r="4" fill="var(--lit)"/>',
   tracking:()=>'<g transform="translate(271 82)">'+series(9,k=>'<circle r="'+(28+k*9)+'" opacity="'+(1-.055*k)+'"/>')+
    '<circle r="47" stroke="none" fill="var(--sun)"/><g stroke="#352d25" stroke-width="2">'+
    series(6,k=>'<path transform="rotate('+(k*60)+')" d="M0 -16L40 24"/>')+
    '<circle r="16" fill="var(--tint)"/></g>'+
    '<path stroke-width="3" d="M-93-22V-64H-51M51-64H93V-22M93 22V64H51M-51 64H-93V22"/>'+
    '<path stroke-width="1.8" d="M-137 0H-56M56 0H145M0-56V-89M0 56V89M-7 0H7M0-7V7"/></g>',
   rescue:()=>'<g transform="translate(268 91) rotate(24)">'+
    series(8,k=>'<circle r="'+(48+k*9)+'" opacity=".62"/>')+
    '<circle cy="13" r="29" fill="var(--sun)" stroke="none"/>'+
    '<g stroke-width="2.5" fill="var(--tint)"><rect x="-14" y="-120" width="28" height="71"/><rect x="-38" y="-61" width="76" height="26" rx="4"/>'+
    series(2,k=>'<g transform="scale('+(k?1:-1)+' 1)"><path d="M19-42L42-9 32 19 43 23 57-11 30-51Z"/><circle cx="26" cy="-48" r="8" fill="var(--lit)"/><circle cx="49" cy="-11" r="5" fill="var(--sun)"/></g>')+
    '</g></g>'

 };
 function print(p) {
  const key=p.motif||p.id;
  return '<div class="r-print r-'+key+'" style="--tint:'+p.tint+';--sun:'+p.accent+'" aria-hidden="true"><svg viewBox="0 0 400 164" preserveAspectRatio="xMidYMid slice"><g>'+art[key]()+'</g></svg><span>'+num(records.indexOf(p)+1)+'</span><b>'+p.code+'</b></div>';
 }
 let selected=null,topic='all',lastScroll=0;
 let mode=read('shelf')==='list'?'list':'grid';
 const dom=s=>view.querySelector(s);
 const visible=()=>records.filter(p=>topic==='all'||p.topic===topic);
 const label=()=>t(...config.label);
 function reveal(el,sign=1){
  if(!el.animate||reduced.matches||document.hidden)return;
  el.animate([{opacity:0,transform:'translateX('+(sign*16)+'px)'},{opacity:1,transform:'none'}],
   {duration:390,easing:'cubic-bezier(.21,.78,.16,1)'});
 }
 function renderCards(){
  const filtered=visible();
  dom('.r-head sup').textContent=num(filtered.length);
  dom('.r-shelf').innerHTML=filtered.map(p=>
   '<article class="r-entry"><a class="r-open" href="'+link(p)+'">'+print(p)+
   '<div class="r-caption"><div class="r-entry-title"><h3>'+t(...p.label)+'</h3>'+arrow+'</div>'+
   '<span class="r-fulltitle"'+(extra?' lang="en"':'')+'>'+summary(p)+'</span>'+
   '<div class="r-small">'+caption(p)+'</div></div></a>'+(extra?extra(p):'')+'</article>'
  ).join('');
 }
 function catalogue(){
  mode=read('shelf')||mode;
  const buttons=[['grid',grid,t('图览','Gallery')],['list',lines,t('列表','List')]];
  const tabs=buttons.map(([k,svg,txt])=>'<button type="button" data-layout="'+k+'" aria-pressed="'+(mode===k)+'">'+svg+txt+'</button>').join('');
  const filter=topics?'<label class="r-filter">'+icon('M3 6h18M6 12h12M9 18h6')+
   '<select aria-label="'+t('筛选作品','Filter projects')+'">'+Object.keys(topics).map(k=>'<option value="'+k+'">'+t(...topics[k])+'</option>').join('')+'</select></label>':'';
  index.innerHTML='<div class="r-head"><h2 tabindex="-1">'+label()+' <sup></sup></h2><div class="r-views" role="group" aria-label="'+t('显示方式','View as')+'">'+filter+tabs+'</div></div><div class="r-shelf" data-mode="'+mode+'"></div>';
  if(topics){
   const select=dom('.r-filter select');
   const clear=document.createElement('button');
   clear.type='button';clear.className='r-filter-note';
   index.insertBefore(clear,dom('.r-shelf'));
   select.value=topic;
   const describe=()=>{
    select.title=t(...topics[topic]);
    clear.hidden=topic==='all';
    clear.innerHTML=select.title+icon('M5 5l14 14M5 19L19 5');
    clear.setAttribute('aria-label',t('清除筛选 · ','Clear filter · ')+select.title);
    const el=dom('.r-filter');
    el.dataset.filtered=String(topic!=='all');
    el.setAttribute('title',t('筛选作品 · ','Filter projects · ')+select.title);
   };
   describe();
   select.onchange=()=>{topic=select.value;describe();renderCards();reveal(dom('.r-shelf'))};
   clear.onclick=()=>{select.value='all';select.onchange();select.focus({preventScroll:true})};
  }
  renderCards();
  for(const b of index.querySelectorAll('[data-layout]'))b.onclick=()=>{
   if(mode===b.dataset.layout)return;
   mode=b.dataset.layout;save('shelf',mode);
   dom('.r-shelf').dataset.mode=mode;
   for(const x of index.querySelectorAll('[data-layout]'))x.setAttribute('aria-pressed',String(x===b));
   reveal(dom('.r-shelf'));
  };
 }
 function render(){
  index.hidden=!!selected;detail.hidden=!selected;
  back.href=selected?'#'+root.id:'#home';
  back.querySelector('span').textContent=selected?t('返回目录',config.label[1]):t('返回首页','Home');
  if(!selected){intro.replaceChildren();ends.replaceChildren();catalogue();return}
  index.replaceChildren();
  const p=selected,group=visible(),i=group.indexOf(p);
  const prev=group[(i+group.length-1)%group.length],next=group[(i+1)%group.length];
  intro.innerHTML='<div class="r-top"><a href="#'+root.id+'">'+grid+label()+'</a><span>'+num(records.indexOf(p)+1)+' / '+num(records.length)+'</span></div>'+
   '<div class="r-heading"><div><div class="r-hint">'+t(...p.field)+'</div><h2 tabindex="-1">'+t(...p.label)+'</h2><div class="r-journal">'+heading(p)+'</div></div>'+print(p)+'</div>';
  renderBody(content,p,{icon,arrow});
  ends.innerHTML=group.length===1?'<a href="#'+root.id+'">'+arrow+label()+'</a>':
   '<a href="'+link(prev)+'">'+arrow+'<span>'+(prev.short?t(...prev.short):prev.code)+'</span></a>'+
   '<a href="'+link(next)+'"><span>'+(next.short?t(...next.short):next.code)+'</span>'+arrow+'</a>';
 }
 function show(key,inside){
  const old=selected;
  selected=records.find(p=>link(p)==='#'+key)||null;
  if(selected&&!visible().includes(selected))topic='all';
  if(!inside)lastScroll=0;
  else if(!old&&selected)lastScroll=window.scrollY;
  if(!inside||selected!==old)render();
  if(!inside)return;
  const restore=old&&!selected;
  const focus=restore?index.querySelector('a[href="'+link(old)+'"]'):(selected?intro:index).querySelector('h2');
  window.scrollTo({top:restore?lastScroll:0,behavior:'instant'});
  focus?.focus({preventScroll:true});
  if(restore&&focus&&(focus.getBoundingClientRect().top<document.querySelector('.topbar').offsetHeight||focus.getBoundingClientRect().bottom>innerHeight))focus.scrollIntoView({block:'center',behavior:'instant'});
  if(old!==selected)reveal(view,restore?-1:1);
 }
 return {show,translate:render,title:()=>selected?t(...selected.label):root.querySelector('h1').textContent,
  has:key=>records.some(p=>p.id===key),current:()=>selected?.id};
};
