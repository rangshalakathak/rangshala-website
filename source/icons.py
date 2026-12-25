# Makes the tab icon and the picture shown when the site is shared. Usage: python3 icons.py (needs Playwright and Chrome)
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
S=Path(__file__).resolve().parent;I=S/'img'
F=''.join(f'@font-face{{font-family:{n};src:url(file://{S}/fonts/{f}.woff2)}}' for n,f in (('T','tiro-devanagari'),('B','bellefair'),('A','alegreya-sans-400')))
icon=f'<meta charset=utf-8><style>{F}body{{margin:0;width:512px;height:512px;background:#a01226;color:#fff;font:390px/1 T;display:grid;place-items:center}}span{{transform:translateY(22px)}}</style><span>रं</span>'
share=f'<meta charset=utf-8><style>{F}body{{margin:0;width:1200px;height:630px;background:#140a10;color:#f3f2f0;position:relative;overflow:hidden}}img{{position:absolute;right:0;top:0;width:560px;height:630px;object-fit:cover;object-position:50% 100%;-webkit-mask-image:linear-gradient(270deg,#000 60%,transparent)}}div{{position:absolute;left:70px;top:0;bottom:0;width:660px;display:flex;flex-direction:column;justify-content:center}}b{{font:400 62px/1.3 T}}h1{{font:400 88px/.98 B;margin:18px 0 26px}}p{{font:30px/1.35 A;margin:0;color:#dcd6d8}}</style><img src="file://{I}/spin.jpg"><div><b>रंगशाला</b><h1>Kathak, taught live from India</h1><p>Online classes for students abroad<br>rangshalakathak.com</p></div>'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for h,w,t,o,k in ((icon,512,512,'icon-512.png',{}),(share,1200,630,'share.jpg',dict(type='jpeg',quality=86))):
        f=S/'_t.html';f.write_text(h);g=b.new_page(viewport=dict(width=w,height=t));g.goto(f'file://{f}');g.wait_for_timeout(400);g.screenshot(path=I/o,**k);f.unlink()
    b.close()
i=Image.open(I/'icon-512.png').convert('RGB');i.save(I/'icon-512.png');i.resize((192,192),Image.LANCZOS).save(I/'icon-192.png');i.resize((32,32),Image.LANCZOS).save(S/'favicon.ico',sizes=[(32,32)])
