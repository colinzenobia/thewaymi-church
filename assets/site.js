document.querySelector('.menu-btn')?.addEventListener('click',e=>{const n=document.querySelector('.nav');const o=n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)});
{const f=document.getElementById('coming');f?.addEventListener('submit',e=>{e.preventDefault();f.innerHTML='<h3>Thanks! We’ll look for you Sunday.</h3><p>Someone from The Way will reach out before then.</p>'})}
{const b=document.querySelector('[data-until]');if(b&&new Date()>=new Date(b.dataset.until+'T00:00:00'))b.remove()}
{const f=document.getElementById('pf-form');if(f){let mode='pray';const sel={pray:f.querySelector('#pf-p'),fast:f.querySelector('#pf-f')};
const paint=()=>document.querySelectorAll('.pf-day[data-date]').forEach(d=>{d.classList.toggle('pray',d.dataset.date===sel.pray.value);d.classList.toggle('fast',d.dataset.date===sel.fast.value)});
document.querySelectorAll('.pf-mode button').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;document.querySelectorAll('.pf-mode button').forEach(x=>x.classList.toggle('on',x===b))}));
document.querySelectorAll('.pf-day[data-date]').forEach(d=>d.addEventListener('click',()=>{const s=sel[mode];s.value=s.value===d.dataset.date?'':d.dataset.date;paint();if(mode==='pray'&&!sel.fast.value){document.querySelector('.pf-mode [data-mode=fast]').click()}}));
Object.values(sel).forEach(s=>s.addEventListener('change',paint));
f.addEventListener('submit',e=>{e.preventDefault();if(!sel.pray.value&&!sel.fast.value){sel.pray.focus();return}f.innerHTML='<h3>You’re signed up. Thank you!</h3><p>We’ll be praying with you. See you Sunday at 11:15 AM and Wednesday at 7 PM.</p>'})}}
{const f=document.getElementById('contact-form');f?.addEventListener('submit',e=>{e.preventDefault();f.innerHTML='<h3>Thanks for reaching out!</h3><p>Someone from The Way will get back to you soon.</p>'})}
