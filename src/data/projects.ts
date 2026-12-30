import type { Lang } from './site';
type Text = Record<Lang, string>;
export type Kind = 'tos' | 'support' | 'cr';

// Lokasi pada peta: [bujur, lintang]. side = letak label.
export const places: Record<string, { at: [number, number]; side: 'left' | 'right' | 'top' | 'bottom' }> = {
  Belawan: { at: [98.69, 3.79], side: 'right' },
  'Teluk Bayur': { at: [100.37, -1.0], side: 'left' },
  Perawang: { at: [101.6, 0.66], side: 'right' },
  Jambi: { at: [103.67, -1.53], side: 'right' },
  Palembang: { at: [104.78, -2.98], side: 'right' },
  Panjang: { at: [105.32, -5.47], side: 'left' },
  Jakarta: { at: [106.88, -6.1], side: 'right' },
  Pontianak: { at: [109.34, -0.02], side: 'right' },
  Banjarmasin: { at: [114.56, -3.32], side: 'bottom' },
  Makassar: { at: [119.41, -5.12], side: 'bottom' },
  Pantoloan: { at: [119.86, -0.71], side: 'right' },
  Kendari: { at: [122.58, -3.97], side: 'right' },
  Kupang: { at: [123.53, -10.2], side: 'right' },
  Bitung: { at: [125.2, 1.44], side: 'right' },
  Ambon: { at: [128.18, -3.69], side: 'right' },
  Sorong: { at: [131.25, -0.88], side: 'top' },
  Jayapura: { at: [140.71, -2.54], side: 'left' },
};

// Tiga kelompok proyek. `page` = nama file di src/content/projects.
export const kinds: { key: Kind; page: string; name: Text }[] = [
  { key: 'tos', page: 'implementasi-nusantara-tos', name: { id: 'Implementasi Nusantara TOS', en: 'Nusantara TOS implementation' } },
  { key: 'support', page: 'aplikasi-pendukung-operasional', name: { id: 'Aplikasi pendukung operasional', en: 'Operational support applications' } },
  { key: 'cr', page: 'change-request', name: { id: 'Change request', en: 'Change requests' } },
];

interface Project { kind: Kind; group?: string; desc?: Text; name: Text; short?: string; live?: string; place?: string; everywhere?: boolean }
const same = (s: string): Text => ({ id: s, en: s });
// Hanya terminal yang go-live sejak Mei 2023. Isi: nama, bulan go-live (tahun-bulan), lokasi pada peta.
const tos = (terminal: string, live: string, place = terminal): Project => ({
  kind: 'tos', place, short: terminal, live,
  name: { id: `Nusantara TOS, ${terminal}`, en: `Nusantara TOS, ${terminal}` },
});
export const month = (live: string, lang: Lang) =>
  new Date(`${live}-15T00:00:00Z`).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const ceisa = (site: string, place = site): Project => ({
  kind: 'support', group: 'customs', place,
  name: { id: `Implementasi CEISA 4.0, ${site}`, en: `CEISA 4.0 implementation, ${site}` },
});

// Subkelompok di kartu dan halaman proyek.
export const groups: { key: string; kind: Kind; name: Text; desc: Text }[] = [
  { key: 'customs', kind: 'support', name: { id: 'Kepabeanan', en: 'Customs' }, desc: {
    id: 'Menghubungkan terminal dengan CEISA 4.0, sistem informasi Bea dan Cukai untuk dokumen dan pengawasan kepabeanan.',
    en: 'Connecting terminals to CEISA 4.0, the information system Indonesian Customs uses for documents and supervision.' } },
  { key: 'operations', kind: 'support', name: { id: 'Operasional terminal', en: 'Terminal operations' }, desc: {
    id: 'Aplikasi yang membantu kegiatan di sekitar gerbang dan lapangan terminal.',
    en: 'Applications that help the work around the terminal gate and yard.' } },
  { key: 'integration', kind: 'support', name: { id: 'Integrasi antarsistem', en: 'System integration' }, desc: {
    id: 'Membuat data berpindah langsung antarsistem, tanpa dimasukkan ulang secara manual.',
    en: 'Letting data move straight between systems, without being typed in again.' } },
  { key: 'tariff', kind: 'cr', name: { id: 'Tarif', en: 'Tariffs' }, desc: {
    id: 'Penyesuaian perhitungan tarif yang berlaku di semua terminal.',
    en: 'Changes to tariff calculation that apply to all terminals.' } },
  { key: 'data', kind: 'cr', name: { id: 'Sinkronisasi data', en: 'Data synchronization' }, desc: {
    id: 'Menjaga data yang sama tetap selaras di dua aplikasi.',
    en: 'Keeping the same data aligned across two applications.' } },
  { key: 'ideation', kind: 'cr', name: { id: 'Ideation fitur', en: 'Feature ideation' }, desc: {
    id: 'Merumuskan gagasan fitur sebelum masuk ke pengembangan.',
    en: 'Shaping feature ideas before they go into development.' } },
];

