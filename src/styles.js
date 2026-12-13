// Gaya komponen, semua kelas berawalan pdx- supaya tidak bentrok dengan halaman AlurKerja.
const garis = 'var(--form-border, var(--border, #e0e0e0))';
const teks = 'var(--form-fg, var(--foreground, #191919))';
const redup = 'var(--form-fg-muted, var(--muted-foreground, #666))';
const latar = 'var(--form-surface, var(--card, #fff))';
const sorot = 'var(--muted, #f3f4f6)';

export const CSS = `
.pdx { font: inherit; color: ${teks}; display: flex; flex-direction: column; gap: 6px; }
.pdx-label { font-size: 14px; font-weight: 500; }
.pdx-wajib { color: #dc2626; }
.pdx-pemilih { display: flex; flex-direction: column; gap: 4px; }
.pdx-cari { box-sizing: border-box; width: 100%; height: 40px; padding: 0 12px; border: 1px solid ${garis}; border-radius: 8px; background: ${latar}; color: inherit; font: inherit; font-size: 14px; outline: none; }
.pdx-cari:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, .15); }
.pdx-cari[aria-invalid="true"] { border-color: #dc2626; }
.pdx-daftar { list-style: none; margin: 0; padding: 4px; max-height: 280px; overflow-y: auto; border: 1px solid ${garis}; border-radius: 8px; background: ${latar}; }
.pdx-daftar li[role="option"] { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px; border-radius: 6px; cursor: pointer; }
.pdx-daftar li[data-sorot="ya"] { background: ${sorot}; }
.pdx-opsi { font-size: 14px; }
.pdx-opsi-info { font-size: 12px; color: ${redup}; }
.pdx-jumlah { font-size: 12px; color: ${redup}; }
.pdx-status { font-size: 13px; color: ${redup}; padding: 10px 12px; border: 1px dashed ${garis}; border-radius: 8px; }
.pdx-daftar .pdx-status { border: 0; }
.pdx-galat { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 13px; color: #b91c1c; background: rgba(220, 38, 38, .06); border: 1px solid rgba(220, 38, 38, .3); border-radius: 8px; padding: 10px 12px; }
.pdx-galat-form { font-size: 12px; color: #dc2626; }
.pdx-kartu { border: 1px solid ${garis}; border-radius: 8px; padding: 10px 12px; background: ${latar}; display: flex; flex-direction: column; gap: 8px; }
.pdx-kartu-atas { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.pdx-judul { font-size: 14px; font-weight: 600; }
.pdx-sub { font-size: 12px; color: ${redup}; }
.pdx-info { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 6px 16px; margin: 0; }
.pdx-info dt { font-size: 12px; color: ${redup}; }
.pdx-info dd { margin: 0; font-size: 13px; overflow-wrap: anywhere; }
.pdx-tombol { flex: none; height: 30px; padding: 0 12px; border: 1px solid ${garis}; border-radius: 6px; background: transparent; color: inherit; font: inherit; font-size: 13px; cursor: pointer; }
.pdx-tombol:hover { background: ${sorot}; }
`;
