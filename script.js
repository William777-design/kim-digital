(function(){
  // DOM helpers
  const qs = s => document.querySelector(s);
  const qsa = s => Array.from(document.querySelectorAll(s));

  document.addEventListener('DOMContentLoaded', ()=>{
    // year
    const yearEl = qs('#year'); if(yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile nav toggle
    const nav = qs('#nav');
    const navToggle = qs('#navToggle');
    navToggle && navToggle.addEventListener('click', ()=>{
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav && nav.classList.toggle('open');
    });

    // Smooth anchors (for browsers that might not obey CSS scroll-behavior for JS-triggered scroll)
    qsa('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if(href && href.startsWith('#')){
          const target = document.querySelector(href);
          if(target){
            e.preventDefault();
            target.scrollIntoView({behavior:'smooth',block:'start'});
            // close mobile nav
            nav && nav.classList.remove('open');
            navToggle && navToggle.setAttribute('aria-expanded','false');
          }
        }
      });
    });

    // Expandable service details (touch friendly)
    qsa('.expander').forEach(btn => {
      btn.addEventListener('click', ()=>{
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        const content = btn.nextElementSibling;
        if(content){
          if(!expanded) content.style.maxHeight = content.scrollHeight + 'px';
          else content.style.maxHeight = null;
        }
      });
    });

    // Simple portable carousel with touch support
    const slidesWrap = qs('#slides');
    const slides = qsa('.slide');
    let idx = 0;
    const setSlide = i => { idx = (i + slides.length) % slides.length; slidesWrap.style.transform = `translateX(${-idx*100}%)`; };
    qs('.carousel .prev')?.addEventListener('click', ()=> setSlide(idx-1));
    qs('.carousel .next')?.addEventListener('click', ()=> setSlide(idx+1));

    // touch interactions for slides
    let startX=null,deltaX=0;
    slidesWrap?.addEventListener('touchstart', e=> { startX = e.touches[0].clientX; }, {passive:true});
    slidesWrap?.addEventListener('touchmove', e=> { if(startX===null) return; deltaX = e.touches[0].clientX - startX; }, {passive:true});
    slidesWrap?.addEventListener('touchend', ()=>{
      if(startX===null) return; if(Math.abs(deltaX) > 40){ if(deltaX < 0) setSlide(idx+1); else setSlide(idx-1); }
      startX = null; deltaX = 0;
    });

    // Contact form basic validation + fake submit behaviour
    const form = qs('#contactForm');
    form && form.addEventListener('submit', e=>{
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name')?.toString().trim();
      const email = formData.get('email')?.toString().trim();
      const message = formData.get('message')?.toString().trim();
      if(!name || !email || !message){
        alert('Please fill in all fields.');
        return;
      }
      // show a simple success state
      form.querySelector('button[type="submit"]').textContent = 'Sending…';
      setTimeout(()=>{
        alert('Thanks! Your message was sent.');
        form.reset();
        form.querySelector('button[type="submit"]').textContent = 'Send';
      }, 900);
    });

    // Make nav items easier to tap on phones (add spacing)
    qsa('.site-nav a').forEach(a => a.style.padding = '12px 8px');

    // Reduce motion preference
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      document.documentElement.style.scrollBehavior = 'auto';
      slidesWrap && (slidesWrap.style.transition = 'none');
    }
  });
})();
