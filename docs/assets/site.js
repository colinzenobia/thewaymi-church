document.querySelector('.menu-btn')?.addEventListener('click',e=>{const n=document.querySelector('.nav');const o=n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)});
{const b=document.querySelector('[data-until]');if(b&&new Date()>=new Date(b.dataset.until+'T00:00:00'))b.remove()}
{const f=document.getElementById('pf-form');if(f){let mode='pray';const sel={pray:f.querySelector('#pf-p'),fast:f.querySelector('#pf-f')};
const paint=()=>document.querySelectorAll('.pf-day[data-date]').forEach(d=>{d.classList.toggle('pray',d.dataset.date===sel.pray.value);d.classList.toggle('fast',d.dataset.date===sel.fast.value)});
document.querySelectorAll('.pf-mode button').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;document.querySelectorAll('.pf-mode button').forEach(x=>x.classList.toggle('on',x===b))}));
document.querySelectorAll('.pf-day[data-date]').forEach(d=>d.addEventListener('click',()=>{const s=sel[mode];s.value=s.value===d.dataset.date?'':d.dataset.date;paint();if(mode==='pray'&&!sel.fast.value){document.querySelector('.pf-mode [data-mode=fast]').click()}}));
Object.values(sel).forEach(s=>s.addEventListener('change',paint));
f.addEventListener('submit',e=>{e.preventDefault();if(!sel.pray.value&&!sel.fast.value){sel.pray.focus();return}f.querySelector('button[type=submit]').textContent='Sending…';
 // Sign-ups go to the church's Google Form (responses sheet + email notifications from Google).
 const txt=s=>s.value?s.options[s.selectedIndex].text:'';const v=n=>(f.elements[n]&&f.elements[n].value)||'';
 const g=new URLSearchParams({'entry.71158257':v('name'),'entry.588913097':v('phone'),'entry.1669747294':v('email'),'entry.988158009':txt(sel.pray),'entry.413201421':txt(sel.fast),'entry.1571534629':txt(f.querySelector('#pf-t')),'entry.1920448391':f.elements['text_reminder'].checked?'Yes':'No'});
 const done=()=>{location.href='thanks.html?f=prayer'};
 Promise.race([fetch('https://docs.google.com/forms/d/e/1FAIpQLSdDSgG76Ttv5J4UscYPe8bjXGfIeG7P-AqSw5X0eQfR7efIWw/formResponse',{method:'POST',mode:'no-cors',keepalive:true,body:g}),new Promise(r=>setTimeout(r,4000))]).then(done,done)})}}
