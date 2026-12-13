# alurkerja-pemilih-data-mfe

Field form AlurKerja berbentuk Micro Frontend untuk memilih satu baris dari **Database Table** (Schema Builder). Setelah baris dipilih, komponen:

- menyimpan nilai kolom kunci ke field ini;
- mengisi field lain di form dari kolom baris yang sama (misalnya nama dan nomor kontrak);
- menampilkan rincian baris terpilih.

Komponen dropdown bawaan (Remote Select, Master Data Select) belum bisa membaca Database Table, karena jawaban API-nya bertingkat (`data.rows`) dan Master Data Select hanya membaca Master Data.

## Memasang di form

Tambahkan komponen **External Micro Frontend Form**, lalu isi:

| Isian | Nilai |
|---|---|
| Url | alamat `remoteEntry.js` hasil deploy |
| Component Scope | `pemilih_data` |
| Component Name | `PemilihData` |
| Height | `auto` (bawaan form 500px, terlalu tinggi) |
| Key | nama variabel yang menyimpan nilai terpilih |

Konfigurasi tambahan (`additional_mfe_config`):

| Kunci | Wajib | Isi |
|---|---|---|
| `tabel` | ya* | Nama Database Table, dibaca lewat API baris (hanya Owner/Admin SOP) |
| `question_id`, `dashboard_id` | ya* | Sumber pengganti `tabel`: question Analytics yang dijalankan dengan token pengguna. Anggota biasa bisa membaca bila question ada di dashboard yang izinnya terbuka untuk mereka. `filter` lalu disaring di browser |
| `parameter` | tidak | Parameter question, mis. `{"status": "DRAFT"}` |
| `kolom_nilai` | tidak | Kolom yang disimpan ke field ini (bawaan `id`) |
| `kolom_label` | tidak | Kolom atau templat teks pilihan, misalnya `{kode} · {nama}` |
| `kolom_info` | tidak | Daftar kolom yang ditampilkan sebagai rincian, misalnya `["nomor_kontrak", "nilai"]` |
| `judul_kolom` | tidak | Judul rincian per kolom, misalnya `{"nomor_kontrak": "Nomor Kontrak"}` |
| `filter` | tidak | Saringan kesamaan, misalnya `{"status": "DRAFT"}`. Diteruskan ke API, jadi kolomnya harus ada di tabel |
| `kecualikan_terisi` | tidak | Kolom yang membuat baris disembunyikan bila sudah terisi, misalnya `instance_id` |
| `isi_field` | tidak | Peta field form ke kolom, misalnya `{"namaProject": "nama"}` |
| `urut`, `urutan` | tidak | Kolom pengurutan dan arahnya (`asc` atau `desc`) |
| `placeholder`, `pesan_kosong` | tidak | Teks kotak pencarian dan teks saat tidak ada pilihan |
| `hanya_baca` | tidak | `ya` untuk menampilkan nilai tanpa bisa diganti (di user task berikutnya) |
| `tanpa_label` | tidak | `true` bila label sudah ditampilkan di luar komponen |
| `tenant_id`, `mode`, `api_base` | tidak | Hanya bila nilai dari App tidak terbaca |

Bila field diberi aturan **Required**, form menolak dikirim selama belum ada pilihan.

\* Isi salah satu: `tabel` atau `question_id`. API baris Database Table hanya bisa dipanggil Owner/Admin SOP, jadi untuk form yang diisi anggota biasa pakai sumber question.

## Pengembangan

```
npm install
npm run dev      # http://localhost:4174, memakai data rekaan
npm run build
npm run deploy   # build lalu kirim ke branch gh-pages
```

Halaman contoh menerima `?mode=kosong` dan `?mode=tolak` untuk melihat tampilan tanpa data dan tanpa akses.

## Catatan

- Data diambil memakai token pengguna yang sedang login, jadi hak aksesnya mengikuti AlurKerja. Menurut dokumentasi, API baris Database Table hanya untuk Admin SOP; akses anggota biasa perlu diuji.
- API yang dipakai: `GET /api/v1/report/{tenantId}/schema/tables/{tabel}/rows`.
- Field lain diisi lewat `setValue` form. Field yang diisi sebaiknya juga ada di form, supaya nilainya pasti ikut terkirim.
- Tidak ada token, alamat server, atau data yang disimpan di repo ini.
