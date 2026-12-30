/* =====================================================================
 * PANDUAN EDIT DATA PORTOFOLIO
 * Kamu cukup mengedit objek `profil` di bawah ini untuk mengubah isi web.
 * Tidak perlu mengedit index.html maupun style.css.
 * ===================================================================== */

const profil = {
  /* ===== BAGIAN 1: UBAH BIODATA & FOTO PROFIL ===== */
  nama: "Aldi Firansah Saputra",
  inisial: "AF",
  peran: "Desainer, Programmer & Konten Kreator",
  statusSingkat: "Mahasiswa · Lampung",
  lokasi: "Lampung, Indonesia",
  idTahun: "2026",
  email: "aldifiransahsaputra04@gmail.com",

  // Ganti nama file foto profil di sini (taruh filenya di folder yang sama dengan index.html).
  // Contoh: "foto.jpg" atau "img/profil.png". Kosongkan ("") jika ingin pakai siluet bawaan.
  foto: "foto.jpg",

  bio: "Mahasiswa dari Lampung yang gemar mengeksplorasi dunia desain, pemrograman, dan pembuatan konten digital.",

  minat: ["Desain", "Programming", "Konten Kreator", "Belajar hal baru"],

  statistik: [
    { label: "Skill", val: 23 },
    { label: "Kreatifitas", val: 51 },
    { label: "Ambisi", val: 42 },
    { label: "Keterampilan", val: 42 }
  ],

  /* ===== BAGIAN 2: UBAH TECH STACK & PENDIDIKAN ===== */
  techStack: [
    { nama: "HTML5", warna: "#e34f26" },
    { nama: "CSS3", warna: "#2965f1" },
    { nama: "JavaScript", warna: "#f7df1e" },
    { nama: "Java", warna: "#f89820" },
    { nama: "Figma", warna: "#a259ff" },
    { nama: "Git & GitHub", warna: "#c084fc" },
    { nama: "Linux / Arch", warna: "#1793d1" }
  ],

  pendidikan: {
    status: "Mahasiswa Aktif",
    lokasi: "Lampung, Indonesia",
    fokus: "Sedang mendalami Web Development, Pengolahan Citra, dan Desain UI."
  },

  /* ===== BAGIAN 3: UBAH DAFTAR PROYEK & GAMBAR THUMBNAIL =====
   * - `gambar`: path gambar screenshot beranda web (misal "img/preview-aboutme.jpg").
   *   Jika file belum ada, otomatis menampilkan preview UI bawaan (`fallback`).
   * - `kategori`: "Web" atau "Aplikasi" (dipakai untuk filter).
   * - `demoUrl`: kosongkan ("") jika belum di-deploy ke GitHub Pages / hosting.
   */
  proyek: [
    {
      judul: "Percobaan membuat portofolio",
      kategori: "Web",
      tanggal: "10 Des 2026",
      deskripsi: "Eksperimen awal membangun website portofolio satu halaman bergaya gelap-ungu dengan kartu ID 3D dan efek bintang jatuh.",
      fitur: [
        "Tata letak satu halaman responsif (HTML, CSS, JS murni)",
        "Efek kartu ID 3D interaktif mengikuti mouse & sentuhan",
        "Animasi bintang jatuh berbasis HTML5 Canvas",
        "Deploy otomatis ke GitHub Pages"
      ],
      teknologi: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
      gambar: "img/preview-aboutme.jpg",
      fallback: "aboutme",
      demoUrl: "https://aldifiransah.github.io/aboutme/",
      repoUrl: "https://github.com/AldiFiransah/aboutme"
    },
    {
      judul: "Membuat pixellab",
      kategori: "Web",
      tanggal: "18–30 Des 2026",
      deskripsi: "Aplikasi pengolahan citra digital berbasis web yang berjalan penuh di browser menggunakan Canvas API tanpa library eksternal.",
      fitur: [
        "Konversi warna (Grayscale, Biner, HSV, YCbCr)",
        "Operasi piksel aritmetika, logika, intensitas & thresholding",
        "Histogram, normalisasi, matching & stretching",
        "Transformasi geometri, morfologi citra, serta DCT/RLE/Huffman"
      ],
      teknologi: ["HTML5", "CSS3", "JavaScript", "Canvas API"],
      // Taruh screenshot asli di folder img/ dengan nama preview-pixellab.jpg untuk mengganti mockup bawaan
      gambar: "img/preview-pixellab.jpg",
      fallback: "pixellab",
      demoUrl: "",
      repoUrl: "https://github.com/AldiFiransah/pengolahan-citra-2517051012"
    },
    {
      judul: "Spotify mini",
      kategori: "Aplikasi",
      tanggal: "22–26 Nov 2026",
      deskripsi: "Pemutar musik lokal bergaya Spotify untuk file audio milik sendiri (MP3, FLAC, WAV, OGG, M4A) tanpa akun dan tanpa internet.",
      fitur: [
        "Tersedia 3 versi: Web (browser), Terminal (TUI), dan Desktop (Qt)",
        "Membaca cover album & metadata otomatis",
        "Visualizer audio, acak, ulang, pencarian & playlist",
        "Dibangun dan diuji di Arch Linux"
      ],
      teknologi: ["JavaScript", "Python", "Textual", "PyQt6"],
      // Taruh screenshot asli di folder img/ dengan nama preview-spotify-mini.jpg untuk mengganti mockup bawaan
      gambar: "img/preview-spotify-mini.jpg",
      fallback: "spotify",
      demoUrl: "",
      repoUrl: "https://github.com/AldiFiransah/Spotify-Mini"
    }
  ],

  /* ===== BAGIAN 4: TAMBAH PRESTASI =====
   * Biarkan kosong ([]) untuk menampilkan pesan "Belum ada prestasi saat ini".
   * Contoh saat sudah ada prestasi:
   * {
   *   tahun: "2027",
   *   judul: "Juara 1 Lomba Desain Web",
   *   keterangan: "Diselenggarakan oleh ..."
   * }
   */
  prestasi: [],

  /* ===== BAGIAN 5: UBAH LINK SOSIAL MEDIA ===== */
  sosial: [
    { nama: "Instagram", ikon: "instagram", handle: "@xpose28z", url: "https://www.instagram.com/xpose28z" },
    { nama: "TikTok", ikon: "tiktok", handle: "@hamster_c1huy", url: "https://www.tiktok.com/@hamster_c1huy" },
    { nama: "GitHub", ikon: "github", handle: "AldiFiransah", url: "https://github.com/AldiFiransah" },
    { nama: "YouTube", ikon: "youtube", handle: "@orang_hitam1", url: "https://www.youtube.com/@orang_hitam1" },
    { nama: "Discord", ikon: "discord", handle: "Gabung server", url: "https://discord.gg/pV8GebcCQ2" },
    { nama: "Gmail", ikon: "gmail", handle: "aldifiransahsaputra04@gmail.com", url: "mailto:aldifiransahsaputra04@gmail.com" }
  ]
};

