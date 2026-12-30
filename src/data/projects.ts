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

interface Project { kind: Kind; name: Text; short?: string; live?: string; place?: string; everywhere?: boolean }
const same = (s: string): Text => ({ id: s, en: s });
// Terminal Nusantara TOS: nama, bulan go-live (tahun-bulan), lokasi pada peta.
const tos = (terminal: string, live: string, place = terminal): Project => ({
  kind: 'tos', place, short: terminal, live,
  name: { id: `Nusantara TOS, ${terminal}`, en: `Nusantara TOS, ${terminal}` },
});
export const month = (live: string, lang: Lang) =>
  new Date(`${live}-15T00:00:00Z`).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const ceisa = (site: string, place = site): Project => ({
  kind: 'support', place,
  name: { id: `Implementasi CEISA 4.0, ${site}`, en: `CEISA 4.0 implementation, ${site}` },
});

// Semua proyek. Tambahkan satu baris di sini; peta, daftar, dan jumlahnya ikut berubah.
export const projects: Project[] = [
  tos('T009 Priok', '2022-02', 'Jakarta'),
  tos('Terminal Petikemas Makassar (TPM)', '2022-10', 'Makassar'),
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
  { kind: 'support', place: 'Panjang', name: { id: 'Customs Module, Terminal Panjang', en: 'Customs Module, Panjang terminal' } },
  { kind: 'support', place: 'Makassar', name: same('VGM, Makassar') },
  { kind: 'support', place: 'Belawan', name: same('Waiting Area, Belawan') },
  { kind: 'support', name: { id: 'Integrasi Pelindo Hub', en: 'Pelindo Hub integration' } },
  { kind: 'support', name: { id: 'Integrasi pembayaran host-to-host Praya dengan mitra', en: 'Host-to-host payment integration between Praya and a partner' } },
  { kind: 'support', name: { id: 'Integrasi data dengan Kafka', en: 'Data integration with Kafka' } },
  { kind: 'cr', place: 'Pontianak', name: { id: 'Sinkronisasi BC di Parama dan Praya, Pontianak', en: 'BC sync in Parama and Praya, Pontianak' } },
  { kind: 'cr', everywhere: true, name: { id: 'Tarif Event, semua terminal', en: 'Event tariff, all terminals' } },
  { kind: 'cr', everywhere: true, name: { id: 'Tarif Fuel Surcharge (FS), semua terminal', en: 'Fuel Surcharge (FS) tariff, all terminals' } },
  { kind: 'cr', name: { id: 'Ideation Praya', en: 'Praya ideation' } },
  { kind: 'cr', name: { id: 'Ideation WhatsApp OTP di Parama', en: 'WhatsApp OTP ideation for Parama' } },
  { kind: 'cr', name: { id: 'Ideation verifikasi email di Parama', en: 'Email verification ideation for Parama' } },
];
export const byKind = (k: Kind) => projects.filter((p) => p.kind === k);
export const byPlace = (place: string) => projects.filter((p) => p.place === place);
