document.querySelector('.menu-btn')?.addEventListener('click',e=>{const n=document.querySelector('.nav');const o=n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)});
document.querySelectorAll('[data-until]').forEach(b=>{if(new Date()>=new Date(b.dataset.until+'T00:00:00'))b.remove()});
{const f=document.getElementById('pf-form');if(f){let mode='pray';const picks={pray:new Set(),fast:new Set()};const out={pray:f.querySelector('#pf-p'),fast:f.querySelector('#pf-f')};
const days=[...document.querySelectorAll('.pf-day[data-date]')];const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const lab=d=>{const x=new Date(d+'T12:00:00');return WD[x.getDay()]+' Jan '+x.getDate()};
const list=m=>[...picks[m]].sort().map(lab);
const paint=()=>{days.forEach(d=>{d.classList.toggle('pray',picks.pray.has(d.dataset.date));d.classList.toggle('fast',picks.fast.has(d.dataset.date));d.setAttribute('aria-pressed',picks[mode].has(d.dataset.date))});
 for(const m of ['pray','fast']){const el=out[m];el.textContent='';const l=list(m);if(!l.length){el.classList.add('empty');el.textContent=el.dataset.empty}else{el.classList.remove('empty');l.forEach(t=>{const c=document.createElement('span');c.className='chip '+m;c.textContent=t;el.appendChild(c)})}}
 document.querySelectorAll('.pf-every button').forEach(b=>{const ds=days.filter(d=>new Date(d.dataset.date+'T12:00:00').getDay()==b.dataset.wd);b.classList.toggle('on',ds.length&&ds.every(d=>picks[mode].has(d.dataset.date)))});
 if(picks.pray.size||picks.fast.size)document.getElementById('pf-err').hidden=true};
document.querySelectorAll('.pf-mode button').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;f.dataset.mode=mode;document.querySelector('.pf-sign').dataset.mode=mode;document.querySelectorAll('.pf-mode button').forEach(x=>x.classList.toggle('on',x===b));paint()}));
// Fill cascade: each changed day pops in turn, 45ms apart (CSS does the 220ms fill).
const pop=(els)=>{els.forEach((d,i)=>{d.style.transitionDelay=d.style.animationDelay=(i*45)+'ms';d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop')});
 clearTimeout(pop.t);pop.t=setTimeout(()=>els.forEach(d=>{d.style.transitionDelay=d.style.animationDelay='';d.classList.remove('pop')}),els.length*45+300)};
days.forEach(d=>d.addEventListener('click',()=>{const s=picks[mode],v=d.dataset.date;s.has(v)?s.delete(v):s.add(v);pop([d]);paint()}));
document.querySelectorAll('.pf-every button').forEach(b=>b.addEventListener('click',()=>{const ds=days.filter(d=>new Date(d.dataset.date+'T12:00:00').getDay()==b.dataset.wd).map(d=>d.dataset.date);const s=picks[mode];const all=ds.every(v=>s.has(v));pop(days.filter(d=>ds.includes(d.dataset.date)&&s.has(d.dataset.date)===all));ds.forEach(v=>all?s.delete(v):s.add(v));paint()}));
paint();
f.addEventListener('submit',e=>{e.preventDefault();if(!picks.pray.size&&!picks.fast.size){const er=document.getElementById('pf-err');er.hidden=false;document.querySelector('.pf-cal').scrollIntoView({behavior:'smooth',block:'center'});return}f.querySelector('button[type=submit]').textContent='Sending…';
 // Sign-ups go to the church's Google Form (responses sheet + email notifications from Google).
 const v=n=>(f.elements[n]&&f.elements[n].value)||'';const t=f.querySelector('#pf-t');
 const g=new URLSearchParams({'entry.71158257':v('name'),'entry.588913097':v('phone'),'entry.1669747294':v('email'),'entry.988158009':list('pray').join(', '),'entry.413201421':list('fast').join(', '),'entry.1571534629':t.value?t.options[t.selectedIndex].text:'','entry.1920448391':f.elements['text_reminder'].checked?'Yes':'No'});
 const done=()=>{location.href='thanks.html?f=prayer'};
 Promise.race([fetch('https://docs.google.com/forms/d/e/1FAIpQLSdDSgG76Ttv5J4UscYPe8bjXGfIeG7P-AqSw5X0eQfR7efIWw/formResponse',{method:'POST',mode:'no-cors',keepalive:true,body:g}),new Promise(r=>setTimeout(r,4000))]).then(done,done)})}}

