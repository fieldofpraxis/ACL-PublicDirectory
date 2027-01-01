/* Shared component renderers: portal and catalog. */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const AB=(i,c)=>{const k=CATS[c]||{a:"#a99bff",b:"#6a52e6"},t=i%4,id="ab"+i,rnd=n=>{const x=Math.sin(n*127.1+i*311.7)*43758.5453;return x-Math.floor(x)};let o="";
if(t===0){for(let r=0;r<6;r++)for(let q=0;q<6;q++){const d=Math.hypot(r-2.5,q-2.5);if(d<3.3)o+=`<rect x="${q*7+3}" y="${r*7+3}" width="5" height="5" rx="1.2" fill="url(#${id})" opacity="${(.22+.78*rnd(r*6+q)).toFixed(2)}"/>`}}
else if(t===1){o+=`<g class="rg">`;for(let n=0;n<12;n++){const a=n/12*6.283,f=n/11;o+=`<circle cx="${(24+15*Math.cos(a)).toFixed(1)}" cy="${(24+15*Math.sin(a)).toFixed(1)}" r="${(1.3+2*f).toFixed(1)}" fill="url(#${id})" opacity="${(.25+.75*f).toFixed(2)}"/>`}o+=`</g>`}
else if(t===2){const P=[[24,8],[8,38],[40,34]];o+=`<path d="M${P[0]}L${P[1]}L${P[2]}Z" fill="none" stroke="url(#${id})" stroke-width="1.6" opacity=".75"/>`+P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="url(#${id})"/>`).join("")}
else{for(let r=0;r<5;r++)for(let q=0;q<5;q++){if(q+r<=5){const f=1-(q+r)/6;o+=`<rect x="${q*8+4}" y="${r*8+4}" width="${(4+4*f).toFixed(1)}" height="${(4+4*f).toFixed(1)}" rx="1.2" fill="url(#${id})" opacity="${(.3+.7*f).toFixed(2)}"/>`}}}
return `<i class="abw" style="--a:${k.a}"><svg class="ab" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${k.a}"/><stop offset="1" stop-color="${k.b}"/></linearGradient></defs>${o}</svg></i>`};
const ci=c=>{const k=CATS[c];return k?`<i class="ci" style="--a:${k.a};--b:${k.b}" title="${c}">${k.i}</i>`:""};
const ctag=c=>CATS[c]?`<span class="ct" style="--a:${CATS[c].a};--b:${CATS[c].b}">${ci(c)}<em>${c}</em></span>`:"";
const skr=(r,i)=>`<button class="sk sl2" data-r="${i}">${AB(i,r.c)}<code class="slug">/${r.t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}</code><h3>${esc(r.t)}</h3><p>${esc(r.d)}</p><svg class="sar" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 11h16v2H3zM15 7h2v2h-2zM17 9h2v2h-2zM17 13h2v2h-2zM15 15h2v2h-2z"/></svg></button>`;

/* Canonical ACL pixel chevron, shared by directory rails and breadcrumbs. */
const ACL_ICON_CHEVRON='<svg class="ch" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 8h2v2h-2zM6 10h2v2h-2zM8 12h2v2h-2zM10 14h2v2h-2zM18 8h2v2h-2zM16 10h2v2h-2zM14 12h2v2h-2zM12 14h2v2h-2z"/></svg>';
function aclBreadcrumb(items){return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${items.map(([label,route],i)=>`<li>${i?ACL_ICON_CHEVRON:""}${route===null?`<span aria-current="page">${esc(label)}</span>`:`<a href="#${esc(route)}" data-breadcrumb-route="${esc(route)}">${esc(label)}</a>`}</li>`).join("")}</ol></nav>`}
