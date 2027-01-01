# Client handoff — isi konten ACL

Portal ini adalah prototype yang sudah berfungsi untuk browsing, filter, dan pencarian. Isi contoh tetap dipertahankan sampai tim ACL menyediakan data resmi. Jangan publikasikan klaim, testimoni, atau tautan yang belum diverifikasi sebagai fakta.

## 1. Edit data katalog

Buka `content-data.js`. Format berikut merupakan contoh struktur, bukan data resmi.

| Bagian | Field yang diedit |
|---|---|
| Resources / skills (`RES`) | `t` judul, `c` kategori, `d` deskripsi singkat, `u` URL file/repository skill yang valid. Biarkan `u:null` jika belum tersedia. |
| Knowledges / video (`VID`) | `t` judul, `c` kategori utama, `id` ID YouTube 11 karakter, `img` path thumbnail, `g` warna gradient art direction, `b` badge opsional seperti UPCOMING (hapus jika sudah tayang). |
| Articles (`TAGS`) | `k` identifier topik, `n` nama kategori, `d` deskripsi topik, `a` daftar artikel dengan format `[judul, tanggal, waktu baca, level opsional]`. |
| Kategori (`CATS`) | Nama kategori sebagai key; `a` dan `b` warna ikon, `i` SVG ikon. Gunakan kategori yang sudah ada. Kategori baru perlu disinkronkan dengan filter, navigasi dan design system oleh developer. |

Contoh skill (ganti dengan data resmi):

```js
{t:"Judul skill", c:"AI Agent", d:"Deskripsi singkat skill.", u:null}
```

Isi `u` dengan URL HTTPS yang benar-benar mengarah ke file/repository skill tersebut, bukan URL generik. Setelah tautan valid tersedia, developer juga perlu menyesuaikan teks pratinjau skill yang saat ini menyatakan file belum tersedia agar cocok dengan status publikasi.

Contoh video yang belum tayang:

```js
{c:"AI Agent", t:"Judul video", img:"images/video-thumb-1.webp", b:"UPCOMING", g:"#38227e,#09081a"}
```

Setelah video tayang, tambahkan `id` menggunakan ID video dari URL YouTube setelah `v=` atau path pada youtu.be, bukan URL playlist, dan hapus badge UPCOMING. Tautan akan diarahkan ke video tersebut secara otomatis. Bila belum tayang, jangan isi ID palsu. Gunakan thumbnail yang dimiliki atau telah diizinkan oleh ACL.

Contoh artikel (metadata preview):

```js
["Judul artikel", "12 Nov 2026", "5 mnt", "Beginner"]
```

Contoh di atas hanya menunjukkan format, bukan klasifikasi nyata. Level opsional harus salah satu dari Beginner, Intermediate, Advanced. Jika belum diisi, artikel masuk filter Belum ditentukan; seluruh artikel demo saat ini belum punya level. Tanggal dan durasi baca contoh di file bukan klaim terverifikasi. Untuk menambahkan slug, URL atau naskah lengkap, sediakan data seperti `{title, category, summary, publishedAt, readingMinutes, image, url, body}`. Field `url` dan `body` **belum dirender oleh prototype**; developer perlu menambahkan mapping dan halaman/tautan artikel. Jangan isi HTML pihak luar secara langsung tanpa sanitasi. Deskripsi singkat artikel sekarang berada di `ADESC` dalam `index.html`; thumbnail contoh menggunakan `AIMG_ONE` dan `AIMG_TWO`.

## 2. Data yang perlu diselaraskan oleh developer

- **Metadata video:** `d` (durasi), `lv` (Beginner/Intermediate/Advanced) dan `tg` (array topik) sekarang diisi melalui array berdasarkan urutan `VID` di bagian atas script `index.html`. Berikan durasi dan level/topik yang benar untuk setiap video. Durasi contoh saat ini tidak ditampilkan. Jika menambah/menghapus/mengurutkan item, perbarui semua mapping berbasis indeks dan daftar editorial (NEWEST, POPULAR, NEWS, POP, RPOP, kartu featured, dropdown, rekomendasi). Jangan reorder hanya satu array tanpa QA.
- **Artikel:** deskripsi, image, tanggal terverifikasi, waktu baca, URL atau naskah penuh; sesuaikan renderer artikel dan pencarian. Pertahankan kategori/slug yang konsisten.
- **Statistik:** `STATS` dalam `index.html` sekarang menampilkan jumlah video dengan ID dan jumlah item katalog pratinjau aktual. Bila mau angka anggota/pembelajar, ACL perlu memberi angka dan tanggal sumber yang terverifikasi. Analytics real-time memerlukan integrasi tersendiri; jangan mengisi angka marketing tanpa sumber.
- **Testimoni:** `TESTI` dalam `index.html` memiliki format `[nama, handle, peran, kutipan, platform]` (platform `yt` atau `ig`). Isi dengan kutipan nyata yang sudah diizinkan untuk publikasi; hapus contoh yang tidak digunakan. Label demo harus diganti hanya setelah semua kutipan yang tampil terverifikasi.
- **Login:** tombol `data-login` saat ini membuka dialog belum tersedia. ACL perlu menentukan URL login yang benar atau sistem auth/SSO yang digunakan. Developer baru menghubungkan tujuan tersebut setelah diketahui. Jangan simpan token, password atau secret dalam file JavaScript statis.
- **Urutan populer, FAQ, klaim gratis:** gunakan ranking dari sumber yang disepakati dan copy resmi ACL. Tanpa data statistik, gunakan urutan editorial, bukan klaim popularitas. Jangan menjamin akses gratis tanpa konfirmasi.

Tidak ada CMS/admin panel pada prototype ini. Tim ACL dapat memilih melanjutkan dengan repository statis atau meminta developer mengintegrasikan CMS/auth/analytics terpisah.

## 3. Checklist sebelum publish

1. Ganti atau hapus seluruh data dan visual demo yang tidak akan dipakai.
2. Periksa setiap link, thumbnail, judul, durasi dan filter; video harus menuju video yang dipilih dan bukan placeholder.
3. Cek tampilan dengan `python3 -m http.server 8766 --bind 127.0.0.1` dari root repository (atau port lokal lain yang tersedia).
4. Uji semua halaman, pencarian, filter, tombol, keyboard mobile dan tampilan responsif.
5. Setelah disetujui, deploy semua file yang saling terkait bersama-sama. Jangan hanya upload `index.html` tanpa stylesheet, data, component scripts dan assets.
