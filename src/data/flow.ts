import type { Lang } from './site';

type Text = Record<Lang, string>;
export interface Step { lane: number; name: Text; detail: Text; output: Text }

// Baris (lane) pada diagram, dari atas ke bawah. Baris 1 adalah BA.
export const lanes: Text[] = [
  { id: 'Operasional', en: 'Operations' },
  { id: 'Saya, IT BA', en: 'Me, IT BA' },
  { id: 'Developer', en: 'Developers' },
  { id: 'QA', en: 'QA' },
];

export const steps: Step[] = [
  {
    lane: 0,
    name: { id: 'Kebutuhan muncul', en: 'A need comes up' },
    detail: {
      id: 'Tim operasional atau pemangku kepentingan bisnis membawa kebutuhan. Saya menjadi penghubung mereka dengan tim teknis sepanjang proyek.',
      en: 'Operations or a business stakeholder brings a need. I am their link to the technical team for the whole project.',
    },
    output: { id: 'Kebutuhan awal', en: 'Initial request' },
  },
  {
    lane: 1,
    name: { id: 'Gali kebutuhan', en: 'Gather requirements' },
    detail: {
      id: 'Saya mewawancarai pemangku kepentingan, mengamati pekerjaan di lapangan, dan meninjau proses yang sedang berjalan.',
      en: 'I interview stakeholders, observe the work as it happens, and review the current process.',
    },
    output: { id: 'Daftar kebutuhan bisnis', en: 'Business needs, documented' },
  },
  {
    lane: 1,
    name: { id: 'BRD dan FSD', en: 'BRD and FSD' },
    detail: {
      id: 'Kebutuhan bisnis saya tuliskan menjadi spesifikasi fungsional yang dipakai developer sebagai pedoman pengembangan.',
      en: 'I turn business needs into functional specifications that developers use as their guide.',
    },
    output: { id: 'Dokumen BRD dan FSD', en: 'BRD and FSD documents' },
  },
  {
    lane: 1,
    name: { id: 'Alur dan wireframe', en: 'Flows and wireframes' },
    detail: {
      id: 'Bersama tim IT dan developer, saya menggambar alur proses, wireframe, dan mockup supaya solusinya bisa dibahas sebelum dibangun.',
      en: 'With IT and developers, I draw process flows, wireframes and mockups so the solution can be discussed before it is built.',
    },
    output: { id: 'Diagram Draw.io, desain Figma', en: 'Draw.io diagrams, Figma designs' },
  },
  {
    lane: 2,
    name: { id: 'Pengembangan', en: 'Development' },
    detail: {
      id: 'Developer membangun solusi. Saya menjaga hasilnya tetap sesuai kebutuhan dan memantau isu di Lark.',
      en: 'Developers build the solution. I keep it aligned with the need and track issues in Lark.',
    },
    output: { id: 'Isu yang terpantau di Lark', en: 'Issues tracked in Lark' },
  },
  {
    lane: 3,
    name: { id: 'SIT dan UAT', en: 'SIT and UAT' },
    detail: {
      id: 'Saya menyusun skenario uji bersama QA dan mengoordinasikan UAT. Latar belakang QA membantu saya memeriksa data dengan SQL dan API dengan Postman.',
      en: 'I work on test scenarios with QA and coordinate UAT. My QA background lets me check data with SQL and APIs with Postman.',
    },
    output: { id: 'Skenario uji, hasil validasi', en: 'Test scenarios, validation results' },
  },
  {
    lane: 1,
    name: { id: 'Cek kesiapan', en: 'Check readiness' },
    detail: {
      id: 'Sebelum terminal baru beralih ke sistem, saya melakukan gap analysis dan menilai kesiapannya.',
      en: 'Before a new terminal moves to the system, I run a gap analysis and assess how ready it is.',
    },
    output: { id: 'Gap analysis, penilaian kesiapan', en: 'Gap analysis, readiness assessment' },
  },
  {
    lane: 0,
    name: { id: 'Go-live', en: 'Go-live' },
    detail: {
      id: 'Sistem mulai dipakai. Saya mendampingi go-live dan memantau setelahnya sampai operasional stabil.',
      en: 'The system goes into use. I support go-live and keep monitoring until operations are stable.',
    },
    output: { id: 'Pemantauan pasca go-live', en: 'Post go-live monitoring' },
  },
];