/* ==================== IKON SVG ==================== */
const SILHOUETTE = `<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><circle cx="50" cy="36" r="19"/><path d="M14 98c2-24 18-38 36-38s34 14 36 38z"/></svg>`;

const ICON = {
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
  discord: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.042-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128l.372-.292a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.01l.372.292a.077.077 0 0 1-.006.128 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.106c.36.698.772 1.363 1.225 1.994a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.028zM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.211 0 2.176 1.095 2.157 2.419 0 1.333-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.095 2.157 2.419 0 1.333-.946 2.419-2.157 2.419z"/></svg>`,
  gmail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3 7.5l9 6.5 9-6.5"/></svg>`,
  trophy: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`
};

/* ==================== HELPER ==================== */
const $ = (sel) => document.querySelector(sel);
const esc = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function fallbackPreviewMarkup(type) {
  if (type === "pixellab") {
    return `
      <div class="mock-ui mock-pixellab" aria-hidden="true">
        <div class="mock-topbar">
          <span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span>
          <span class="mock-pill">PixelLab · Canvas API</span>
        </div>
        <div class="mock-pl-body">
          <div class="mock-canvas">RGB → HSV / DCT</div>
          <div class="mock-hist">
            <span style="height:32%"></span>
            <span style="height:58%"></span>
            <span style="height:86%"></span>
            <span style="height:64%"></span>
            <span style="height:45%"></span>
            <span style="height:74%"></span>
          </div>
        </div>
      </div>`;
  }
  if (type === "spotify") {
    return `
      <div class="mock-ui mock-spotify" aria-hidden="true">
        <div class="mock-topbar">
          <span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span>
          <span class="mock-pill" style="color:#86efac;border-color:rgba(74,222,128,.35);background:rgba(34,197,94,.16)">Local Player</span>
        </div>
        <div class="mock-sp-body">
          <div class="mock-cover">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
          </div>
          <div class="mock-track">
            <div class="mock-track-title"></div>
            <div class="mock-track-sub"></div>
            <div class="mock-eq">
              <span style="height:45%"></span>
              <span style="height:85%"></span>
              <span style="height:60%"></span>
              <span style="height:100%"></span>
              <span style="height:50%"></span>
              <span style="height:75%"></span>
              <span style="height:35%"></span>
            </div>
          </div>
        </div>
      </div>`;
  }
  return `<div class="mock-ui mock-pixellab" aria-hidden="true"><div class="mock-canvas" style="height:100%">Preview</div></div>`;
}

function renderThumbnail(p) {
  if (p.gambar) {
    return `<img src="${esc(p.gambar)}" alt="Tampilan ${esc(p.judul)}" loading="lazy" data-fallback="${esc(p.fallback || "")}" />`;
  }
  return fallbackPreviewMarkup(p.fallback);
}

/* ==================== RENDER BIODATA & SECTION ==================== */
document.title = `${profil.nama} — Portofolio`;
$("#brandBadge").textContent = profil.inisial;
$("#brandName").textContent = profil.nama;
$("#heroTag").textContent = profil.statusSingkat;
$("#heroName").textContent = profil.nama;
$("#heroRole").textContent = profil.peran;
$("#heroBio").textContent = profil.bio;
$("#idYear").textContent = `ID: ${profil.idTahun}`;
$("#idName").textContent = profil.nama.toUpperCase();
$("#idRole").textContent = profil.statusSingkat;
$("#aboutBio").textContent = profil.bio;
$("#footName").textContent = profil.nama;
$("#footYear").textContent = new Date().getFullYear();

// Foto profil dengan fallback otomatis ke siluet jika foto.jpg belum tersedia
const avatarBox = $("#idAvatar");
if (profil.foto) {
  const img = new Image();
  img.src = profil.foto;
  img.alt = `Foto profil ${profil.nama}`;
  img.onload = () => {
    avatarBox.innerHTML = "";
    avatarBox.appendChild(img);
  };
  img.onerror = () => {
    avatarBox.innerHTML = SILHOUETTE;
  };
} else {
  avatarBox.innerHTML = SILHOUETTE;
}

// Minat
$("#interestTags").innerHTML = profil.minat
  .map((m) => `<span class="chip">${esc(m)}</span>`)
  .join("");

// Statistik
$("#statsList").innerHTML = profil.statistik
  .map(
    (s) => `
    <div class="stat-row">
      <div class="stat-top">
        <span>${esc(s.label)}</span>
        <span class="stat-num" data-to="${Number(s.val) || 0}">0%</span>
      </div>
      <div class="stat-bar">
        <div class="stat-fill" data-w="${Math.max(0, Math.min(100, Number(s.val) || 0))}"></div>
      </div>
    </div>`
  )
  .join("");

// Tech Stack
$("#stackList").innerHTML = profil.techStack
  .map(
    (t) => `<span class="stack-item"><span class="stack-dot" style="background:${esc(t.warna)}"></span>${esc(t.nama)}</span>`
  )
  .join("");

// Pendidikan & Status
$("#eduContent").innerHTML = `
  <div class="edu-item">
    <span class="edu-title">${esc(profil.pendidikan.status)}</span>
    <span class="edu-sub">${esc(profil.pendidikan.lokasi)}</span>
    <p class="edu-meta">${esc(profil.pendidikan.fokus)}</p>
  </div>`;

// Render Proyek + Filter
const kategoriList = ["Semua", ...new Set(profil.proyek.map((p) => p.kategori))];
let aktifKategori = "Semua";

function attachImgFallbacks(root) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      const parent = img.parentElement;
      if (parent) parent.innerHTML = fallbackPreviewMarkup(img.dataset.fallback);
    }, { once: true });
  });
}

function renderProjects() {
  const filtered = aktifKategori === "Semua"
    ? profil.proyek
    : profil.proyek.filter((p) => p.kategori === aktifKategori);

  const grid = $("#projectsGrid");
  grid.innerHTML = filtered
    .map((p) => {
      const idx = profil.proyek.indexOf(p);
      return `
      <article class="proj-card" data-idx="${idx}" tabindex="0" role="button" aria-label="Lihat detail proyek ${esc(p.judul)}">
        <div class="proj-thumb">${renderThumbnail(p)}</div>
        <div class="proj-body">
          <div class="proj-meta">
            <span class="badge">${esc(p.kategori)}</span>
            <span class="proj-date">${esc(p.tanggal)}</span>
          </div>
          <h3>${esc(p.judul)}</h3>
          <p>${esc(p.deskripsi)}</p>
          <div class="proj-foot">
            <span>Lihat Detail</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </article>`;
    })
    .join("");

  attachImgFallbacks(grid);

  grid.querySelectorAll(".proj-card").forEach((card) => {
    const open = () => openProjectModal(Number(card.dataset.idx));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

$("#projectFilters").innerHTML = kategoriList
  .map((k) => `<button type="button" class="filter-btn ${k === "Semua" ? "active" : ""}" data-kat="${esc(k)}">${esc(k)}</button>`)
  .join("");

$("#projectFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  aktifKategori = btn.dataset.kat;
  $("#projectFilters").querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
  renderProjects();
});

renderProjects();

// Prestasi (otomatis empty state jika array kosong)
const prestasiWrap = $("#prestasiContainer");
if (!profil.prestasi.length) {
  prestasiWrap.innerHTML = `
    <div class="empty-state">
      <div class="empty-icon">${ICON.trophy}</div>
      <div>
        <h3>Belum ada prestasi saat ini</h3>
        <p>Ruang ini siap diisi seiring perjalanan belajar, lomba, dan karya berikutnya.</p>
      </div>
    </div>`;
} else {
  prestasiWrap.innerHTML = `
    <div class="prestasi-grid">
      ${profil.prestasi
        .map(
          (item) => `
          <article class="prestasi-card">
            <span class="prestasi-year">${esc(item.tahun)}</span>
            <h3>${esc(item.judul)}</h3>
            <p>${esc(item.keterangan)}</p>
          </article>`
        )
        .join("")}
    </div>`;
}

// Sosial
$("#socialGrid").innerHTML = profil.sosial
  .map(
    (s) => `
    <a class="social-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
      <span class="social-icon">${ICON[s.ikon] || ""}</span>
      <span class="social-info">
        <strong>${esc(s.nama)}</strong>
        <span>${esc(s.handle)}</span>
      </span>
    </a>`
  )
  .join("");

/* ==================== MODAL DETAIL PROYEK ==================== */
const modal = $("#projectModal");
function openProjectModal(index) {
  const p = profil.proyek[index];
  if (!p) return;
  const preview = $("#modalPreview");
  preview.innerHTML = renderThumbnail(p);
  attachImgFallbacks(preview);

  $("#modalBadge").textContent = p.kategori;
  $("#modalDate").textContent = p.tanggal;
  $("#modalTitle").textContent = p.judul;
  $("#modalDesc").textContent = p.deskripsi;

  const featuresWrap = $("#modalFeaturesWrap");
  if (p.fitur && p.fitur.length) {
    featuresWrap.hidden = false;
    $("#modalFeatures").innerHTML = p.fitur.map((f) => `<li>${esc(f)}</li>`).join("");
  } else {
    featuresWrap.hidden = true;
  }

  $("#modalTech").innerHTML = (p.teknologi || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("");

  const actions = [];
  if (p.demoUrl) {
    actions.push(`<a href="${esc(p.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Buka Live Web →</a>`);
  }
  if (p.repoUrl) {
    actions.push(`<a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">Lihat di GitHub</a>`);
  }
  $("#modalActions").innerHTML = actions.join("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

$("#modalClose").addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeProjectModal();
});

