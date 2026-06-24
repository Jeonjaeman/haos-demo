/* ============ SUPPORT — form validation + demo downloads ============ */
(function(){
  "use strict";
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>Array.from(c.querySelectorAll(s));

  /* demo download toasts (no real files in demo) */
  $$("[data-demo]").forEach(el=>el.addEventListener("click",e=>{
    e.preventDefault();
    toast("데모 파일입니다. 실제 자료는 계약 시 등록됩니다.");
  }));
  let tEl;
  function toast(msg){
    if(!tEl){ tEl=document.createElement("div"); tEl.className="toast"; document.body.appendChild(tEl); }
    tEl.textContent=msg; tEl.classList.add("show");
    clearTimeout(tEl._t); tEl._t=setTimeout(()=>tEl.classList.remove("show"),2600);
  }

  /* contact form */
  const form=$("#contactForm");
  if(!form) return;
  const emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validate(){
    let ok=true;
    form.querySelectorAll("[required]").forEach(f=>{
      const field=f.closest(".field")||f.closest("label.check")?.parentElement;
      let bad=false;
      if(f.type==="checkbox") bad=!f.checked;
      else if(f.type==="email") bad=!emailRe.test(f.value.trim());
      else bad=!f.value.trim();
      if(f.name==="agree"){ form.classList.toggle("show-agree-err",bad); }
      else if(field){ field.classList.toggle("invalid",bad); }
      if(bad) ok=false;
    });
    return ok;
  }

  form.addEventListener("input",e=>{
    const f=e.target, field=f.closest(".field");
    if(field&&field.classList.contains("invalid")){
      const bad = f.type==="email" ? !emailRe.test(f.value.trim()) : !f.value.trim();
      field.classList.toggle("invalid",bad);
    }
    if(f.name==="agree"&&f.checked) form.classList.remove("show-agree-err");
  });

  form.addEventListener("submit",e=>{
    e.preventDefault();
    if(!validate()){
      const first=form.querySelector(".field.invalid input,.field.invalid textarea");
      first?.focus();
      return;
    }
    form.hidden=true;
    $("#contactDone").hidden=false;
    $("#contactDone").scrollIntoView({block:"center",behavior:"smooth"});
  });

  $("#resetForm")?.addEventListener("click",()=>{
    form.reset();
    form.querySelectorAll(".invalid").forEach(x=>x.classList.remove("invalid"));
    form.classList.remove("show-agree-err");
    $("#contactDone").hidden=true; form.hidden=false;
    form.scrollIntoView({block:"center",behavior:"smooth"});
  });
})();
