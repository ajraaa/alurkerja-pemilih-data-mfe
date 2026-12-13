// Membaca baris Database Table memakai token pengguna yang sedang login (diberikan form AlurKerja).
// Tidak ada token, alamat server, atau data yang disimpan di repo ini.
const baca = (kunci) => {
  try { return window.localStorage.getItem(kunci); } catch { return null; }
};

export class GalatApi extends Error {
  constructor(jenis, pesan) { super(pesan); this.jenis = jenis; }
}

// ID workspace: dari konfigurasi, lalu dari daftar workspace yang disimpan App, lalu workspace terakhir.
function cariTenantId(slug) {
  try {
    const daftar = JSON.parse(baca('auth-storage') || '{}')?.state?.tenants;
    const cocok = Object.values(daftar || {}).find((t) => t && t.slug === slug);
    if (cocok?.id) return String(cocok.id);
  } catch { /* abaikan */ }
  return baca('tenantId') || '';
}

export function buatKlien(params = {}, config = {}) {
  const tenant = params.activeTenant || baca('app_active-tenant') || '';
  const tenantId = String(config.tenant_id || cariTenantId(tenant) || '');
  const base = String(config.api_base || window.location.origin).replace(/\/$/, '');
  const mode = () => String(config.mode || baca(`app_act-env-mode:${tenant}`) || 'LIVE').toUpperCase();

  async function ambil(jalur, opsi = {}) {
    if (!params.token) throw new GalatApi('sesi', 'Token login belum diterima dari form. Muat ulang halaman.');
    if (!tenantId) throw new GalatApi('konfigurasi', 'ID workspace tidak ditemukan. Isi tenant_id di konfigurasi field.');
    let res;
    try {
      res = await fetch(`${base}/api/v1/report/${encodeURIComponent(tenantId)}${jalur}`, {
        ...opsi,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${params.token}`,
          'x-active-tenant': tenant,
          'x-act-env': mode(),
        },
      });
    } catch {
      throw new GalatApi('jaringan', 'Server tidak dapat dihubungi. Periksa koneksi internet, lalu coba lagi.');
    }
    const isi = await res.json().catch(() => null);
    const pesan = String(isi?.message || isi?.error || '');
    if (res.status === 401 || res.status === 403) {
      throw new GalatApi('akses', 'Akun Anda belum diizinkan membaca data ini. Hubungi admin workspace.');
    }
    if (res.status === 404) throw new GalatApi('konfigurasi', `Tabel tidak ditemukan. ${pesan}`.trim());
    if (res.status === 400) throw new GalatApi('konfigurasi', `Konfigurasi filter tidak sesuai tabel. ${pesan}`.trim());
    if (!res.ok || isi?.success === false) throw new GalatApi('server', pesan || `Permintaan gagal (${res.status}).`);
    return isi;
  }

  return {
    mode,
    // Menjalankan question (query tersimpan di Analytics). Anggota biasa bisa membaca lewat jalur ini
    // bila question berada di dashboard yang izinnya terbuka untuk mereka.
    async question(questionId, dashboardId, parameters = {}) {
      // Format API: array [{ name, default_value }] (sama dengan yang dipakai dashboard App).
      const daftar = Array.isArray(parameters) ? parameters
        : Object.entries(parameters || {}).map(([name, v]) => ({ name, default_value: String(v) }));
      const body = { parameters: daftar };
      if (dashboardId) body.dashboard_id = Number(dashboardId);
      const isi = await ambil(`/question/${encodeURIComponent(questionId)}/execute-query`, { method: 'POST', body: JSON.stringify(body) });
      const r = isi?.data?.results ?? isi?.data?.rows ?? isi?.data;
      return Array.isArray(r) ? r : [];
    },
    // Mengambil semua baris yang cocok, per 500, paling banyak 5.000 baris.
    async baris(tabel, filter = {}, urut = {}) {
      const hasil = [];
      for (let halaman = 0; halaman < 10; halaman += 1) {
        const q = new URLSearchParams({ ...filter, page: String(halaman), limit: '500' });
        if (urut.kolom) { q.set('_sort', urut.kolom); q.set('_order', urut.arah === 'desc' ? 'desc' : 'asc'); }
        const isi = await ambil(`/schema/tables/${encodeURIComponent(tabel)}/rows?${q}`);
        const data = isi?.data || {};
        const rows = Array.isArray(data.rows) ? data.rows : Array.isArray(data) ? data : [];
        hasil.push(...rows);
        const total = Number(data.total);
        if (!rows.length || !Number.isFinite(total) || hasil.length >= total) break;
      }
      return hasil;
    },
  };
}
