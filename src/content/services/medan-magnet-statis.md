---
id: 31
ulid: "01MFXK3F5K9X4Q8N2R6T7V0W4E"
type: service
slug: medan-magnet-statis
parent: faktor-fisika
title: "Pemeriksaan dan Pengukuran Medan Magnet Statis di Tempat Kerja"
description: "Evaluasi pajanan medan magnet statis pada fasilitas dan peralatan yang menghasilkan medan magnet kuat, dengan pemetaan intensitas, posisi pekerja, jarak, durasi, serta kondisi operasi."
serviceArea: ["Indonesia"]
pubDate: 2026-12-07T00:30:00Z
updatedDate: "2026-12-07T01:15:00Z"
draft: false
image: "/images/illustrations/riksa-uji-k3.svg"
imageAlt: "Pemeriksaan medan magnet statis di lingkungan kerja"
socialImage: "/images/social/riksa-uji-k3.webp"
serviceCategory: k3-lingkungan-kerja
order: 6
status: active
eyebrow: "Faktor Fisika · Medan Magnet Statis di Tempat Kerja"
blocks:
  - component: glossary
    id: glosarium-medan-magnet-statis
    heading: "Memahami medan magnet statis"
    items:
      - term: "Medan magnet statis"
        definition: "Medan magnet yang tidak berubah terhadap waktu atau berubah sangat lambat dalam konteks pengukuran, dengan frekuensi 0 Hz. Dalam lingkungan kerja dapat dijumpai di sekitar magnet permanen kuat, elektromagnet arus searah, atau sistem MRI."
      - term: "Kerapatan fluks magnetik"
        definition: "Besaran medan magnet yang lazim dinyatakan dalam tesla (T) atau millitesla (mT). Pengukuran memerlukan probe yang sesuai rentang dan orientasi."
      - term: "Gaussmeter / teslameter"
        definition: "Instrumen untuk mengukur medan magnet. Pemilihan sensor, rentang, resolusi, dan orientasi harus sesuai intensitas dan geometri medan."
      - term: "Pemetaan medan"
        definition: "Pengukuran pada beberapa posisi dan jarak untuk menggambarkan distribusi medan di area kerja serta menentukan zona yang memerlukan pembatasan."
      - term: "Pajanan statis"
        definition: "Pajanan yang dipengaruhi intensitas medan, bagian tubuh, jarak, waktu berada di area, serta gerakan pekerja di dalam medan."
      - term: "Peralatan medis implan"
        definition: "Perangkat elektronik atau implan feromagnetik tertentu dapat sensitif terhadap medan magnet. Risiko keselamatan bagi pengguna implan memerlukan penilaian khusus dan pengaturan akses."
  - component: section
    id: kebutuhan
    heading: "Mengapa medan magnet statis perlu diperiksa?"
    content:
      - type: p
        text: "Medan magnet statis yang kuat dapat ditemukan pada sistem MRI, magnet permanen industri, pemisah magnetik, elektromagnet arus searah, fasilitas riset, serta proses tertentu yang menggunakan medan magnet kuat. Kebanyakan peralatan listrik umum menghasilkan medan yang berubah terhadap waktu, sehingga tidak boleh otomatis diklasifikasikan sebagai medan magnet statis."
      - type: p
        text: "Pada medan statis yang kuat, gerakan pekerja melintasi medan dapat menimbulkan sensasi sementara seperti vertigo atau mual. Medan juga dapat menimbulkan bahaya proyektil pada benda feromagnetik dan risiko khusus bagi pekerja yang menggunakan perangkat medis implan sensitif."
      - type: p
        text: "Pengukuran perlu membedakan medan statis dari medan frekuensi rendah atau frekuensi radio. Pemetaan intensitas dan gradien medan, posisi tubuh, lintasan pergerakan, serta area akses penting untuk menentukan langkah pengendalian yang tepat."
  - component: feature-card-grid
    id: sumber-dan-kondisi
    title: "Sumber dan kondisi yang perlu diperhatikan"
    columns: 2
    items:
      - title: "Sistem MRI dan magnet superkonduktor"
        description: "Ruang MRI, area servis magnet, ruang riset magnetik, dan fasilitas dengan magnet berintensitas tinggi."
      - title: "Magnet permanen industri"
        description: "Magnetic separator, magnetic chuck, lifting magnet, magnetisasi/de-magnetisasi, dan sistem penanganan material."
      - title: "Elektromagnet arus searah"
        description: "Peralatan laboratorium, proses industri, sistem uji material, dan perangkat elektromagnet yang menghasilkan medan statis."
      - title: "Area penyimpanan dan perawatan"
        description: "Zona penyimpanan magnet kuat, area perakitan, pemeliharaan, dan jalur perpindahan komponen."
      - title: "Benda feromagnetik dan perangkat implan"
        description: "Perkakas, tabung gas, troli, benda logam yang dapat tertarik, serta perangkat medis implan yang sensitif."
      - title: "Pola gerak pekerja"
        description: "Pekerja yang bergerak cepat melintasi medan, berada dekat bore magnet, atau melakukan tugas berulang di zona medan."
  - component: section
    id: parameter-penilaian
    heading: "Apa yang dinilai dalam pemeriksaan?"
    content:
      - type: p
        text: "Parameter ditentukan berdasarkan sumber, karakteristik pekerjaan, pola pajanan, dan tujuan evaluasi. Unsur utama yang dapat dinilai meliputi:"
      - type: list
        items:
          - "Kerapatan fluks magnetik (T atau mT) pada titik dan ketinggian yang relevan dengan posisi pekerja."
          - "Distribusi medan dan gradien spasial, termasuk nilai pada area kerja, jalur akses, batas zona, dan lokasi pemeliharaan."
          - "Karakteristik sumber: magnet permanen atau elektromagnet, kekuatan nominal, konfigurasi, kondisi operasi, dan geometri medan."
          - "Posisi dan bagian tubuh yang terpapar, jarak dari sumber, durasi berada di zona, serta kecepatan gerakan melintasi medan."
          - "Kondisi lingkungan dan risiko terkait: benda feromagnetik, akses pengguna implan, serta peralatan medis atau elektronik sensitif."
  - component: comparison-table
    id: acuan-teknis
    title: "Kategori NAB medan magnet statis pada Lampiran Permenaker 5/2018"
    intro: "Tabel regulasi menyajikan kadar tertinggi diperkenankan menurut kategori bagian tubuh dan kondisi kerja. Nilai berikut harus ditafsirkan sesuai definisi kategori pada lampiran."
    headers: ["Kategori pajanan","Kadar tertinggi diperkenankan"]
    rows:
      - ["Seluruh tubuh — tempat kerja umum","2 T"]
      - ["Seluruh tubuh — pekerja khusus dan lingkungan kerja terkendali","8 T"]
      - ["Anggota gerak (limbs)","20 T"]
      - ["Pengguna peralatan medis elektronik","0,5 T"]
    note: "Angka 0,5 T untuk pengguna peralatan medis elektronik merupakan kategori khusus dalam lampiran, bukan batas umum untuk seluruh pekerja. Evaluasi fasilitas MRI dan pekerja dengan implan memerlukan penilaian keselamatan khusus; jangan menyederhanakan tabel ini menjadi satu ambang universal."
  - component: section
    id: metode-pemeriksaan
    heading: "Bagaimana pemeriksaan dilakukan?"
    content:
      - type: p
        text: "Identifikasi sumber dan konfirmasi apakah medan yang dinilai benar-benar statis (0 Hz), bukan medan listrik/magnet frekuensi rendah atau RF. Tinjau spesifikasi peralatan dan konfigurasi magnet."
      - type: p
        text: "Tentukan instrumen gaussmeter/teslameter dan probe yang sesuai rentang, resolusi, orientasi sumbu, serta kondisi medan. Periksa status kalibrasi dan lakukan pemeriksaan fungsi sebelum pengukuran."
      - type: p
        text: "Susun grid atau titik ukur pada posisi pekerja, jalur akses, jarak bertahap dari sumber, serta lokasi tugas dan pemeliharaan. Pengukuran perlu mempertimbangkan gradien medan yang dapat berubah tajam terhadap jarak."
      - type: p
        text: "Lakukan pemetaan pada kondisi magnet beroperasi sesuai skenario yang aman. Catat nilai medan, arah/sumbu sensor, jarak, tinggi, posisi, waktu, dan status peralatan."
      - type: p
        text: "Bandingkan hasil dengan NAB medan magnet statis Lampiran Permenaker 5/2018 bagian H dan acuan teknis relevan. Evaluasi kategori pekerja/area secara cermat; batas untuk seluruh tubuh, anggota gerak, dan pengguna perangkat medis tidak boleh dipertukarkan."
  - component: section
    id: pengendalian
    heading: "Arah pengendalian dan tindak lanjut"
    content:
      - type: p
        text: "Rekomendasi disusun mengikuti sumber dan hasil evaluasi, dengan mengutamakan penghilangan bahaya, substitusi, dan rekayasa teknis sebelum mengandalkan pengaturan kerja atau APD."
      - type: list
        items:
          - "Hilangkan atau nonaktifkan sumber medan ketika tidak diperlukan dan bila prosedur operasi memungkinkan."
          - "Gunakan shielding atau desain teknis yang sesuai untuk sumber dan konfigurasi medan; efektivitasnya perlu diverifikasi dengan pengukuran."
          - "Tetapkan zona eksklusi dan pembatas akses berdasarkan peta medan, pasang tanda peringatan, serta kendalikan benda feromagnetik yang dapat menjadi proyektil."
          - "Atur jarak aman, jalur pergerakan, dan kecepatan gerak saat melintasi medan kuat sesuai penilaian risiko dan panduan teknis."
          - "Atur prosedur khusus bagi pekerja dengan implan medis atau perangkat elektronik sensitif melalui penilaian yang menjaga kerahasiaan dan mengikuti arahan medis/otoritas fasilitas."
          - "Lakukan pengukuran ulang setelah perubahan magnet, shielding, tata letak, atau prosedur operasi."
  - component: checklist-card
    id: persiapan-data
    title: "Data yang perlu disiapkan perusahaan"
    description: "Informasi awal membantu menentukan ruang lingkup, titik pengukuran, dan kondisi kerja yang representatif."
    items:
      - label: "Inventaris sumber magnet"
        detail: "Jenis magnet, kekuatan nominal, spesifikasi teknis, konfigurasi, dan status operasi."
        required: true
      - label: "Denah fasilitas dan akses"
        detail: "Lokasi sumber, batas area, jalur pekerja, ruang servis, dan zona yang dapat dimasuki."
        required: true
      - label: "Uraian tugas dan pola pergerakan"
        detail: "Aktivitas pekerja, posisi tubuh, durasi berada di zona, dan pola melintasi medan."
        required: true
      - label: "Prosedur keselamatan fasilitas"
        detail: "Zona eksklusi, kontrol benda feromagnetik, tanda peringatan, serta prosedur keadaan darurat."
        required: true
      - label: "Informasi perangkat medis sensitif"
        detail: "Prosedur skrining dan pengaturan akses bagi pengguna implan atau perangkat elektronik medis, tanpa meminta data medis yang tidak diperlukan."
      - label: "Data pengukuran sebelumnya"
        detail: "Peta medan, jenis probe, orientasi, titik ukur, kondisi magnet, dan hasil."
    note: "Daftar akhir disesuaikan dengan parameter, metode, dan kondisi aktual tempat kerja."
  - component: process-timeline
    id: tahapan-pemeriksaan
    title: "Tahapan pemeriksaan medan magnet statis"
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
      - name: "Laporan pemeriksaan medan magnet statis"
        purpose: "Memuat tujuan, ruang lingkup, metode, instrumen, lokasi, waktu, kondisi lapangan, dan hasil."
      - name: "Rekapitulasi hasil pengukuran"
        purpose: "Menyajikan hasil per titik, area, tugas, atau kelompok pekerja sesuai parameter yang diperiksa."
      - name: "Dokumentasi kondisi lapangan"
        purpose: "Mencatat sumber, kondisi operasi, posisi pekerja, dan faktor yang memengaruhi interpretasi."
      - name: "Rekomendasi pengendalian"
        purpose: "Saran tindak lanjut sesuai hasil evaluasi, prioritas risiko, dan batas kewenangan layanan."
  - component: faq
    id: faq-medan-magnet-statis
    heading: "Pertanyaan umum tentang medan magnet statis"
    items:
      - question: "Apakah medan magnet statis sama dengan medan dari kabel listrik?"
        answer: "Tidak selalu. Kabel listrik AC umumnya menghasilkan medan yang berubah terhadap waktu. Medan magnet statis memiliki frekuensi 0 Hz. Klasifikasi dan instrumen pengukuran harus sesuai jenis medan."
      - question: "Apakah semua tempat kerja perlu mengukur medan magnet statis?"
        answer: "Tidak. Pemeriksaan ditujukan pada tempat kerja yang memiliki sumber medan magnet statis yang relevan, terutama magnet kuat atau peralatan khusus."
      - question: "Mengapa pengukuran harus dilakukan di beberapa jarak?"
        answer: "Intensitas dan gradien medan dapat berubah tajam menurut jarak serta posisi. Pemetaan membantu menentukan zona aman dan akses pekerja."
      - question: "Apakah hasil pengukuran otomatis menyatakan ruang MRI aman?"
        answer: "Tidak. Keselamatan MRI mencakup medan statis, medan gradien, RF, bahaya proyektil, implan, prosedur fasilitas, dan kontrol akses. Pengukuran satu parameter tidak menggantikan program keselamatan MRI."
      - question: "Bagaimana dengan pekerja yang memakai alat medis implan?"
        answer: "Akses harus ditangani melalui prosedur khusus berdasarkan jenis perangkat dan panduan fasilitas/tenaga medis yang berwenang. Jangan menggunakan satu angka umum untuk menyatakan semua implan aman."
  - component: source-links
    id: referensi
    title: "Referensi dan dasar teknis"
    intro: "Rujukan regulasi dan teknis untuk penentuan ruang lingkup, metode, evaluasi, serta pengendalian."
    items:
      - label: "Permenaker Nomor 5 Tahun 2018 — JDIH Kemnaker"
        url: "https://jdih.kemnaker.go.id/asset/data_puu/Permen_5_2018.pdf"
        description: "Definisi medan magnet statis, Pasal 14, dan Lampiran 1 bagian H."
      - label: "ICNIRP — Static Magnetic Fields (0 Hz)"
        url: "https://www.icnirp.org/en/frequencies/electromagnetic-fields/index.html"
        description: "Panduan perlindungan terhadap pajanan medan magnet statis, gerakan dalam medan kuat, dan perangkat medis implan."
      - label: "ICNIRP — Guidelines on Limits of Exposure to Static Magnetic Fields"
        url: "https://www.icnirp.org/cms/upload/publications/ICNIRPstatgdl.pdf"
        description: "Panduan batas pajanan medan magnet statis untuk pekerja dan masyarakat."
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
