/* HOME — subtle hero parallax */
(function(){
  const bg=document.querySelector(".hero__bg");
  if(!bg||matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  let ticking=false;
  window.addEventListener("scroll",()=>{
    if(ticking) return; ticking=true;
    requestAnimationFrame(()=>{
      const y=window.scrollY;
      if(y<window.innerHeight) bg.style.transform="translateY("+(y*0.18)+"px) scale(1.06)";
      ticking=false;
    });
  },{passive:true});
})();
