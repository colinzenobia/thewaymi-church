// Form submissions are emailed through FormSubmit. After the inbox confirms, swap the address for the private alias FormSubmit sends.
const FORM_ENDPOINT='https://formsubmit.co/ajax/pastorz@thewaymi.com';
function sendForm(f,subject,okHtml){const btn=f.querySelector('button[type=submit]');const data=Object.fromEntries(new FormData(f));
 data._subject=subject;data._template='table';if(data.email)data._replyto=data.email;btn.disabled=true;btn.textContent='Sending…';
 // If the quick send is slow or blocked, fall back to a normal form post, which shows FormSubmit's own page.
 const fallback=()=>{['_subject','_template'].forEach(k=>{const i=document.createElement('input');i.type='hidden';i.name=k;i.value=data[k];f.appendChild(i)});HTMLFormElement.prototype.submit.call(f)};
 const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),12000);
 fetch(FORM_ENDPOINT,{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
 .then(r=>r.json()).then(j=>{clearTimeout(t);if(String(j.success)==='true'){f.innerHTML=okHtml}else{fallback()}}).catch(()=>{clearTimeout(t);fallback()})}
document.querySelector('.menu-btn')?.addEventListener('click',e=>{const n=document.querySelector('.nav');const o=n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)});
{const f=document.getElementById('coming');f?.addEventListener('submit',e=>{e.preventDefault();sendForm(f,'New visitor: planning to visit The Way','<h3>Thanks! We’ll look for you Sunday.</h3><p>Someone from The Way will reach out before then.</p>')})}
{const b=document.querySelector('[data-until]');if(b&&new Date()>=new Date(b.dataset.until+'T00:00:00'))b.remove()}
{const f=document.getElementById('pf-form');if(f){let mode='pray';const sel={pray:f.querySelector('#pf-p'),fast:f.querySelector('#pf-f')};
const paint=()=>document.querySelectorAll('.pf-day[data-date]').forEach(d=>{d.classList.toggle('pray',d.dataset.date===sel.pray.value);d.classList.toggle('fast',d.dataset.date===sel.fast.value)});
document.querySelectorAll('.pf-mode button').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;document.querySelectorAll('.pf-mode button').forEach(x=>x.classList.toggle('on',x===b))}));
document.querySelectorAll('.pf-day[data-date]').forEach(d=>d.addEventListener('click',()=>{const s=sel[mode];s.value=s.value===d.dataset.date?'':d.dataset.date;paint();if(mode==='pray'&&!sel.fast.value){document.querySelector('.pf-mode [data-mode=fast]').click()}}));
Object.values(sel).forEach(s=>s.addEventListener('change',paint));
f.addEventListener('submit',e=>{e.preventDefault();if(!sel.pray.value&&!sel.fast.value){sel.pray.focus();return}sendForm(f,'Prayer & Fasting sign-up','<h3>You’re signed up. Thank you!</h3><p>We’ll be praying with you. See you Sunday at 11:15 AM and Wednesday at 7 PM.</p>')})}}
{const f=document.getElementById('contact-form');f?.addEventListener('submit',e=>{e.preventDefault();sendForm(f,'Website message: '+f.querySelector('#ct-t').value,'<h3>Thanks for reaching out!</h3><p>Someone from The Way will get back to you soon.</p>')})}
