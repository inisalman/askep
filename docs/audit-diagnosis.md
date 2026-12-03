# Audit referensi diagnosis keperawatan

Audit mencakup 149 halaman diagnosis pada [indeks Perawat.org](https://perawat.org/149-diagnosis-keperawatan-indonesia/). Kode SDKI dipakai untuk memasangkan halaman rujukan dengan dataset. Tipe diverifikasi dari bagian penulisan diagnosis apabila tersedia, lalu dicocokkan dengan cadangan SDKI di repo. Definisi dibandingkan berdasarkan makna dan 15 definisi diperbaiki. Rincian tindakan memakai pengelompokan yang tertulis di sumber. Deskripsi tindakan Terapi Oksigen diringkas dengan mempertahankan cakupan tiap kategori.

Hasilnya mencakup 86 diagnosis aktual, 49 diagnosis risiko, dan 14 diagnosis promosi kesehatan. Seluruh 336 entri intervensi yang tercantum pada halaman-halaman itu memiliki rincian tindakan. Sebanyak 20 kolom DS atau DO bertanda “Cek sumber” karena artikel masing-masing menyebut “Tidak tersedia”. Verifikasi kolom ini memerlukan rujukan SDKI yang memuat indikatornya secara eksplisit. Audit ini menggunakan artikel untuk cakupan tanda dan gejala yang ditampilkan, dengan data SDKI dan SIKI yang ditinjau secara silang pada kasus yang dicatat di bawah.

- Pemantauan Cairan dan Manajemen Syok Hipovolemik memakai kode yang tercantum pada dokumen Pemerintah Kota Tasikmalaya. Dokumen yang sama mendukung kode untuk Terapi Aktivitas dan Pengontrolan Infeksi. [Perda Kota Tasikmalaya No. 1 Tahun 2025, lampiran](https://jdih.tasikmalayakota.go.id/dokumen-hukum/produk-hukum/perda-no-1-tahun-2025/unduh)
- Manajemen Hipoglikemia memakai I.03113. Artikel terkait menuliskan I.03115 untuk dua intervensi, sementara rujukan pembanding menautkan I.03113 ke hipoglikemia. [NurseKit](https://nursekit.org/siki/) · [Universitas Muhammadiyah Ponorogo](https://eprints.umpo.ac.id/16566/11/10_KIA%20Dinatur_RPL_Fullteks.pdf#page=43)

## Hasil per kode

Angka menunjukkan jumlah indikator, faktor, atau intervensi yang tercantum. “Nihil” berarti artikel menyatakan tidak ada. Tanda “–” berarti bagian tersebut tidak berlaku untuk tipe diagnosis itu. Kolom faktor menunjukkan etiologi untuk diagnosis aktual dan faktor risiko untuk diagnosis risiko.

| Kode dan sumber | Tipe | DS | DO | Faktor | SIKI | Catatan |
|---|---|---:|---:|---:|---:|---|
| [D.0001](https://perawat.org/bersihan-jalan-napas-tidak-efektif/) | Aktual | Nihil | 5 | 13 | 3 |  |
| [D.0002](https://perawat.org/gangguan-penyapihan-ventilator/) | Aktual | Nihil | 7 | 11 | 2 |  |
| [D.0003](https://perawat.org/gangguan-pertukaran-gas/) | Aktual | 1 | 5 | 2 | 2 |  |
| [D.0004](https://perawat.org/gangguan-ventilasi-spontan/) | Aktual | 1 | 5 | 2 | 2 |  |
| [D.0005](https://perawat.org/pola-napas-tidak-efektif/) | Aktual | 1 | 4 | 15 | 2 |  |
| [D.0006](https://perawat.org/risiko-aspirasi/) | Risiko | – | – | 15 | 2 |  |
| [D.0007](https://perawat.org/gangguan-sirkulasi-spontan/) | Aktual | 1 | 4 | 3 | 3 | Pengelompokan DS mengikuti artikel rujukan |
| [D.0008](https://perawat.org/penurunan-curah-jantung/) | Aktual | 6 | 13 | 4 | 2 | Tanda/gejala mengikuti kelompok penyebab pada sumber |
| [D.0009](https://perawat.org/perfusi-perifer-tidak-efektif/) | Aktual | Nihil | 5 | 8 | 2 |  |
| [D.0010](https://perawat.org/risiko-gangguan-sirkulasi-spontan/) | Risiko | – | – | 11 | 2 |  |
| [D.0011](https://perawat.org/risiko-penurunan-curah-jantung/) | Risiko | – | – | 5 | 2 |  |
| [D.0012](https://perawat.org/risiko-perdarahan/) | Risiko | – | – | 11 | 1 |  |
| [D.0013](https://perawat.org/risiko-perfusi-gastrointestinal-tidak-efektif/) | Risiko | – | – | 16 | 2 |  |
| [D.0014](https://perawat.org/risiko-perfusi-miokard-tidak-efektif/) | Risiko | – | – | 14 | 4 |  |
| [D.0015](https://perawat.org/risiko-perfusi-perifer-tidak-efektif/) | Risiko | – | – | 7 | 2 |  |
| [D.0016](https://perawat.org/risiko-perfusi-renal-tidak-efektif/) | Risiko | – | – | 20 | 2 |  |
| [D.0017](https://perawat.org/risiko-perfusi-serebral-tidak-efektif/) | Risiko | – | – | 25 | 2 |  |
| [D.0018](https://perawat.org/berat-badan-lebih/) | Aktual | Nihil | 3 | 13 | 3 |  |
| [D.0019](https://perawat.org/defisit-nutrisi/) | Aktual | Nihil | 1 | 6 | 2 |  |
| [D.0020](https://perawat.org/diare/) | Aktual | Nihil | 2 | 13 | 2 | Pemantauan Cairan I.03121 |
| [D.0021](https://perawat.org/disfungsi-motilitas-gastrointestinal/) | Aktual | 2 | 1 | 9 | 2 | Pengontrolan Infeksi I.14551 |
| [D.0022](https://perawat.org/hipervolemia/) | Aktual | 3 | 4 | 5 | 2 | Pemantauan Cairan I.03121 |
| [D.0023](https://perawat.org/hipovolemia/) | Aktual | Nihil | 8 | 5 | 2 | Manajemen Syok Hipovolemik I.02050 |
| [D.0024](https://perawat.org/ikterik-neonatus/) | Aktual | Nihil | 4 | 5 | 2 |  |
| [D.0025](https://perawat.org/kesiapan-peningkatan-keseimbangan-cairan/) | Promosi Kesehatan | 1 | 4 | – | 2 | Pemantauan Cairan I.03121 |
| [D.0026](https://perawat.org/kesiapan-peningkatan-nutrisi/) | Promosi Kesehatan | 1 | 1 | – | 2 |  |
| [D.0027](https://perawat.org/ketidakstabilan-kadar-glukosa-darah/) | Aktual | 3 | 3 | 12 | 2 | Manajemen Hipoglikemia I.03113, Tanda/gejala mengikuti kelompok penyebab pada sumber |
| [D.0028](https://perawat.org/menyusui-efektif/) | Promosi Kesehatan | 1 | 7 | – | 3 |  |
| [D.0029](https://perawat.org/menyusui-tidak-efektif/) | Aktual | 2 | 4 | 12 | 2 |  |
| [D.0030](https://perawat.org/obesitas/) | Aktual | Nihil | 2 | 13 | 2 |  |
| [D.0031](https://perawat.org/risiko-berat-badan-lebih/) | Risiko | – | – | 13 | 2 |  |
| [D.0032](https://perawat.org/risiko-defisit-nutrisi/) | Risiko | – | – | 6 | 2 |  |
| [D.0033](https://perawat.org/risiko-disfungsi-motilitas-gastrointestinal/) | Risiko | – | – | 13 | 2 | Pengontrolan Infeksi I.14551 |
| [D.0034](https://perawat.org/risiko-hipovolemia/) | Risiko | – | – | 9 | 2 |  |
| [D.0035](https://perawat.org/risiko-ikterik-neonatus/) | Risiko | – | – | 6 | 2 |  |
| [D.0036](https://perawat.org/risiko-ketidakseimbangan-cairan/) | Risiko | – | – | 9 | 2 |  |
| [D.0037](https://perawat.org/risiko-ketidakseimbangan-elektrolit/) | Risiko | – | – | 8 | 1 |  |
| [D.0038](https://perawat.org/risiko-ketidakstabilan-kadar-glukosa-darah/) | Risiko | – | – | 9 | 2 | Manajemen Hipoglikemia I.03113 |
| [D.0039](https://perawat.org/risiko-syok/) | Risiko | – | – | 6 | 2 |  |
| [D.0040](https://perawat.org/gangguan-eliminasi-urin/) | Aktual | 6 | 3 | 10 | 3 | Pengontrolan Infeksi I.14551 |
| [D.0041](https://perawat.org/inkontinensia-fekal/) | Aktual | 2 | 1 | 9 | 2 |  |
| [D.0042](https://perawat.org/inkontinensia-urin-berlanjut/) | Aktual | 2 | Nihil | 6 | 2 |  |
| [D.0043](https://perawat.org/inkontinensia-urin-berlebih/) | Aktual | 2 | 1 | 4 | 2 |  |
| [D.0044](https://perawat.org/inkontinensia-urin-fungsional/) | Aktual | 1 | Cek sumber | 7 | 2 |  |
| [D.0045](https://perawat.org/inkontinensia-urin-refleks/) | Aktual | 6 | 1 | 2 | 2 |  |
| [D.0046](https://perawat.org/inkontinensia-urin-stres/) | Aktual | 1 | Cek sumber | 5 | 2 |  |
| [D.0047](https://perawat.org/inkontinensia-urin-urgensi/) | Aktual | 1 | Cek sumber | 4 | 2 |  |
| [D.0048](https://perawat.org/kesiapan-peningkatan-eliminasi-urin/) | Promosi Kesehatan | 1 | 2 | – | 1 |  |
| [D.0049](https://perawat.org/konstipasi/) | Aktual | 2 | 2 | 18 | 2 |  |
| [D.0050](https://perawat.org/retensi-urin/) | Aktual | 1 | 2 | 5 | 1 |  |
| [D.0051](https://perawat.org/risiko-inkontinensia-urin-urgensi/) | Risiko | – | – | 6 | 1 | Definisi lokal mempertahankan unsur urgensi |
| [D.0052](https://perawat.org/risiko-konstipasi/) | Risiko | – | – | 18 | 1 |  |
| [D.0053](https://perawat.org/disorganisasi-perilaku-bayi/) | Aktual | Cek sumber | 4 | 11 | 1 |  |
| [D.0054](https://perawat.org/gangguan-mobilitas-fisik/) | Aktual | 1 | 2 | 21 | 2 |  |
| [D.0055](https://perawat.org/gangguan-pola-tidur/) | Aktual | 5 | Cek sumber | 6 | 2 |  |
| [D.0056](https://perawat.org/intoleransi-aktivitas/) | Aktual | 1 | 1 | 5 | 2 | Terapi Aktivitas I.05186 |
| [D.0057](https://perawat.org/keletihan/) | Aktual | 3 | 2 | 7 | 2 |  |
| [D.0058](https://perawat.org/kesiapan-peningkatan-tidur/) | Promosi Kesehatan | 2 | 1 | – | 2 |  |
| [D.0059](https://perawat.org/risiko-disorganisasi-perilaku-bayi/) | Risiko | – | – | 6 | 2 |  |
| [D.0060](https://perawat.org/risiko-intoleransi-aktivitas/) | Risiko | – | – | 5 | 2 |  |
| [D.0061](https://perawat.org/disrefleksia-otonom/) | Aktual | 1 | 5 | 3 | 1 |  |
| [D.0062](https://perawat.org/gangguan-memori/) | Aktual | 5 | 1 | 10 | 2 |  |
| [D.0063](https://perawat.org/gangguan-menelan/) | Aktual | 1 | 4 | 15 | 2 |  |
| [D.0064](https://perawat.org/konfusi-akut/) | Aktual | 2 | 3 | 5 | 3 |  |
| [D.0065](https://perawat.org/konfusi-kronis/) | Aktual | 2 | 5 | 3 | 3 |  |
| [D.0066](https://perawat.org/penurunan-kapasitas-adaptif-intrakranial/) | Aktual | 1 | 6 | 6 | 2 |  |
| [D.0067](https://perawat.org/risiko-disfungsi-neurovaskuler-perifer/) | Risiko | – | – | 8 | 2 |  |
| [D.0068](https://perawat.org/risiko-konfusi-akut/) | Risiko | – | – | 15 | 3 |  |
| [D.0069](https://perawat.org/disfungsi-seksual/) | Aktual | 7 | Cek sumber | 11 | 2 |  |
| [D.0070](https://perawat.org/kesiapan-persalinan/) | Promosi Kesehatan | 3 | Cek sumber | – | 1 |  |
| [D.0071](https://perawat.org/pola-seksual-tidak-efektif/) | Aktual | 4 | Cek sumber | 7 | 2 | Tipe dikonfirmasi dari cadangan SDKI dan struktur artikel |
| [D.0072](https://perawat.org/risiko-disfungsi-seksual/) | Risiko | – | – | 16 | 2 |  |
| [D.0073](https://perawat.org/risiko-kehamilan-tidak-dikehendaki/) | Risiko | – | – | 7 | 2 |  |
| [D.0074](https://perawat.org/gangguan-rasa-nyaman/) | Aktual | 1 | 1 | 7 | 3 |  |
| [D.0075](https://perawat.org/ketidaknyamanan-pasca-partum/) | Aktual | 1 | 4 | 6 | 2 |  |
| [D.0076](https://perawat.org/nausea/) | Aktual | 3 | Cek sumber | 18 | 2 |  |
| [D.0077](https://perawat.org/nyeri-akut/) | Aktual | 1 | 5 | 3 | 2 |  |
| [D.0078](https://perawat.org/nyeri-kronis/) | Aktual | 2 | 3 | 13 | 3 |  |
| [D.0079](https://perawat.org/nyeri-melahirkan/) | Aktual | 2 | 3 | 2 | 3 |  |
| [D.0080](https://perawat.org/ansietas/) | Aktual | 3 | 3 | 12 | 2 |  |
| [D.0081](https://perawat.org/berduka/) | Aktual | 4 | 3 | 4 | 2 |  |
| [D.0082](https://perawat.org/distres-spiritual/) | Aktual | 3 | 2 | 10 | 2 |  |
| [D.0083](https://perawat.org/gangguan-citra-tubuh/) | Aktual | 1 | 2 | 7 | 2 |  |
| [D.0084](https://perawat.org/gangguan-identitas-diri/) | Aktual | 3 | 4 | 4 | 3 |  |
| [D.0085](https://perawat.org/gangguan-persepsi-sensori/) | Aktual | 2 | 3 | 8 | 3 |  |
| [D.0086](https://perawat.org/harga-diri-rendah-kronis/) | Aktual | 7 | 3 | 7 | 3 |  |
| [D.0087](https://perawat.org/harga-diri-rendah-situasional/) | Aktual | 4 | 4 | 8 | 3 |  |
| [D.0088](https://perawat.org/keputusasaan/) | Aktual | 1 | 1 | 6 | 3 |  |
| [D.0089](https://perawat.org/kesiapan-peningkatan-konsep-diri/) | Promosi Kesehatan | 2 | Cek sumber | – | 3 |  |
| [D.0090](https://perawat.org/kesiapan-peningkatan-koping-keluarga/) | Promosi Kesehatan | 2 | Cek sumber | – | 3 |  |
| [D.0091](https://perawat.org/kesiapan-peningkatan-koping-komunitas/) | Promosi Kesehatan | 2 | 1 | – | 2 |  |
| [D.0092](https://perawat.org/ketidakberdayaan/) | Aktual | 1 | 1 | 3 | 2 |  |
| [D.0093](https://perawat.org/ketidakmampuan-koping-keluarga/) | Aktual | 1 | 3 | 4 | 2 |  |
| [D.0094](https://perawat.org/koping-defensif/) | Aktual | 4 | 1 | 8 | 3 |  |
| [D.0095](https://perawat.org/koping-komunitas-tidak-efektif/) | Aktual | 1 | 3 | 5 | 3 |  |
| [D.0096](https://perawat.org/koping-tidak-efektif/) | Aktual | 1 | 2 | 10 | 3 |  |
| [D.0097](https://perawat.org/penurunan-koping-keluarga/) | Aktual | 1 | 2 | 13 | 2 |  |
| [D.0098](https://perawat.org/penyangkalan-tidak-efektif/) | Aktual | 1 | 1 | 7 | 2 |  |
| [D.0099](https://perawat.org/perilaku-kesehatan-cenderung-berisiko/) | Aktual | Cek sumber | 3 | 7 | 1 |  |
| [D.0100](https://perawat.org/risiko-distres-spiritual/) | Risiko | – | – | 18 | 2 |  |
| [D.0101](https://perawat.org/risiko-harga-diri-rendah-kronis/) | Risiko | – | – | 11 | 3 |  |
| [D.0102](https://perawat.org/risiko-harga-diri-rendah-situasional/) | Risiko | – | – | 15 | 3 |  |
| [D.0103](https://perawat.org/risiko-ketidakberdayaan/) | Risiko | – | – | 11 | 2 |  |
| [D.0104](https://perawat.org/sindrom-pasca-trauma/) | Aktual | 3 | 4 | 5 | 2 |  |
| [D.0105](https://perawat.org/waham/) | Aktual | 1 | 3 | 4 | 2 |  |
| [D.0106](https://perawat.org/gangguan-tumbuh-kembang/) | Aktual | Cek sumber | 2 | 6 | 3 |  |
| [D.0107](https://perawat.org/risiko-gangguan-perkembangan/) | Risiko | – | – | 22 | 2 |  |
| [D.0108](https://perawat.org/risiko-gangguan-pertumbuhan/) | Risiko | – | – | 13 | 2 |  |
| [D.0109](https://perawat.org/defisit-perawatan-diri/) | Aktual | 1 | 2 | 5 | 5 |  |
| [D.0110](https://perawat.org/defisit-kesehatan-komunitas/) | Aktual | Cek sumber | 2 | 8 | 2 |  |
| [D.0111](https://perawat.org/defisit-pengetahuan/) | Aktual | 1 | 2 | 7 | 1 |  |
| [D.0112](https://perawat.org/kesiapan-peningkatan-manajemen-kesehatan/) | Promosi Kesehatan | 1 | 1 | – | 5 |  |
| [D.0113](https://perawat.org/kesiapan-peningkatan-pengetahuan/) | Promosi Kesehatan | 3 | 1 | – | 2 |  |
| [D.0114](https://perawat.org/ketidakpatuhan/) | Aktual | 2 | 2 | 8 | 4 |  |
| [D.0115](https://perawat.org/manajemen-kesehatan-keluarga-tidak-efektif/) | Aktual | 2 | 2 | 6 | 4 |  |
| [D.0116](https://perawat.org/manajemen-kesehatan-tidak-efektif/) | Aktual | 1 | 3 | 10 | 4 |  |
| [D.0117](https://perawat.org/pemeliharaan-kesehatan-tidak-efektif/) | Aktual | Cek sumber | 3 | 9 | 4 |  |
| [D.0118](https://perawat.org/gangguan-interaksi-sosial/) | Aktual | 2 | 2 | 13 | 2 |  |
| [D.0119](https://perawat.org/gangguan-komunikasi-verbal/) | Aktual | Nihil | 2 | 9 | 3 |  |
| [D.0120](https://perawat.org/gangguan-proses-keluarga/) | Aktual | Nihil | 2 | 10 | 3 |  |
| [D.0121](https://perawat.org/isolasi-sosial/) | Aktual | 2 | 2 | 8 | 2 | Terapi Aktivitas I.05186 |
| [D.0122](https://perawat.org/kesiapan-peningkatan-menjadi-orang-tua/) | Promosi Kesehatan | 1 | 1 | – | 2 |  |
| [D.0123](https://perawat.org/kesiapan-peningkatan-proses-keluarga/) | Promosi Kesehatan | 1 | 4 | – | 2 |  |
| [D.0124](https://perawat.org/ketegangan-peran-pemberi-asuhan/) | Aktual | 3 | Nihil | 7 | 2 |  |
| [D.0125](https://perawat.org/penampilan-peran-tidak-efektif/) | Aktual | 3 | 3 | 8 | 1 |  |
| [D.0126](https://perawat.org/pencapaian-peran-menjadi-orang-tua/) | Promosi Kesehatan | Cek sumber | 3 | – | 2 |  |
| [D.0127](https://perawat.org/risiko-gangguan-perlekatan/) | Risiko | – | – | 9 | 2 |  |
| [D.0128](https://perawat.org/risiko-proses-pengasuhan-tidak-efektif/) | Risiko | – | – | 11 | 2 |  |
| [D.0129](https://perawat.org/gangguan-integritas-kulit-jaringan/) | Aktual | Cek sumber | 1 | 14 | 2 |  |
| [D.0130](https://perawat.org/hipertermia/) | Aktual | Cek sumber | 1 | 8 | 2 |  |
| [D.0131](https://perawat.org/hipotermia/) | Aktual | Cek sumber | 3 | 14 | 2 |  |
| [D.0132](https://perawat.org/perilaku-kekerasan/) | Aktual | 4 | 4 | 6 | 4 |  |
| [D.0133](https://perawat.org/perlambatan-pemulihan-pascabedah/) | Aktual | 1 | 2 | 17 | 4 |  |
| [D.0134](https://perawat.org/risiko-alergi/) | Risiko | – | – | 4 | 2 |  |
| [D.0135](https://perawat.org/risiko-bunuh-diri/) | Risiko | – | – | 5 | 2 |  |
| [D.0136](https://perawat.org/risiko-cedera/) | Risiko | – | – | 14 | 2 |  |
| [D.0137](https://perawat.org/risiko-cedera-pada-ibu/) | Risiko | – | – | 20 | 3 |  |
| [D.0138](https://perawat.org/risiko-cedera-pada-janin/) | Risiko | – | – | 21 | 3 |  |
| [D.0139](https://perawat.org/risiko-gangguan-integritas-kulit-jaringan/) | Risiko | – | – | 15 | 1 |  |
| [D.0140](https://perawat.org/risiko-hipotermia/) | Risiko | – | – | 18 | 2 |  |
| [D.0141](https://perawat.org/risiko-hipotermia-perioperatif/) | Risiko | – | – | 9 | 2 |  |
| [D.0142](https://perawat.org/risiko-infeksi/) | Risiko | – | – | 6 | 2 |  |
| [D.0143](https://perawat.org/risiko-jatuh/) | Risiko | – | – | 17 | 2 |  |
| [D.0144](https://perawat.org/risiko-luka-tekan/) | Risiko | – | – | 31 | 2 |  |
| [D.0145](https://perawat.org/risiko-mutilasi-diri/) | Risiko | – | – | 14 | 3 |  |
| [D.0146](https://perawat.org/risiko-perilaku-kekerasan/) | Risiko | – | – | 17 | 2 |  |
| [D.0147](https://perawat.org/risiko-perlambatan-pemulihan-pascabedah/) | Risiko | – | – | 17 | 5 |  |
| [D.0148](https://perawat.org/risiko-termoregulasi-tidak-efektif/) | Risiko | – | – | 12 | 2 |  |
| [D.0149](https://perawat.org/termoregulasi-tidak-efektif/) | Aktual | Cek sumber | 3 | 12 | 1 |  |
