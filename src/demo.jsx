// Halaman contoh: semua nama dan angka di sini rekaan, tidak terhubung ke server mana pun.
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import PemilihData from './PemilihData';

const BARIS = [
  { id: 1, kode: 'PRJ-001', nama: 'Pemasangan jaringan kawasan A', mitra: 'MITRA_SATU', nomor_kontrak: 'K-2030-011', nilai: 125000000, status: 'DRAFT', instance: null },
  { id: 2, kode: 'PRJ-002', nama: 'Perluasan jaringan kawasan B', mitra: 'MITRA_DUA', nomor_kontrak: 'K-2030-014', nilai: 87500000, status: 'DRAFT', instance: null },
  { id: 3, kode: 'PRJ-003', nama: 'Relokasi tiang kawasan C', mitra: 'MITRA_SATU', nomor_kontrak: 'K-2030-019', nilai: 42000000, status: 'DRAFT', instance: 'sudah-berjalan' },
  { id: 4, kode: 'PRJ-004', nama: 'Pemeliharaan jalur D', mitra: 'MITRA_TIGA', nomor_kontrak: 'K-2030-021', nilai: 15500000, status: 'AKTIF', instance: null },
];

const mode = new URLSearchParams(window.location.search).get('mode');
window.fetch = async (url) => {
  await new Promise((r) => setTimeout(r, 300));
  if (mode === 'tolak') return new Response(JSON.stringify({ success: false, message: 'Unauthorized' }), { status: 401 });
  if (/execute-query/.test(String(url))) {
    const rows = mode === 'kosong' ? [] : BARIS;
    return new Response(JSON.stringify({ success: true, data: { results: rows } }), { status: 200 });
  }
  const q = new URL(String(url), window.location.origin).searchParams;
  const rows = BARIS.filter((b) => [...q].every(([k, v]) => ['page', 'limit', '_sort', '_order'].includes(k) || String(b[k]) === v));
  const data = mode === 'kosong' ? [] : rows;
  return new Response(JSON.stringify({ success: true, message: 'Rows retrieved successfully', data: { rows: data, page: 0, limit: 500, total: data.length } }), { status: 200 });
};

// Pengganti react-hook-form secukupnya untuk melihat nilai yang ditulis komponen.
function buatForm(onUbah) {
  const nilai = {};
  const aturan = {};
  const errors = {};
  const pendengar = new Set();
  const kabari = () => pendengar.forEach((f) => f());
  return {
    getValues: (n) => (n ? nilai[n] : { ...nilai }),
    setValue: (n, v) => { nilai[n] = v; onUbah({ ...nilai }); },
    register: (n, a) => { aturan[n] = a; },
    clearErrors: (n) => { delete errors[n]; kabari(); },
    control: { _formState: { errors } },
    subscribe: ({ callback }) => { pendengar.add(callback); return () => pendengar.delete(callback); },
    kirim: () => {
      for (const [n, a] of Object.entries(aturan)) {
        const h = a.validate?.(nilai[n]);
        if (h !== true && h !== undefined) errors[n] = { message: h }; else delete errors[n];
      }
      kabari();
      return Object.keys(errors).length === 0;
    },
  };
}

function Halaman() {
  const [nilai, setNilai] = useState({});
  const [form] = useState(() => buatForm(setNilai));
  const [hasil, setHasil] = useState('');
  const item = {
    name: 'kode',
    label: { en: 'Project', id: 'Project' },
    constraints: { required: true },
    additional_mfe_config: {
      ...(new URLSearchParams(window.location.search).get('sumber') === 'question' ? { question_id: '1', dashboard_id: '1' } : { tabel: 'contoh_project' }),
      kolom_nilai: 'kode',
      kolom_label: '{kode} · {nama}',
      kolom_info: ['mitra', 'nomor_kontrak', 'nilai'],
      judul_kolom: { nomor_kontrak: 'Nomor Kontrak', nilai: 'Nilai (Rp)' },
      filter: { status: 'DRAFT' },
      kecualikan_terisi: 'instance',
      isi_field: { namaProject: 'nama', nomorKontrak: 'nomor_kontrak', jenisMitra: 'mitra' },
    },
  };
  return (
    <div style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h1 style={{ fontSize: 18, margin: 0 }}>Contoh pemilih data (data rekaan)</h1>
      <p style={{ margin: 0, color: '#666' }}>Tambahkan <code>?mode=kosong</code> atau <code>?mode=tolak</code> di alamat untuk melihat tampilan tanpa data dan tanpa akses.</p>
      <PemilihData item={item} props={{ form, item }} alurkerjaParams={{ token: 'contoh', activeTenant: 'contoh' }} />
      <button type="button" style={{ alignSelf: 'flex-start', padding: '6px 14px' }} onClick={() => setHasil(form.kirim() ? 'Form valid, siap dikirim.' : 'Form ditolak: ada field wajib yang kosong.')}>Kirim (contoh)</button>
      {hasil && <div>{hasil}</div>}
      <pre style={{ background: '#f5f5f5', padding: 12, borderRadius: 8, margin: 0 }}>{JSON.stringify(nilai, null, 2)}</pre>
    </div>
  );
}

if (!new URLSearchParams(window.location.search).has('tenant_id')) window.localStorage.setItem('tenantId', '1');
createRoot(document.getElementById('root')).render(<Halaman />);
