# WinSeqX — Windows Sequence Installation Guide

![Stack](https://img.shields.io/badge/Stack-Pure%20Vanilla%20HTML%2FCSS%2FJS-dc2626?style=for-the-badge)
![Theme](https://img.shields.io/badge/UI-Dark%20Red%20Glassmorphism-09090b?style=for-the-badge)
![Deploy](https://img.shields.io/badge/Hosting-GitHub%20Pages%20Ready-10b981?style=for-the-badge)
![Author](https://img.shields.io/badge/Author-Kapten%20Nemo%20(8XPLOIT)-ef4444?style=for-the-badge)

**WinSeqX** (*Windows Sequence Xtended*) adalah aplikasi web interaktif berbasis **Standar Operasional Prosedur (SOP) Install Ulang Laptop & PC** yang disusun oleh **Kapten Nemo (`8XPLOIT`)**. Aplikasi ini dirancang untuk membantu teknisi komputer menjalankan urutan instalasi software, *runtime*, driver, aktivasi, hingga *finishing* sistem secara terstruktur, minim *error*, dan terukur.

🔗 **Live Demo (GitHub Pages):** `https://8xploit.github.io/WinSeqX/`

---

## ✨ Fitur Utama

- **100% Pure Vanilla Architecture:** Dibangun murni dengan HTML5, CSS3, dan Vanilla JavaScript tanpa *framework*, *bundler*, atau dependensi eksternal apa pun.
- **8XPLOIT Dark Red Glassmorphism UI:** Tampilan gelap modern berbasis *obsidian black* (`#09090b`), aksen *crimson red* (`#dc2626`), dan panel kaca transparan (*frosted glass*) yang nyaman dipandang di ruang kerja teknisi.
- **Kalkulasi Progres & Diagram SVG Unik per Kategori:** Setiap kategori pada **Bagian 01 (14 Kategori Regular)**, **Bagian 02 (5 Tahap Advance Setup)**, dan **Aplikasi Tambahan (Request User)** memiliki indikator persentase `0%–100%` dengan bentuk diagram SVG yang berbeda-beda (*Radial Ring, Segmented Arc, Hexagonal Gauge, Dual Orbit, Diamond Gauge, Cyber Meter, Radar Sweep, Pulse Ring, Wave Orb, Equalizer Arc, dll.*).
- **Dashboard Telemetri Real-Time:** Memantau total progres keseluruhan SOP serta progres masing-masing fase secara langsung.
- **Auto-Save via `localStorage`:** Seluruh status *checklist*, identitas unit/laptop klien, nama teknisi, dan daftar aplikasi tambahan tersimpan otomatis di browser meski halaman di-refresh.
- **Custom Client Request Apps:** Panel khusus untuk mencatat aplikasi tambahan permintaan klien beserta pengingat aturan penonaktifan antivirus sementara untuk installer ber-patch/keygen.
- **Print / Export Laporan PDF:** Tata letak khusus cetak (`@media print`) untuk mencetak atau menyimpan laporan pengerjaan unit klien ke PDF.

---

## 📋 Ringkasan Alur SOP di Dalam Aplikasi

### Bagian 01: Regular Installation Sequence (Urutan 1–14)

| No. | Kategori | Aplikasi Utama | Pertimbangan Teknis Lapangan |
| :-: | :--- | :--- | :--- |
| **01** | `[Archiver]` | WinRAR / 7-Zip | Menyesuaikan arsitektur Windows (32-Bit / 64-Bit) untuk mengekstrak seluruh paket master `.rar`, `.zip`, atau `.7z`. |
| **02** | `[Drivers]` | Snappy Driver (SDI) / DriverPack / 3DP / IObit Driver Booster | Mengutamakan SDI karena lebih cepat dan selektif. **Wajib Restart** setelah instalasi driver Chipset, VGA, Audio, dan Network. |
| **03** | `[Component]` | AIO Visual C++, DirectX, .NET Framework | Pondasi wajib (*expert user*) agar aplikasi utama tidak mengalami *error* (`missing .dll`). |
| **04** | `[Doc Managers]` | Microsoft Office (2007 / 2010 / 2016 / 2019 / LTSC) | Dipasang saat kondisi sistem masih bersih dan ringan agar proses instalasi cepat dan stabil. |
| **05** | `[Readers]` | Adobe Reader / Acrobat Reader DC | Dipasang satu paket setelah Office untuk kebutuhan dokumen PDF dan pencetakan. |
| **06** | `[Activator]` | Windows Loader / Re-Loader 2.6 Final / AIO Activators / MAS | Dijalankan setelah Windows & Office terpasang agar aktivasi keduanya selesai dalam satu kali eksekusi (*single-run*). |
| **07** | `[Browsers]` | Google Chrome / Mozilla Firefox | Dibuka minimal 1x setelah terinstal agar profil pengguna terbentuk sebelum integrasi IDM. |
| **08** | `[Download Manager]` | IDM (Internet Download Manager) | Dipasang setelah browser dibuka agar ekstensi *IDM Integration Module* otomatis terdeteksi. |
| **09** | `[Video Players]` | PotPlayer / KMPlayer | PotPlayer direkomendasikan karena ringan, stabil, dan mendukung hampir semua *codec* Windows. |
| **10** | `[Audio Players]` | AIMP4 / Winamp | Pemutar audio ringan dengan dukungan asosiasi format musik lengkap. |
| **11** | `[Webcams]` | WebcamMax / Camersoft / Webcam7 | Dipasang sesuai kebutuhan pengguna (opsional). |
| **12** | `[Uninstallers]` | Uninstall Tool / Total Uninstall / Revo Uninstaller Pro | **Gunakan versi Portable** dari flashdisk teknisi (tidak diinstal permanen di laptop klien). |
| **13** | `[Protectors]` | Avast Internet Security / Smadav | Dipasang terakhir agar tidak memblokir proses aktivasi. Masukkan folder *activator/patch* ke *Exclusion List*. |
| **14** | `[Cleaners]` | CCleaner / Glary Utilities / Clean Master | Dijalankan paling akhir untuk membersihkan file `Temp`, sisa ekstrak installer, dan *cache* sistem. |

### Bagian 02: Advance Setup & Finishing (Urutan A1–A5)

1. **`A1` `[Windows Setting / CPanel]` — Disable Windows Update:** Menonaktifkan Windows Update sebelum menyalakan Wi-Fi/internet agar driver tidak tertimpa.
2. **`A2` `[Apps Integration]` — Browser-IDM & Default Apps:** Memastikan integrasi ekstensi IDM di browser serta pengaturan aplikasi default (PDF, Audio, Video).
3. **`A3` `[Apps Fixing]` — Cek Kondisi & Pop-Up Aplikasi:** Membuka seluruh aplikasi terinstal (Office, IDM, Browser, Reader) untuk menuntaskan *first-time setup wizard* dan memverifikasi status lisensi.
4. **`A4` `[Windows Run Command]` — `msconfig` & Startup Optimization:** Mengatur program *startup* setelah semua aplikasi dibuka pertama kali agar proses *booting* ringan.
5. **`A5` `[Running Test & Restore Point]` — Uji Fungsi & Backup:** Pengujian aplikasi terpilih serta pembuatan titik *System Restore Point* (`Fresh Install - Ready to Use`).

---

## 🛠️ Note by Experience (Panduan Partisi & BIOS)

- **Jenis Penyimpanan:** **HDD** (*Hard Disk Drive*) dan **SSD** (*Solid State Drive*).
- **MBR + Legacy BIOS:** Pasangan wajib untuk sistem lama atau instalasi **Windows 7** (32-Bit / 64-Bit) agar bebas kendala *booting*.
- **GPT + UEFI:** Pasangan wajib untuk *clean install* **Windows 8.1, Windows 10, dan Windows 11 (64-Bit)** untuk dukungan partisi >2 TB, *Secure Boot*, dan *booting* cepat.
- **Konversi Tanpa Kehilangan Data:** Konversi partisi **MBR ke GPT** tanpa memformat data dapat dilakukan menggunakan **MiniTool Partition Wizard** (disarankan melalui media *bootable* WinPE).

---

## 📁 Struktur Direktori

```text
WinSeqX/
├── index.html             # Struktur utama halaman & dashboard telemetri
├── README.md              # Dokumentasi lengkap repository
├── .nojekyll              # Menonaktifkan pemrosesan Jekyll di GitHub Pages
└── assets/
    ├── css/
    │   └── style.css      # Tema Dark Red Glassmorphism, grid responsif, & print layout
    └── js/
        ├── data.js        # Dataset lengkap SOP (14 Regular + 5 Advance Setup)
        └── app.js         # State engine, generator 19 diagram SVG unik, & localStorage
