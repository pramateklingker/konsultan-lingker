# PRD Migrasi dan Pengembangan Website Pramatek

**Status:** Draft untuk validasi bisnis · **Tanggal:** 18 Oktober 2026  
**Acuan:** Audit situs referensi jasa konsultansi dan pengujian lingkungan. Identitas dan kontak perusahaan referensi sengaja tidak direproduksi.  
**Cakupan:** layanan, konten, pengalaman pengguna, kebutuhan bisnis, SEO, dan prioritas. Tidak membahas implementasi Astro.

## 1. Keputusan identitas
- **Nama dagang:** Pramatek.
- **Nama badan hukum:** PT Pramatek Andal Analitika.
- **Telepon:** Tidak digunakan; kontak suara diarahkan ke WhatsApp.
- **WhatsApp:** +62 822-8657-9168.
- **Email:** info@pramatek.co.id.
- **Alamat:** Jl. Dr. Ratna No. 108 A, Jatikramat, Jatiasih, Kota Bekasi 17421, Jawa Barat, Indonesia.
- **Domain:** [DOMAIN RESMI — MENUNGGU KONFIRMASI]; sementara memakai `https://pramatek.co.id`.

Jangan menyalin logo, identitas, nomor kontak, testimoni, foto, sertifikat, izin, nama klien atau klaim kompetensi entitas referensi. Semua klaim akreditasi, ruang lingkup pengujian, dan izin harus diverifikasi untuk badan usaha yang benar sebelum diterbitkan.

## 2. Sasaran produk
1. Pengunjung bisnis menemukan layanan yang sesuai dengan masalahnya.
2. Setiap layanan memiliki cakupan, tahapan, persiapan, keluaran dan jalur konsultasi.
3. Bukti kredibilitas dan kepatuhan disajikan secara akurat.
4. Artikel dan panduan membantu pengunjung memahami kebutuhan, bukan sekadar menambah halaman.
5. Leads masuk dengan data yang cukup untuk ditindaklanjuti.

**Target utama:** HSE/EHS industri, pengelola fasilitas dan gedung, tim legal/perizinan, procurement/QA, tim K3 dan pengembang proyek.

## 3. Inventaris situs referensi
| Bagian eksisting | Konten yang teridentifikasi | Arah migrasi |
|---|---|---|
| Beranda | Profil singkat, kelompok layanan, kontak | Beranda berorientasi kebutuhan pelanggan |
| Tentang | Profil, visi-misi, nilai | Tulis ulang memakai fakta Pramatek |
| Kontak | Form, peta, alamat, telepon | Gunakan identitas baru terverifikasi |
| Konsultasi dan perizinan lingkungan | AMDAL, UKL–UPL, SPPL, DELH/DPLH, ANDALALIN, Pertek, SLO, monitoring | Halaman induk dan sublayanan prioritas |
| Laboratorium lingkungan | Pengujian air, udara, tanah, lumpur dan biota | Halaman induk dan jenis pengujian spesifik |
| Pemantauan kualitas air limbah | Sampling, pengujian, analisis, pelaporan | Halaman mandiri |
| Riksa uji K3 lingkungan kerja | Faktor fisika, kimia, biologi | Halaman mandiri dengan rincian faktor |
| Biomonitoring | Parameter organik dan logam | Halaman mandiri; privasi dan batas interpretasi |
| Greenship building assessment | Pengujian air dan kenyamanan lingkungan gedung | Tegaskan pengujian pendukung, bukan penerbit sertifikasi |
| RoHS/SoC test | Analit bahan berbahaya | Jelaskan cakupan material dan parameter |
| Bahasa Inggris | Beberapa pasangan halaman | Audit dan tentukan prioritas penerjemahan |

**Batas audit:** daftar di atas berasal dari halaman yang teridentifikasi; bukan inventaris seluruh URL terindeks, file media, atau sitemap.

## 4. Layanan inti dan pengembangannya

### 4.1 Konsultasi dan perizinan lingkungan
**Teridentifikasi:** AMDAL (KA-ANDAL, ANDAL, RKL–RPL), UKL–UPL, SPPL, DELH, DPLH, ANDALALIN, RKL–RPL rinci, persetujuan teknis air limbah/emisi, rincian teknis limbah B3, SLO, monitoring lingkungan.

**Pengembangan konten:** halaman AMDAL, UKL–UPL, SPPL, DELH/DPLH, persetujuan teknis air limbah, persetujuan teknis emisi, limbah B3, ANDALALIN dan pemantauan RKL–RPL. Jelaskan siapa yang memerlukan, dokumen awal, proses, keluaran dan hal yang memengaruhi waktu pengerjaan. Seluruh persyaratan hukum diperiksa ahli.

