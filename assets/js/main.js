/* =========================================================
   HAOS × Sto — 공통 인터랙션 라이브러리
   ========================================================= */
(function(){
  "use strict";
  const $  = (s,c=document)=>c.querySelector(s);
  const $$ = (s,c=document)=>Array.from(c.querySelectorAll(s));

  /* ---- Scroll progress + nav solid ---- */
  const nav = $(".nav"), bar = $("#progress");
  function onScroll(){
    const sc = window.scrollY||document.documentElement.scrollTop;
    const h  = document.documentElement.scrollHeight - window.innerHeight;
    if(bar) bar.style.width = (h>0 ? (sc/h*100) : 0) + "%";
    if(nav){
      const forceSolid = nav.dataset.solid === "always";
      nav.classList.toggle("is-solid", forceSolid || sc > 40);
    }
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  /* ---- Mega menu (hover-expand, desktop) ---- */
  const mega = $(".mega");
  let megaTimer;
  function openMega(key){
    if(!mega) return;
    $$(".mega__panel",mega).forEach(p=>p.hidden = (p.dataset.panel!==key));
    mega.classList.add("is-open");
  }
  function closeMega(){ if(mega) mega.classList.remove("is-open"); }
  $$(".nav__item[data-mega]").forEach(item=>{
    item.addEventListener("mouseenter",()=>{clearTimeout(megaTimer);openMega(item.dataset.mega);});
    item.addEventListener("mouseleave",()=>{megaTimer=setTimeout(closeMega,140);});
  });
  if(mega){
    mega.addEventListener("mouseenter",()=>clearTimeout(megaTimer));
    mega.addEventListener("mouseleave",()=>{megaTimer=setTimeout(closeMega,140);});
  }

  /* ---- Mobile menu ---- */
  const burger = $(".nav__burger");
  if(burger){
    burger.addEventListener("click",()=>document.body.classList.toggle("menu-open"));
    $$(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>document.body.classList.remove("menu-open")));
  }

  /* ---- Reveal on scroll ---- */
  const io = new IntersectionObserver((ents)=>{
    ents.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }});
  },{threshold:.12, rootMargin:"0px 0px -8% 0px"});
  $$("[data-reveal]").forEach(el=>io.observe(el));

  /* ---- Count up ---- */
  const cio = new IntersectionObserver((ents)=>{
    ents.forEach(e=>{
      if(!e.isIntersecting) return;
      const el=e.target, end=parseFloat(el.dataset.count), dec=(el.dataset.dec|0), dur=1500;
      let t0=null;
      const step=(t)=>{ if(!t0)t0=t; const p=Math.min((t-t0)/dur,1);
        const ease=1-Math.pow(1-p,3);
        el.textContent=(end*ease).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,",");
        if(p<1)requestAnimationFrame(step); };
      requestAnimationFrame(step); cio.unobserve(el);
    });
  },{threshold:.6});
  $$("[data-count]").forEach(el=>cio.observe(el));

  /* ---- Marquee duplicate ---- */
  $$(".marquee__track").forEach(t=>{ t.innerHTML += t.innerHTML; });

  /* ---- Modal (data-modal-open="id" / data-modal-close) ---- */
  function openModal(id){
    const m=document.getElementById(id); if(!m)return;
    m.classList.add("is-open"); document.body.style.overflow="hidden";
  }
  function closeModal(m){ m.classList.remove("is-open"); document.body.style.overflow=""; }
  $$("[data-modal-open]").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.modalOpen)));
  $$(".modal").forEach(m=>{
    m.addEventListener("click",e=>{ if(e.target.matches(".modal__veil,[data-modal-close]")) closeModal(m); });
  });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") $$(".modal.is-open").forEach(closeModal); });
  // expose for dynamic content
  window.HAOS = window.HAOS || {};
  window.HAOS.openModal = openModal;
  window.HAOS.closeModal = ()=>$$(".modal.is-open").forEach(closeModal);

  /* ---- Accordion ---- */
  $$(".acc").forEach(acc=>{
    const single = acc.dataset.single !== undefined;
    $$(".acc__item",acc).forEach(item=>{
      const head=$(".acc__head",item), body=$(".acc__body",item);
      head.addEventListener("click",()=>{
        const open=item.classList.contains("is-open");
        if(single) $$(".acc__item",acc).forEach(i=>{i.classList.remove("is-open");$(".acc__body",i).style.maxHeight=null;});
        if(open){ item.classList.remove("is-open"); body.style.maxHeight=null; }
        else{ item.classList.add("is-open"); body.style.maxHeight=body.scrollHeight+"px"; }
      });
    });
  });

  /* ---- Footer year ---- */
  $$("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
})();
