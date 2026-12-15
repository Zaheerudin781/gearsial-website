
(() => {
 const root=document;
 const hero=document.querySelector('.hero');
 if(hero){
  const slides=[...hero.querySelectorAll('.hero-slide')];
  const dots=[...hero.querySelectorAll('.hero-dot')];
  const previous=hero.querySelector('[data-slide-prev]');
  const next=hero.querySelector('[data-slide-next]');
  const toggle=hero.querySelector('[data-slide-toggle]');
  if(slides.length&&dots.length===slides.length&&previous&&next&&toggle){
   let active=0;
   let timer;
   let paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   const showSlide=index=>{
    active=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>{slide.classList.toggle('is-active',i===active);slide.setAttribute('aria-hidden',i===active?'false':'true')});
    dots.forEach((dot,i)=>{dot.classList.toggle('is-active',i===active);dot.setAttribute('aria-current',i===active?'true':'false')});
   };
   const updateToggle=()=>{
    toggle.textContent=paused?'Play':'Pause';
    toggle.setAttribute('aria-label',`${paused?'Play':'Pause'} slideshow`);
   };
   const stop=()=>{if(timer){window.clearInterval(timer);timer=undefined}};
   const start=()=>{stop();if(!paused)timer=window.setInterval(()=>{if(!document.hidden)showSlide(active+1)},6000)};
   previous.addEventListener('click',()=>{showSlide(active-1);start()});
   next.addEventListener('click',()=>{showSlide(active+1);start()});
   dots.forEach((dot,i)=>dot.addEventListener('click',()=>{showSlide(i);start()}));
   toggle.addEventListener('click',()=>{paused=!paused;updateToggle();start()});
   updateToggle();
   start();
  }
 }
 const menu=document.querySelector('.menu-toggle');
 const mobile=document.querySelector('.mobile-menu');
 if(menu&&mobile){menu.addEventListener('click',()=>{mobile.classList.toggle('open');menu.setAttribute('aria-expanded',mobile.classList.contains('open')?'true':'false')});mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')))}
 const reveal=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});reveal.forEach(el=>observer.observe(el))}else reveal.forEach(el=>el.classList.add('visible'));
 document.querySelectorAll('.faq-q').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('.faq-item');item.classList.toggle('open');btn.setAttribute('aria-expanded',item.classList.contains('open')?'true':'false')}));
 const form=document.querySelector('#contact-form');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const subject=encodeURIComponent('GEARSIAL website enquiry — '+(data.get('brand')||data.get('name')));const body=encodeURIComponent([...data.entries()].map(([k,v])=>k+': '+v).join('\n'));const email=window.GEARSIAL_CONFIG?.contactEmail;if(!email||email==='YOUR_EMAIL_HERE'){const msg=form.querySelector('.form-status');msg.textContent='Form preview: add your business email in js/config.js to enable email enquiries.';return}window.location.href=`mailto:${email}?subject=${subject}&body=${body}`;form.querySelector('.form-status').textContent='Your email app should open with your enquiry.'})}
 const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
})();
