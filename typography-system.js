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
 for(const [role,sel] of ACL_TYPE_ROLES)for(const e of root.querySelectorAll(sel))if(!e.dataset.typeRole)e.dataset.typeRole=role
}
function aclObserveTypography(){aclMarkTypography();aclFitFooterWordmark();let q=false;new MutationObserver(()=>{if(!q){q=true;queueMicrotask(()=>{q=false;aclMarkTypography()})}}).observe(document.body,{childList:true,subtree:true})}

/* Actual decorative footer wordmark fits its available rail, never changes approved type family/weight. */
function aclFitFooterWordmark(){const e=document.querySelector(".fbig");if(!e)return;const fit=()=>{const parent=e.parentElement,s=getComputedStyle(parent),available=parent.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight);if(available<=0)return;e.style.removeProperty("--wordmark-fit");const r=document.createRange();r.selectNodeContents(e);const width=r.getBoundingClientRect().width,base=parseFloat(getComputedStyle(e).fontSize);if(width>available&&base>0)e.style.setProperty("--wordmark-fit",(Math.floor(base*(available-1)/width*100)/100)+"px")};fit();if("ResizeObserver" in window)new ResizeObserver(fit).observe(e.parentElement);document.fonts?.ready.then(fit);addEventListener("resize",fit)}
