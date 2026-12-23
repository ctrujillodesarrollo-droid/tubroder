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
const msg=$('#mensaje'), statusBox=$('#estado');
document.querySelectorAll('[data-contact]').forEach(btn=>{
 btn.onclick=()=>{
 const service=btn.dataset.contact;
 const intro='¡Hola, TuBroder! '+(service?'Me interesa '+service+'.':'Quiero conversar sobre un proyecto para mi negocio.');
 if(/^[1-9]\d{7,14}$/.test(num)){
   window.open('https://wa.me/'+num+'?text='+encodeURIComponent(intro),'_blank','noopener,noreferrer');
   return;
 }
 msg.value=intro+' Necesito ';
 statusBox.textContent='';
 $('dialog').showModal();
 msg.focus();msg.setSelectionRange(msg.value.length,msg.value.length);
 };
});
msg.oninput=()=>statusBox.textContent='';
$('#copiar').onclick=async()=>{
 try{await navigator.clipboard.writeText(msg.value);statusBox.textContent='Mensaje copiado.'}
 catch{msg.select();statusBox.textContent=document.execCommand('copy')?'Mensaje copiado.':'Selecciona «Copiar» en tu dispositivo.'}
};
