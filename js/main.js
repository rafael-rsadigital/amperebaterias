const button=document.querySelector('.toggle');const menu=document.querySelector('#menu');
if(button&&menu){button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));menu.classList.toggle('open',!expanded)});menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{button.setAttribute('aria-expanded','false');menu.classList.remove('open')}))}
const track=document.querySelector('[data-review-track]');const next=document.querySelector('[data-review-next]');const prev=document.querySelector('[data-review-prev]');
if(track&&next&&prev){const step=()=>{const card=track.querySelector('.review-card');return card?card.getBoundingClientRect().width+18:300};next.addEventListener('click',()=>track.scrollBy({left:step(),behavior:'smooth'}));prev.addEventListener('click',()=>track.scrollBy({left:-step(),behavior:'smooth'}))}


// Exibe a barra de navegação somente depois que a página começa a rolar.
const siteHeader=document.querySelector('.header');
if(siteHeader){
 const updateHeader=()=>siteHeader.classList.toggle('is-scrolled',window.scrollY>40);
 updateHeader();
 window.addEventListener('scroll',updateHeader,{passive:true});
}
