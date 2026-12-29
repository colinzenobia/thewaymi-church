import pathlib,re,hashlib
root=pathlib.Path(__file__).parent
NAV=[('visit.html','Plan a Visit'),('about.html','About'),('ministries.html','Ministries'),('events.html','Events'),('watch.html','Watch')]
def header(cur):
    links=''.join(f'<a href="{h}"{" aria-current=\"page\"" if h==cur else ""}>{t}</a>' for h,t in NAV)
    return f'''<a class="skip" href="#main">Skip to content</a>
<header class="header{" masthead" if cur=="index.html" else ""}"><div class="wrap">
<a class="logo" href="index.html" aria-label="The Way Church home"><img src="assets/img/logo-wide.png" alt="The Way Church" width="230" height="37"></a>
<button class="menu-btn" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
<nav class="nav" aria-label="Main">{links}<a class="btn btn-teal btn-sm" href="give.html">Give</a></nav>
</div></header>'''
IG='<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.3 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 2.2c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4 3.7 5.3 2.4 8 2.3c1-.1 1.3-.1 4-.1z"/></svg>'
FB='<svg viewBox="0 0 24 24"><path d="M14 8V6.3c0-.8.2-1.3 1.4-1.3H17V2h-2.6C11.3 2 10 3.6 10 6.1V8H8v3h2v11h4V11h2.7l.3-3z"/></svg>'
FOOTER=f'''<footer class="footer"><div class="wrap cols">
<div><img src="assets/img/logo-white.png" alt="The Way Church" width="280" style="width:280px;height:auto"><p style="margin-top:14px;font-size:15px;color:var(--mist)">The Way. The Truth. The Life.</p></div>
<div><p class="foot-h">Visit</p><p>Sundays at 11:15 AM<br>1875 Hudson Street<br>Muskegon, MI</p></div>
<div><p class="foot-h">Explore</p><ul>{''.join(f'<li><a href="{h}">{t}</a></li>' for h,t in NAV)}<li><a href="give.html">Give</a></li><li><a href="contact.html">Contact</a></li></ul></div>
<div><p class="foot-h">Connect</p><p><a href="tel:+12317590173">(231) 759-0173</a><br><a href="contact.html">Send us a message</a></p>
<div class="social"><a href="https://www.instagram.com/thewaymi.church" aria-label="Instagram">{IG}</a><a href="https://www.facebook.com/thewaymi" aria-label="Facebook">{FB}</a></div></div>
</div><div class="base"><div class="wrap"><span>© 2026 The Way Church</span><span>thewaymi.church</span></div></div></footer>'''
SEARCH='<meta name="claude:search" content="A working website preview for a church in Muskegon, Michigan, with pages for planning a visit, about the pastors, ministries, events, watching sermons and giving. Teal, gold and slate colors with Montserrat type, building and pastor photos, and a phone-friendly menu.">'
V=hashlib.md5((root/'assets/site.css').read_bytes()+(root/'assets/site.js').read_bytes()+(root/'assets/motion.html').read_bytes()).hexdigest()[:8]

from bs4 import BeautifulSoup
MOTION=(root/'assets/motion.html').read_text()
UP_SEL=['.card','.next-ev','.feature','.facts','.actions','.hero-verse','.map','.video','.photo-band','.pastors-photo','.quote','details','.pf-mode','.pf-every','.mcal']
def tag_motion(html):
    soup=BeautifulSoup(html,'html.parser');main=soup.find('main')
    def inside(el,attr):
        return any(p.has_attr(attr) for p in el.parents if p is not None and p.name)
    # photos: zoom the wrapper that clips them
    for m in main.find_all(['img','video']):
        w=m.parent
        if w.name in ('a','picture'): w=w.parent
        if w is not None and w.name!='main' and not w.has_attr('data-zoom'): w['data-zoom']=''
    for sel in UP_SEL:
        for el in main.select(sel):
            if not inside(el,'data-up') and not el.select('[data-up]'): el['data-up']=''
    for h in main.find_all(['h1','h2']):
        if 'mcal-title' in (h.get('class') or []) or inside(h,'data-up'): continue
        h['data-rise']=''
    for el in main.find_all(['p','ul','ol','div']):
        if el.name=='div':
            # standalone button rows and eyebrow wrappers
            kids=[c for c in el.children if getattr(c,'name',None)]
            if not kids or not all(c.name=='a' and 'btn' in (c.get('class') or []) or (c.name=='p' and 'eyebrow' in (c.get('class') or [])) for c in kids): continue
        if el.has_attr('data-up') or inside(el,'data-up') or el.find_parent('form') or el.select('[data-up],[data-rise]'): continue
        if el.find_parent(class_='pf-cal') or el.find_parent('nav'): continue
        if el.name in ('ul','ol') and el.find_parent('ul'): continue
        if el.name=='p' and el.find_parent(['ul','ol']): continue
        el['data-up']=''
    out=str(soup)
    return out.replace('</head>',MOTION+'</head>',1)
for src in sorted((root/'src').glob('*.html')):
    body=src.read_text()
    m=re.match(r'<!--\s*title:(.*?)\|desc:(.*?)-->\n',body); title,desc=m.group(1).strip(),m.group(2).strip(); body=body[m.end():]
    html=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>{SEARCH if src.name=='index.html' else ''}<meta name="color-scheme" content="light"><meta name="description" content="{desc}">
<link rel="icon" href="assets/img/favicon.png"><link rel="preload" href="assets/fonts/mont.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/site.css?v={V}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="assets/img/building.jpg">
</head><body>
{header(src.name)}
<main id="main">
{body}
</main>
{FOOTER}
<script src="assets/site.js?v={V}"></script>
</body></html>'''
    (root/'docs'/src.name).parent.mkdir(exist_ok=True)
    (root/'docs'/src.name).write_text(tag_motion(html))
import shutil
shutil.copytree(root/'assets',root/'docs'/'assets',dirs_exist_ok=True,ignore=shutil.ignore_patterns('motion.html'))
print('built',[p.name for p in (root/'src').glob('*.html')])
