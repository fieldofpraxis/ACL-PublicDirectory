/* Canonical ACL interactive control registry. Site marks real DOM; catalog samples that same DOM. */
const ACL_CONTROLS=[
 ["primary-nav",".btn.pri.nb","rect","CTA navbar"],
 ["primary",".btn.pri","rect","CTA utama"],
 ["ghost",".btn.ghost","rect","CTA ghost / Login"],
 ["more",".more","rect","Lihat Semua"],
 ["testimonials-all",".tl2","rect","Lihat Semua testimoni"],
 ["outline",".btn:not(.pri):not(.ghost)","rect","CTA outline / Tutup / Ubah Pencarian"],
 ["search-submit",".ask button[type=submit]","rect","Cari"],
 ["hero-input",".ask input","input","Input pencarian hero"],
 ["listing-input",".vs input","input","Input pencarian daftar"],
 ["modal-input",".sbar input","input","Input pencarian dialog"],
 ["search-trigger",".msb,.srbtn,.newb","rect","Buka pencarian"],
 ["sort",".sgb","text","Sort / Urutan awal / Pilihan"],
 ["category",".cdi","rect","Kategori dipilih atau tidak"],
 ["search-chip",".chip","rect","Chip rekomendasi"],
 ["category-scroll",".rail-arrow","text","Chevron scroll kategori"],
 ["filter-reset",".filter-reset","rect","Reset filter"],
 ["arrow",".arw","circle","Chevron carousel"],
 ["search-close",".sxb","circle","Tutup pencarian"],
 ["social-icon",".fic","text","Ikon sosial tanpa outline"],
 ["social-link",".tile","text","Ikon sosial tanpa bingkai"],
 ["nav-menu",".ddb,.burger","text","Menu navbar"],
 ["nav-tab",".mtabs a","text","Tab navbar mobile"],
 ["nav-link",".mil,.mi a,.ddi a,[data-mt]","text","Tautan mega menu"],
 ["logo-link",".logo,.flg,.slg","text","Logo navigasi"],
 ["breadcrumb-link",".breadcrumb a","text","Tautan breadcrumb"],
 ["faq",".fqb,summary","text","FAQ disclosure"],
 ["scroll-cue",".scue","text","Scroll cue"],
 ["skill-card",".sk","text","Baris skill"],
 ["article-feature",".abig,.asm,.asv","rect","Kartu artikel unggulan"],
 ["article-card",".card.ac1:not(.pvid),.card[data-a]","rect","Kartu artikel"],
 ["video-feature",".fvid,.card.pvid","rect","Kartu video unggulan"],
 ["video-card",".card[data-v]","rect","Kartu video"],
 ["topic-row",".tpr,.row,.rc2","text","Topik atau baris materi"],
 ["search-recommendation",".sri.sst","rect","Kartu rekomendasi pencarian"],
 ["search-all",".sri[data-all]","text","Lihat semua hasil pencarian"],
 ["search-result",".sri:not(.sst),.result-item","rect","Hasil pencarian"],
 ["sidebar-legacy",".si,.ss,.cb","text","Kontrol sidebar lama (hidden)"],
 ["text-link","a[href]","text","Tautan teks"],
 ["native","button,input,summary","text","Kontrol native"]
];
function aclMarkControls(root=document){
 const elements=root.querySelectorAll("button,a[href],input,summary");for(const el of elements){const row=ACL_CONTROLS.find(([,sel])=>el.matches(sel));if(row){el.dataset.control=row[0];el.dataset.shape=row[2]}}
}
function aclObserveControls(){aclMarkControls();let scheduled=false;new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(()=>{scheduled=false;aclMarkControls()})}}).observe(document.body,{childList:true,subtree:true})}
function aclSortControls(active,options=[["new","Urutan awal"],["pop","Pilihan"]],attr="sort"){
 return `<div class="seg" role="group" aria-label="Urutkan">${options.map(([key,label])=>`<button type="button" class="sgb" data-${attr}="${key}" aria-pressed="${active===key}">${label}</button>`).join("")}</div>`
}
function aclMotionMs(name){const v=getComputedStyle(document.documentElement).getPropertyValue(name).trim();return parseFloat(v)*(v.endsWith("ms")?1:1000)||0}
function aclReorder(grid,update){
 if(!grid)return;const key=e=>e.dataset.r??e.dataset.v??e.dataset.a,items=()=>[...grid.querySelectorAll("[data-r],[data-v],[data-a]")],old=new Map(items().map(e=>[key(e),e.getBoundingClientRect()]));
 update();
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const ms=aclMotionMs("--motion-normal")||300;
 for(const e of items()){const a=old.get(key(e)),b=e.getBoundingClientRect();if(a&&Math.hypot(a.x-b.x,a.y-b.y)>1)e.animate([{transform:`translate(${a.x-b.x}px,${a.y-b.y}px)`},{transform:"translate(0,0)"}],{duration:ms,easing:getComputedStyle(document.documentElement).getPropertyValue("--ease-in-out").trim()})}
}

/* Same pattern as Monetin: fixed all chip, native horizontal category scroll. */
function aclInitCategoryRails(root=document){for(const group of root.querySelectorAll(".facet-scroll")){if(group.dataset.railReady)continue;group.dataset.railReady="1";const track=group.closest(".facet-track"),all=track?.querySelector(":scope > .cdi"),rail=group.querySelector(".acl-chip-rail"),prev=track?.querySelector(":scope > .prev"),next=group.querySelector(".next");if(!track||!all||!rail||!prev||!next)continue;const sync=()=>{const full=track.clientWidth-all.offsetWidth-(parseFloat(getComputedStyle(all).marginInlineEnd)||0),overflow=rail.scrollWidth>full+1,canUse=matchMedia("(min-width:761px) and (hover:hover) and (pointer:fine)").matches;group.classList.toggle("has-overflow",overflow&&canUse);const max=rail.scrollWidth-rail.clientWidth,sc=rail.scrollLeft;for(const [b,show] of [[prev,overflow&&canUse&&sc>=2],[next,overflow&&canUse&&max-sc>=2]]){if(!show&&document.activeElement===b)rail.focus({preventScroll:true});b.hidden=!show;b.disabled=!show;b.setAttribute("aria-hidden",String(!show))}};rail.addEventListener("scroll",sync,{passive:true});const ro=new ResizeObserver(()=>{if(!group.isConnected){ro.disconnect();return}sync()});ro.observe(track);ro.observe(rail);for(const b of [prev,next])b.addEventListener("click",()=>{rail.scrollBy({left:Number(b.dataset.railStep)*Math.max(120,rail.clientWidth*.75),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})});rail.addEventListener("wheel",e=>{if(!matchMedia("(hover:hover)").matches||e.ctrlKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;const max=rail.scrollWidth-rail.clientWidth,d=e.deltaY;if(max<2||(d<0?rail.scrollLeft<=0:rail.scrollLeft>=max-1))return;e.preventDefault();rail.scrollLeft+=d},{passive:false});requestAnimationFrame(sync)}}