/* ==================== SALIN EMAIL + TOAST ==================== */
let toastTimer;
function showToast(msg) {
  const toast = $("#toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profil.email);
    showToast("Email berhasil disalin!");
  } catch {
    showToast(profil.email);
  }
}

$("#copyEmailHero").addEventListener("click", copyEmail);
$("#copyEmailSocial").addEventListener("click", copyEmail);

/* ==================== TILT 3D KARTU ID ==================== */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const tiltCard = $("#tiltCard");
const tiltWrap = tiltCard.parentElement;

if (!reduceMotion) {
  const handleMove = (cx, cy) => {
    const r = tiltWrap.getBoundingClientRect();
    const x = (cx - r.left) / r.width - 0.5;
    const y = (cy - r.top) / r.height - 0.5;
    tiltCard.style.transform = `rotateY(${x * 26}deg) rotateX(${-y * 26}deg)`;
    tiltCard.style.setProperty("--mx", `${((cx - r.left) / r.width) * 100}%`);
    tiltCard.style.setProperty("--my", `${((cy - r.top) / r.height) * 100}%`);
  };
  tiltWrap.addEventListener("mousemove", (e) => handleMove(e.clientX, e.clientY));
  tiltWrap.addEventListener("touchmove", (e) => handleMove(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  ["mouseleave", "touchend"].forEach((ev) =>
    tiltWrap.addEventListener(ev, () => {
      tiltCard.style.transform = "";
    })
  );
}

/* ==================== ANIMASI STATISTIK & SCROLL REVEAL ==================== */
function playStats() {
  document.querySelectorAll(".stat-fill").forEach((bar) => {
    bar.style.width = `${bar.dataset.w}%`;
  });
  document.querySelectorAll(".stat-num").forEach((el) => {
    const target = Number(el.dataset.to) || 0;
    if (reduceMotion) {
      el.textContent = `${target}%`;
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const k = Math.min((now - start) / 1200, 1);
      el.textContent = `${Math.round(target * (1 - Math.pow(1 - k, 3)))}%`;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

let statsPlayed = false;
const revealIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      if (!statsPlayed && entry.target.classList.contains("bento-stats")) {
        statsPlayed = true;
        playStats();
      }
      revealIO.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));

/* ==================== SCROLL SPY (NAV AKTIF) ==================== */
const navLinks = document.querySelectorAll(".nav-links a");
const spyIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = `#${entry.target.id}`;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
      }
    });
  },
  { rootMargin: "-30% 0px -55% 0px" }
);
document.querySelectorAll("header[id], section[id]").forEach((sec) => spyIO.observe(sec));

