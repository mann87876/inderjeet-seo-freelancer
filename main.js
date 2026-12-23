
document.addEventListener('DOMContentLoaded',()=>{
 const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
 const form=document.getElementById('contact-form');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();const msg=document.getElementById('form-message');if(!form.reportValidity())return;msg.textContent='Your details passed the browser validation check. Message delivery is not connected yet; please connect a secure form endpoint before publishing.';msg.classList.add('is-visible');});}
});
