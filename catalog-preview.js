/* A living catalogue: sample markup directly from the actual portal, then render using its shared CSS. */
(async function(){
 const frame=document.getElementById("control-source"),target=document.getElementById("control-inventory"),status=document.getElementById("coverage-status");
 if(!frame||!target)return;
 const delay=ms=>new Promise(r=>setTimeout(r,ms)),seen=new Map();let sourceError=false,detailExample=null,emptyExample=null,railExample=null,articleRailExample=null,breadcrumbExample=null,wrapExample=null,footerExample=null;
 const routeReady=()=>delay(180);
 function visible(el){const r=el.getBoundingClientRect(),s=el.ownerDocument.defaultView.getComputedStyle(el);return r.width>0&&r.height>0&&s.visibility!=="hidden"&&s.display!=="none"&&!el.closest("[hidden],[aria-hidden=true]")}
 function signature(e){return e.dataset.control+"|"+e.tagName+"|"+(e.dataset.car||"")+"|"+(e.dataset.control==="logo-link"?(e.querySelector("img")?.currentSrc||""):"")+"|"+[...e.classList].filter(x=>!["on","act","open","hot"].includes(x)).join(".")}
 function capture(phase){const d=frame.contentDocument;frame.contentWindow.aclMarkControls(d);
  for(const el of d.querySelectorAll("[data-control]")){if(!visible(el))continue;const key=signature(el),kind=el.dataset.control; if(!seen.has(key)){
     const node=el.cloneNode(true),form=el.closest(".ask"),faq=el.closest(".fqi");if(kind==="logo-link"){const actual=el.querySelector("img"),sample=node.querySelector("img");if(actual&&sample){sample.src=actual.currentSrc||actual.src;node.querySelectorAll("picture source").forEach(x=>x.remove())}}
     seen.set(key,{kind,phase,node,form:form?.cloneNode(true),faq:faq?.cloneNode(true),selector:el.className||el.tagName,radius:frame.contentWindow.getComputedStyle(el).borderRadius});
   }}
 }
 function context(node,kind){
  const wrap=(cls,el,tag="div")=>{const w=document.createElement(tag);w.className=cls;w.appendChild(el);return w};
  if(kind==="search-submit"||kind==="hero-input")return wrap("ask",node,"form");
  if(kind==="listing-input")return wrap("vbar",wrap("vs",node,"label"));
  if(kind==="modal-input")return wrap("sbar",node);
  if(kind==="nav-tab")return wrap("mtabs",node,"nav");
  if(kind==="nav-link")return wrap("ddi mega",wrap("mg",node));
  if(kind==="sort")return wrap("seg",node);
  if(kind==="skill-card"){const w=wrap("car skg",node);const c=document.createElement("div"),bar=document.createElement("div");bar.className="vbar";bar.hidden=true;c.append(bar,w);return c}
  if(kind==="search-recommendation"||kind==="search-result"||kind==="search-all")return wrap("sres has",node);
  return node;
 }
 function prepare(n){
  if(n.matches("a[href]"))n.setAttribute("href","#");
  n.removeAttribute("id");n.removeAttribute("aria-controls");n.removeAttribute("autofocus");
  for(const a of n.querySelectorAll("[id]"))a.removeAttribute("id");
  return n;
 }
 try{
  await new Promise((resolve,reject)=>{frame.addEventListener("load",resolve,{once:true});setTimeout(()=>reject(Error("Portal timeout")),8000);frame.src="index.html"});
  await routeReady();capture("Home");wrapExample=frame.contentDocument.querySelector(".faqt")?.cloneNode(true);footerExample=frame.contentDocument.querySelector(".fbot")?.cloneNode(true);
  const w=frame.contentWindow,d=frame.contentDocument;
  const navHost=document.getElementById("nav-layout-sample"),actualHeader=d.querySelector("#hdr");if(navHost&&actualHeader){const sample=actualHeader.cloneNode(true);sample.classList.add("sc");sample.querySelector("#mp")?.remove();sample.querySelectorAll(".ddp").forEach(x=>x.remove());sample.removeAttribute("id");sample.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));sample.inert=true;navHost.prepend(sample)}
  // Actual selected/hoverable variants appear only at relevant routes/states.
  const nav=d.querySelector(".ddb");if(nav){w.showMp(nav.dataset.k);await delay(400);capture("Mega menu");}
  try{w.closeMenu()}catch{}
  try{w.openSearch("",d.querySelector("#q"));await routeReady();capture("Search rekomendasi");const q=d.querySelector("#sq");q.value="agent";q.dispatchEvent(new w.Event("input",{bubbles:true}));await routeReady();capture("Search hasil");w.closeSearch(false)}catch(e){console.warn(e)}
  for(const route of ["resources","knowledges","articles"]){
    w.location.hash=route;await routeReady();capture(route);if(!breadcrumbExample)breadcrumbExample=d.querySelector(".breadcrumb")?.cloneNode(true);if(route==="articles")articleRailExample=d.querySelector(".facet-content")?.cloneNode(true);
    if(route==="knowledges"){const b=d.querySelector(".filter-toggle");if(b){b.click();d.querySelector(".cdi[data-cdt]")?.click();await routeReady();capture("Filter aktif");}}
    if(route==="resources"){railExample=d.querySelector(".facet-row")?.cloneNode(true);d.querySelector(".sk")?.click();await routeReady();capture("Detail dialog");detailExample=d.querySelector("#dlg")?.cloneNode(true);d.querySelector("#dlg")?.close();const rq=d.querySelector("#rq");if(rq){rq.value="tidak-ada-materi-123";rq.dispatchEvent(new w.Event("input",{bubbles:true}));await routeReady();emptyExample=d.querySelector("#rgrid .empty")?.cloneNode(true);rq.value="";rq.dispatchEvent(new w.Event("input",{bubbles:true}))}}
  }
  w.location.hash="search/agent";await routeReady();capture("Hasil pencarian lengkap");
  frame.style.width="390px";frame.style.height="844px";w.location.hash="";await delay(400);capture("Mobile home");d.querySelector(".burger")?.click();await delay(350);capture("Mobile menu open");try{w.closeMenu()}catch{}
  w.location.hash="knowledges";await delay(300);capture("Mobile directory");const ft=d.querySelector(".filter-toggle");if(ft&&!ft.closest(".expanded"))ft.click();d.querySelector(".cdi[data-cdt]")?.click();await routeReady();capture("Mobile filter");
 }catch(e){sourceError=true;console.error(e)}
 for(const [kind,sel,shape,label] of ACL_CONTROLS){
   const list=[...seen.values()].filter(x=>x.kind===kind);
   if(!list.length)continue;
   const panel=document.createElement("article");panel.className="control-spec";panel.dataset.variant=kind;
   panel.innerHTML=`<h3>${label}</h3><p class="preview-note"><code>${sel}</code> · ${shape} · ${list.map(x=>x.phase).filter((p,i,a)=>a.indexOf(p)===i).join(", ")}</p>`;
   const samples=document.createElement("div");samples.className="spec-preview";
   if(kind==="sort"){const box=document.createElement("div");box.innerHTML=aclSortControls("new");const seg=box.firstElementChild;seg.addEventListener("click",e=>{if(e.target.matches(".sgb"))seg.querySelectorAll(".sgb").forEach(x=>x.setAttribute("aria-pressed",x===e.target))});samples.append(seg)}
   else for(const x of list){let real=prepare(x.node);if((kind==="search-submit"||kind==="hero-input")&&x.form){real=prepare(x.form);samples.append(real)}else if(kind==="faq"&&x.faq){samples.append(prepare(x.faq))}else samples.append(context(real,kind))}
   // Actual state attributes, shared CSS. No duplicate component styles.
   if(["primary-nav","primary","ghost","outline","more","arrow","search-submit","category","filter-toggle","filter-reset","search-close","sort"].includes(kind)){
    let disabled=prepare(list[0].node.cloneNode(true));if(disabled.tagName==="BUTTON")disabled.disabled=true;else disabled.setAttribute("aria-disabled","true");disabled.setAttribute("tabindex","-1");
    samples.append(context(disabled,kind));
   }
   if(kind==="category"){const base=prepare(list[0].node.cloneNode(true));base.classList.toggle("on");base.setAttribute("aria-pressed",String(base.classList.contains("on")));samples.append(base)}
   panel.append(samples);target.append(panel);
 }
 aclMarkControls();
 target.addEventListener("submit",e=>e.preventDefault());
 target.addEventListener("click",e=>{const b=e.target.closest("button,a");if(b)e.preventDefault();if(b?.classList.contains("cdi")&&!b.disabled){b.classList.toggle("on");b.setAttribute("aria-pressed",String(b.classList.contains("on")))}if(b?.classList.contains("fqb")){const o=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",String(o));b.closest(".fqi")?.classList.toggle("open",o)}});
 const missing=ACL_CONTROLS.filter(([k])=>![...seen.values()].some(x=>x.kind===k)).map(x=>x[0]);
 const counts={variants:new Set([...seen.values()].map(x=>x.kind)).size,examples:seen.size,missing};
 status.textContent=sourceError?"Gagal membaca portal; jalankan melalui server lokal.":`${counts.variants} varian aktif · ${counts.examples} variasi markup nyata. Tercatat tetapi tidak tampil di portal aktif (legacy/conditional): ${missing.join(", ")||"tidak ada"}.`;
 const emptyHost=document.getElementById("actual-empty-specimen"),dialogHost=document.getElementById("catalog-dialog-host"),openButton=document.getElementById("open-catalog-dialog");if(emptyHost&&emptyExample)emptyHost.replaceChildren(emptyExample);if(dialogHost&&detailExample&&openButton){detailExample.removeAttribute("open");dialogHost.replaceChildren(detailExample);openButton.addEventListener("click",()=>detailExample.showModal());detailExample.querySelector("#close")?.addEventListener("click",()=>detailExample.close());detailExample.addEventListener("click",e=>{if(e.target===detailExample)detailExample.close()})}
 const railHost=document.getElementById("rail-live-sample");if(railHost&&railExample){railExample.querySelector(".facet-scroll")?.removeAttribute("data-rail-ready");railExample.classList.add("rail-preview");railHost.replaceChildren(railExample);railHost.classList.add("cdir");aclInitCategoryRails(railHost);railExample.addEventListener("click",e=>{const b=e.target.closest(".cdi");if(b){b.classList.toggle("on");b.setAttribute("aria-pressed",String(b.classList.contains("on")))}})}
 const footerHost=document.getElementById("footer-legal-sample");if(footerHost&&footerExample){footerExample.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));footerHost.replaceChildren(footerExample);footerHost.classList.add("fwide");footerExample.querySelector("button")?.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}))}
 const wrapHost=document.getElementById("wrap-live-sample");if(wrapHost&&wrapExample){wrapExample.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));wrapHost.replaceChildren(wrapExample)}
 const crumbHost=document.getElementById("breadcrumb-live-sample");if(crumbHost&&breadcrumbExample){breadcrumbExample.querySelectorAll("a[data-breadcrumb-route]").forEach(a=>a.href="index.html#"+a.dataset.breadcrumbRoute);crumbHost.replaceChildren(breadcrumbExample)}
 const articleHost=document.getElementById("article-rail-live-sample");if(articleHost&&articleRailExample){articleRailExample.querySelectorAll(".facet-scroll").forEach(x=>x.removeAttribute("data-rail-ready"));articleHost.replaceChildren(articleRailExample);articleHost.classList.add("cdir");aclInitCategoryRails(articleHost);articleHost.addEventListener("click",e=>{const b=e.target.closest(".cdi");if(b){b.classList.toggle("on");b.setAttribute("aria-pressed",String(b.classList.contains("on")))}})}
 window.ACL_CATALOG_AUDIT=counts;frame.remove();
})();
