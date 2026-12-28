const $ = s => document.querySelector(s);
const toggle = $('#toggle');
function menu(open){
 toggle.setAttribute('aria-expanded',String(open));
 $('#menu').classList.toggle('open',open);
}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const num=String(window.TUBRODER_WHATSAPP||'').replace(/\D/g,'');
if (/^[1-9]\d{7,14}$/.test(num)) {
 document.querySelectorAll('a[data-contact]').forEach(link=>{
  const destination=new URL(link.href);
  destination.pathname='/'+num;
  link.href=destination.href;
 });
}