### 4.2 Laboratorium lingkungan
**Teridentifikasi:** udara ambien/dalam ruang, bau, kebisingan, getaran, emisi kendaraan, genset/boiler/cerobong; air minum/bersih/sungai/danau/laut/limbah; tanah; lumpur/TCLP/sedimen; plankton, bentos dan biota.

**Pengembangan konten:** uji air limbah, air bersih, air minum, air permukaan, udara ambien, emisi cerobong, udara dalam ruang, kebisingan/getaran, tanah/lumpur/TCLP, biota. Pada setiap halaman tampilkan contoh parameter **hanya setelah** dikonfirmasi tercakup dalam kemampuan laboratorium.

### 4.3 Pemantauan kualitas air limbah
**Teridentifikasi:** pengambilan sampel, pengujian fisika/kimia/mikrobiologi, evaluasi tren, laporan, dukungan pelaporan lingkungan.  
**Pengembangan:** panduan persiapan lokasi dan titik sampling, kebutuhan data awal, bentuk laporan dan kemungkinan pemantauan berkala sesuai kewajiban spesifik pelanggan.

### 4.4 Riksa uji K3 lingkungan kerja
**Teridentifikasi:** kebisingan, getaran, suhu, pencahayaan, ventilasi, gas, organik, partikulat, bakteri/jamur dan higiene sanitasi.  
**Pengembangan:** kelompok faktor fisik, kimia dan biologi; alur pemeriksaan, persiapan lokasi, interpretasi sesuai kewenangan dan keluaran dokumen. Jangan mengklaim penerbitan SUKET tanpa bukti kewenangan.

### 4.5 Biomonitoring
**Teridentifikasi:** benzena, toluena, xilena, aseton, methyl isobutyl ketone; Pb, Hg, Cd, Cr(VI), As.  
**Pengembangan:** tujuan pemeriksaan, jenis spesimen setelah validasi, batas interpretasi dan perlindungan data kesehatan. Hindari klaim diagnosis atau penyimpanan data medis dalam formulir prospek.

### 4.6 Greenship
**Teridentifikasi:** uji air, CO₂/CO, kualitas udara, kenyamanan termal, visual dan akustik.  
**Pengembangan:** jelaskan pengujian yang mendukung proses penilaian bangunan hijau; bedakan secara tegas dari otoritas pemberi sertifikat.

### 4.7 RoHS dan SoC
**Teridentifikasi:** Pb, Cd, Cr(VI), Hg, PBB, PBDE, Deca-BDE, HBCD, PFOS, DMF, asbestos, DEHP, BBP, DBP, DIBP.  
**Pengembangan:** halaman persiapan pengujian menurut material, pasar tujuan dan parameter. Jangan mengklaim semua analit adalah persyaratan RoHS universal.

## 5. Struktur website usulan
```text
/
 /tentang-kami/
 /legalitas-dan-akreditasi/
 /layanan/
   /layanan/konsultasi-perizinan-lingkungan/
     /layanan/konsultasi-perizinan-lingkungan/amdal/
     /layanan/konsultasi-perizinan-lingkungan/ukl-upl/
     /layanan/konsultasi-perizinan-lingkungan/persetujuan-teknis-air-limbah/
   /layanan/laboratorium-lingkungan/
     /layanan/laboratorium-lingkungan/uji-air-limbah/
     /layanan/laboratorium-lingkungan/uji-kualitas-air/
     /layanan/laboratorium-lingkungan/uji-udara-ambien/
     /layanan/laboratorium-lingkungan/uji-emisi-cerobong/
     /layanan/laboratorium-lingkungan/uji-kebisingan-getaran/
   /layanan/pemantauan-kualitas-air-limbah/
   /layanan/riksa-uji-k3-lingkungan-kerja/
     /layanan/riksa-uji-k3-lingkungan-kerja/faktor-fisika/
       /layanan/riksa-uji-k3-lingkungan-kerja/faktor-fisika/iklim-kerja/
   /layanan/biomonitoring/
   /layanan/greenship-building-assessment/
   /layanan/rohs-soc-test/
 /panduan/
 /artikel/
 /faq/
 /hubungi-kami/
```

