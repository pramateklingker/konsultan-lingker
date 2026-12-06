# Desain: CTA Kontekstual Layanan

- **Tujuan:** CTA sebelum footer lebih relevan untuk pengunjung, menyebut layanan yang sedang dibaca atau layanan yang terkait dengan artikel/panduan, dan dapat ditautkan melalui ID stabil.
- **Pendekatan dipilih:** Teks CTA dibuat otomatis dari data layanan, dengan field frontmatter opsional untuk override copy bila diperlukan. Ini menghindari pengulangan teks untuk semua layanan sambil tetap menyediakan fleksibilitas.
- **Perilaku:** Halaman layanan menampilkan CTA menuju halaman layanan tersebut. Artikel/panduan yang memiliki relasi aktif ke layanan menampilkan CTA kontekstual menuju layanan terkait; tanpa relasi layanan yang valid, gunakan CTA umum yang sudah ada. Section CTA menggunakan `id` tetap `cta-layanan`.
- **Batasan/non-tujuan:** Jangan menambah klaim layanan yang tidak didukung; jangan mengganti CTA lain atau mengubah struktur konten di luar CTA sebelum footer. Pertahankan aturan Frontmatter & Blocks: teks UI berasal dari konfigurasi atau frontmatter, bukan literal baru di theme.
- **Keputusan implementasi tersisa:** Nama field override serta komponen bersama ditentukan saat perencanaan berdasarkan pola repo. Build `npm run build` wajib lulus.
