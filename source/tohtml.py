# Turns the approved homepage design (Main.dc.html) into home.html + home.js. Usage: python3 tohtml.py Main.dc.html
import re,sys
from pathlib import Path
S=Path(__file__).resolve().parent;src=Path(sys.argv[1]).read_text()
body=re.search(r'</helmet>(.*?)</x-dc>',src,re.S)[1];css=re.search(r'<helmet>.*?<style>(.*?)</style>',src,re.S)[1];js=re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>',src,re.S)[1]
def r(a,b,n=1):
    global body
    assert body.count(a)>=1,a[:90]; body=body.replace(a,b) if n==0 else body.replace(a,b,n)
# pictures: id -> (name, sizes attribute)
PIC={'c7ca62a954d6ccbb7c21764a25fda40b':('spin','(max-width:760px) 100vw, 52vw'),'f999eab0dc6850ede85a1a348a8d9739':('gateway','(max-width:760px) 100vw, 26vw'),'2eff3af805c4728f0e55935831ae1eea':('court','(max-width:760px) 100vw, 26vw'),'836df864e710b5300a6b800ccf7a3502':('stance','(max-width:760px) 100vw, 26vw'),'c834a39011e82cf259c9fc0c0983b450':('veil','(max-width:760px) 215vw, 112vw'),'90ede9def55fd2224711c6f2821a8e79':('doorway','(max-width:760px) 100vw, 54vw'),'680f5d1ff1bd7c1e716a4de4e936bb1a':('chakkar','(max-width:760px) 100vw, 52vw'),'e9bfa6f861411402c5b7a1b5db46db84':('red','(max-width:760px) 100vw, 66vw')}
for k,(n,z) in PIC.items(): r(f'<img ',f'<img ',1); body=re.sub(rf'(<img[^>]*?)src="/_blob/{k}"',lambda m:f'{m[1]}@@PIC:{n}:{z}@@',body); assert f'@@PIC:{n}:' in body,n
r('src="/_blob/1e5301d088f5f0e067fc58b97a8235d0" poster="/_blob/83c0fc563a44d9ac7d0ba276704645d8" autoplay="{{ true }}" muted="{{ true }}" loop="{{ true }}" playsinline="{{ true }}"','poster="/img/stage-poster.webp" autoplay muted loop playsinline preload="metadata"')
r('></video>','><source media="(max-width:760px)" src="/img/stage-phone.mp4" type="video/mp4"><source src="/img/stage.mp4" type="video/mp4"></video>')
r('{{ heroLabel }}','Pause')
# menu panel
body=re.sub(r'<sc-if[^>]*>','<div id="menu" hidden>',body);r('</sc-if>','</div>')
body=re.sub(r' (ref|onClick)="\{\{ (\w+) \}\}"',lambda m:f' data-{m[1].lower()}="{m[2]}"',body)
# links to the other pages
def link(pat,to):
    global body
    n=len(re.findall(pat,body)); assert n,pat
    body=re.sub(pat,lambda m:m[0].replace(m[1],to),body)
link(r'<a (?:class="[^"]*" )?href="(#trial)"','{trial}')
link(r'<a href="(#classes)" style="text-decoration: none">Children','{children}');link(r'<a href="(#classes)" style="text-decoration: none">Adults','{adults}');link(r'<a href="(#classes)" style="text-decoration: none">Exams','{exam}')
link(r'<a href="(#teacher)"[^>]*>Read her story','{teacher}');link(r'<a href="(#exams)" class="s1-red"','{exam}');link(r'<a href="(#fees)">Refunds','{policies}');link(r'<a href="(#fees)">Privacy','{privacy}')
r('Private classes are on weekdays, by arrangement.</p>','Private classes are on weekdays, by arrangement.</p>\n<a href="{fees}" style="display: inline-block; margin-top: 26px; padding: 8px 0; font-weight: 500; text-underline-offset: 6px; text-decoration-thickness: 1px">All fees and class times</a>')
r('<section id="top"','<main id="main">\n<section id="top"');r('<footer','</main>\n<footer')
assert 'autoplay="{{' not in body and '/_blob/' not in body and 'sc-' not in body.replace('sc-if','') and '{{' not in body,re.findall(r'.{30}\{\{.{30}',body)
Path(S/'home.html').write_text(body.strip()+'\n');Path(S/'home.css').write_text(css.strip()+'\n')
js=re.sub(r'^\s*//.*$','',js,flags=re.M)
Path(S/'home.js').write_text('''// Homepage: banner video, menu, exam steps and the young dancer who dances as you scroll
{
class DCLogic{setState(o){Object.assign(this.state,o);sync()}}
'''+js.strip()+'''
const C=new Component(),V=C.renderVals.bind(C),panel=document.getElementById('menu');
function sync(){const v=V();panel.hidden=!v.menuOpen;document.querySelectorAll('[data-onclick=openMenu]').forEach(b=>b.setAttribute('aria-expanded',!!v.menuOpen));const p=document.querySelector('[data-onclick=toggleHero]');if(p)p.textContent=v.heroLabel}
document.querySelectorAll('[data-onclick]').forEach(e=>e.addEventListener('click',()=>V()[e.dataset.onclick]()));
document.querySelectorAll('[data-ref]').forEach(e=>V()[e.dataset.ref](e));sync();
document.addEventListener('keydown',e=>{if(e.key==='Escape')C.closeMenu()});
}
''')