{const c=document.getElementById('mcal');if(c){
 // Regular gatherings + special events. Add a date to "off" to mark a cancelled service.
 const SPEC={'2026-12-31':['7 PM','Game Night'],'2027-01-02':['Jan 2 to 31','Prayer & Fasting']};
 const OFF={'2026-12-30':1};
 const MO=['January','February','March','April','May','June','July','August','September','October','November','December'];
 const now=new Date();let [y,m]=c.dataset.start.split('-').map(Number);m--;const nowM=now.getFullYear()*12+now.getMonth();if(nowM>y*12+m){y=now.getFullYear();m=now.getMonth()}
 const pad=n=>String(n).padStart(2,'0');
 const draw=()=>{c.querySelector('.mcal-title').textContent=MO[m]+' '+y;const g=c.querySelector('.mcal-grid');g.innerHTML='';
  'Sun Mon Tue Wed Thu Fri Sat'.split(' ').forEach(d=>{const s=document.createElement('span');s.className='mcal-wd';s.textContent=d;g.appendChild(s)});
  const first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();
  for(let i=0;i<first;i++){const s=document.createElement('span');s.className='mcal-blank';g.appendChild(s)}
  for(let d=1;d<=n;d++){const key=y+'-'+pad(m+1)+'-'+pad(d),wd=new Date(y,m,d).getDay(),ev=[];
   if(wd===0)ev.push(['sun','11:15 AM','Sunday Service']);
   if(wd===3)ev.push(['wed','7 PM',(m===0?'Prayer Night':'Midweek Service')]);
   if(SPEC[key])ev.push(['spec',...SPEC[key]]);
   const cell=document.createElement('div');cell.className='mcal-day'+(ev.length?' has':'')+(new Date(y,m,d+1)<=now?' past':'');
   cell.innerHTML='<b>'+d+'<small> '+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][wd]+'</small></b>'+ev.map(([k,t,l])=>{const o=OFF[key]&&k!=='spec';return '<span class="ev '+k+(o?' off':'')+'"><em>'+(o?'Cancelled':t)+'</em> '+l+'</span>'}).join('');
   g.appendChild(cell)}};
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 // Month change: the grid leaves the way the arrow points and the next month comes in from the other side.
 c.querySelectorAll('.mcal-nav').forEach(b=>b.addEventListener('click',()=>{const dir=+b.dataset.step,g=c.querySelector('.mcal-grid'),go=()=>{m+=dir;if(m<0){m=11;y--}if(m>11){m=0;y++}draw()};
  if(still.matches||!g.animate){go();return}
  g.getAnimations().forEach(a=>a.finish());
  g.animate([{transform:'none',opacity:1},{transform:'translateX('+(-dir*40)+'px)',opacity:0}],{duration:140,easing:'cubic-bezier(.4,0,1,1)'}).finished.then(()=>{go();
   g.animate([{transform:'translateX('+(dir*40)+'px)',opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.16,1,.3,1)'})})}));draw()}}

{const c=document.querySelector('.pf-count');if(c){
 // Real count from the calendar: days to go before Jan 2, then "Day N of 30", counting up once when seen.
 const [y,m,d]=c.dataset.start.split('-').map(Number),N=+c.dataset.days,s=new Date(y,m-1,d),n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());
 const diff=Math.round((t-s)/864e5),sm=c.querySelector('small'),b=c.querySelector('b'),seg=c.querySelector('.pf-seg');
 seg.innerHTML='<i></i>'.repeat(N);const bars=[...seg.children];const fill=k=>bars.forEach((e,i)=>e.classList.toggle('on',i<k));
 if(diff<0){const left=-diff;sm.textContent='Starts Saturday, Jan 2';b.textContent=left===1?'Starts tomorrow':left+' days to go';fill(0)}
 else if(diff<N){const day=diff+1;sm.textContent='Today';const set=k=>{b.textContent='Day '+k+' of '+N;fill(k)};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.IntersectionObserver){set(day)}else{set(1);
   const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();const t0=performance.now(),D=Math.min(1400,300+day*40);
    const step=now=>{const p=Math.min(1,(now-t0)/D),e=1-Math.pow(1-p,3);set(Math.max(1,Math.round(e*day)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)},{threshold:.6});io.observe(c)}}
 else{sm.textContent='Thank you';b.textContent='30 days complete';fill(N)}}}

{const bar=document.querySelector('.visit-bar'),hero=document.querySelector('.mq');if(bar&&hero&&window.IntersectionObserver){
 // The visit bar: Sunday's time and the address stay in reach once the opening screen has scrolled away.
 bar.hidden=false;const io=new IntersectionObserver(es=>bar.classList.toggle('on',!es[0].isIntersecting),{threshold:0});io.observe(hero)}}
