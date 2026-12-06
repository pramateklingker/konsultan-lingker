export const site = {
  // Identitas resmi PT Pramatek Andal Analitika (profil perusahaan, Desember 2026).
  // Domain masih sementara dan menunggu konfirmasi domain final sebelum go-live
  // (lihat docs/PRD-MIGRASI-WEBSITE.md Bagian 1 & 12).
  name: 'Pramatek',
  legalName: 'PT Pramatek Andal Analitika',
  tagline: 'Konsultansi lingkungan, laboratorium, dan pengujian lingkungan kerja',
  description: 'Konsultansi perizinan lingkungan, pengujian laboratorium lingkungan, dan riksa uji K3 lingkungan kerja untuk industri dan fasilitas Anda.',
  whatsapp: '6282286579168',
  whatsappDisplay: '+62 822-8657-9168',
  email: 'info@pramatek.co.id',
  domain: 'https://pramatek.co.id',
  address: {
    street: 'Jl. Dr. Ratna No. 108 A',
    village: 'Jatikramat',
    city: 'Jatiasih, Kota Bekasi',
    province: 'Jawa Barat',
    postalCode: '17421',
    country: 'Indonesia',
    // Kode negara ISO 3166-1 alpha-2 untuk JSON-LD (schema.org), bukan teks UI.
    countryCode: 'ID',
    full: 'Jl. Dr. Ratna No. 108 A, Jatikramat, Jatiasih, Kota Bekasi 17421, Jawa Barat, Indonesia',
  },
} as const;
