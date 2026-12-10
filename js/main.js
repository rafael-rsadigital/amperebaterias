const button=document.querySelector('.toggle');const menu=document.querySelector('#menu');
if(button&&menu){button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));menu.classList.toggle('open',!expanded)});menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{button.setAttribute('aria-expanded','false');menu.classList.remove('open')}))}

// Carrossel automático com navegação pelas laterais e barra de progresso.
const track=document.querySelector('[data-review-track]');
const progress=document.querySelector('.review-progress');
const progressFill=document.querySelector('.review-progress-fill');
if(track&&progress&&progressFill){
 const cards=[...track.querySelectorAll('.review-card')];
 let paused=false;
 let autoTimer=null;
 const step=()=>{const card=cards[0];return card?card.getBoundingClientRect().width+18:300};
 const updateProgress=()=>{
  const max=track.scrollWidth-track.clientWidth;
  const value=max>0?track.scrollLeft/max:1;
  progressFill.style.transform='scaleX('+value+')';
  progress.setAttribute('aria-valuenow',String(Math.round(value*100)));
 };
 const move=(direction)=>{
  const max=track.scrollWidth-track.clientWidth;
  if(direction>0&&track.scrollLeft>=max-4)track.scrollTo({left:0,behavior:'smooth'});
  else if(direction<0&&track.scrollLeft<=4)track.scrollTo({left:max,behavior:'smooth'});
  else track.scrollBy({left:step()*direction,behavior:'smooth'});
 };
 const start=()=>{if(autoTimer||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;autoTimer=window.setInterval(()=>{if(!paused)move(1)},3200)};
 const stop=()=>{if(autoTimer){window.clearInterval(autoTimer);autoTimer=null}};
 track.addEventListener('scroll',updateProgress,{passive:true});
 track.addEventListener('click',event=>{
  if(event.target.closest('a,button'))return;
  const bounds=track.getBoundingClientRect();
  const x=event.clientX-bounds.left;
  if(x<bounds.width*.22)move(-1);
  else if(x>bounds.width*.78)move(1);
 });
 track.addEventListener('mouseenter',()=>paused=true);
 track.addEventListener('mouseleave',()=>paused=false);
 track.addEventListener('focusin',()=>paused=true);
 track.addEventListener('focusout',()=>paused=false);
 track.addEventListener('touchstart',()=>paused=true,{passive:true});
 track.addEventListener('touchend',()=>{window.setTimeout(()=>paused=false,1800)},{passive:true});
 window.addEventListener('resize',updateProgress);
 updateProgress();start();
}

// Efeito de surgimento suave dos elementos durante a rolagem (scroll reveal).
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const revealTargets=document.querySelectorAll('.section .wrap > *, .section .group, .section .steps article, .section .equip article, .section .review-card, .final-box, .map-section .map');
 const revealObserver=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
  });
 },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealTargets.forEach((element,index)=>{
  element.classList.add('reveal-item');
  element.style.transitionDelay=(index%4)*70+'ms';
  revealObserver.observe(element);
 });
}

// Exibe a barra de navegação somente depois que a página começa a rolar.
const siteHeader=document.querySelector('.header');
if(siteHeader){
 const updateHeader=()=>siteHeader.classList.toggle('is-scrolled',window.scrollY>40);
 updateHeader();
 window.addEventListener('scroll',updateHeader,{passive:true});
}
