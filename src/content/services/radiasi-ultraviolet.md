---
id: 30
ulid: "01MFXK3F5K9X4Q8N2R6T7V0W4D"
type: service
slug: radiasi-ultraviolet
parent: faktor-fisika
title: "Pemeriksaan dan Pengukuran Radiasi Ultraviolet di Tempat Kerja"
description: "Penilaian pajanan radiasi ultraviolet (UV) dari proses pengelasan, lampu germisida, UV curing, dan sumber buatan lain dengan mempertimbangkan panjang gelombang, iradiasi efektif, jarak, arah, serta durasi pajanan pekerja."
serviceArea: ["Indonesia"]
pubDate: 2026-12-07T01:45:04Z
updatedDate: "2026-12-07T02:01:37Z"
draft: false
image: "/images/illustrations/riksa-uji-k3.svg"
imageAlt: "Pemeriksaan radiasi ultraviolet di lingkungan kerja"
socialImage: "/images/social/riksa-uji-k3.webp"
serviceCategory: k3-lingkungan-kerja
order: 5
status: active
eyebrow: "Faktor Fisika · Radiasi Ultraviolet di Tempat Kerja"
blocks:
  - component: glossary
    id: glosarium-radiasi-ultraviolet
    heading: "Memahami radiasi ultraviolet"
    items:
      - term: "Radiasi ultraviolet (UV)"
        definition: "Radiasi elektromagnetik dengan panjang gelombang 180–400 nm menurut definisi Permenaker 5/2018. Pajanan dapat berasal dari sumber alami maupun buatan."
      - term: "UVA, UVB, dan UVC"
        definition: "Pembagian spektrum UV berdasarkan panjang gelombang. Perbedaan spektrum memengaruhi interaksi biologis dan kebutuhan pemilihan instrumen serta proteksi."
      - term: "Iradiasi"
        definition: "Daya radiasi yang diterima per satuan luas, yang pada pengukuran UV dapat dinyatakan dalam W/m² atau mW/cm²."
      - term: "Iradiasi efektif (effective irradiance)"
        definition: "Iradiasi yang telah diberi pembobotan spektral sesuai respons bahaya biologis yang digunakan pada metode evaluasi. Besaran ini tidak sama dengan pembacaan UV tanpa pembobotan."
      - term: "Radiometer UV"
        definition: "Instrumen untuk mengukur intensitas atau iradiasi UV. Respons spektral alat dan rentang panjang gelombangnya harus sesuai dengan sumber dan tujuan pemeriksaan."
      - term: "Pajanan optik"
        definition: "Pajanan yang dipengaruhi spektrum, intensitas, waktu, jarak, sudut datang, pantulan, dan bagian tubuh yang terpapar."
  - component: section
    id: kebutuhan
    heading: "Mengapa radiasi ultraviolet perlu diperiksa?"
    content:
      - type: p
        text: "Radiasi UV dapat menyebabkan efek pada mata dan kulit, termasuk fotokeratitis atau peradangan kornea akibat pajanan akut serta eritema atau kerusakan kulit. Risiko bergantung pada spektrum, intensitas, durasi, jarak, dan apakah pekerja melihat atau berada di dekat sumber tanpa pelindung."
      - type: p
        text: "Sumber di tempat kerja meliputi busur las, lampu UV untuk curing atau pengeringan, lampu germisida UVC, peralatan inspeksi fluoresen, proses fotokimia, serta paparan matahari pada pekerjaan luar ruang. Setiap sumber memiliki spektrum dan pola operasi yang berbeda."
      - type: p
        text: "Pemeriksaan tidak cukup hanya menyatakan ada atau tidak ada lampu UV. Penilaian harus mengetahui panjang gelombang dan respons spektral alat ukur, mengukur pada posisi pekerja, serta mengaitkan intensitas dengan lama pajanan. Pengukuran UV tanpa pembobotan tidak boleh langsung dibandingkan dengan NAB iradiasi efektif."
  - component: feature-card-grid
    id: sumber-dan-kondisi
    title: "Sumber dan kondisi yang perlu diperhatikan"
    columns: 2
    items:
      - title: "Pengelasan busur"
        description: "SMAW, MIG/MAG, TIG, plasma cutting, dan proses lain yang menghasilkan radiasi UV dari busur."
      - title: "Lampu germisida UVC"
        description: "Sistem disinfeksi udara atau permukaan, kabinet sterilisasi, dan lampu UV-C yang dapat memancarkan radiasi berbahaya bila akses tidak dikendalikan."
      - title: "UV curing dan proses industri"
        description: "Lampu curing tinta, coating, perekat, resin, proses fotopolimerisasi, serta peralatan pengering UV."
      - title: "Inspeksi dan pengujian"
        description: "Lampu UV untuk fluorescent penetrant inspection, deteksi kebocoran, dan pemeriksaan material."
      - title: "Pekerjaan luar ruang"
        description: "Paparan matahari yang dipengaruhi waktu, cuaca, refleksi permukaan, dan lama pekerjaan."
      - title: "Permukaan reflektif dan tata letak"
        description: "Logam mengkilap, dinding atau permukaan reflektif, posisi operator, jarak, dan garis pandang terhadap sumber."
  - component: section
    id: parameter-penilaian
    heading: "Apa yang dinilai dalam pemeriksaan?"
    content:
      - type: p
        text: "Parameter ditentukan berdasarkan sumber, karakteristik pekerjaan, pola pajanan, dan tujuan evaluasi. Unsur utama yang dapat dinilai meliputi:"
      - type: list
        items:
          - "Rentang panjang gelombang sumber dan karakter spektral UV (UVA, UVB, UVC) yang relevan."
          - "Iradiasi UV dan/atau iradiasi efektif sesuai respons spektral serta metode evaluasi yang digunakan."
          - "Durasi pajanan aktual per tugas, jarak pekerja dari sumber, arah paparan, sudut pandang, dan bagian tubuh yang terpapar."
          - "Kondisi sumber: tipe lampu/proses, daya, umur lampu, mode operasi, enclosure, pelindung, dan kondisi pemeliharaan."
          - "Pantulan dari permukaan sekitar, kemungkinan pajanan tidak langsung, serta efektivitas tirai atau pelindung UV."
  - component: comparison-table
    id: acuan-teknis
    title: "Contoh batas iradiasi efektif UV pada Lampiran Permenaker 5/2018"
    intro: "Lampiran menetapkan waktu pemaparan harian yang diperkenankan berdasarkan iradiasi efektif. Beberapa nilai ringkas berikut menunjukkan hubungan antara durasi dan besaran iradiasi efektif."
    headers: ["Masa pemaparan per hari","Iradiasi efektif (mW/cm²)"]
    rows:
      - ["8 jam","0,0001"]
      - ["4 jam","0,0002"]
      - ["1 jam","0,0008"]
      - ["30 menit","0,0017"]
      - ["15 menit","0,0033"]
      - ["5 menit","0,01"]
      - ["1 menit","0,05"]
      - ["1 detik","3"]
    note: "Lampiran lengkap memuat lebih banyak interval waktu. Nilai hanya dapat digunakan untuk besaran iradiasi efektif yang sesuai; jangan membandingkan langsung pembacaan irradiance spektral tanpa pembobotan dengan tabel ini."
  - component: section
    id: metode-pemeriksaan
    heading: "Bagaimana pemeriksaan dilakukan?"
    content:
      - type: p
        text: "Identifikasi sumber UV, spesifikasi lampu/proses, rentang panjang gelombang, daya, pola operasi, dan pekerja yang berada pada jalur pajanan."
      - type: p
        text: "Tentukan tujuan pengukuran dan jenis respons spektral yang perlu dievaluasi. Pilih radiometer UV dengan respons spektral, rentang, dan kalibrasi yang sesuai; sensor UV umum tidak selalu sesuai untuk semua sumber."
      - type: p
        text: "Tentukan titik pengukuran pada posisi mata atau kulit pekerja yang relevan, termasuk jarak dan orientasi terhadap sumber serta potensi pantulan. Untuk pengelasan, koordinasikan kondisi proses dan penggunaan tirai pelindung."
      - type: p
        text: "Lakukan pengukuran pada kondisi sumber aktif yang mewakili pajanan, tanpa menempatkan petugas pada jalur paparan yang tidak terlindungi. Catat panjang gelombang atau respons alat, iradiasi, jarak, durasi, dan konfigurasi pelindung."
      - type: p
        text: "Evaluasi iradiasi efektif terhadap tabel waktu pemaparan Permenaker 5/2018 Lampiran 1 bagian G. Jelaskan metode pembobotan, satuan, waktu pajanan, dan keterbatasan alat dalam laporan."
  - component: section
    id: pengendalian
    heading: "Arah pengendalian dan tindak lanjut"
    content:
      - type: p
        text: "Rekomendasi disusun mengikuti sumber dan hasil evaluasi, dengan mengutamakan penghilangan bahaya, substitusi, dan rekayasa teknis sebelum mengandalkan pengaturan kerja atau APD."
      - type: list
        items:
          - "Hilangkan sumber UV yang tidak diperlukan atau pilih proses alternatif dengan emisi UV lebih rendah bila layak."
          - "Gunakan enclosure, interlock, tirai las yang sesuai, penutup lampu, dan shielding yang dirancang untuk spektrum UV terkait."
          - "Atur tata letak dan jarak aman antara sumber dengan pekerja; cegah garis pandang langsung dan pantulan ke area kerja."
          - "Batasi waktu pajanan dan akses ke area sumber UV; terapkan prosedur kerja khusus untuk penggantian atau pemeliharaan lampu."
          - "Sediakan pelindung mata/wajah dan pakaian yang sesuai dengan panjang gelombang serta karakter sumber. Kacamata biasa tidak otomatis memberikan proteksi UV yang memadai."
          - "Berikan pelatihan tentang bahaya UV, tanda peringatan, prosedur isolasi sumber, serta pemeriksaan kondisi tirai dan pelindung."
  - component: checklist-card
    id: persiapan-data
    title: "Data yang perlu disiapkan perusahaan"
    description: "Informasi awal membantu menentukan ruang lingkup, titik pengukuran, dan kondisi kerja yang representatif."
    items:
      - label: "Inventaris sumber UV"
        detail: "Jenis proses/lampu, spesifikasi, panjang gelombang, daya, umur lampu, dan mode operasi."
        required: true
      - label: "Denah dan posisi pekerja"
        detail: "Lokasi sumber, jarak operator, arah pandang, tirai, enclosure, dan permukaan reflektif."
        required: true
      - label: "Uraian tugas dan durasi"
        detail: "Waktu proses aktif, frekuensi pekerjaan, durasi berada di dekat sumber, serta pola shift."
        required: true
      - label: "Dokumen proteksi UV"
        detail: "Spesifikasi tirai las, enclosure, interlock, kacamata/face shield, dan prosedur kerja."
        required: true
      - label: "Data pengukuran sebelumnya"
        detail: "Jenis radiometer, respons spektral, kalibrasi, lokasi, kondisi sumber, dan hasil."
      - label: "Koordinasi keselamatan"
        detail: "PIC proses, izin kerja, APD, pengaturan sumber aktif, dan pengamanan area."
        required: true
    note: "Daftar akhir disesuaikan dengan parameter, metode, dan kondisi aktual tempat kerja."
  - component: process-timeline
    id: tahapan-pemeriksaan
    title: "Tahapan pemeriksaan radiasi ultraviolet"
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
      - name: "Laporan pemeriksaan radiasi ultraviolet"
        purpose: "Memuat tujuan, ruang lingkup, metode, instrumen, lokasi, waktu, kondisi lapangan, dan hasil."
      - name: "Rekapitulasi hasil pengukuran"
        purpose: "Menyajikan hasil per titik, area, tugas, atau kelompok pekerja sesuai parameter yang diperiksa."
      - name: "Dokumentasi kondisi lapangan"
        purpose: "Mencatat sumber, kondisi operasi, posisi pekerja, dan faktor yang memengaruhi interpretasi."
      - name: "Rekomendasi pengendalian"
        purpose: "Saran tindak lanjut sesuai hasil evaluasi, prioritas risiko, dan batas kewenangan layanan."
  - component: faq
    id: faq-radiasi-ultraviolet
    heading: "Pertanyaan umum tentang radiasi ultraviolet"
    items:
      - question: "Apakah semua lampu UV memiliki risiko yang sama?"
        answer: "Tidak. Risiko dipengaruhi panjang gelombang, intensitas, durasi, jarak, dan desain lampu. Lampu UVA, UVB, dan UVC tidak boleh dianggap setara."
      - question: "Apakah lampu UVC untuk disinfeksi aman bagi pekerja?"
        answer: "Tidak bila pekerja menerima pajanan langsung yang tidak terkendali. Sistem UVC perlu dirancang dengan enclosure, interlock, atau pengaturan operasi yang mencegah paparan manusia."
      - question: "Apakah pengukuran UV cukup memakai lux meter?"
        answer: "Tidak. Lux meter mengukur pencahayaan tampak dan tidak dirancang untuk mengukur iradiasi UV. Pemeriksaan memerlukan radiometer dengan respons spektral yang sesuai."
      - question: "Mengapa iradiasi efektif berbeda dari iradiasi biasa?"
        answer: "Iradiasi efektif memperhitungkan pembobotan spektral terhadap respons biologis yang digunakan. Perbandingan dengan NAB harus memakai besaran dan metode yang sepadan."
      - question: "Apakah pekerja luar ruang juga dapat menerima pajanan UV?"
        answer: "Ya. Paparan matahari merupakan sumber UV alami. Evaluasi dan pengendalian mempertimbangkan waktu kerja, kondisi lingkungan, refleksi permukaan, pakaian, pelindung mata, dan pengaturan aktivitas."
  - component: source-links
    id: referensi
    title: "Referensi dan dasar teknis"
    intro: "Rujukan regulasi dan teknis untuk penentuan ruang lingkup, metode, evaluasi, serta pengendalian."
    items:
      - label: "Permenaker Nomor 5 Tahun 2018 — JDIH Kemnaker"
        url: "https://jdih.kemnaker.go.id/asset/data_puu/Permen_5_2018.pdf"
        description: "Definisi UV, Pasal 13, dan Lampiran 1 bagian G mengenai waktu pemaparan UV."
      - label: "ICNIRP — Ultraviolet Radiation (100–400 nm)"
        url: "https://www.icnirp.org/en/frequencies/uv/ultraviolet.html"
        description: "Panduan proteksi UV untuk pekerja luar ruang dan pekerja yang menggunakan sumber UV buatan."
      - label: "ICNIRP — UV Guidelines"
        url: "https://www.icnirp.org/en/publications/uv-guidelines.html"
        description: "Panduan pembatasan pajanan radiasi ultraviolet dan dasar evaluasi biologis."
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
