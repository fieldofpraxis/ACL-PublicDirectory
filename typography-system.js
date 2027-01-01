/* Shared semantic type roles. Actual portal DOM is marked by this registry and catalog uses the identical roles. */
const ACL_TYPE_ROLES=[
 ["hero",".home h1","Portal Lengkap untuk Belajar","headline utama"],
 ["display",".fth,.tph","Featured Resources","judul section ekspresif"],
 ["page-title",".head h1,.head h2","Pustaka Video","judul halaman"],
 ["section-title",".hc h2,.faqt h2,.rect h2,.ft,.hh h2,.ath h3","Testimoni Pembelajar","judul section"],
 ["banner-title",".fcta h2","Mau belajar apa hari ini?","headline CTA banner"],
 ["section-subtitle",".gh h3,.fh","Video Pilihan","subjudul section"],
 ["featured-title",".fvb h3,.abig h3,.mit h3","Cara Membuat Super AI Agent","judul card unggulan"],
 ["card-title",".card h3,.asm h3,.asv h3,.sst2,.sit","Anatomi prompt yang baik","judul kartu dan hasil"],
 ["row-title",".sk h3,.sl2 h3,.row h3,.rc2 b,.fqb,.faql summary","Prompt Refiner","judul list / FAQ"],
 ["dialog-title","dialog h3","Detail materi","judul dialog"],
 ["reading",".fqa p,.faql details p,dialog p,.tc p","Satu paragraf panjang harus tetap nyaman dibaca ketika isinya membungkus beberapa baris. Gunakan leading yang sama dari awal hingga akhir paragraf.","body panjang / FAQ / detail"],
 ["body",".sub,.head p,.hs,.fd,.faqt p,.rect p,.fcta p,.ftag,.abig p","Temukan skill, video, dan artikel yang kamu butuhkan. Pilih materi berdasarkan tujuan belajar dan topik yang ingin kamu pahami.","body copy pendek"],
 ["supporting",".card p,.sk p,.sl2 p,.rc2 span,.mt em,.ddi span,.result-item span,.preview-note","Ubah prompt mentah menjadi instruksi yang lebih jelas.","copy pendukung"],
 ["label",".btn:not(.pri),.more,.tl2,.sgb,.filter-toggle,.filter-reset,.alk,.chip,.mil,.fpill,.fpill span,.tn b,.fvl,.newb,.ssm,.fbot .btn","Lihat Semua","label interaktif"],
 ["primary-label",".btn.pri,.ask button","Mulai belajar","label CTA utama"],
 ["category",".cdi,.dcnt,.stats .st span","Prompt Engineering","label kategori / jumlah"],
 ["metadata",".amt,.vm,.vm span,.sim,.cn,.row span,.tn span,.ssm2,.fbot span,.cdi sup,.dur,.bdg,.bdg2,.lv,.tl em,.cat,.tpc,.tpn,.ss i,.promo em,.ct em,.p1,.p2,.hint,kbd","Pratinjau · 12 video","metadata & badge"],
 ["eyebrow",".eyebrow,.breadcrumb,.dl,.sgl,.fcol h4,.cdl,.scue span,.ssl,.slab","ACL Learning Portal","eyebrow / label uppercase"],
 ["nav",".ddb,.mtabs a","KNOWLEDGES","navigasi"],
 ["link",".fcol a,.ddi b,.mt b,.otx b,.result-item strong","Resources","tautan dan judul hasil"],
 ["field",".ask input,.vs input,.msb span,.srbtn","Mau belajar apa hari ini?","input dan placeholder"],
 ["search-display",".sbar input","Cari sesuatu…","input dialog pencarian"],
 ["mono",".sl2 .slug","/prompt-refiner","slug monospace"],
 ["stat",".stats .st b","12","angka statistik dekoratif"],
 ["topic-display",".tpt","AI Prompting","label topik display"],
 ["wordmark",".fbig","AI Creator Labs","wordmark footer"]
];
function aclMarkTypography(root=document){
 for(const [role,sel] of ACL_TYPE_ROLES)for(const e of root.querySelectorAll(sel))if(!e.dataset.typeRole&&!e.matches(".acl-phrase,.acl-tail-group,.acl-copy-run"))e.dataset.typeRole=role
}
function aclObserveTypography(){aclMarkTypography();aclScheduleWrap();aclFitFooterWordmark();let q=false;new MutationObserver(records=>{if(!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1)))return;if(!q){q=true;queueMicrotask(()=>{q=false;aclMarkTypography();aclScheduleWrap()})}}).observe(document.body,{childList:true,subtree:true});addEventListener("resize",aclScheduleWrap);document.fonts?.ready.then(()=>{document.querySelectorAll("[data-wrap-measured]").forEach(e=>delete e.dataset.wrapMeasured);aclScheduleWrap()})}