**Aturan hierarki:**
- **Tiga tingkat.** Tujuh layanan utama menjadi halaman pilar di `/layanan/<pilar>/`; jenis pengujian/dokumen di dalamnya menjadi halaman anak di `/layanan/<pilar>/<anak>/`; topik yang perlu penjelasan mendalam menjadi halaman topik di `/layanan/<pilar>/<anak>/<topik>/`. Tidak ada tingkat keempat.
- **Anak di bawah pilar; topik di bawah anak.** Tidak ada halaman anak di akar `/layanan/` dan tidak ada topik langsung di bawah pilar. URL mencerminkan hierarki, bukan sebaliknya.
- **Pilar tetap punya isi.** Halaman pilar wajib memuat ringkasan pilar, cakupan, dan daftar anak — bukan halaman kosong yang hanya menampung tautan.
- **Anak dan topik bersyarat.** Halaman anak/topik hanya dibuat bila layanan terkonfirmasi dan ada informasi unik yang cukup; tanpa induk yang jelas, halaman tidak diterbitkan.
- **Struktur harus terlihat, bukan hanya di URL.** Sediakan breadcrumb terlihat "Beranda > Layanan > <Pilar> > <Anak> > <Topik>", tautan balik ke induk di setiap halaman, daftar anak di halaman pilar, dan tautan ke topik dari kartu di halaman anak.
- **Konsisten di seluruh keluaran.** Canonical, `BreadcrumbList`, sitemap, dan tautan internal memakai URL bertingkat yang sama.
- **Pengalihan.** Jika URL flat lama (`/layanan/<anak>/`) pernah terindeks atau dibagikan, sediakan pengalihan 301 ke URL bertingkat.
- **Slug dipertahankan.** Slug layanan yang sudah ada tidak diubah; yang berubah hanya kedalaman URL, kecuali slug pilar baru yang belum pernah dipakai.

**Catatan pemetaan:** pilar tanpa anak saat ini adalah Pemantauan Kualitas Air Limbah, Biomonitoring, Greenship Building Assessment, dan RoHS & SoC Test. Riksa Uji K3 Lingkungan Kerja memiliki anak Faktor Fisika, dan Faktor Fisika memiliki topik Iklim Kerja. "Pemantauan Kualitas Air Limbah" (pilar mandiri) tetap dipisahkan dari "Pengujian Air Limbah" (anak Laboratorium Lingkungan) sesuai struktur situs referensi.

Ini merupakan arsitektur informasi dan usulan URL publik, bukan arahan teknis framework.

## 6. Standar konten halaman layanan
Setiap halaman harus menjawab: (1) kebutuhan yang ditangani, (2) siapa yang memerlukan, (3) ruang lingkup, (4) parameter/dokumen yang relevan, (5) persiapan dan data awal, (6) tahapan kerja, (7) hasil yang diterima, (8) batasan dan bukti kompetensi, (9) FAQ, (10) CTA konsultasi/penawaran dan layanan terkait.

**Data permintaan penawaran:** nama dan perusahaan, kontak, jenis layanan, lokasi pekerjaan, jenis sampel/dokumen, parameter dan jumlah titik bila diketahui, target jadwal, serta catatan. Jangan meminta data kesehatan individu melalui formulir umum.

