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
days.forEach(d=>d.addEventListener('click',()=>{const s=picks[mode],v=d.dataset.date;s.has(v)?s.delete(v):s.add(v);paint()}));
document.querySelectorAll('.pf-every button').forEach(b=>b.addEventListener('click',()=>{const ds=days.filter(d=>new Date(d.dataset.date+'T12:00:00').getDay()==b.dataset.wd).map(d=>d.dataset.date);const s=picks[mode];const all=ds.every(v=>s.has(v));ds.forEach(v=>all?s.delete(v):s.add(v));paint()}));
paint();
f.addEventListener('submit',e=>{e.preventDefault();if(!picks.pray.size&&!picks.fast.size){const er=document.getElementById('pf-err');er.hidden=false;document.querySelector('.pf-cal').scrollIntoView({behavior:'smooth',block:'center'});return}f.querySelector('button[type=submit]').textContent='Sending…';
 // Sign-ups go to the church's Google Form (responses sheet + email notifications from Google).
 const v=n=>(f.elements[n]&&f.elements[n].value)||'';const t=f.querySelector('#pf-t');
 const g=new URLSearchParams({'entry.71158257':v('name'),'entry.588913097':v('phone'),'entry.1669747294':v('email'),'entry.988158009':list('pray').join(', '),'entry.413201421':list('fast').join(', '),'entry.1571534629':t.value?t.options[t.selectedIndex].text:'','entry.1920448391':f.elements['text_reminder'].checked?'Yes':'No'});
 const done=()=>{location.href='thanks.html?f=prayer'};
 Promise.race([fetch('https://docs.google.com/forms/d/e/1FAIpQLSdDSgG76Ttv5J4UscYPe8bjXGfIeG7P-AqSw5X0eQfR7efIWw/formResponse',{method:'POST',mode:'no-cors',keepalive:true,body:g}),new Promise(r=>setTimeout(r,4000))]).then(done,done)})}}
