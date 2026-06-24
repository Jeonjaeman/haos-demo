/* ============ PRODUCTS — tabs + system cross-section hotspots ============ */
(function(){
  "use strict";
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>Array.from(c.querySelectorAll(s));

  /* ---- Tab switching ---- */
  const panels=$$(".syspanel");
  function activate(tab){
    $$(".systab[data-tab]").forEach(b=>b.classList.toggle("is-active",b.dataset.tab===tab));
    panels.forEach(p=>{ const on=p.dataset.panel===tab; p.hidden=!on; p.classList.toggle("is-active",on); });
  }
  $$(".systab[data-tab]").forEach(b=>b.addEventListener("click",()=>{
    activate(b.dataset.tab);
    const top=$("#systabs").offsetTop;
    window.scrollTo({top:top-10,behavior:"smooth"});
  }));
  // open via hash
  const h=location.hash.replace("#","");
  if(["facade","acoustic","interior"].includes(h)) activate(h);

  /* ---- Layer data ---- */
  const STACKS={
    vario:[
      {t:"바탕면 (Substrate)", d:"콘크리트·조적 등 구조 바탕면. 평활도와 함수율을 점검해 시스템 부착 신뢰성을 확보합니다.", img:"assets/img/facade-1.jpg"},
      {t:"접착 모르타르", d:"단열 보드를 바탕면에 고정하는 접착층. 점·면 접착으로 평활도 편차를 흡수합니다.", img:"assets/img/facade-3.jpg"},
      {t:"단열 보드 (EPS / Mineral)", d:"시스템의 핵심 단열층. EPS는 경량·고단열, 미네랄울은 불연 성능을 제공합니다.", img:"assets/img/facade-2.jpg"},
      {t:"보강 모르타르 + 메쉬", d:"유리섬유 메쉬를 매입한 탄성 보강층. 미세균열을 분산시켜 균열저항을 높입니다.", img:"assets/img/texture-rough.jpg"},
      {t:"프라이머", d:"마감 렌더의 부착과 발색을 돕는 하도. 흡수율을 균일화합니다.", img:"assets/img/texture-fine.jpg"},
      {t:"마감 렌더 (Finish)", d:"질감과 색을 결정하는 최종 마감층. 오염방지·발수 성능을 더합니다.", img:"assets/img/texture-effect.jpg"},
    ],
    ventec:[
      {t:"구조 바탕 / 브라켓", d:"환기형 파사드의 하부 구조. 브라켓으로 외피와 구조체를 이격합니다.", img:"assets/img/facade-1.jpg"},
      {t:"단열재", d:"구조체측 단열층. 외피와 분리되어 결로 위험을 낮춥니다.", img:"assets/img/facade-2.jpg"},
      {t:"환기 공기층", d:"외피 배면의 환기층. 습기를 배출하고 표면 온도를 안정화합니다.", img:"assets/img/acoustic-2.jpg"},
      {t:"서브 구조 (Rail)", d:"외장 패널을 고정하는 알루미늄 레일 시스템.", img:"assets/img/facade-3.jpg"},
      {t:"외장 패널 (Carrier)", d:"StoVentec 캐리어 보드. 다양한 마감을 적용할 수 있는 기재.", img:"assets/img/texture-linear.jpg"},
      {t:"마감 (Render / Glass)", d:"렌더 또는 글래스 마감. 고내후성과 디자인 자유도를 제공합니다.", img:"assets/img/texture-glass.jpg"},
    ],
    render:[
      {t:"바탕면", d:"기존 외벽 또는 미장 바탕면.", img:"assets/img/facade-1.jpg"},
      {t:"프라이머", d:"흡수율 조절 및 부착 향상 하도.", img:"assets/img/texture-fine.jpg"},
      {t:"베이스 코트", d:"평활성과 부착을 확보하는 중도.", img:"assets/img/texture-rough.jpg"},
      {t:"마감 렌더", d:"오염방지·발수 성능의 컬러 마감.", img:"assets/img/texture-effect.jpg"},
    ],
    distance:[
      {t:"구조 배면 / 공기층", d:"천장 배면의 공기층. 깊이로 저주파 흡음을 조절합니다.", img:"assets/img/acoustic-2.jpg"},
      {t:"서스펜션", d:"보드를 지지하는 행어·프레임 시스템.", img:"assets/img/facade-3.jpg"},
      {t:"흡음 기재 보드", d:"미세 다공 구조의 경량 흡음 보드.", img:"assets/img/acoustic-1.jpg"},
      {t:"이음 보강", d:"보드 이음부 메쉬 보강으로 무심리스 면을 구현.", img:"assets/img/texture-fine.jpg"},
      {t:"흡음 렌더", d:"이음매 없는 흡음 마감 렌더. 흡음률을 유지하며 매끈한 백색면.", img:"assets/img/interior-2.jpg"},
    ],
    direct:[
      {t:"구조 천장면", d:"콘크리트 등 직접 바탕면.", img:"assets/img/acoustic-2.jpg"},
      {t:"접착층", d:"흡음 보드를 직접 부착하는 접착재.", img:"assets/img/facade-3.jpg"},
      {t:"흡음 보드", d:"직접 부착형 흡음 기재.", img:"assets/img/acoustic-1.jpg"},
      {t:"흡음 렌더", d:"무심리스 흡음 마감.", img:"assets/img/interior-2.jpg"},
    ],
    compact:[
      {t:"구조 천장면", d:"평활한 콘크리트 바탕.", img:"assets/img/acoustic-2.jpg"},
      {t:"흡음 컴팩트 보드", d:"얇은 두께로 흡음과 마감을 결합한 보드.", img:"assets/img/acoustic-1.jpg"},
      {t:"흡음 렌더", d:"슬림 무심리스 마감.", img:"assets/img/interior-2.jpg"},
    ],
  };

  /* ---- Render stack into a container, wire interactions ---- */
  function buildStack(containerSel, infoSel, key){
    const stackEl=$(containerSel); if(!stackEl) return;
    const data=STACKS[key]; if(!data) return;
    const info={
      no:$(".layerinfo__no",$(infoSel)),
      img:$("img",$(".layerinfo__media",$(infoSel))),
      title:$("h3",$(infoSel)),
      desc:$("p",$(infoSel)),
    };
    stackEl.innerHTML="";
    data.forEach((L,i)=>{
      const row=document.createElement("button");
      row.className="layer";
      row.style.setProperty("--li", i);
      row.innerHTML='<span class="layer__no">'+String(i+1).padStart(2,"0")+'</span>'+
                    '<span class="layer__bar"></span>'+
                    '<span class="layer__t">'+L.t+'</span>';
      const show=()=>{
        $$(".layer",stackEl).forEach(r=>r.classList.remove("is-on"));
        row.classList.add("is-on");
        info.no.textContent=String(i+1).padStart(2,"0");
        info.img.src=L.img; info.img.alt=L.t;
        info.title.textContent=L.t;
        info.desc.textContent=L.d;
      };
      row.addEventListener("mouseenter",show);
      row.addEventListener("click",show);
      row.addEventListener("focus",show);
      stackEl.appendChild(row);
    });
    // default select layer 1
    $(".layer",stackEl)?.classList.add("is-on");
  }

  // chips switch the stack within a panel
  function wireChips(panelSel, containerSel, infoSel){
    const panel=$(panelSel); if(!panel) return;
    const chips=$$(".chip",panel);
    chips.forEach(ch=>ch.addEventListener("click",()=>{
      chips.forEach(c=>c.classList.remove("is-active"));
      ch.classList.add("is-active");
      buildStack(containerSel, infoSel, ch.dataset.stack);
    }));
  }

  buildStack("#layerstack", "#layerinfo", "vario");
  buildStack("#layerstack-ac", "#layerinfo-ac", "distance");
  wireChips('.syspanel[data-panel="facade"]', "#layerstack", "#layerinfo");
  wireChips('.syspanel[data-panel="acoustic"]', "#layerstack-ac", "#layerinfo-ac");
})();
