
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.primary-nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
 document.querySelectorAll('.nav-drop-btn').forEach(btn=>btn.addEventListener('click',()=>{const wrap=btn.closest('.nav-dropdown');const open=wrap.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));}));
});
