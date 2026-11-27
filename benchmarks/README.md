# Data Benchmark — Windows 11 vs Bazzite OS

Folder ini menyimpan seluruh data mentah (*raw telemetry logs*) dan hasil pengolahan data pengujian performa gaming lintas sistem operasi antara **Windows 11** dan **Bazzite OS** pada dua perangkat uji berbeda.

## Skenario Pengujian

- **Sistem Operasi**: Windows 11 vs Bazzite OS (Linux)
- **Game Uji**:
  1. *Cyberpunk 2077*
  2. *Wuthering Waves*
- **Sumber Log CSV**:
  - **CapFrameX** (Windows 11 — frametime, FPS, 1% low, dan metrik GPU/CPU)
  - **MangoHud** (Bazzite OS — frametime, FPS, 1% low, dan metrik GPU/CPU)
  - **Aether OS** (Windows 11 & Bazzite OS — telemetri sistem *real-time* dalam format `samples.csv` dan `meta.json`)

## Struktur Direktori

```text
benchmarks/
├── laptop-a/           # Log mentah CSV (CapFrameX, MangoHud, Aether OS) untuk Perangkat A
├── laptop-b/           # Log mentah CSV (CapFrameX, MangoHud, Aether OS) untuk Perangkat B
└── hasil-olah-data/    # Tabel rekapitulasi, skrip olah data, dan grafik perbandingan akhir
```

## Konvensi Penamaan Berkas (Disarankan)

Agar mudah ditelusuri saat analisis, gunakan format penamaan yang konsisten:

```text
<os>_<game>_<tool>_run<n>.csv
```

Contoh:
- `win11_cyberpunk2077_capframex_run1.csv`
- `bazzite_cyberpunk2077_mangohud_run1.csv`
- `win11_wuwa_aetheros_run1.csv`
- `bazzite_wuwa_aetheros_run1.csv`
