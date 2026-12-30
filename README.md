# Portofolio — Aldi Firansah Saputra

Website portofolio statis modern (*dark glassmorphism* + *bento grid*) berbasis HTML5, CSS3, dan Vanilla JavaScript.

## Cara Upload ke GitHub Pages

1. Buat repositori baru di GitHub (misalnya `portofolio`).
2. Unggah **semua isi folder ini** ke root repositori:
   - `index.html`
   - `style.css`
   - `script.js`
   - `foto.jpg` *(tambahkan foto profilmu sendiri)*
   - `img/` *(berisi thumbnail proyek)*
   - `.github/workflows/static.yml`
3. Buka tab **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Tunggu beberapa saat sampai deployment selesai.

## Panduan Edit Konten (Cukup di `script.js`)

Seluruh data tersimpan di objek `profil` pada bagian atas **`script.js`**:

- **Biodata & Foto Profil (`BAGIAN 1`):**
  - Ubah `nama`, `peran`, `statusSingkat`, `lokasi`, `email`, `bio`, `minat`, dan `statistik`.
  - Ganti foto profil dengan menaruh file `foto.jpg` di folder utama (sejajar dengan `index.html`), atau ubah nilai `foto: "nama-file.jpg"`.
- **Tech Stack & Pendidikan (`BAGIAN 2`):**
  - Tambah atau kurangi ikon/label di `techStack` dan ubah detail `pendidikan`.
- **Proyek & Thumbnail Web (`BAGIAN 3`):**
  - `img/preview-aboutme.jpg` sudah terisi tampilan portofolio lama.
  - Untuk mengganti preview mockup pada *PixelLab* dan *Spotify Mini*, cukup taruh screenshot aslimu di `img/preview-pixellab.jpg` dan `img/preview-spotify-mini.jpg`.
- **Prestasi (`BAGIAN 4`):**
  - Saat `prestasi: []` masih kosong, web otomatis menampilkan status *"Belum ada prestasi saat ini"*.
  - Nanti tinggal tambahkan objek `{ tahun, judul, keterangan }` ke dalam array `prestasi`.
- **Sosial Media (`BAGIAN 5`):**
  - Ubah `handle` atau `url` di array `sosial`.
