{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.remove('no-js');
// Menu on small screens (inner pages)
const burger=$('.burger'),panel=$('.panel');
if(burger&&panel){const set=o=>{panel.hidden=!o;burger.setAttribute('aria-expanded',o);(o?$('.close'):burger).focus()};burger.onclick=()=>set(true);$('.close').onclick=()=>set(false);panel.onkeydown=e=>{if(e.key==='Escape')set(false)};$$('a',panel).forEach(a=>a.addEventListener('click',()=>{panel.hidden=true}))}
// Class times in the visitor's own time zone. data-utc = weekday(0 Sun)|hour|minute in UTC
let zone='';try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
if(zone&&zone!=='Asia/Kolkata'&&zone!=='Asia/Calcutta'&&zone!=='UTC')$$('.yours').forEach(p=>{
 const [d,h,m]=p.dataset.utc.split('|').map(Number),t=new Date();t.setUTCHours(h,m,0,0);t.setUTCDate(t.getUTCDate()+((d-t.getUTCDay()+7)%7));if(t<new Date())t.setUTCDate(t.getUTCDate()+7);
 const hr=t.getHours();if(hr<7||hr>20)return;
 p.textContent='On your clock: '+t.toLocaleString('en',{weekday:'long',hour:'numeric',minute:'2-digit'})+' ('+zone.split('/').pop().replace(/_/g,' ')+')'});
// Form
const f=$('#trialform');
if(f){const z=$('[name=zone]',f);if(z)z.value=zone;}
}
