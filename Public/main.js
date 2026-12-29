document.documentElement.classList.add('js');
const b=document.querySelector('.menu'),n=document.getElementById('nav');
b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('open')));
document.getElementById('year').textContent=new Date().getFullYear();
const s=document.getElementById('service'),q=new URLSearchParams(location.search).get('service');
if(s&&[...s.options].some(o=>o.value===q))s.value=q;