/* Phrase-aware wrapping. Preserve real lexical units, not blanket conjunction rules. */
const ACL_WRAP_ROLES=new Set(["display","page-title","section-title","banner-title","section-subtitle","featured-title","card-title","row-title","dialog-title","reading","body","supporting","link","topic-display"]);
const ACL_WRAP_PHRASES=["AI Creator Labs","Prompt Engineering","AI Prompting","AI Agent","AI Workflow","AI Content","AI Income","AI Tools","AI Mindset","Basic AI","Model Context Protocol","Context Window","video pembelajaran","mulai belajar","mulai dari nol","mulai dari mana","kanal YouTube","siap pakai","satu tempat","baca artikel","materi tertentu","materi baru","calon pembeli","produk digital","waktu baca","ruang lingkup","alur kerja","chatbot biasa","gaya penulismu","format riset","ramah pemula","tiap minggu","level Intermediate","ACL PODCAST #1","ACL PODCAST #5","ACL PODCAST #6","ACL PODCAST","PODCAST #1","PODCAST #5","PODCAST #6","untuk Pemula","berdasarkan Topik","Kebiasaan Review","Connector Builder","Window Coach","Prompt Skill","Skills Starter","Safety Checklist","Repurposing Map","Template Pack","Proposal Writer"];
const ACL_WRAP_RE=new RegExp("\\b(?:"+ACL_WRAP_PHRASES.sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^$\{\}()|[\]\\]/g,"\\$&")).join("|")+")(?=$|[^A-Za-z0-9_])(?:[.,!?\\)]+)?","gi");
function aclWrapNodes(el){const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];let n;while(n=walker.nextNode())if(n.parentElement&&!n.parentElement.closest("svg,script,style,.acl-phrase,.acl-tail-group,.hrot,[aria-hidden=true]"))nodes.push(n);return nodes}
function aclApplyPhrases(el){if(el.dataset.wrapPrepared)return;el.dataset.wrapPrepared="1";el.classList.add("acl-wrap-target");if(el.matches(".fqb")){const run=document.createElement("span");run.className="acl-copy-run";run.append(...el.childNodes);el.append(run)}for(const n of aclWrapNodes(el)){const t=n.textContent;ACL_WRAP_RE.lastIndex=0;let at=0,m,frag=document.createDocumentFragment();while(m=ACL_WRAP_RE.exec(t)){frag.append(document.createTextNode(t.slice(at,m.index)));const sp=document.createElement("span");sp.className="acl-phrase";if(/^AI Creator Labs(?:[.,!?]+)?$/i.test(m[0])){sp.append(document.createTextNode(m[0].slice(0,3)));const inner=document.createElement("span");inner.className="acl-phrase";inner.textContent=m[0].slice(3);sp.append(inner)}else sp.textContent=m[0];frag.append(sp);at=m.index+m[0].length}if(at){frag.append(document.createTextNode(t.slice(at)));n.replaceWith(frag)}}}
function aclTextLines(el){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),lines=[];let n;while(n=w.nextNode()){if(n.parentElement.closest("svg,[aria-hidden=true],[hidden]"))continue;for(const m of n.textContent.matchAll(/\S+/g)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const box=[...r.getClientRects()].find(x=>x.width>.5&&x.height>.5);if(!box)continue;const y=box.top+box.height/2;let l=lines.find(x=>Math.abs(x.y-y)<3);if(!l){l={y,words:[]};lines.push(l)}l.words.push({n,start:m.index,end:m.index+m[0].length,x:box.left})}}return lines.sort((a,b)=>a.y-b.y).map(l=>l.words.sort((a,b)=>a.x-b.x))}
const aclOrphan=lines=>lines.length>1&&lines.at(-1).length===1&&lines.at(-2).length>=2;
function aclRepairTail(el){const run=el.querySelector(":scope > .acl-copy-run")||el,b=run.getBoundingClientRect(),cs=getComputedStyle(run);if(b.width<1||b.height<1||cs.visibility==="hidden")return;const key=Math.round(b.width*10)+":"+cs.fontSize+":"+cs.lineHeight+":"+run.textContent;if(el.dataset.wrapMeasured===key)return;el.dataset.wrapMeasured=key;for(const span of run.querySelectorAll(".acl-tail-group"))span.replaceWith(...span.childNodes);const lines=aclTextLines(run);if(!aclOrphan(lines))return;let a=lines.at(-2).at(-1),z=lines.at(-1)[0];const r=document.createRange(),ap=a.n.parentElement.closest(".acl-phrase"),zp=z.n.parentElement.closest(".acl-phrase");if(ap)r.setStartBefore(ap);else r.setStart(a.n,a.start);if(zp)r.setEndAfter(zp);else r.setEnd(z.n,z.end);const tail=document.createElement("span");tail.className="acl-tail-group";try{r.surroundContents(tail)}catch{return}const after=aclTextLines(run);if(aclOrphan(after)||after.length>lines.length||tail.getBoundingClientRect().width>b.width+1)tail.replaceWith(...tail.childNodes)}
let aclWrapFrame=0;function aclScheduleWrap(){if(aclWrapFrame)return;aclWrapFrame=requestAnimationFrame(()=>{aclWrapFrame=0;const targets=[...document.querySelectorAll("[data-type-role]")].filter(e=>ACL_WRAP_ROLES.has(e.dataset.typeRole)&&!e.closest(".hrot,.home h1,.fbig,.breadcrumb")&&!e.querySelector("h1,h2,h3,h4,p")&&!e.closest(".catalog")&&!e.closest("[hidden],[aria-hidden=true]"));for(const e of targets)aclApplyPhrases(e);for(const e of targets)aclRepairTail(e)})}

