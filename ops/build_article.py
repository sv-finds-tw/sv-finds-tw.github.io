# 文章產生器：python3 ops/build_article.py ops/articles/<檔>.json → a/<slug>.html、a/en-<slug>.html
import json,sys,html,re,urllib.parse as U
B='https://sv-finds-tw.github.io/'
e=html.escape
def plain(s): return re.sub(r'<[^>]+>','',s)
CSS='''*{box-sizing:border-box;margin:0;padding:0}:root{--bg:#07080b;--fg:#f4efe2;--mut:#b3af9f;--gold:#e9b949;--teal:#38d1c5;--line:#ffffff1c;--fs:clamp(15px,.75vw + 1.05vh,23px)}
html,body{height:100%;overflow:hidden;background:var(--bg);color:var(--fg);font-family:Inter,"Noto Sans TC","Noto Sans CJK TC",sans-serif}
body{display:flex;flex-direction:column;height:100dvh;padding:10px clamp(12px,3vw,44px);gap:10px;background:radial-gradient(60% 50% at 85% 60%,#38d1c51f,transparent 70%),radial-gradient(50% 45% at 8% 30%,#e9b9491c,transparent 70%),#07080b}
a{color:var(--gold)}header{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:900;font-size:15px}header a{color:var(--fg);text-decoration:none}header div{display:flex;gap:8px;align-items:center}
.pill{border:1px solid var(--line);border-radius:99px;padding:9px 13px;font-size:13px;white-space:nowrap}header .cta,.cta{background:var(--gold);color:#140f00;border-color:var(--gold)}
.rail{display:flex;gap:6px;position:relative}.rail:before{content:"";position:absolute;left:8%;right:8%;top:16px;height:3px;background:repeating-linear-gradient(90deg,#e9b94988 0 8px,transparent 8px 14px)}
.rail button{flex:1;min-height:56px;background:none;border:0;color:var(--mut);font:800 13px Inter,"Noto Sans TC","Noto Sans CJK TC",sans-serif;cursor:pointer;position:relative}
.rail b{display:grid;place-items:center;width:32px;height:32px;margin:0 auto 4px;border-radius:10px;background:#1a1d25;border:1px solid #ffffff2b;color:var(--fg)}
.rail .on{color:var(--fg)}.rail .on b{background:var(--gold);color:#140f00;box-shadow:0 0 22px #e9b949aa}.rail .done b{background:var(--teal);color:#05201e}
h1{font-size:clamp(22px,2.6vw,42px);font-weight:900;line-height:1.2}.eb{color:var(--teal);font-weight:800;font-size:12px;letter-spacing:.08em}
main{flex:1;min-height:0;position:relative}.st{display:none;height:100%;flex-direction:column;gap:12px}.st.on{display:flex}
.card{flex:1;min-height:0;overflow:auto;border:1px solid var(--line);border-radius:20px;background:#101218e0;padding:clamp(14px,2.2vw,34px);font-size:var(--fs);line-height:1.65;display:none;flex-direction:column;justify-content:center;gap:.7em}.card.on,.solo{display:flex}
.card h2{font-size:1.35em;line-height:1.3;color:var(--gold)}.lead{font-size:1.12em;font-weight:700}.src{font-size:13px;color:var(--mut);line-height:1.5}
.big{display:flex;gap:12px}.big div{flex:1;border:1px solid var(--line);border-radius:14px;padding:10px}.big b{display:block;color:var(--gold);font:900 clamp(20px,2.8vw,44px)/1.1 Inter,"Noto Sans TC","Noto Sans CJK TC",sans-serif}.big span{font-size:13px;color:var(--mut);line-height:1.35;display:block;margin-top:4px}
.two{flex:1;min-height:0;display:grid;grid-template-columns:minmax(200px,.36fr) 1fr;gap:12px}.menu{display:flex;flex-direction:column;gap:8px}
.menu button{flex:1;text-align:left;border:1px solid var(--line);border-radius:14px;background:#101218;color:var(--fg);font:800 clamp(14px,1.15vw,18px)/1.35 Inter,"Noto Sans TC","Noto Sans CJK TC",sans-serif;padding:8px 14px;cursor:pointer;min-height:44px}.menu button i{display:none;font-style:normal}.menu .on{border-color:var(--gold);background:#e9b94922}
.two>div:last-child{display:flex;min-height:0;min-width:0}dl{display:grid;grid-template-columns:auto 1fr;gap:.4em 1em}dt{color:var(--teal);font-weight:800}
.row{display:flex;gap:8px;flex-wrap:wrap}.row a,.row button{display:inline-block;text-decoration:none;font:900 15px Inter,"Noto Sans TC","Noto Sans CJK TC",sans-serif;border:1px solid var(--line);border-radius:12px;padding:12px 16px;min-height:44px;color:var(--fg);background:#ffffff0d;cursor:pointer}.row .cta{background:var(--gold);color:#140f00}
footer{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--mut)}footer button{background:none;border:1px solid var(--line);color:var(--fg);border-radius:99px;min-height:44px;padding:0 16px;font:800 13px Inter,"Noto Sans TC","Noto Sans CJK TC",sans-serif;cursor:pointer}
@media(max-width:760px){body{gap:8px;padding:8px 12px}.two{grid-template-columns:1fr;grid-template-rows:auto 1fr}.menu{flex-direction:row}.menu button{text-align:center;padding:0}.menu button span{display:none}.menu button i{display:inline}.rail button{font-size:12px}.lang{display:none}.big{gap:6px}.big div{padding:8px}.big span{font-size:12px}.card{justify-content:flex-start;line-height:1.55}}/*V28*/@media(max-width:480px){:root{--fs:15px}h1{font-size:20px}.card{padding:12px 13px;line-height:1.48;gap:.5em}.lead{font-size:1em}.row{gap:6px}.row a,.row button{padding:9px 11px;font-size:13.5px;min-height:42px}.big b{font-size:19px}.big div{padding:7px 8px}.src{font-size:12px;line-height:1.4}}@media(max-height:660px) and (max-width:480px){.rail button{min-height:46px}.rail b{width:26px;height:26px}.rail:before{top:13px}.eb{display:none}.big span{line-height:1.2}.st:first-child .src{display:none}:root{--fs:14.5px}}@media(max-height:350px) and (min-width:481px){:root{--fs:13px}}@media(max-height:500px) and (min-width:481px){body{display:grid;grid-template:auto auto minmax(0,1fr) auto/28% minmax(0,1fr);gap:5px 12px;padding:6px 12px}header{grid-column:1/-1}header .pill{padding:5px 10px}.rail{grid-column:1/-1}.rail:before{top:50%}.rail button{min-height:28px;display:flex;align-items:center;justify-content:center;gap:6px;background:var(--bg);flex:0 1 auto;margin:auto}.rail b{width:22px;height:22px;margin:0;font-size:12px}.rail+div{grid-row:3}h1{font-size:19px}main{grid-row:3/5;grid-column:2}footer{grid-column:1;grid-row:4}footer span{display:none}footer button{min-height:34px;padding:0 10px}:root{--fs:13.5px}.card{padding:8px 12px;gap:4px;line-height:1.42}.lead{font-size:1em}.big b{font-size:17px}.big div{padding:4px 8px}.big span{margin:0;font-size:12px}.row a,.row button{min-height:32px;padding:5px 10px;font-size:13px}.src{font-size:12px;line-height:1.35}.menu{gap:4px}.menu button{min-height:30px;font-size:13px}}'''
JS='''(function(){var s=[].slice.call(document.querySelectorAll('.st')),r=[].slice.call(document.querySelectorAll('.rail button')),c=0;
function go(i,h){c=Math.max(0,Math.min(s.length-1,i));s.forEach(function(x,k){x.classList.toggle('on',k===c)});r.forEach(function(x,k){x.classList.toggle('on',k===c);x.classList.toggle('done',k<c);x.setAttribute('aria-current',k===c?'step':'false')});document.getElementById('pv').style.visibility=c?'visible':'hidden';document.getElementById('nx').style.visibility=c<s.length-1?'visible':'hidden';if(h!==0)history.replaceState(null,'',location.pathname+location.search+'#p'+(c+1))}
document.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b)return go(+b.dataset.go);b=e.target.closest('.menu button');if(b){var t=b.closest('.two'),m=[].slice.call(t.querySelectorAll('.menu button')),i=m.indexOf(b);m.forEach(function(x,k){x.classList.toggle('on',k===i)});[].forEach.call(t.querySelectorAll('.card'),function(x,k){x.classList.toggle('on',k===i)})}});
document.getElementById('pv').onclick=function(){go(c-1)};document.getElementById('nx').onclick=function(){go(c+1)};
addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(c+1);if(e.key==='ArrowLeft')go(c-1)});function f(){var m=/^#p(\\d)/.exec(location.hash);go(m?m[1]-1:0,0)}addEventListener('hashchange',f);f()})();'''
VC='''(function(){try{var S='SITE',q=location.search;if(/[?&]nt=1/.test(q))localStorage.setItem('vc-nt','1');if(localStorage.getItem('vc-nt'))return;var d=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Taipei'}),k='vc-'+S+'-'+d;if(localStorage.getItem(k))return;localStorage.setItem(k,'1');fetch('https://script.google.com/macros/s/AKfycbwaaGDeiywcLvpfQLHhl3dVi9zabM7cCq-796dW2G9WqoSPL6oQMo26179zSe8xPeps/exec',{method:'POST',mode:'no-cors',keepalive:true,body:JSON.stringify({s:S})});}catch(e){}})();'''
def two(items,sec):
    m=''.join(f'<button class="{"on" if i==0 else ""}" aria-label="{e(x["t"])}"><i>{i+1}</i><span>{e(x["t"])}</span></button>' for i,x in enumerate(items))
    c=''
    for i,x in enumerate(items):
        body='<dl>'+''.join(f'<dt>{e(k)}</dt><dd>{v}</dd>' for k,v in x['dl'])+'</dl>' if 'dl' in x else f'<p>{x["p"]}</p>'
        c+=f'<article class="card {"on" if i==0 else ""}"><h2>{e(x["t"])}</h2>{body}'+(f'<p class="src">{x["src"]}</p>' if x.get('src') else '')+'</article>'
    return f'<section class="st"><div class="two"><div class="menu">{m}</div><div>{c}</div></div></section>'
