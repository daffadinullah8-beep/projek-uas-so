# Aether OS

**Aether OS** adalah aplikasi pemantau sumber daya sistem *real-time* lintas-OS (**Windows 11** & **Linux/Bazzite OS**) berbasis **Electron + FastAPI + Web Dashboard**. Aplikasi ini dikembangkan sebagai proyek akhir mata kuliah Sistem Operasi untuk mendukung studi kasus perbandingan performa gaming (*Cyberpunk 2077* dan *Wuthering Waves*) pada dua spesifikasi laptop berbeda.

Aether OS mengumpulkan telemetri perangkat keras langsung dari sumber sistem operasi (Linux `/proc`, `/sys`, NVML; serta Windows `psutil`, Windows CIM, dan NVML). Metrik yang tidak memiliki sumber sensor pada perangkat tertentu ditampilkan secara transparan sebagai `unavailable`, bukan diisi dengan angka perkiraan.

---

## Fitur Utama

- **Pemantauan CPU**: Beban total CPU, pemantauan *per-core*, frekuensi, suhu, dan daya (jika tersedia dari sensor OS/driver).
- **Pemantauan GPU**: Beban komputasi GPU, konsumsi daya, suhu, penggunaan & bandwidth VRAM, serta trafik PCIe.
- **Memori (RAM & Swap/ZRAM)**: Kapasitas terpakai, tersedia, serta pemantauan Swap/ZRAM.
- **Storage I/O**: Kecepatan baca dan tulis (*read/write throughput*) perangkat penyimpanan secara *real-time*.
- **Grafik Timeline 60 Detik**: Visualisasi tren metrik perangkat keras dalam jendela waktu 60 detik terakhir.
- **Events & System Info**: Informasi spesifikasi perangkat keras, sistem operasi, driver, serta catatan kejadian sistem.
- **Session Manager**: Perekaman sesi telemetri ke format `samples.csv` dan `meta.json`, perbandingan antar sesi lintas OS, serta ekspor data.
- **Live HUD Overlay**: Mode tampilan *overlay* ringkas dengan pilihan tema **Light**, **Dark**, dan **Neon**.

---

## Struktur Direktori Repositori

```text
projek-uas-so/
├── server/          # Backend Python FastAPI: collector telemetri Windows/Linux, skema API, dan perekam sesi
├── web/             # Frontend Web Dashboard modular (HTML/CSS/Vanilla JS) & tema UI (Light/Default, Dark/Minimal, Neon)
├── assets/          # Aset aplikasi desktop (ikon Windows .ico & Linux .png)
├── docs/            # Dokumentasi final proyek (makalah PDF/DOCX, slide PPTX) dan arsip catatan pengembangan (docs/archive/)
├── benchmarks/      # Data uji performa Windows 11 vs Bazzite OS (laptop-a/, laptop-b/, hasil-olah-data/)
├── logs/            # Direktori penyimpanan log sesi perekaman Aether OS (diabaikan oleh Git kecuali .gitkeep)
├── tests/           # Pengujian otomatis (Smoke Test UI berbasis jsdom & unit test collector backend Windows)
├── .github/         # Pipeline CI/CD GitHub Actions untuk build & rilis otomatis installer Windows/Linux
├── main.js          # Entry point aplikasi desktop Electron
├── preload.js       # Preload script penghubung aman Electron–Web UI
└── package.json     # Konfigurasi proyek Node.js dan Electron Builder
```

---

## Cara Instalasi & Menjalankan Aplikasi

### Opsi 1: Unduh Installer Siap Pakai (Disarankan untuk Pengguna)

Anda tidak perlu memasang Node.js atau Python jika hanya ingin menjalankan aplikasi:

1. Buka halaman **GitHub Releases**: [Latest build from main](https://github.com/daffadinullah8-beep/projek-uas-so/releases).
2. Unduh paket sesuai sistem operasi Anda:
   - **Windows**: `Aether OS-Setup-1.0.0.exe` (installer) atau `Aether OS-Portable-1.0.0.exe` (portabel).
   - **Linux / Bazzite OS**: berkas `.AppImage` atau `.deb`.
3. Jalankan aplikasi secara langsung (backend FastAPI sudah dibundel sebagai *executable* mandiri).

---

### Opsi 2: Menjalankan Mode Pengembangan (*Development*)

#### Prasyarat
- **Node.js** (disarankan v20+) dan **npm**
- **Python 3.11+**

#### 1. Clone Repositori & Pasang Dependensi Node.js

```bash
git clone https://github.com/daffadinullah8-beep/projek-uas-so.git
cd projek-uas-so
npm install
```

#### 2. Siapkan Virtual Environment & Dependensi Python Backend

**Windows (PowerShell):**
```powershell
py -3 -m venv server\.venv
server\.venv\Scripts\python.exe -m pip install -r server\requirements.txt
```

**Linux / Bazzite OS:**
```bash
python3 -m venv server/.venv
server/.venv/bin/python -m pip install -r server/requirements.txt
```

#### 3. Menjalankan Aplikasi

- **Aplikasi Desktop Electron** (otomatis menjalankan backend dan menutupnya saat jendela ditutup):
  ```bash
  npm start
  ```
- **Backend & Web Dashboard saja** (akses melalui `http://127.0.0.1:5130`, atau tambahkan `?mock=1` untuk mode demo):
  - Windows: `server\.venv\Scripts\python.exe server\server.py`
  - Linux: `server/.venv/bin/python server/server.py`

#### 4. Menjalankan Pengujian (*Testing*)

- **Smoke Test UI**:
  ```bash
  cd tests
  npm install
  npm test
  ```
- **Unit Test Backend Windows**:
  ```powershell
  py -3 -m unittest discover -s tests -p "test_windows_backend.py"
  ```

---

## Tautan Terkait

- **Video Demo Aplikasi & Pengujian**: `[Tautan YouTube / Google Drive — Segera Diperbarui]`
- **Laporan Lengkap Proyek (Makalah & Slide)**: `[Tautan Laporan / Folder docs/ — Segera Diperbarui]`
- **Rilis Installer Terbaru**: [GitHub Releases — Latest build from main](https://github.com/daffadinullah8-beep/projek-uas-so/releases)

---

## Tim Penyusun

**Program Studi Informatika — Fakultas Teknik, Universitas Siliwangi (2026)**

- **Mata Kuliah**: Sistem Operasi
- **Dosen Pengampu**: Muhammad Sidik Asyaky, S.T., M.T.

| No. | Nama Lengkap | NPM |
|:---:|---|:---:|
| 1 | Repat Dwi Gunanda | `257006111069` |
| 2 | Rahman | `257006111073` |
| 3 | Nadila Nuryadina | `257006111078` |
| 4 | Reva Imeilda | `257006111108` |
| 5 | Daffa Dinulah | `257006111121` |
| 6 | Mochamad Syam Firza R | `257006111122` |
