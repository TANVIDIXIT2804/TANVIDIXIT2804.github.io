document.documentElement.classList.add('js');

// Active nav link
const navLinks=[...document.querySelectorAll('.nav nav a')];
const sections=navLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const navObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const id='#'+entry.target.id;
      navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===id));
    }
  });
},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(s=>navObserver.observe(s));

// Mobile menu
const menuBtn=document.querySelector('.menu-btn');
if(menuBtn){
  const setMenu=open=>{document.querySelector('.nav').classList.toggle('open',open);menuBtn.setAttribute('aria-expanded',open);menuBtn.textContent=open?'Close':'Menu';};
  menuBtn.addEventListener('click',()=>setMenu(menuBtn.getAttribute('aria-expanded')!=='true'));
  navLinks.forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});
}

// Footer year
const yearEl=document.getElementById('year');if(yearEl)yearEl.textContent=new Date().getFullYear();

// Nav border once scrolled
const nav=document.querySelector('.nav');
const onScroll=()=>nav.classList.toggle('scrolled',window.scrollY>10);
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

// Gentle reveal on scroll; content stays visible if JS or observers are unavailable
const revealTargets=document.querySelectorAll('.altimeter,.clay-quote,.section-top,.section h2,.problem,.people-card,.lesson,.quote,.little-list li,.postcard');
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{rootMargin:'0px 0px -8% 0px'});
  revealTargets.forEach((el,i)=>{
    const r=el.getBoundingClientRect();
    if(r.top<innerHeight){return;} // already on screen: leave as is
    el.classList.add('reveal');el.style.transitionDelay=((i%3)*80)+'ms';io.observe(el);
  });
}

// Outdoors: filters
const snaps=[...document.querySelectorAll('.snap')];
document.querySelectorAll('.snap-filters button').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const f=btn.dataset.filter;
    document.querySelectorAll('.snap-filters button').forEach(b=>{
      const on=b===btn;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
    });
    snaps.forEach(s=>{s.hidden=!(f==='all'||s.dataset.cat===f);s.classList.add('in');});
  });
});

// Outdoors: lightbox
const lb=document.getElementById('lightbox');
if(lb && typeof lb.showModal==='function'){
  const lbImg=document.getElementById('lb-img'),lbCap=document.getElementById('lb-cap');
  let idx=0;
  const visible=()=>snaps.filter(s=>!s.hidden);
  const show=i=>{
    const list=visible();idx=(i+list.length)%list.length;
    const s=list[idx],img=s.querySelector('img');
    lbImg.src=img.src;lbImg.alt=img.alt;
    lbCap.innerHTML='<small>'+s.querySelector('small').textContent+'</small>'+s.querySelector('figcaption span').textContent;
  };
  snaps.forEach(s=>s.querySelector('.snap-open').addEventListener('click',()=>{show(visible().indexOf(s));lb.showModal();}));
  lb.querySelector('.lb-close').addEventListener('click',()=>lb.close());
  lb.querySelector('.lb-prev').addEventListener('click',()=>show(idx-1));
  lb.querySelector('.lb-next').addEventListener('click',()=>show(idx+1));
  lb.addEventListener('click',e=>{if(e.target===lb)lb.close();});
  document.addEventListener('keydown',e=>{
    if(!lb.open)return;
    if(e.key==='ArrowLeft')show(idx-1);
    if(e.key==='ArrowRight')show(idx+1);
  });
}
