/* ============ REFERENCE — gallery + region tabs + lightbox ============ */
(function(){
  "use strict";
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>Array.from(c.querySelectorAll(s));

  const PROJECTS=[
    {name:"Shinjung Multi-Household", region:"domestic", type:"Residential", sys:"StoTherm Vario (EWIS)", tex:"Fine 10", loc:"Seoul, KR", year:"2024", img:"assets/img/project-1.jpg", span:"tall", desc:"도심 다세대 주택의 외단열 리뉴얼. 미세 텍스처 마감으로 균일하고 단정한 외관을 구현했습니다."},
    {name:"Royal Golf Club", region:"domestic", type:"Commercial", sys:"Render System", tex:"Effect", loc:"Jeju, KR", year:"2022", img:"assets/img/project-2.jpg", span:"", desc:"클럽하우스 외장에 오염방지 렌더를 적용해 해풍 환경에서도 장기 미관을 유지합니다."},
    {name:"Hannam Place", region:"domestic", type:"Commercial", sys:"StoVentec + StoSilent", tex:"Linear", loc:"Seoul, KR", year:"2023", img:"assets/img/project-3.jpg", span:"", desc:"환기형 파사드와 흡음 천장을 결합한 복합 상업시설. 외피와 실내 음환경을 동시에 설계했습니다."},
    {name:"Avu-J Hannam House", region:"domestic", type:"Residential", sys:"StoTherm Mineral", tex:"Rough", loc:"Seoul, KR", year:"2025", img:"assets/img/project-4.jpg", span:"tall", desc:"불연 광물계 외단열로 안전성과 거친 질감의 입체감을 살린 단독주택."},
    {name:"Riverside Tower", region:"domestic", type:"Office", sys:"StoTherm Mineral", tex:"Rough", loc:"Busan, KR", year:"2025", img:"assets/img/project-5.jpg", span:"", desc:"고층 오피스 외벽의 불연 외단열 시스템. 강풍·해안 환경 대응 사양."},
    {name:"K-Arts Center", region:"domestic", type:"Cultural", sys:"StoSilent Distance", tex:"Seamless White", loc:"Incheon, KR", year:"2024", img:"assets/img/project-6.jpg", span:"wide", desc:"공연장 로비의 무심리스 흡음 천장. 높은 흡음률로 명료한 음환경을 제공합니다."},
    {name:"Lakeside Residences", region:"overseas", type:"Residential", sys:"StoVentec Glass", tex:"Glass Mosaic", loc:"Hamburg, DE", year:"2021", img:"assets/img/facade-2.jpg", span:"", desc:"유리 파사드와 글래스 모자이크 마감으로 빛에 반응하는 외관을 구현한 해외 주거 단지."},
    {name:"City Concert Hall", region:"overseas", type:"Cultural", sys:"StoSilent Direct", tex:"Seamless White", loc:"Vienna, AT", year:"2020", img:"assets/img/acoustic-1.jpg", span:"wide", desc:"콘서트홀의 흡음·확산 마감. 정밀한 음향 설계에 맞춘 시스템 적용."},
    {name:"Business Park Tower", region:"overseas", type:"Office", sys:"StoVentec R", tex:"Linear", loc:"Singapore", year:"2023", img:"assets/img/facade-3.jpg", span:"tall", desc:"열대 기후 대응 환기형 파사드. 배면 환기로 표면 온도와 결로를 관리합니다."},
  ];

  const gallery=$("#refGallery");
  function render(region){
    gallery.innerHTML="";
    const list=PROJECTS.filter(p=>region==="all"||p.region===region);
    $("#refCount").textContent=list.length;
    list.forEach((p,i)=>{
      const card=document.createElement("button");
      card.className="refitem "+(p.span||"");
      card.style.setProperty("--d",(i%4)*0.06+"s");
      card.innerHTML='<div class="refitem__img"><img src="'+p.img+'" alt="'+p.name+'"></div>'+
        '<div class="refitem__cap"><span class="refitem__type">'+p.type+'</span>'+
        '<b>'+p.name+'</b><small>'+p.loc+' · '+p.sys.split(" ")[0]+'</small></div>'+
        '<span class="refitem__zoom">⤢</span>';
      card.addEventListener("click",()=>open(p));
      gallery.appendChild(card);
    });
  }
  function open(p){
    $("#pjImg").src=p.img; $("#pjName").textContent=p.name;
    $("#pjRegion").textContent=p.region==="domestic"?"Domestic · 국내":"Overseas · 해외";
    $("#pjSys").textContent=p.sys; $("#pjTex").textContent=p.tex;
    $("#pjType").textContent=p.type; $("#pjLoc").textContent=p.loc; $("#pjYear").textContent=p.year;
    $("#pjDesc").textContent=p.desc;
    window.HAOS.openModal("m-proj");
  }
  $$(".reftab").forEach(b=>b.addEventListener("click",()=>{
    $$(".reftab").forEach(x=>x.classList.remove("is-active")); b.classList.add("is-active");
    render(b.dataset.region);
  }));
  render("all");
})();