/* ==================== BINTANG JATUH HALUS ==================== */
if (!reduceMotion) {
  const cv = $("#stars");
  const ctx = cv.getContext("2d");
  let stars = [];
  let meteors = [];

  const resize = () => {
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
    stars = Array.from({ length: 85 }, () => ({
      x: Math.random() * cv.width,
      y: Math.random() * cv.height,
      r: Math.random() * 1.2 + 0.3,
      o: Math.random() * Math.PI * 2
    }));
  };
  window.addEventListener("resize", resize);
  resize();

  const spawnMeteor = () => {
    const sp = 7 + Math.random() * 5;
    meteors.push({
      x: Math.random() * cv.width * 1.1 + cv.width * 0.1,
      y: -30,
      vx: -sp * 0.78,
      vy: sp * 0.62,
      len: 80 + Math.random() * 70,
      life: 1
    });
  };

  const loop = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    const now = Date.now() / 850;
    ctx.fillStyle = "#e9d5ff";
    stars.forEach((s) => {
      ctx.globalAlpha = 0.18 + (Math.sin(now + s.o) + 1) * 0.22;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    if (Math.random() < 0.014 && meteors.length < 2) spawnMeteor();
    meteors = meteors.filter((m) => m.life > 0 && m.y < cv.height + 60 && m.x > -180);
    meteors.forEach((m) => {
      m.x += m.vx;
      m.y += m.vy;
      m.life -= 0.008;
      const k = m.len / Math.hypot(m.vx, m.vy);
      const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * k, m.y - m.vy * k);
      grad.addColorStop(0, `rgba(255,255,255,${m.life})`);
      grad.addColorStop(0.45, `rgba(192,132,252,${m.life * 0.55})`);
      grad.addColorStop(1, "rgba(139,44,245,0)");
      ctx.globalAlpha = 1;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.vx * k, m.y - m.vy * k);
      ctx.stroke();
    });

    requestAnimationFrame(loop);
  };
  loop();
}
