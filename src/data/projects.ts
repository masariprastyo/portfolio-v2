import type { Lang } from './site';
type Text = Record<Lang, string>;

// Terminal tempat Nusantara TOS diimplementasikan. side = letak label pada peta.
export const terminals: { name: string; at: [number, number]; as: 'qa' | 'ba'; side: 'left' | 'right' | 'top' | 'bottom' }[] = [
  { name: 'Pantoloan', at: [119.86, -0.71], as: 'ba', side: 'right' },
  { name: 'Banjarmasin', at: [114.56, -3.32], as: 'ba', side: 'bottom' },
  { name: 'Pontianak', at: [109.34, -0.02], as: 'qa', side: 'right' },
  { name: 'Panjang', at: [105.32, -5.47], as: 'qa', side: 'left' },
  { name: 'Palembang', at: [104.78, -2.98], as: 'qa', side: 'right' },
  { name: 'Teluk Bayur', at: [100.37, -1.0], as: 'qa', side: 'left' },
  { name: 'Jambi', at: [103.67, -1.53], as: 'qa', side: 'right' },
  { name: 'Kupang', at: [123.53, -10.2], as: 'qa', side: 'right' },
  { name: 'Bitung', at: [125.2, 1.44], as: 'qa', side: 'right' },
  { name: 'Jayapura', at: [140.71, -2.54], as: 'qa', side: 'left' },
  { name: 'Sorong', at: [131.25, -0.88], as: 'qa', side: 'top' },
];

// Semua proyek selama menjadi BA. `page` = nama file di src/content/projects, kalau ada halamannya.
export const baProjects: { title: Text; page?: string; items: Text[] }[] = [
  {
    title: { id: 'Implementasi Nusantara TOS', en: 'Nusantara TOS implementation' },
    items: [
      { id: 'Pantoloan (Praya, Palapa, Parama)', en: 'Pantoloan (Praya, Palapa, Parama)' },
      { id: 'Banjarmasin (Praya, Palapa, Parama)', en: 'Banjarmasin (Praya, Palapa, Parama)' },
    ],
  },
  {
    title: { id: 'Kepabeanan', en: 'Customs' },
    page: 'kepabeanan',
    items: [
      { id: 'Ideation Customs Module', en: 'Customs Module ideation' },
      { id: 'Implementasi CEISA 4.0, TP 2 Internasional', en: 'CEISA 4.0 implementation, TP 2 Internasional' },
      { id: 'Implementasi CEISA 4.0, Pontianak', en: 'CEISA 4.0 implementation, Pontianak' },
      { id: 'Implementasi CEISA 4.0, Makassar', en: 'CEISA 4.0 implementation, Makassar' },
      { id: 'Implementasi CEISA 4.0, Banjarmasin', en: 'CEISA 4.0 implementation, Banjarmasin' },
      { id: 'Change request sinkronisasi BC di Parama dan Praya', en: 'Change request for BC sync in Parama and Praya' },
    ],
  },
  {
    title: { id: 'Integrasi sistem', en: 'System integration' },
    page: 'aplikasi-pendukung-operasional',
    items: [
      { id: 'Integrasi Pelindo Hub', en: 'Pelindo Hub integration' },
      { id: 'Integrasi pembayaran host-to-host Praya dengan mitra', en: 'Host-to-host payment integration between Praya and a partner' },
      { id: 'Integrasi data dengan Kafka', en: 'Data integration with Kafka' },
    ],
  },
  {
    title: { id: 'Operasional terminal', en: 'Terminal operations' },
    page: 'aplikasi-pendukung-operasional',
    items: [
      { id: 'Waiting Area Belawan', en: 'Belawan Waiting Area' },
      { id: 'Implementasi VGM Makassar', en: 'VGM implementation, Makassar' },
    ],
  },
  {
    title: { id: 'Tarif', en: 'Tariffs' },
    page: 'konfigurasi-tarif-terminal',
    items: [
      { id: 'Tarif Event', en: 'Event tariff' },
      { id: 'Fuel Surcharge (FS)', en: 'Fuel Surcharge (FS)' },
    ],
  },
  {
    title: { id: 'Pengembangan Praya dan Parama', en: 'Praya and Parama development' },
    items: [
      { id: 'Ideation Praya', en: 'Praya ideation' },
      { id: 'WhatsApp OTP di Parama', en: 'WhatsApp OTP in Parama' },
      { id: 'Verifikasi email di Parama', en: 'Email verification in Parama' },
    ],
  },
];
