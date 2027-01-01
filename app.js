const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const media=matchMedia('(prefers-reduced-motion: reduce)');
const panel=$('dialog'),article=$('article');
let data,index=0,dispose,paused=media.matches,prepared=false,generation=0;
const images={hook:'hook.webp',lead:'lead.webp',fleet:'fleet.webp',clinic:'clinic.webp',plus:'plus.webp'};
const module3D=import('./models.min.js').catch(()=>null);
const model=()=>$('#graphic canvas');
const names={hook:'#ff824c',fleet:'#5387ff',lead:'#79d59e',clinic:'#68c9c8'};
const icon=(node,name)=>{node.insertAdjacentHTML('beforeend','<svg class="ico" aria-hidden="true"><use href="#'+name+'"/></svg>')};
function el(parent,tag,txt,cls){let n=document.createElement(tag);n.textContent=txt;if(cls)n.className=cls;parent.append(n);return n}
function tick(){$('time').textContent=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:true}).format(new Date()).toUpperCase()+' IST'}tick();setInterval(tick,15000);
const motion=$('.sound');
function resetSpin(){model()?.stop?.();$('#autoSpin span').textContent='Spin model'}
function move(flag){
 paused=flag;
 document.body.classList.toggle('paused',paused);motion.setAttribute('aria-pressed',String(paused));
 motion.setAttribute('aria-label',motion.title=paused?'Resume motion':'Pause motion');
 motion.innerHTML=paused?'<svg class="ico"><path d="M6 4 18 12 6 20 Z" fill="currentColor"/></svg>':'<svg class="ico"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>';
 if(paused)resetSpin();window.dispatchEvent(new Event('motion'))
}
move(paused);motion.onclick=()=>move(!paused);media.onchange=e=>move(e.matches);
module3D.then(m=>{try{m?.orbit($('#space'))}catch{$('#space').hidden=true}});
let menu=$('#menu');function hideNav(){$('nav').classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',String($('nav').classList.toggle('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))hideNav()});
function scrollToEl(target){$(target).scrollIntoView({behavior:paused?'instant':'smooth',block:'start'})}
$('.character').onclick=()=>scrollToEl('#about');
function openPanel(title,category){
 resetSpin();article.replaceChildren();el(article,'div',category,'overline');el(article,'h2',title).id='panel-title';panel.showModal();panel.scrollTop=0;
}
$('.close').onclick=()=>panel.close();
panel.onclick=e=>{const r=panel.getBoundingClientRect();if(e.target===panel&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))panel.close()};
function contact(name=''){
 openPanel('Let’s talk.', 'Freelance enquiries');
 el(article,'p','Tell me what you’re building and when you need it. Copy your brief, then paste it into a LinkedIn message.');
 const label=el(article,'label','Project brief'),b=el(label,'textarea','');
 b.value='Hi Ankul, I’d like to discuss '+(name?'a project like '+name:'a project')+'.\nWhat I need is…\nMy timeline is…';
 const copy=el(article,'button','Copy brief','secondary');
 b.oninput=()=>copy.textContent='Copy brief';
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(b.value);copy.textContent='Brief copied'}catch{b.focus();b.select();copy.textContent='Select Copy on your device'}};
 const link=el(article,'a','Open LinkedIn','cta');link.href=data.linkedin;link.rel='noopener noreferrer';link.target='_blank'
}
$$('[data-contact]').forEach(n=>n.onclick=()=>contact());
function browse(){
 openPanel('All work.','Project archive');
 const filters=el(article,'div','','filters'),list=el(article,'div','','results');
 const labs=[['AI team setup','Local Paperclip workspace with a single coordinator'],['Developer toolkit','Curated open-source skills and development checklists'],['Database recovery','PostgreSQL backup and restore tests for LeadGen AI']];
 const sets=[data.projects.map(p=>[p.title,p.type]),data.demos,labs];
 function filter(i){
  list.replaceChildren();[...filters.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  if(i===1)el(list,'p','Frontend demos for local businesses. This archive lists the interaction explored in each one.');
  sets[i].forEach(([title,desc],n)=>{
   const row=el(list,i===0?'button':'div','','result');el(row,'strong',title);el(row,'small',desc);
   if(i===0)row.onclick=()=>{panel.close();select(n,true)}
  })
 }
 ;['Projects','Demos','Experiments'].forEach((txt,i)=>el(filters,'button',txt+' ('+sets[i].length+')').onclick=()=>filter(i));filter(0)
}
$('#browse').onclick=()=>data&&browse();
function mini(p){return Object.hasOwn(images,p.mark)?images[p.mark]:images.plus}
function badge(p){return Object.hasOwn(names,p.mark)?names[p.mark]:p.color}
const effects={hook:['Raise chair','Lower chair'],fleet:['Headlights on','Headlights off'],lead:['Move search lens','Return lens'],clinic:['Open clinic doors','Close clinic doors']};
function assign(p){
 const photo=el($('#graphic'),'img','');photo.src=mini(p);photo.alt=p.title+' illustration';
 $('.modelTools').hidden=true;$('#expand').hidden=true;$('.stage .overline').hidden=true
}
async function mount(p){
 const serial=++generation;
 resetSpin();dispose?.();dispose=null;
 const frame=$('#graphic');frame.replaceChildren();
 assign(p);
 const m=await module3D;
 if(!m||serial!==generation)return;
 const canvas=el(frame,'canvas','');canvas.tabIndex=0;
 canvas.setAttribute('aria-label','3D model for '+p.title+'. Drag or use the left and right arrow keys to rotate.');
 try{
  dispose=m.mount(canvas,p.mark,badge(p),paused);
  const current=model();
  if(!dispose){canvas.remove();return}
  current.setAttribute('aria-label',canvas.getAttribute('aria-label'));
  frame.querySelector('img')?.remove();
  $('#copy .demo')?.remove();
  if(Object.hasOwn(effects,p.mark)){
    const a=el($('#copy'),'button','','demo');
    icon(a,'orbit');a.setAttribute('aria-pressed','false');
    const label=el(a,'span',effects[p.mark][0]);$('#copy h3').after(a);
    a.onclick=()=>{const on=current.action();a.setAttribute('aria-pressed',String(on));label.textContent=effects[p.mark][on?1:0]}
  }
  $('.modelTools').hidden=false;$('#expand').hidden=false;$('.stage .overline').hidden=false
 }catch{frame.replaceChildren();assign(p)}
}
function select(i,scroll=false){
 const total=data.projects.length;if(!total)return;
 index=(i+total)%total;
 const p=data.projects[index],copy=$('#copy');
 copy.replaceChildren();$('#pageNo').textContent=String(index+1).padStart(2,'0')+' / '+String(total).padStart(2,'0');
 $$('.project').forEach((b,j)=>{b.classList.toggle('active',j===index);if(j===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 $('.stage').style.setProperty('--accent',badge(p));
 el(copy,'div',p.stage,'overline');el(copy,'h2',p.title);el(copy,'h3',p.line);
 el(copy,'p',p.detail);
 if(p.photo){const cover=el(copy,'img','');cover.alt=p.title+' cover';cover.src=p.photo}
 if(p.stack){let tags=el(copy,'div','','tags');p.stack.split(/[·,]/).filter(Boolean).forEach(t=>el(tags,'span',t.trim()))}
 if(p.url){let a=el(copy,'a','Visit project','archive');a.href=p.url;a.target='_blank';a.rel='noopener noreferrer';icon(a,'out')}
 const study=el(copy,'a','Read case study','archive');
 study.href=$$('.project')[index].href;icon(study,'out');
 const discuss=el(copy,'button','Discuss a similar project','archive');icon(discuss,'out');discuss.onclick=()=>contact(p.title);
 if(scroll||prepared){prepared=true;mount(p)}else assign(p);
 if(scroll){scrollToEl('#case');$('#case').focus({preventScroll:true})}
}
$('#case').tabIndex=-1;
$('#prev').onclick=()=>select(index-1);$('#next').onclick=()=>select(index+1);
$('#autoSpin').onclick=()=>{const auto=model()?.toggle?.();$('#autoSpin span').textContent=auto?'Pause spin':'Spin model'};
$('#graphic').addEventListener('pointerdown',()=>$('#autoSpin span').textContent='Spin model');
$('#graphic').addEventListener('keydown',()=>$('#autoSpin span').textContent='Spin model');
$('#leftSpin').onclick=()=>{resetSpin();model()?.turn?.(-.45)};
$('#rightSpin').onclick=()=>{resetSpin();model()?.turn?.(.45)};
function enlarge(){
 const large=$('.stage').classList.toggle('large');
 $('#expand').title=large?'Exit enlarged view':'Enlarge model';$('#expand').setAttribute('aria-label',$('#expand').title);
 $('#expand').innerHTML=large?'<svg class="ico"><use href="#x"/></svg>':'<svg class="ico"><path d="M3 9V3h6M15 3h6v6M3 15v6h6m12-6v6h-6"/></svg>';
 for(const node of $$('.skyline,.caseCopy,.about,.services,footer'))node.inert=large;
 $('#expand').focus({preventScroll:true});
 if(!large){resetSpin();scrollToEl('#case')}
}
$('#expand').onclick=enlarge;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hideNav();if($('.large'))enlarge()}});
function display(d){
 data=d;
 if(!d.available){$('#avail').textContent='Freelance developer';$('.status i').hidden=true}
 if(!data.projects.length){$('#case').hidden=true;$('.sectionhead h2').textContent='Project archive'}
 $$('.project').forEach((card,i)=>{
  card.onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
   e.preventDefault();select(i,true);
  };
 });
 const requested=[...$$('.project')].findIndex(a=>a.getAttribute('href').split('/')[2]===location.hash.slice(1));
 select(requested<0?0:requested,requested>=0);
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&data.projects.length&&!prepared){prepared=true;mount(data.projects[index])}else if(!e.isIntersecting)resetSpin()},{rootMargin:'55px'}).observe($('#case'))
}
display(portfolio);
let rotation=0,start=null,first=0,moved=false;
const card=$('.card');
function draw(drag=false){const back=Math.abs(Math.round(rotation/180))%2===1;const badge=$('.badge');badge.style.transition=drag||paused?'none':'';badge.style.transform='rotateZ('+(back?-4:6)+'deg) rotateY('+(rotation+(back?9:-15))+'deg)';card.setAttribute('aria-pressed',back);$('.front').setAttribute('aria-hidden',back);$('.back').setAttribute('aria-hidden',!back)}
function flip(){rotation+=180;draw()}
$('#turn').onclick=flip;
card.onclick=e=>{if(!moved||e.detail===0)flip();moved=false};
card.onpointerdown=e=>{if(!e.isPrimary)return;card.setPointerCapture(e.pointerId);start=e.clientX;first=rotation;moved=false};
card.onpointermove=e=>{if(start===null||!e.isPrimary)return;const dx=e.clientX-start;if(Math.abs(dx)>6)moved=true;if(moved){rotation=first+dx*180/card.clientWidth;draw(true)}};
card.onpointerup=card.onpointercancel=()=>{start=null;if(moved){rotation=first+180*Math.sign(rotation-first)*Math.round(Math.abs(rotation-first)/180+.22);draw()}};
draw();
