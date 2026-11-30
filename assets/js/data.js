/* ==========================================================================
   WinSeqX — Complete SOP Dataset (100% Aligned with Revised & Original PDF)
   Author: Kapten Nemo (8XPLOIT)
   ========================================================================== */

const WINSEQ_DATA = {
  regular: [
    {
      id: "reg-01",
      seq: "01",
      tag: "[Archiver]",
      title: "WinRAR / 7-Zip",
      diagramType: "radial-ring",
      diagramLabel: "RING",
      info: "Menyesuaikan dengan arsitektur Windows yaitu 32-Bit atau 64-Bit. Dipasang paling awal untuk membuka/mengekstrak seluruh paket master driver maupun aplikasi yang berformat .rar, .zip, atau .7z.",
      tasks: [
        "Cek arsitektur sistem Windows (32-Bit atau 64-Bit)",
        "Install WinRAR atau 7-Zip sesuai arsitektur OS",
        "Verifikasi integrasi klik kanan ekstrak (.rar / .zip / .7z)"
      ]
    },
    {
      id: "reg-02",
      seq: "02",
      tag: "[Drivers]",
      title: "Snappy Driver (SDI) / DriverPack / 3DP / IObit Driver Booster",
      diagramType: "segmented-arc",
      diagramLabel: "ARC-8",
      info: "Menggunakan salah satu driver yang tersedia; mengutamakan Snappy Driver Installer (SDI) karena instalasi lebih cepat dan selektif daripada DriverPack. Wajib Restart setelah tahap ini agar modul hardware & grafis berjalan optimal.",
      tasks: [
        "Jalankan Snappy Driver Installer (prioritas) / DriverPack / 3DP / Driver Booster",
        "Pasang driver esensial (Chipset, Storage/AHCI, VGA, Audio, Network)",
        "Wajib Restart sistem sebelum lanjut ke instalasi aplikasi berat"
      ]
    },
    {
      id: "reg-03",
      seq: "03",
      tag: "[Component]",
      title: "AIO Visual C++, DirectX, .NET Framework",
      diagramType: "hex-gauge",
      diagramLabel: "HEX",
      info: "Aplikasi Windows sangat bergantung support atau tidaknya sebagian besar aplikasi dengan adanya Visual C+, DirectX, dan .NETfx (expert user). Dipasang di awal agar tidak muncul error missing .dll.",
      tasks: [
        "Install AIO Visual C++ Redistributable (x86 & x64)",
        "Install DirectX End-User Runtime",
        "Pastikan .NET Framework (3.5 & 4.8+) aktif untuk kompatibilitas aplikasi"
      ]
    },
    {
      id: "reg-04",
      seq: "04",
      tag: "[Doc Managers]",
      title: "Microsoft Office 2007 / 2010 / 2016 / 2019 / LTSC",
      diagramType: "dual-orbit",
      diagramLabel: "ORBIT",
      info: "Menggunakan versi build Ms. Office yang disarankan dengan performa dan kompatibilitas yang stabil. Dipasang saat kondisi sistem masih bersih dan ringan agar proses instalasi cepat dan minim corrupt.",
      tasks: [
        "Pilih versi & build Microsoft Office yang stabil sesuai kebutuhan klien",
        "Jalankan instalasi hingga selesai tanpa interupsi",
        "Pastikan seluruh paket utama (Word, Excel, PowerPoint) terpasang normal"
      ]
    },
    {
      id: "reg-05",
      seq: "05",
      tag: "[Readers]",
      title: "Adobe Reader / Acrobat Reader DC",
      diagramType: "diamond-gauge",
      diagramLabel: "DIAMOND",
      info: "Adobe Reader DC adalah pilihan untuk expert user, umumnya gunakan Adobe Reader. Untuk Windows 8.1/10/11 sebenarnya tidak memerlukan Reader PDF tambahan, namun tetap disarankan untuk kebutuhan cetak & form dokumen.",
      tasks: [
        "Install Adobe Reader (umum) atau Acrobat Reader DC (expert user)",
        "Verifikasi tampilan dokumen PDF & fungsi cetak berjalan lancar"
      ]
    },
    {
      id: "reg-06",
      seq: "06",
      tag: "[Activator]",
      title: "Windows Loader / Re-Loader 2.6 Final / AIO Activators / MAS",
      diagramType: "cyber-meter",
      diagramLabel: "GAUGE",
      info: "Hanya jika diperlukan karena sebagian instalasi Windows memiliki activator sendiri (built-in activators). Ditaruh setelah Windows & Office terpasang agar aktivasi keduanya cukup dijalankan dalam satu kali kerja (single-run).",
      tasks: [
        "Cek status aktivasi bawaan Windows (built-in activator)",
        "Jalankan Windows Loader / Re-Loader 2.6 Final / AIO / MAS (jika diperlukan)",
        "Pastikan status Windows dan Microsoft Office sama-sama Activated"
      ]
    },
    {
      id: "reg-07",
      seq: "07",
      tag: "[Browsers]",
      title: "Google Chrome / Mozilla Firefox",
      diagramType: "radar-sweep",
      diagramLabel: "RADAR",
      info: "Mengutamakan Google Chrome, untuk PC dengan spek tinggi mengutamakan Firefox (atau sesuai preferensi user). Jalankan browser sekali setelah terinstal agar profil pengguna terbentuk sebelum pasang IDM.",
      tasks: [
        "Install Google Chrome (utama) atau Mozilla Firefox (spek tinggi)",
        "Buka browser minimal 1x agar direktori profil user terbentuk",
        "Atur browser utama sebagai Default Web Browser"
      ]
    },
    {
      id: "reg-08",
      seq: "08",
      tag: "[Download Manager]",
      title: "IDM (Internet Download Manager)",
      diagramType: "pulse-ring",
      diagramLabel: "PULSE",
      info: "Solusi download menggunakan IDM versi terbaru (expert user) jika diperlukan. Dipasang tepat setelah browser dibuka agar ekstensi IDM Integration Module otomatis terdeteksi.",
      tasks: [
        "Install IDM versi terbaru (jika diperlukan)",
        "Terapkan registrasi/aktivasi IDM",
        "Pastikan modul ekstensi IDM aktif di Chrome/Firefox"
      ]
    },
    {
      id: "reg-09",
      seq: "09",
      tag: "[Video Players]",
      title: "PotPlayer / KMPlayer",
      diagramType: "wave-orb",
      diagramLabel: "ORB",
      info: "PotPlayer adalah video player terbaik dengan performa stabil di semua device, mendukung hampir semua codec Windows. KMPlayer dapat digunakan sebagai alternatif.",
      tasks: [
        "Install PotPlayer (rekomendasi utama) atau KMPlayer",
        "Uji pemutaran file video & pastikan codec berjalan mulus"
      ]
    },
    {
      id: "reg-10",
      seq: "10",
      tag: "[Audio Players]",
      title: "AIMP4 / Winamp",
      diagramType: "equalizer-arc",
      diagramLabel: "SONIC",
      info: "Gunakan AIMP versi terbaru untuk pemutar musik yang ringan dan jernih; alternatif bisa menggunakan Winamp.",
      tasks: [
        "Install AIMP4 versi terbaru (atau Winamp sebagai alternatif)",
        "Atur asosiasi file audio (.mp3, .wav, .flac)"
      ]
    },
    {
      id: "reg-11",
      seq: "11",
      tag: "[Webcams]",
      title: "WebcamMax / Camersoft / Webcam7",
      diagramType: "aperture-ring",
      diagramLabel: "LENS",
      info: "Menggunakan salah satu aplikasi webcam yang tersedia atau sesuai kebutuhan user (opsional). User wanita biasa menggunakan WebCamMax dengan efek bervariasi.",
      tasks: [
        "Konfirmasi kebutuhan aplikasi kamera dengan user (opsional)",
        "Install WebCamMax / Camersoft / Webcam7 & tes preview kamera"
      ]
    },
    {
      id: "reg-12",
      seq: "12",
      tag: "[Uninstallers]",
      title: "Uninstall Tool / Total Uninstall / Revo Uninstaller Pro",
      diagramType: "shield-grid",
      diagramLabel: "PORTABLE",
      info: "Uninstaller jika diperlukan (expert user). Semua aplikasi tersebut disarankan menggunakan versi Portable dari flashdisk teknisi agar tidak diinstal permanen dan disalahgunakan user awam.",
      tasks: [
        "Siapkan versi Portable di media flashdisk teknisi",
        "Gunakan hanya bila perlu membersihkan sisa program (jangan install permanen)"
      ]
    },
    {
      id: "reg-13",
      seq: "13",
      tag: "[Protectors]",
      title: "Avast Internet Security / Smadav",
      diagramType: "fortress-ring",
      diagramLabel: "SHIELD",
      info: "Instalasi terakhir menggunakan Antivirus terpercaya: Antivirus Luar (Avast) dan Dalam (Smadav) guna melancarkan penginstalan aplikasi-aplikasi sebelumnya. Masukkan folder activator ke Exclusion List.",
      tasks: [
        "Tambahkan folder master activator/patch ke Exclusion List",
        "Install Antivirus Luar (Avast Internet Security)",
        "Install Antivirus Dalam (Smadav) sebagai proteksi lokal USB"
      ]
    },
    {
      id: "reg-14",
      seq: "14",
      tag: "[Cleaners]",
      title: "CCleaner / Glary Utilities / Clean Master",
      diagramType: "sweep-arc",
      diagramLabel: "SWEEP",
      info: "CCleaner versi terbaru; untuk expert user bisa memilih Glary Utilities. Dijalankan paling akhir untuk menyapu bersih seluruh file sampah sisa instalasi (Temp), sisa ekstrak WinRAR, dan cache registry.",
      tasks: [
        "Install CCleaner versi terbaru atau Glary Utilities (expert user)",
        "Jalankan Cleaner untuk menghapus file Temp & sisa ekstrak installer",
        "Lakukan Registry Clean ringan sebelum serah terima unit"
      ]
    }
  ],
  advance: [
    {
      id: "adv-01",
      seq: "A1",
      tag: "[Windows Setting / CPanel]",
      title: "Disable Windows Update",
      diagramType: "lock-ring",
      diagramLabel: "LOCK",
      info: "Masuk ke Control Panel / Settings masing-masing Windows untuk menonaktifkan Windows Update (gunakan aplikasi tambahan khusus Windows 10/11 bila perlu) sebelum terhubung ke internet agar driver tidak tertimpa.",
      tasks: [
        "Buka Control Panel / Windows Services / Update Blocker (Windows 10/11)",
        "Nonaktifkan Windows Update secara permanen sebelum menyalakan Wi-Fi"
      ]
    },
    {
      id: "adv-02",
      seq: "A2",
      tag: "[Apps Integration]",
      title: "Browsers with IDM & Default Third-Party Apps",
      diagramType: "link-nodes",
      diagramLabel: "SYNC",
      info: "Mengecek integrasi antara satu aplikasi dengan aplikasi pihak ketiga lainnya seperti Browser dengan IDM, ekstensi satu dengan lainnya, serta memastikan audio dibuka oleh audio player dan video dibuka oleh video player yang terinstal.",
      tasks: [
        "Nyalakan koneksi internet & pastikan ekstensi IDM aktif di Browser",
        "Set Default Apps: PDF ke Adobe Reader, Video ke PotPlayer, Audio ke AIMP"
      ]
    },
    {
      id: "adv-03",
      seq: "A3",
      tag: "[Apps Fixing]",
      title: "Cek Semua Aplikasi yang Sudah Terinstal",
      diagramType: "diagnostic-ring",
      diagramLabel: "CHECK",
      info: "Membuka dan mengecek semua kondisi aplikasi setelah melakukan proses instalasi termasuk semua start pop-up pada aplikasi seperti Ms. Office, IDM, Browsers, Readers, dll.",
      tasks: [
        "Buka Ms. Office, IDM, Browser, dan Reader satu per satu",
        "Selesaikan first-time setup wizard & hilangkan pop-up awal",
        "Pastikan tidak ada notifikasi trial atau error lisensi"
      ]
    },
    {
      id: "adv-04",
      seq: "A4",
      tag: "[Windows Run Command]",
      title: "msconfig & Startup Optimization",
      diagramType: "turbo-dial",
      diagramLabel: "BOOT",
      info: "Mengorganisir startup Windows setelah semua aplikasi terinstal dan dibuka pertama kali. Gunakan msconfig / Task Manager Startup untuk mendisable aplikasi yang ikut terbuka saat startup agar booting cepat.",
      tasks: [
        "Buka Run (Win + R) ketik msconfig / buka Task Manager > Startup",
        "Disable aplikasi non-esensial yang membebani waktu booting"
      ]
    },
    {
      id: "adv-05",
      seq: "A5",
      tag: "[Running Test & Restore Point]",
      title: "Uji Fungsi Aplikasi Terpilih & System Restore",
      diagramType: "core-complete",
      diagramLabel: "FINAL",
      info: "Melakukan Running Test menggunakan aplikasi terpilih dan pengecekan fungsi vital hardware (Keyboard, Touchpad, Audio, Mic, Webcam, Wi-Fi, Port USB), lalu buat System Restore Point sebagai jaring pengaman.",
      tasks: [
        "Lakukan Running Test pada aplikasi terpilih & cek fungsi hardware vital",
        "Buat 1 titik System Restore Point ('Fresh Install - Ready to Use')"
      ]
    }
  ]
};
