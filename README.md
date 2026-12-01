# Modul Offline Matematik Tingkatan 4 — Pengembaraan Pulau Matematik

Modul ulang kaji Matematik KSSM Tingkatan 4 (10 bab + Cabaran Campuran) oleh Cikgu HAP, SMK Bugaya II, Semporna.

- **Murid:** buka halaman utama repo ini (GitHub Pages). Modul berfungsi tanpa internet selepas dibuka.
- **Guru:** `dashboard.html` (memerlukan PIN).

## Pasang sebagai aplikasi
- **Android (Chrome):** buka pautan › butang **Pasang** dalam modul, atau menu ⋮ › *Tambah ke skrin utama*.
- **iPhone/iPad (Safari):** butang Kongsi › *Add to Home Screen*.
- Murid: ikon **MathsT4 Modul Murid**. Guru: buka `dashboard.html` dan pasang ikon **MathsT4 Modul Guru**.
- Selepas dibuka sekali, modul murid berfungsi tanpa internet. Versi baharu dimuat turun secara senyap dan digunakan pada pembukaan seterusnya.

Fail:
- `index.html` — modul murid (pendaftaran kod kelas, ujian diagnostik pra/pasca, penghantaran data apabila ada internet)
- `dashboard.html` — dashboard analisis guru
- `soalan.js` — bank soalan ujian diagnostik
- `tetapan.js` — pautan Google Apps Script (`MODUL_API_URL`)
- `sw.js`, `manifest-murid.webmanifest`, `manifest-guru.webmanifest`, `ikon/` — aplikasi boleh dipasang (PWA). Naikkan `VERSI` dalam `sw.js` jika senarai fail berubah.

Data murid disimpan dalam Google Sheet peribadi guru, bukan dalam repo ini.