## 7. Riset pembanding dan peluang
| Pembanding | Pola yang relevan | Implikasi |
|---|---|---|
| [Amdal.co](https://www.amdal.co/) | Kategori konsultasi dan dokumen perizinan | Navigasi berbasis kebutuhan dokumen |
| [Envirolab](https://envirolab.co.id/) | Pengujian lingkungan dan higiene industri | Perinci faktor uji dan persiapan |
| [Ekalab](https://ekalab.co.id/) | Uji, konsultasi, CEMS/SPARING dan pelatihan | CEMS/SPARING hanya peluang setelah validasi |
| [A3 Laboratories](https://lab.id/layanan/) | Informasi awal permintaan penawaran | Panduan data dan sampel yang perlu disiapkan |
| [Envilab Indonesia](https://envilabindonesia.com/layanan-kami/) | Kategori air, udara, padatan dan lingkungan kerja | Kelompokkan pengujian menurut media |
| [LLHD DKI](https://lingkunganhidup.jakarta.go.id/layanan/lab) | Penjelasan proses layanan | Transparansi proses permohonan |

**Prioritas P0:** pendalaman tujuh layanan, halaman pengujian utama, FAQ, kontak/penawaran, verifikasi legalitas.  
**Prioritas P1:** panduan, artikel, halaman menurut industri, paket monitoring berkala setelah persetujuan bisnis, studi kasus berizin.  
**Prioritas P2 (bukan layanan aktif):** CEMS/SPARING, pelatihan, ergonomi, audit tambahan, pendampingan IPAL, portal pelanggan/LHU digital. Semua memerlukan validasi kemampuan, izin, sumber daya dan permintaan pasar.

## 8. Strategi panduan dan artikel
**Panduan** (langkah praktis): persiapan sampling air limbah; data untuk penawaran laboratorium; persiapan uji emisi; dokumen awal AMDAL/UKL–UPL; persiapan pemeriksaan lingkungan kerja; membaca ruang lingkup akreditasi; persiapan uji RoHS.

**Artikel** (penjelasan/edukasi): BOD vs COD vs TSS; air limbah domestik vs industri; udara ambien vs udara dalam ruang; emisi bergerak vs tidak bergerak; kebisingan dan getaran; TCLP dan limbah B3; biomonitoring pajanan; pengujian pendukung Greenship vs sertifikasi; RoHS vs SoC.

Semua artikel regulasi harus menyebut rujukan primer, tanggal peninjauan dan pemeriksa ahli. Hindari artikel tipis dan studi kasus fiktif.

## 9. Pemetaan migrasi
| Pola URL sumber | Tujuan |
|---|---|
| `/` | `/` |
| `/about-us` | `/tentang-kami/` |
| `/contact-us` | `/hubungi-kami/` |
| `/services/{slug}` | `/layanan/{slug}/` untuk tujuh layanan eksisting |
| `/en/...` | Dipetakan setelah keputusan cakupan bahasa Inggris |

Inventaris seluruh URL lama, metadata, media, halaman terindeks dan tautan internal sebelum peluncuran. **Redirect permanen hanya bila domain sumber memang dikuasai dan migrasi domain disetujui.** Bila situs baru adalah entitas/domain terpisah, jangan menganggap pengalihan URL maupun kepemilikan konten sumber otomatis sah.

## 10. Kriteria penerimaan
- Tujuh layanan utama tersedia, akurat, saling terhubung dan memiliki CTA.
- Tiap halaman layanan menjelaskan cakupan, proses, persiapan dan keluaran.
- Semua nama perusahaan, nomor telepon, WhatsApp, email dan alamat adalah identitas baru yang telah disetujui.
- Klaim legalitas/akreditasi memiliki bukti, masa berlaku dan cakupan yang relevan.
- Tidak ada klaim layanan baru tanpa persetujuan penanggung jawab.
- Pengunjung dapat mengirim kebutuhan konsultasi/penawaran.
- Panduan dan artikel tidak menggantikan nasihat teknis/regulasi spesifik.
- Tidak ada URL palsu, data klien fiktif, atau testimoni tanpa izin.

## 11. Roadmap
1. **Validasi bisnis:** identitas, domain, kontak, layanan aktif, kewenangan, aset yang boleh digunakan.
2. **Migrasi inti:** beranda, tentang, tujuh layanan, kontak dan jalur penawaran.
3. **Pendalaman:** sublayanan P0, FAQ, legalitas dan panduan persiapan.
4. **Edukasi:** artikel, panduan, penghubung antarkonten, terjemahan terpilih.
5. **Ekspansi:** halaman industri, studi kasus dan layanan baru yang telah diverifikasi.

**Metrik:** kelengkapan layanan; validitas klaim; konversi konsultasi; kualitas leads; keterbacaan konten; cakupan URL dan performa organik setelah peluncuran.

## 12. Keputusan terbuka
- Domain resmi final (sementara memakai `https://pramatek.co.id`)?
- Apakah aset/konten situs referensi boleh digunakan, atau harus ditulis ulang seluruhnya?
- Layanan dan parameter apa yang benar-benar tersedia?
- Dokumen legalitas, akreditasi dan masa berlakunya?
- Bahasa Inggris diperlukan sejak peluncuran?
- Siapa penanggung jawab persetujuan konten, regulasi dan tindak lanjut prospek?

## 13. Progress Log
- **Fase 1 (Migrasi Inti):** Selesai.
- **Fase 2 (Pendalaman - Layanan P0):** Selesai (8/8 sub-layanan tuntas).
- **Fase 2 (Pendalaman - Panduan):** Sedang berjalan (2/7 tuntas: *Sampling Air Limbah*, *Data Penawaran Lab*).
- **Infrastruktur:** CTA ganda (Layanan + WA) implementasi dalam konten; JSON-LD diperkaya (PostalAddress, Organization.about).

## 14. Langkah Selanjutnya (Setelah Break)
1. Lanjutkan koleksi `guides` (panduan #3: **persiapan uji emisi**).
2. Lanjut panduan #4 s/d #7.
3. Implementasi konten koleksi `articles` (setelah panduan selesai).

## Catatan sumber
Audit layanan menggunakan halaman beranda, profil, kontak, tujuh halaman layanan dan sebagian halaman berbahasa Inggris dari situs referensi yang disampaikan pemilik proyek. URL, identitas dagang, identitas badan hukum dan kontak sumber tidak direproduksi dalam dokumen ini. Sumber pembanding dicantumkan pada bagian riset. Audit bukan pemeriksaan hukum, sertifikasi, atau crawl menyeluruh.
