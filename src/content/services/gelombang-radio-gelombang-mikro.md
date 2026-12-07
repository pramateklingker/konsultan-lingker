---
id: 29
ulid: "01MFXK3F5K9X4Q8N2R6T7V0W4C"
type: service
slug: gelombang-radio-gelombang-mikro
parent: faktor-fisika
title: "Pemeriksaan Pajanan Gelombang Radio dan Gelombang Mikro"
description: "Evaluasi pajanan medan elektromagnetik frekuensi radio dan gelombang mikro dari pemancar, antena, pemanas industri, serta peralatan komunikasi atau proses yang relevan dengan keselamatan pekerja."
serviceArea: ["Indonesia"]
pubDate: 2026-12-07T01:45:03Z
updatedDate: "2026-12-07T02:01:32Z"
draft: false
image: "/images/illustrations/riksa-uji-k3.svg"
imageAlt: "Pemeriksaan gelombang radio gelombang mikro di lingkungan kerja"
socialImage: "/images/social/riksa-uji-k3.webp"
serviceCategory: k3-lingkungan-kerja
order: 4
status: active
eyebrow: "Faktor Fisika · Gelombang Radio dan Gelombang Mikro"
blocks:
  - component: glossary
    id: glosarium-gelombang-radio-gelombang-mikro
    heading: "Memahami gelombang radio gelombang mikro"
    items:
      - term: "Radiasi gelombang radio atau gelombang mikro"
        definition: "Radiasi elektromagnetik pada rentang frekuensi yang dalam Permenaker 5/2018 didefinisikan 30 kHz sampai 300 GHz. Evaluasi mempertimbangkan frekuensi, karakter sumber, intensitas medan, jarak, dan durasi pajanan."
      - term: "Medan listrik (E-field)"
        definition: "Komponen medan elektromagnetik yang dinyatakan dalam volt per meter (V/m). Pengukurannya dapat diperlukan pada rentang frekuensi dan kondisi tertentu."
      - term: "Medan magnet (H-field)"
        definition: "Komponen medan magnet dari gelombang elektromagnetik, dinyatakan dalam ampere per meter (A/m). Parameter yang diukur bergantung pada frekuensi dan karakter medan."
      - term: "Densitas daya (power density)"
        definition: "Besaran daya gelombang yang melewati satuan luas, umumnya dinyatakan dalam W/m² atau mW/cm²; digunakan pada kondisi medan jauh dan rentang frekuensi yang sesuai."
      - term: "Medan dekat dan medan jauh"
        definition: "Pada medan dekat, komponen E dan H dapat tidak memiliki hubungan sederhana seperti gelombang bidang. Karena itu jenis probe dan parameter pengukuran harus sesuai kondisi medan."
      - term: "Pajanan frekuensi radio"
        definition: "Pajanan pekerja terhadap medan elektromagnetik yang dipancarkan atau digunakan oleh peralatan komunikasi, pemancar, pemanas, dan proses industri."
  - component: section
    id: kebutuhan
    heading: "Mengapa gelombang radio gelombang mikro perlu diperiksa?"
    content:
      - type: p
        text: "Pajanan frekuensi radio dan gelombang mikro dapat ditemukan pada fasilitas pemancar radio/televisi, antena komunikasi, radar, sistem telekomunikasi, pemanas dielektrik atau RF, proses sealing, serta peralatan industri tertentu. Tidak semua perangkat nirkabel otomatis menimbulkan pajanan kerja yang memerlukan pengukuran khusus; identifikasi harus didasarkan pada daya, frekuensi, konfigurasi, jarak, dan pola operasi."
      - type: p
        text: "Evaluasi yang keliru dapat terjadi bila semua sumber diperlakukan sama atau hanya menggunakan satu pembacaan tanpa mengetahui frekuensi. Besaran yang relevan dapat berupa kuat medan listrik, kuat medan magnet, atau densitas daya, bergantung pada frekuensi, medan dekat/jauh, dan metode standar."
      - type: p
        text: "Pemeriksaan bertujuan mengidentifikasi zona pajanan, mengukur parameter yang tepat pada kondisi operasi yang mewakili, membandingkan hasil dengan NAB yang berlaku, serta menyarankan pengaturan akses, jarak, shielding, dan waktu pajanan."
  - component: feature-card-grid
    id: sumber-dan-kondisi
    title: "Sumber dan kondisi yang perlu diperhatikan"
    columns: 2
    items:
      - title: "Pemancar dan antena"
        description: "Pemancar radio/televisi, antena komunikasi, base station, radar, antena directional, dan perangkat transmisi."
      - title: "Pemanas dan proses RF"
        description: "RF dielectric heater, induction/sealing equipment, plastic welding, drying, dan pemanasan material menggunakan energi elektromagnetik."
      - title: "Peralatan gelombang mikro"
        description: "Sistem pemanas mikrogelombang industri, radar, perangkat komunikasi dan proses yang bekerja pada frekuensi mikro."
      - title: "Ruang dan area teknis"
        description: "Ruang pemancar, rooftop antena, ruang peralatan RF, area pengujian, serta zona di depan antena."
      - title: "Kondisi operasi sumber"
        description: "Daya pancar, frekuensi, duty cycle, mode transmisi, arah antena, beban, dan status interlock."
      - title: "Pekerjaan inspeksi dan pemeliharaan"
        description: "Pekerja yang mendekati antena, membuka enclosure, melakukan tuning, perbaikan, atau bekerja di sekitar sumber aktif."
  - component: section
    id: parameter-penilaian
    heading: "Apa yang dinilai dalam pemeriksaan?"
    content:
      - type: p
        text: "Parameter ditentukan berdasarkan sumber, karakteristik pekerjaan, pola pajanan, dan tujuan evaluasi. Unsur utama yang dapat dinilai meliputi:"
      - type: list
        items:
          - "Frekuensi kerja dan karakteristik sumber, termasuk jenis pemancar/peralatan, daya keluaran, mode operasi, duty cycle, serta konfigurasi antena."
          - "Kuat medan listrik (V/m), kuat medan magnet (A/m), atau densitas daya (W/m² atau mW/cm²) sesuai rentang frekuensi dan kondisi medan."
          - "Distribusi spasial medan: titik dekat sumber, area kerja normal, jalur akses, area pemeliharaan, serta zona yang dapat dimasuki pekerja."
          - "Durasi dan pola pajanan, jarak pekerja, orientasi tubuh, pekerjaan rutin/nonrutin, serta status sumber selama aktivitas."
          - "Kondisi pelindung, enclosure, interlock, pembatas akses, grounding, dan sistem pemutus energi."
  - component: comparison-table
    id: acuan-teknis
    title: "Parameter fisik yang digunakan dalam evaluasi RF/mikro"
    intro: "Lampiran Permenaker 5/2018 menyajikan acuan berdasarkan rentang frekuensi dan besaran yang relevan. Tabel ini menunjukkan jenis besaran yang digunakan, bukan satu nilai NAB yang berlaku untuk seluruh rentang."
    headers: ["Rentang frekuensi pada lampiran","Besaran yang dicantumkan"]
    rows:
      - ["30 kHz–100 kHz","E-field (V/m), H-field (A/m), waktu pajanan"]
      - ["100 kHz–1 MHz","E-field (V/m), H-field (A/m), waktu pajanan"]
      - ["1–30 MHz","E-field (V/m), H-field (A/m), waktu pajanan"]
      - ["30–100 MHz","E-field (V/m), H-field (A/m), waktu pajanan"]
      - ["100–300 MHz","Densitas daya (mW/cm²), waktu pajanan"]
      - ["300 MHz–3 GHz","Densitas daya (mW/cm²), waktu pajanan"]
      - ["3–30 GHz","Densitas daya (mW/cm²), waktu pajanan"]
      - ["30–300 GHz","Densitas daya (mW/cm²), waktu pajanan"]
    note: "Nilai numerik dan rumus pada setiap rentang harus dibaca langsung dari Lampiran 1 bagian E, termasuk definisi frekuensi f dan ketentuan waktu pajanan. Pemilihan instrumen serta interpretasi harus dilakukan personel kompeten."
  - component: note
    id: kehati-hatian-redaksi-regulasi
    variant: warning
    title: "Perhatikan pembacaan rentang frekuensi dalam regulasi"
    text: "Permenaker 5/2018 mendefinisikan radiasi gelombang radio atau gelombang mikro pada rentang 30 kHz sampai 300 GHz dan Lampiran 1 bagian E menyajikan tabel bertingkat dari 30 kHz hingga 300 GHz. Namun redaksi Pasal 12 ayat (2) dan ayat (3) menyebut batas sampai 300 MHz untuk gelombang radio dan di atas 300 GHz untuk gelombang mikro, sehingga terdapat ketidaksesuaian redaksional dengan rentang pada definisi dan tabel lampiran. Penentuan klasifikasi, parameter, dan NAB harus merujuk keseluruhan lampiran serta standar teknis tervalidasi yang sesuai frekuensi sumber; jangan menafsirkan batas Pasal 12 secara terpisah atau menganggap rentang 300 MHz sampai 300 GHz tidak memiliki acuan."
  - component: section
    id: metode-pemeriksaan
    heading: "Bagaimana pemeriksaan dilakukan?"
    content:
      - type: p
        text: "Inventarisasi sumber elektromagnetik: frekuensi, daya, spesifikasi antena/peralatan, pola transmisi, lokasi, konfigurasi, dan prosedur pemeliharaan."
      - type: p
        text: "Tentukan kebutuhan pengukuran berdasarkan frekuensi dan karakter medan. Pilih probe isotropik atau directional, sensor E/H, atau power-density meter yang sesuai rentang dan kondisi medan."
      - type: p
        text: "Susun rencana titik ukur dengan memperhatikan zona kerja, jarak, ketinggian, orientasi antena, akses pekerja, dan kemungkinan medan dekat. Pastikan keselamatan pelaksana serta koordinasi dengan operator sumber."
      - type: p
        text: "Lakukan pengukuran pada kondisi operasi yang mewakili atau skenario pajanan tertinggi yang realistis dan aman. Catat frekuensi, mode, daya, jarak, orientasi probe, waktu, serta kondisi peralatan."
      - type: p
        text: "Bandingkan hasil dengan tabel NAB frekuensi radio dan gelombang mikro pada Lampiran Permenaker 5/2018 serta standar teknis yang berlaku. Jangan memakai satu batas universal untuk semua frekuensi atau menyamakan E-field, H-field, dan densitas daya."
  - component: section
    id: pengendalian
    heading: "Arah pengendalian dan tindak lanjut"
    content:
      - type: p
        text: "Rekomendasi disusun mengikuti sumber dan hasil evaluasi, dengan mengutamakan penghilangan bahaya, substitusi, dan rekayasa teknis sebelum mengandalkan pengaturan kerja atau APD."
      - type: list
        items:
          - "Matikan atau turunkan keluaran sumber ketika pekerjaan memungkinkan dan prosedur operasi mengizinkan."
          - "Gunakan enclosure, shielding, interlock, pembatas akses, dan desain ruang yang mengurangi medan di area kerja."
          - "Tetapkan zona aman berdasarkan hasil pengukuran dan spesifikasi sumber; gunakan tanda peringatan serta pembatasan akses pada area tertentu."
          - "Atur jarak dan waktu kerja, khususnya saat inspeksi atau pemeliharaan dekat antena/peralatan aktif."
          - "Terapkan prosedur lockout/tagout atau pengamanan energi RF sesuai desain peralatan sebelum pekerjaan servis yang memerlukan akses dekat sumber."
          - "Lakukan pengukuran ulang setelah perubahan daya, antena, konfigurasi, shielding, tata letak, atau prosedur kerja."
  - component: checklist-card
    id: persiapan-data
    title: "Data yang perlu disiapkan perusahaan"
    description: "Informasi awal membantu menentukan ruang lingkup, titik pengukuran, dan kondisi kerja yang representatif."
    items:
      - label: "Inventaris sumber dan spesifikasi"
        detail: "Frekuensi, daya keluaran, tipe antena, diagram radiasi, mode operasi, dan manual teknis."
        required: true
      - label: "Denah dan zona akses"
        detail: "Lokasi pemancar/antena, area kerja, jalur pekerja, titik pemeliharaan, dan pembatas fisik."
        required: true
      - label: "Jadwal dan pola operasi"
        detail: "Waktu transmisi, duty cycle, kondisi beban, operasi puncak, dan jadwal pemeliharaan."
        required: true
      - label: "Sistem proteksi dan interlock"
        detail: "Shielding, enclosure, interlock, tanda peringatan, prosedur pemadaman, dan pembatas akses."
        required: true
      - label: "Data pengukuran sebelumnya"
        detail: "Frekuensi, besaran yang diukur, instrumen/probe, lokasi, kondisi sumber, dan hasil."
      - label: "Koordinasi keselamatan khusus"
        detail: "PIC operator sumber, izin kerja, prosedur akses rooftop/ruang pemancar, dan pengamanan energi."
        required: true
    note: "Daftar akhir disesuaikan dengan parameter, metode, dan kondisi aktual tempat kerja."
  - component: process-timeline
    id: tahapan-pemeriksaan
    title: "Tahapan pemeriksaan gelombang radio gelombang mikro"
    steps:
      - title: "Telaah kebutuhan dan identifikasi sumber"
        description: "Meninjau proses, peralatan, aktivitas pekerja, data terdahulu, dan tujuan pemeriksaan."
      - title: "Penetapan parameter dan rencana ukur"
        description: "Menentukan jenis pajanan, kelompok pekerja, lokasi, waktu, instrumen, metode, dan acuan evaluasi."
      - title: "Koordinasi dan persiapan lapangan"
        description: "Menyepakati kondisi operasi yang mewakili, akses lokasi, pendamping, dan persyaratan keselamatan."
      - title: "Pengukuran dan pencatatan kondisi"
        description: "Melaksanakan pengukuran sesuai metode yang dipilih serta mendokumentasikan kondisi saat pengukuran."
      - title: "Evaluasi dan pelaporan"
        description: "Mengevaluasi hasil terhadap acuan yang relevan dan menyusun rekomendasi pengendalian."
  - component: document-list
    id: hasil-layanan
    title: "Hasil yang diterima"
    intro: "Dokumen keluaran disesuaikan dengan ruang lingkup dan kegiatan yang benar-benar dilaksanakan."
    items:
      - name: "Laporan pemeriksaan gelombang radio gelombang mikro"
        purpose: "Memuat tujuan, ruang lingkup, metode, instrumen, lokasi, waktu, kondisi lapangan, dan hasil."
      - name: "Rekapitulasi hasil pengukuran"
        purpose: "Menyajikan hasil per titik, area, tugas, atau kelompok pekerja sesuai parameter yang diperiksa."
      - name: "Dokumentasi kondisi lapangan"
        purpose: "Mencatat sumber, kondisi operasi, posisi pekerja, dan faktor yang memengaruhi interpretasi."
      - name: "Rekomendasi pengendalian"
        purpose: "Saran tindak lanjut sesuai hasil evaluasi, prioritas risiko, dan batas kewenangan layanan."
  - component: faq
    id: faq-gelombang-radio-gelombang-mikro
    heading: "Pertanyaan umum tentang gelombang radio gelombang mikro"
    items:
      - question: "Apakah semua antena Wi-Fi atau telepon seluler harus diuji?"
        answer: "Tidak otomatis. Kebutuhan pengukuran ditentukan dari identifikasi sumber, frekuensi, daya, konfigurasi, jarak pekerja, dan skenario pajanan. Perangkat konsumen tidak boleh langsung disamakan dengan pemancar industri berdaya tinggi."
      - question: "Mengapa frekuensi harus diketahui sebelum pengukuran?"
        answer: "Karena rentang frekuensi menentukan besaran yang relevan, jenis probe, karakteristik medan, serta acuan evaluasi. Satu alat tidak selalu cocok untuk semua frekuensi."
      - question: "Apa perbedaan V/m, A/m, dan mW/cm²?"
        answer: "V/m menyatakan kuat medan listrik, A/m menyatakan kuat medan magnet, sedangkan mW/cm² menyatakan densitas daya. Ketiganya bukan satuan yang dapat dipertukarkan begitu saja."
      - question: "Apakah pengukuran dilakukan saat pemancar aktif?"
        answer: "Pengukuran pajanan harus mewakili kondisi operasi yang hendak dievaluasi. Pengaturan akses dan koordinasi dengan operator sumber wajib dilakukan agar pengukuran aman."
      - question: "Apakah layanan ini mencakup radiasi pengion?"
        answer: "Tidak. Layanan ini membahas medan elektromagnetik frekuensi radio dan gelombang mikro, bukan sinar-X, gamma, atau sumber radiasi pengion lainnya."
  - component: source-links
    id: referensi
    title: "Referensi dan dasar teknis"
    intro: "Rujukan regulasi dan teknis untuk penentuan ruang lingkup, metode, evaluasi, serta pengendalian."
    items:
      - label: "Permenaker Nomor 5 Tahun 2018 — JDIH Kemnaker"
        url: "https://jdih.kemnaker.go.id/asset/data_puu/Permen_5_2018.pdf"
        description: "Definisi frekuensi radio/mikro, Pasal 12, dan Lampiran 1 bagian E."
      - label: "ICNIRP — RF EMF Guidelines 2020 (100 kHz–300 GHz)"
        url: "https://www.icnirp.org/en/publications/article/rf-guidelines-2020.html"
        description: "Panduan pembatasan pajanan medan elektromagnetik frekuensi radio dan dasar dosimetri."
      - label: "ICNIRP — Electromagnetic Fields: Frequencies"
        url: "https://www.icnirp.org/en/frequencies/electromagnetic-fields/index.html"
        description: "Pengelompokan spektrum medan elektromagnetik dan panduan proteksi menurut rentang frekuensi."
  - component: note
    id: batasan-layanan
    variant: info
    title: "Penetapan ruang lingkup dan kewenangan"
    text: "Parameter, metode, titik pengukuran, dan acuan ditentukan berdasarkan sumber bahaya serta ketentuan yang berlaku. Hasil menggambarkan kondisi pada waktu, lokasi, dan aktivitas yang diperiksa; hasil tidak otomatis mewakili area atau kondisi lain. Diagnosis medis, sertifikasi, dan keputusan administratif hanya dilakukan oleh pihak yang memiliki kewenangan sesuai ketentuan."
  - component: service-list
    id: layanan-induk
    heading: "Layanan induk"
    description: "Kembali ke layanan Faktor Fisika untuk melihat seluruh parameter pemeriksaan."
    variant: listing
    columns: 2
    parent: faktor-fisika
---