// Semua proyek. Tambahkan satu baris di sini; peta, daftar, dan jumlahnya ikut berubah.
export const projects: Project[] = [
  tos('Ambon', '2023-08'),
  tos('Pontianak', '2023-09'),
  tos('Makassar New Port (MNP)', '2023-12', 'Makassar'),
  tos('Palembang', '2023-12'),
  tos('Belawan', '2023-12'),
  tos('Panjang', '2023-12'),
  tos('Bitung', '2024-09'),
  tos('Teluk Bayur', '2024-11'),
  tos('Jambi', '2024-12'),
  tos('Kupang', '2024-12'),
  tos('Jayapura', '2025-02'),
  tos('Sorong', '2025-07'),
  tos('Pantoloan', '2025-12'),
  tos('Kendari', '2025-12'),
  tos('TP 2 Internasional', '2026-01', 'Jakarta'),
  tos('Perawang', '2026-04'),
  tos('Banjarmasin', '2026-11'),
  tos('Terminal 2 Petikemas', '2026-12', 'Jakarta'),
  ceisa('TP 2 Internasional Jakarta', 'Jakarta'), ceisa('Pontianak'), ceisa('Banjarmasin'), ceisa('Makassar'),
  { kind: 'support', group: 'customs', place: 'Panjang', name: { id: 'Customs Module, Terminal Panjang', en: 'Customs Module, Panjang terminal' },
    desc: { id: 'Modul yang menangani kebutuhan kepabeanan di Terminal Panjang.', en: 'A module covering customs needs at the Panjang terminal.' } },
  { kind: 'support', group: 'operations', place: 'Makassar', name: same('VGM, Makassar'),
    desc: { id: 'Verified Gross Mass: berat kotor peti kemas yang wajib diverifikasi sebelum dimuat ke kapal.', en: 'Verified Gross Mass: the container weight that must be verified before loading on a ship.' } },
  { kind: 'support', group: 'operations', place: 'Belawan', name: same('Waiting Area, Belawan'),
    desc: { id: 'Aplikasi pendukung untuk area tunggu di Belawan.', en: 'A support application for the waiting area in Belawan.' } },
  { kind: 'support', group: 'operations', place: 'Belawan', name: { id: 'Common Gate, Belawan', en: 'Common Gate, Belawan' },
    desc: { id: 'Aplikasi untuk gerbang yang dipakai bersama di Belawan.', en: 'An application for the shared gate in Belawan.' } },
  { kind: 'support', group: 'integration', name: { id: 'Integrasi Pelindo Hub', en: 'Pelindo Hub integration' },
    desc: { id: 'Menghubungkan aplikasi terminal dengan Pelindo Hub.', en: 'Connecting terminal applications with Pelindo Hub.' } },
  { kind: 'support', group: 'integration', name: { id: 'Integrasi pembayaran host-to-host Praya dengan mitra', en: 'Host-to-host payment integration between Praya and a partner' },
    desc: { id: 'Sistem billing Praya dan sistem mitra bertukar data pembayaran secara langsung.', en: 'The Praya billing system and a partner system exchange payment data directly.' } },
  { kind: 'support', group: 'integration', name: { id: 'Integrasi data dengan Kafka', en: 'Data integration with Kafka' },
    desc: { id: 'Kafka mengalirkan data antarsistem segera setelah ada kejadian baru.', en: 'Kafka streams data between systems as soon as something happens.' } },
  { kind: 'cr', group: 'data', place: 'Pontianak', name: { id: 'Sinkronisasi BC di Parama dan Praya, Pontianak', en: 'BC sync in Parama and Praya, Pontianak' },
    desc: { id: 'Menyelaraskan data BC antara portal pelanggan (Parama) dan billing (Praya).', en: 'Aligning BC data between the customer portal (Parama) and billing (Praya).' } },
  { kind: 'cr', group: 'tariff', everywhere: true, name: { id: 'Tarif Event, semua terminal', en: 'Event tariff, all terminals' },
    desc: { id: 'Pengaturan tarif event di sistem untuk semua terminal.', en: 'Setting up event tariffs in the system for all terminals.' } },
  { kind: 'cr', group: 'tariff', everywhere: true, name: { id: 'Tarif Fuel Surcharge (FS), semua terminal', en: 'Fuel Surcharge (FS) tariff, all terminals' },
    desc: { id: 'Penerapan komponen biaya tambahan bahan bakar pada tarif.', en: 'Applying a fuel surcharge component to the tariff.' } },
  { kind: 'cr', group: 'ideation', name: { id: 'Ideation Praya', en: 'Praya ideation' },
    desc: { id: 'Gagasan pengembangan untuk aplikasi billing Praya.', en: 'Improvement ideas for the Praya billing application.' } },
  { kind: 'cr', group: 'ideation', name: { id: 'Ideation WhatsApp OTP di Parama', en: 'WhatsApp OTP ideation for Parama' },
    desc: { id: 'Kode verifikasi sekali pakai yang dikirim lewat WhatsApp untuk pengguna portal.', en: 'One-time verification codes sent over WhatsApp to portal users.' } },
  { kind: 'cr', group: 'ideation', name: { id: 'Ideation verifikasi email di Parama', en: 'Email verification ideation for Parama' },
    desc: { id: 'Memastikan alamat email pengguna portal benar dan aktif.', en: 'Making sure portal users have a correct, active email address.' } },
];
export const byKind = (k: Kind) => projects.filter((p) => p.kind === k);
export const byPlace = (place: string) => projects.filter((p) => p.place === place);

