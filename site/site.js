{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.remove('no-js');
const burger=$('.burger'),nav=$('#menu');
if(burger)burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'Close':'Menu'};
// Teentaal
const score=$('.score');
if(score){
 const step=['ता','थेई','थेई','तत','आ','थेई','थेई','तत'],mark={0:'X',4:'2',8:'0',12:'3'};let laya=1,beat=-1,timer=0;
 const draw=()=>{score.innerHTML=Array.from({length:16},(_,i)=>{let b='';for(let k=0;k<laya;k++)b+='<span>'+step[(i*laya+k)%8]+'</span>';
  return `<div class="cell${i%4?'':' vib'}${i?'':' sam'}${i===beat?' on':''}"><span class="no">${i+1}${mark[i]?`<b>${mark[i]}</b>`:''}</span><span lang="hi" class="bols b${laya}">${b}</span></div>`}).join('')};
 $$('.seg button').forEach(b=>b.onclick=()=>{laya=+b.dataset.laya;$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
 const play=$('#count');play.onclick=()=>{if(timer){clearInterval(timer);timer=0;beat=-1;play.textContent='Count the cycle'}else{beat=0;play.textContent='Stop counting';timer=setInterval(()=>{beat=(beat+1)%16;draw()},650)}draw()};
}
// Class times in the visitor's own time zone. data-utc = weekday(0 Sun)|hour|minute in UTC
let zone='';try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
if(zone&&zone!=='Asia/Kolkata'&&zone!=='Asia/Calcutta'&&zone!=='UTC')$$('.yours').forEach(p=>{
 const [d,h,m]=p.dataset.utc.split('|').map(Number),t=new Date();t.setUTCHours(h,m,0,0);t.setUTCDate(t.getUTCDate()+((d-t.getUTCDay()+7)%7));if(t<new Date())t.setUTCDate(t.getUTCDate()+7);
 const hr=t.getHours();if(hr<7||hr>20)return;
 p.textContent='On your clock: '+t.toLocaleString('en',{weekday:'long',hour:'numeric',minute:'2-digit'})+' ('+zone.split('/').pop().replace(/_/g,' ')+')'});
// Video plays only when asked for
const v=$('#dance'),vb=$('#dancebtn');
if(v)vb.onclick=()=>{if(v.paused){const p=v.play();if(p)p.catch(()=>{});vb.textContent='Pause video'}else{v.pause();vb.textContent='Play video'}};
// Form
const f=$('#trialform');
if(f){const z=$('[name=zone]',f);if(z)z.value=zone;}
}
