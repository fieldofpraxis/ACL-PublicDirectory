/* ACL catalogue source data. Missing links explicitly null/absent, never guessed. */
const RES=[
{t:"Prompt Refiner",c:"Prompt Engineering",d:"Ubah prompt mentah jadi instruksi yang jelas, terstruktur, dan siap dipakai ulang.",u:null},
{t:"Research Prompt Skill",c:"Prompt Engineering",d:"Ringkas sumber, bandingkan opsi, dan temukan celah dengan format riset yang konsisten.",u:null},
{t:"AI Writing Editor",c:"Prompt Engineering",d:"Edit tulisan hasil AI agar terasa personal, akurat, dan sesuai gaya penulismu.",u:null},
{t:"Agent Skills Starter",c:"AI Agent",d:"Kerangka dasar untuk membungkus kebiasaan kerja yang baik menjadi skill reusable.",u:null},
{t:"MCP Connector Builder",c:"AI Agent",d:"Panduan menghubungkan agent ke tools dan data lewat Model Context Protocol.",u:null},
{t:"Subagent Planner",c:"AI Agent",d:"Pecah tugas besar jadi langkah kecil dan bagikan ke beberapa agent dengan rapi.",u:null},
{t:"Context Window Coach",c:"Basic AI",d:"Pahami token dan context window supaya kredit AI tidak cepat habis.",u:null},
{t:"AI Safety Checklist",c:"Basic AI",d:"Daftar cek singkat agar hasil AI aman, akurat, dan bisa dipertanggungjawabkan.",u:null},
{t:"Content Repurposing Map",c:"AI Income",d:"Ubah satu ide jadi video, artikel, dan thread tanpa mulai dari nol.",u:null},
{t:"Workflow Template Pack",c:"AI Income",d:"Template alur kerja kreator: riset, outline, draft, hingga review.",u:null},
{t:"Offer Builder",c:"AI Income",d:"Susun penawaran jasa berbasis AI yang jelas manfaatnya dan mudah dijual.",u:null},
{t:"Client Proposal Writer",c:"AI Income",d:"Tulis proposal klien yang rapi dari brief singkat, lengkap dengan ruang lingkup.",u:null}];
const TH=["images/video-thumb-1.webp","images/video-thumb-2.webp","images/video-thumb-3.webp","images/video-thumb-4.webp","images/video-thumb-5.webp","images/video-thumb-6.webp","images/video-thumb-7.webp","images/video-thumb-8.webp","images/video-thumb-9.webp","images/video-thumb-10.webp","images/video-thumb-11.webp"];
const VID=[
{c:"Basic AI",t:"Kenapa Kredit AI Lo cepat habis? Jawabannya di Sini - (Penjelasan lengkap Token & Context Window AI)",id:"j32ylCzCMZw",img:TH[0],g:"#38227e,#09081a"},
{c:"AI Agent",t:"Perbedaan AI Agent vs AI Tools Biasa (GPT, Claude, Gemini) | Apa Itu AI Agent? - ACL PODCAST #5",id:"AU4svOtansw",img:TH[1],g:"#38227e,#09081a"},
{c:"Basic AI",t:"Sisi Gelap dan Bahaya Teknologi AI (Apa saja dan Bagaimana Cara Mencegahnya ? ) | ACL PODCAST",id:"lwUwXkbTuAc",img:TH[2],g:"#38227e,#09081a"},
{c:"Basic AI",t:"Ini Pekerjaan yang Gak Akan Pernah Digantikan oleh AI",id:"-86Vly6BYy4",img:TH[3],g:"#38227e,#09081a"},
{c:"Basic AI",t:"99 Orang Tidak Tau Cara Belajar AI - Ini Panduan Dasar Belajar AI dari Nol untuk Pemula",id:"DpiYhVdSpbI",img:TH[4],g:"#38227e,#09081a"},
{c:"AI Income",t:"Apakah mungkin untuk Cuan dari AI ? atau malah scam... | AI CREATOR LABS PODCAST #1",id:"krZGmql_qag",img:TH[5],g:"#38227e,#09081a"},
{c:"AI Agent",t:"Cara Membuat Super AI Agent untuk mengatur AI Agent lainnya | Sesi LIVE - AI Creator Labs",id:"XnjJyZe_WwY",img:TH[6],g:"#38227e,#09081a"},
{c:"AI Income",t:"AI Income",img:TH[7],g:"#38227e,#09081a"},
{c:"AI Income",t:"Blueprint",img:TH[8],g:"#38227e,#09081a"},
{c:"AI Income",t:"5 Step",img:TH[9],g:"#38227e,#09081a"},
{c:"AI Income",t:"30 Juta/Bulan",img:TH[10],b:"UPCOMING",g:"#38227e,#09081a"}];
// Each article tuple: [title, date, reading time, optional verified level].
// Level: Beginner | Intermediate | Advanced. Omit until ACL provides it; UI shows Belum ditentukan.
const TAGS=[
{k:"prompting",n:"AI Prompting",d:"Teknik menulis instruksi yang menghasilkan jawaban lebih tajam.",a:[["Anatomi prompt yang baik","12 Nov 2026","5 mnt"],["Contoh vs aturan: mana yang lebih efektif","03 Nov 2026","6 mnt"],["Kapan perlu prompt panjang","21 Okt 2026","4 mnt"]]},
{k:"agents",n:"AI Agent",d:"Memahami cara kerja agent dan merancang alur yang bisa dipercaya.",a:[["Agent itu apa, sebenarnya?","15 Nov 2026","7 mnt"],["Tools: tangan dan mata sebuah agent","06 Nov 2026","6 mnt"],["Merancang loop yang tidak liar","28 Okt 2026","8 mnt"]]},
{k:"workflow",n:"AI Workflow",d:"Sistem kerja harian agar AI membantu tanpa mengambil alih.",a:[["Tujuh fase kerja dengan AI","18 Nov 2026","6 mnt"],["Handoff antar sesi tanpa kehilangan konteks","09 Nov 2026","5 mnt"],["Membangun kebiasaan review","30 Okt 2026","4 mnt"]]},
{k:"content",n:"AI Content",d:"Dari ide ke produksi: riset, penulisan, dan repurposing konten.",a:[["Satu ide, lima format","16 Nov 2026","5 mnt"],["Riset topik dengan AI secara bertanggung jawab","07 Nov 2026","7 mnt"],["Menjaga suara pribadi di era AI","25 Okt 2026","6 mnt"]]},
{k:"mindset",n:"AI Mindset",d:"Cara berpikir yang sehat untuk belajar dan berkarya bersama AI.",a:[["Belajar pelan, bukan ketinggalan","14 Nov 2026","4 mnt"],["Standar tetap milikmu","05 Nov 2026","5 mnt"]]},
{k:"tools",n:"AI Tools",d:"Pilihan alat dan cara memilihnya sesuai kebutuhan, bukan tren.",a:[["Memilih tools tanpa FOMO","11 Nov 2026","5 mnt"],["Setup minimal untuk mulai hari ini","02 Nov 2026","4 mnt"]]}];
const CATS={"AI Prompting":{a:"#ff5fd2",b:"#b3158f",i:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 4h16v2H4zM4 4h2v11H4zM18 4h2v11h-2zM4 15h5v2H4zM8 17h2v3H8zM10 15h8v2h-8zM8 8h8v2H8zM8 11h5v2H8z"/></svg>'},"AI Workflow":{a:"#35f0e6",b:"#067f93",i:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 3h5v5H3zM16 3h5v5h-5zM9.5 16h5v5h-5zM8 4h8v2H8zM11 6h2v10h-2z"/></svg>'},"AI Mindset":{a:"#e9ff4a",b:"#7fb800",i:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3h6v2H9zM7 5h2v5H7zM15 5h2v5h-2zM9 10h2v2H9zM13 10h2v2h-2zM10 14h4v2h-4zM10 17h4v2h-4z"/></svg>'},"AI Content":{a:"#b57bff",b:"#5b21d6",i:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6 3h8v2H6zM6 3h2v18H6zM16 7h2v14h-2zM14 5h2v2h-2zM6 19h12v2H6zM10 9h4v2h-4zM10 13h4v2h-4z"/></svg>'},"AI Tools":{a:"#eef0ff",b:"#7d82ad",i:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M10 3h4v3h-4zM10 18h4v3h-4zM3 10h3v4H3zM18 10h3v4h-3zM8 8h8v2H8zM8 8h2v8H8zM14 8h2v8h-2zM8 14h8v2H8z"/></svg>'},"AI Agent":{a:"#ff3355",b:"#ff5a1a",i:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 7h16v2h-16zM4 17h16v2h-16zM4 7h2v12h-2zM18 7h2v12h-2zM8 11h2v2h-2zM14 11h2v2h-2zM11 3h2v4h-2zM2 11h2v4h-2zM20 11h2v4h-2zM9 14h6v1h-6z"/></svg>'},"AI Income":{a:"#46ff58",b:"#00b52b",i:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 3h8v2h-8zM6 5h2v2h-2zM16 5h2v2h-2zM4 7h2v10h-2zM18 7h2v10h-2zM6 17h2v2h-2zM16 17h2v2h-2zM8 19h8v2h-8zM11 6h2v12h-2zM9 8h6v2h-6zM9 10h2v2h-2zM9 11h6v2h-6zM13 13h2v2h-2zM9 15h6v2h-6z"/></svg>'},"Basic AI":{a:"#ffc61a",b:"#ff6a00",i:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M11 2h2v20h-2zM2 11h20v2h-20zM7 7h2v2h-2zM15 7h2v2h-2zM7 15h2v2h-2zM15 15h2v2h-2z"/></svg>'},"Prompt Engineering":{a:"#3cc6ff",b:"#1a45ff",i:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5 7h2v2h-2zM7 9h2v2h-2zM9 11h2v2h-2zM7 13h2v2h-2zM5 15h2v2h-2zM12 16h7v2h-7z"/></svg>'}};
