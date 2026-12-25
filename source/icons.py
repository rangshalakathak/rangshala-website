from playwright.sync_api import sync_playwright
from PIL import Image
S='/home/claude/src/'
F=f'@font-face{{font-family:G;src:url(file://{S}fonts/gotu-devanagari-400-normal.woff2)}}@font-face{{font-family:L;src:url(file://{S}fonts/gotu-latin-400-normal.woff2)}}@font-face{{font-family:H;src:url(file://{S}fonts/hind-latin-400-normal.woff2)}}'
open(S+'i.html','w').write(f'<meta charset=utf-8><style>{F}body{{margin:0;width:512px;height:512px;background:#1F5545;color:#fff;font:370px/1 G;display:grid;place-items:center}}span{{transform:translateY(20px)}}</style><span>रं</span>')
open(S+'s.html','w').write(f'<meta charset=utf-8><style>{F}body{{margin:0;width:1200px;height:630px;background:#DDEAE3;color:#173B31;display:grid;grid-template-columns:1fr 440px}}div{{padding:0 50px 0 70px;display:flex;flex-direction:column;justify-content:center}}b{{font:400 100px/1.4 G}}h1{{font:400 54px/1.18 L;margin:8px 0 22px}}p{{font:26px/1.4 H;margin:0}}img{{width:440px;height:630px;object-fit:cover;object-position:50% 34%}}</style><div><b>रंगशाला</b><h1>Live online Kathak classes for students abroad</h1><p>Aaradhya Singh, New Delhi<br>rangshalakathak.com</p></div><img src="file://{S}img/hero.jpg">')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport=dict(width=512,height=512));pg.goto(f'file://{S}i.html');pg.wait_for_timeout(300);pg.screenshot(path=S+'img/icon-512.png')
    pg.set_viewport_size(dict(width=1200,height=630));pg.goto(f'file://{S}s.html');pg.wait_for_timeout(300);pg.screenshot(path=S+'img/share.jpg',type='jpeg',quality=86);b.close()
i=Image.open(S+'img/icon-512.png').convert('RGB');i.resize((192,192),Image.LANCZOS).save(S+'img/icon-192.png');i.resize((32,32),Image.LANCZOS).save(S+'favicon.ico',sizes=[(32,32)])
