/* ============ TEXTURE + 3D COLOR SPACE ============ */
(function(){
  "use strict";
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>Array.from(c.querySelectorAll(s));

  /* ---------- Texture library ---------- */
  const TEX=[
    {cat:"fine",   name:"Fine 10",      img:"assets/img/texture-fine.jpg",      colloquial:"매끄러운 그루브 콘크리트 질감", desc:"미세 입자 렌더를 흙손으로 도포 후 그루브·샌딩 처리한 부드러운 텍스처.", activity:"도포 · 평활 · 연마", sample:"Sto K 1.5 · StoSilco K 1.5", app:"Sto K 1.5 · 10 mm²/2.3 kg/m²", tip:"입자 크기와 연마 정도로 패턴이 결정됩니다."},
    {cat:"fine",   name:"Fine Standard",img:"assets/img/texture-fine.jpg",      colloquial:"균일한 미세 입상 마감",       desc:"표준 입도의 미세 텍스처로 가장 범용적인 마감.", activity:"도포 · 평활", sample:"Sto K 1.0", app:"Sto K 1.0 · 2.0 kg/m²", tip:"넓은 면에서 균일도가 우수합니다."},
    {cat:"fine",   name:"Graphic",      img:"assets/img/texture-fine.jpg",      colloquial:"그래픽 패턴 마감",          desc:"스텐실·도구를 활용한 그래픽 텍스처 표현.", activity:"도포 · 패터닝", sample:"Sto Graphic Set", app:"가변", tip:"디테일 도면과 함께 시공 권장."},
    {cat:"effect", name:"Granulate",    img:"assets/img/texture-granulate.jpg", colloquial:"입상 알갱이 질감",          desc:"굵은 입자를 노출시킨 입상 마감으로 자연스러운 음영.", activity:"도포 · 노출", sample:"Sto Granulate", app:"3.0 kg/m²", tip:"조명 각도에 따라 음영이 강조됩니다."},
    {cat:"effect", name:"Impression",   img:"assets/img/texture-effect.jpg",    colloquial:"메탈릭/펄 효과",           desc:"펄·메탈릭 안료로 빛에 따라 변화하는 인상 마감.", activity:"도포 · 코팅", sample:"StoColor Impression", app:"0.3 kg/m²", tip:"외광/내광 환경을 사전 검토하세요."},
    {cat:"effect", name:"Glass Mosaic", img:"assets/img/texture-glass.jpg",     colloquial:"유리 모자이크",            desc:"유리 입자를 매입해 반짝임과 깊이를 주는 효과 마감.", activity:"도포 · 임베딩", sample:"StoVentec Glass", app:"가변", tip:"고내후성으로 외장에도 적합."},
    {cat:"linear", name:"Linear Fine",  img:"assets/img/texture-linear.jpg",    colloquial:"세로 결 라인 텍스처",       desc:"일정한 방향의 선형 결을 살린 마감으로 수직성을 강조.", activity:"도포 · 빗질", sample:"Sto Linear", app:"2.5 kg/m²", tip:"시공 방향을 통일해야 결이 균일합니다."},
    {cat:"linear", name:"Linear Bold",  img:"assets/img/texture-linear.jpg",    colloquial:"굵은 라인 그루브",          desc:"깊은 그루브로 강한 음영의 선형 패턴.", activity:"도포 · 그루빙", sample:"Sto Linear XL", app:"3.5 kg/m²", tip:"창호 분할과 라인 정렬을 권장."},
    {cat:"rough",  name:"Rough Coarse", img:"assets/img/texture-rough.jpg",     colloquial:"거친 입상 콘크리트",        desc:"굵은 입자의 거친 질감으로 견고한 인상.", activity:"도포 · 노출", sample:"Sto K 3.0", app:"4.0 kg/m²", tip:"오염방지 마감과 병용 권장."},
    {cat:"rough",  name:"Rough Trowel", img:"assets/img/texture-rough.jpg",     colloquial:"흙손 자국 거친 마감",       desc:"흙손 자국을 의도적으로 남긴 핸드메이드 질감.", activity:"도포 · 흙손", sample:"Sto K 2.0", app:"3.0 kg/m²", tip:"숙련 시공자 작업 권장."},
  ];

  const grid=$("#texgrid");
  function renderTex(cat){
    grid.innerHTML="";
    TEX.filter(t=>cat==="all"||t.cat===cat).forEach((t,i)=>{
      const c=document.createElement("button");
      c.className="texcard"; c.style.setProperty("--d",(i%6)*0.05+"s");
      c.innerHTML='<div class="texcard__img media"><img src="'+t.img+'" alt="'+t.name+'"></div>'+
                  '<div class="texcard__c"><span class="tag">'+t.cat+'</span><b>'+t.name+'</b><small>'+t.colloquial+'</small></div>';
      c.addEventListener("click",()=>openTex(t));
      grid.appendChild(c);
    });
  }
  function openTex(t){
    $("#tbImg").src=t.img; $("#tbCat").textContent=t.cat.toUpperCase();
    $("#tbName").textContent="StoSignature · "+t.name;
    $("#tbColloquial").textContent=t.colloquial; $("#tbDesc").textContent=t.desc;
    $("#tbActivity").textContent=t.activity; $("#tbSample").textContent=t.sample;
    $("#tbApp").textContent=t.app; $("#tbTip").textContent=t.tip;
    window.HAOS.openModal("m-tex");
  }
  $$(".texf").forEach(b=>b.addEventListener("click",()=>{
    $$(".texf").forEach(x=>x.classList.remove("is-active")); b.classList.add("is-active");
    renderTex(b.dataset.cat);
  }));
  renderTex("all");

  /* ---------- 3D Color Space ---------- */
  const drum=$("#colordrum");
  if(!drum) return;
  const HUES=24, ROWS=5, R=300;        // 24 columns x 5 rows
  const chips=[];
  function hsl2rgb(h,s,l){ s/=100;l/=100; const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l);
    const f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));
    return [Math.round(255*f(0)),Math.round(255*f(8)),Math.round(255*f(4))]; }
  const toHex=(r,g,b)=>"#"+[r,g,b].map(x=>x.toString(16).padStart(2,"0")).join("").toUpperCase();
  const lrv=(r,g,b)=>Math.round((0.2126*r+0.7152*g+0.0722*b)/255*100);

  for(let c=0;c<HUES;c++){
    const hue=Math.round(c/HUES*360);
    const ang=c/HUES*360;
    for(let row=0;row<ROWS;row++){
      const light=78-row*13;            // 78 -> 26
      const [r,g,b]=hsl2rgb(hue,62,light);
      const code=String(c+1).padStart(2,"0")+String(row+1)+String(Math.round(light)).padStart(2,"0"); // 5-digit-ish
      const chip=document.createElement("button");
      chip.className="colorchip";
      chip.style.background=toHex(r,g,b);
      chip.style.transform="rotateY("+ang+"deg) translateZ("+R+"px) translateY("+(row-(ROWS-1)/2)*46+"px)";
      chip.dataset.code=code; chip.dataset.name="Sto Color "+code;
      chip.dataset.rgb=r+", "+g+", "+b; chip.dataset.hex=toHex(r,g,b); chip.dataset.lrv=lrv(r,g,b);
      chip.dataset.ang=ang;
      chip.addEventListener("click",e=>{e.stopPropagation();selectChip(chip);});
      drum.appendChild(chip); chips.push(chip);
    }
  }

  // rotation state
  let rotY=0, rotX=-8, vel=0.18, dragging=false, lastX=0, lastY=0, auto=true;
  function apply(){ drum.style.transform="rotateX("+rotX+"deg) rotateY("+rotY+"deg)"; }
  function loop(){ if(auto){ rotY+=vel; apply(); } requestAnimationFrame(loop); }
  apply(); loop();

  const stage=$("#colorspace");
  function down(x,y){ dragging=true; auto=false; lastX=x; lastY=y; stage.classList.add("grabbing"); }
  function move(x,y){ if(!dragging)return; rotY+=(x-lastX)*0.4; rotX=Math.max(-40,Math.min(40,rotX-(y-lastY)*0.3)); lastX=x;lastY=y; apply(); }
  function up(){ dragging=false; stage.classList.remove("grabbing"); }
  stage.addEventListener("mousedown",e=>down(e.clientX,e.clientY));
  window.addEventListener("mousemove",e=>move(e.clientX,e.clientY));
  window.addEventListener("mouseup",up);
  stage.addEventListener("touchstart",e=>{const t=e.touches[0];down(t.clientX,t.clientY);},{passive:true});
  stage.addEventListener("touchmove",e=>{const t=e.touches[0];move(t.clientX,t.clientY);},{passive:true});
  stage.addEventListener("touchend",up);

  function selectChip(chip){
    chips.forEach(c=>c.classList.remove("is-sel"));
    chip.classList.add("is-sel");
    $("#cpSwatch").style.background=chip.dataset.hex;
    $("#cpCode").textContent=chip.dataset.code;
    $("#cpName").textContent=chip.dataset.name;
    $("#cpRgb").textContent=chip.dataset.rgb;
    $("#cpHex").textContent=chip.dataset.hex;
    $("#cpLrv").textContent=chip.dataset.lrv+" %";
    // rotate that hue to front
    auto=false; rotY = -parseFloat(chip.dataset.ang); rotX=-8; apply();
  }

  // search
  $("#colorsearch").addEventListener("submit",e=>{
    e.preventDefault();
    const q=$("#codeinput").value.trim();
    if(!q){ return; }
    let found=chips.find(c=>c.dataset.code===q);
    if(!found){ // fuzzy: nearest by first 2 digits (hue col)
      const col=q.slice(0,2);
      found=chips.find(c=>c.dataset.code.startsWith(col));
    }
    if(found){ selectChip(found); $("#searchhint").textContent="'"+found.dataset.code+"' 색을 정면으로 표시했습니다."; $("#searchhint").style.color="var(--accent)"; }
    else{ $("#searchhint").textContent="해당 코드를 찾지 못했습니다. 예시 코드를 사용해 보세요."; $("#searchhint").style.color="#ff8a8a"; }
  });

  // default selection
  selectChip(chips[Math.floor(chips.length*0.32)]);
  setTimeout(()=>{auto=true;},50);
})();