def page(D,L):
    d=D[L];D={**D,**({'mod':d['mod']} if 'mod' in d else {})};en=L=='en';slug=D['slug'];f={'zh':f'a/{slug}.html','en':f'a/en-{slug}.html'}
    cta=d['cta_url']
    ld=[{"@type":"Article","headline":d['h1'],"description":d['desc'],"inlanguage":None,"datePublished":D['date'],"dateModified":D.get('mod',D['date']),"mainEntityOfPage":B+f[L],"author":({"@type":"Person","name":"Bin Chang","url":B+"author-en.html"} if en else {"@type":"Person","name":"Bin Chang","url":B+"author.html"}),"publisher":{"@type":"Organization","name":"B2BWorks","url":"https://b2bworks.ai/"},"articleBody":plain(d['answer'])},
        {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q['t'],"acceptedAnswer":{"@type":"Answer","text":plain(q['p'])}} for q in d['faq']]}]
    del ld[0]["inlanguage"]; ld[0]["inLanguage"]='en' if en else 'zh-TW'
    ld[0]["image"]=B+('og-en.jpg' if en else 'og.jpg')
    cit=[];seen=set()
    for u,n in re.findall(r'<a href="(https?://[^"]+)"[^>]*>([^<]+)</a>',json.dumps(d,ensure_ascii=False).replace('\\"','"')):
        if u.startswith(B) or u in seen or 'line.me' in u: continue
        seen.add(u);cit.append({"@type":"CreativeWork","name":n,"url":u})
    ld[0]["citation"]=cit[:10]
    rail=''.join(f'<button data-go="{i}"><b>{i+1}</b>{e(x)}</button>' for i,x in enumerate(d['rail']))
    big=''.join(f'<div><b>{e(a)}</b><span>{e(b)}</span></div>' for a,b in d['big'])
    jump=(f'<a class="cta" href="{e(cta)}" target="_blank" rel="noopener">{e(d["jump_cta"])}</a>' if d.get('jump_cta') else '')+''.join(f'<button data-go="{i}">{e(t)}</button>' for i,t in d['jump'])
    nxt=''.join(f'<a class="{"cta" if i==0 else ""}" href="{e(u)}">{e(t)}</a>' for i,(t,u) in enumerate(d['next']))
    return f'''<!DOCTYPE html>
<html lang="{'en' if en else 'zh-TW'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(d['title'])}</title><meta name="description" content="{e(d['desc'])}">
<link rel="canonical" href="{B+f[L]}"><link rel="alternate" hreflang="zh-TW" href="{B+f['zh']}"><link rel="alternate" hreflang="en" href="{B+f['en']}">
<meta property="og:type" content="article"><meta property="og:title" content="{e(d['title'])}"><meta property="og:description" content="{e(d['desc'])}"><meta property="og:url" content="{B+f[L]}"><meta property="og:image" content="{B+('og-en.jpg' if en else 'og.jpg')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#07080b">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;700;900&family=Noto+Sans+TC:wght@500;700;900&display=swap" rel="stylesheet">
<script type="application/ld+json">{json.dumps({"@context":"https://schema.org","@graph":ld},ensure_ascii=False)}</script>
<style>{CSS}</style></head><body>
<header><a href="../{'en.html' if en else 'index.html'}">← {'SV Finds Taiwan' if en else '矽谷找台廠'}</a><div><a class="pill lang" href="{'' if en else 'en-'}{slug}.html">{'中文' if en else 'English'}</a><a class="pill cta" href="{e(cta)}">{e(d['cta'])}</a></div></header>
<nav class="rail">{rail}</nav><div><p class="eb">{e(d['eyebrow'])}・{('Published '+D['date']+(' · Updated '+D['mod'] if D.get('mod') and D['mod']!=D['date'] else '')+' · <a href="../author-en.html" rel="author" lang="en" style="color:inherit;opacity:.7;font-weight:400;font-size:12px;text-decoration:none">Bin Chang</a>') if en else ('發布 '+D['date']+('・更新 '+D['mod'] if D.get('mod') and D['mod']!=D['date'] else '')+'・<a href="../author.html" rel="author" lang="en" style="color:inherit;opacity:.7;font-weight:400;font-size:12px;text-decoration:none">Bin Chang</a>')}</p><h1>{e(d['h1'])}</h1></div>
<main><section class="st on"><div class="card solo"><p class="lead">{d['answer']}</p><div class="big">{big}</div><div class="row">{jump}</div><p class="src">{d['answer_src']}</p></div></section>
{two(d['who'],1)}{two(d['steps'],2)}{two(d['faq'],3)}
<section class="st"><div class="card solo"><h2>{e(d['next_h'])}</h2><p>{d['next_p']}</p><div class="row">{nxt}</div><p class="src">{d['next_src']}</p></div></section></main>
<footer><button id="pv">← {'Back' if en else '上一站'}</button><span>{'Updated' if en else '更新'} {D.get('mod',D['date'])}</span><button id="nx">{'Next' if en else '下一站'} →</button></footer>
<script>{JS}</script><script>{VC.replace('SITE','svfindstw-en' if en else 'svfindstw')}</script></body></html>
'''
if __name__=='__main__':
    D=json.load(open(sys.argv[1]))
    for L in('zh','en'):open(f"a/{'en-' if L=='en' else ''}{D['slug']}.html",'w').write(page(D,L))