/* Search titles may contain highlight markup. Segment original plain text first so the highlight cannot split a phrase. */
function aclSemanticTextHtml(t,render){let at=0,out="",m;ACL_WRAP_RE.lastIndex=0;while(m=ACL_WRAP_RE.exec(t)){out+=render(t.slice(at,m.index))+'<span class="acl-phrase">'+render(m[0])+'</span>';at=m.index+m[0].length}return out+render(t.slice(at))}
/* Actual decorative footer wordmark fits its available rail, never changes approved type family/weight. */
function aclFitFooterWordmark(){const e=document.querySelector(".fbig");if(!e)return;const fit=()=>{const parent=e.parentElement,s=getComputedStyle(parent),mobile=matchMedia("(max-width:700px)").matches,available=parent.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight),target=mobile?available:available-1;if(target<=0)return;e.style.removeProperty("--wordmark-fit");const r=document.createRange();r.selectNodeContents(e);const width=r.getBoundingClientRect().width,base=parseFloat(getComputedStyle(e).fontSize);if((mobile||width>available)&&width>0&&base>0)e.style.setProperty("--wordmark-fit",(Math.floor(base*target/width*100)/100)+"px")};fit();if("ResizeObserver" in window)new ResizeObserver(fit).observe(e.parentElement);document.fonts?.ready.then(fit);addEventListener("resize",fit)}