// Terminal Nusantara TOS dikelompokkan per tahun go-live.
export const byYear = () => {
  const years = [...new Set(byKind('tos').map((p) => p.live!.slice(0, 4)))].sort();
  return years.map((year) => ({ year, items: byKind('tos').filter((p) => p.live!.startsWith(year)) }));
};
// Rute tur peta: terminal menurut tanggal go-live. Urutan baris di atas sudah kronologis,
// jadi terminal pada bulan yang sama mengikuti urutan daftarnya.
export const voyage = () => byKind('tos').filter((p) => p.live && p.place).sort((a, b) => a.live!.localeCompare(b.live!));
export const byGroup = (key: string) => projects.filter((p) => p.group === key);

export const apps: { name: string; role: Text; desc: Text }[] = [
  { name: 'Palapa', role: { id: 'Operasional terminal', en: 'Terminal operations' }, desc: { id: 'Sistem inti untuk kegiatan peti kemas di terminal.', en: 'The core system for container activity in the terminal.' } },
  { name: 'Praya', role: { id: 'Billing', en: 'Billing' }, desc: { id: 'Menghitung dan menagih layanan terminal sesuai tarif.', en: 'Calculates and bills terminal services based on tariffs.' } },
  { name: 'Parama', role: { id: 'Portal pelanggan', en: 'Customer portal' }, desc: { id: 'Pintu masuk pelanggan ke layanan terminal.', en: 'Where customers access terminal services.' } },
];

export const stages: { name: string; desc: Text }[] = [
  { name: 'Training', desc: { id: 'Pengguna di terminal belajar memakai sistem baru.', en: 'Terminal users learn the new system.' } },
  { name: 'SIT', desc: { id: 'System Integration Testing: memastikan semua aplikasi bekerja bersama.', en: 'System Integration Testing: checking that all applications work together.' } },
  { name: 'UAT', desc: { id: 'User Acceptance Testing: pengguna mencoba sistem dan menyatakan kesesuaiannya.', en: 'User Acceptance Testing: users try the system and confirm it fits.' } },
  { name: 'Vessel trial', desc: { id: 'Sistem dicoba pada kegiatan kapal sebelum dipakai penuh.', en: 'The system is tried on vessel activity before full use.' } },
  { name: 'Go-live', desc: { id: 'Terminal resmi beralih ke sistem baru.', en: 'The terminal officially moves to the new system.' } },
  { name: 'Stabilization', desc: { id: 'Pemantauan dan perbaikan sampai operasional stabil.', en: 'Monitoring and fixes until operations are stable.' } },
];
