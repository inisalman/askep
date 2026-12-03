# askep
# asuhankeperawatan
# asuhankeperawatan

## Data diagnosis

Data yang ditampilkan berasal dari `src/data/diagnoses/*.json`. Setelah memperbarui rujukan, jalankan perintah berikut dengan Node.js 22 atau lebih baru.

```sh
node --experimental-strip-types src/data/generate-diagnoses.ts
node --experimental-strip-types src/data/generate-diagnoses.ts --check
```

[Hasil audit referensi SDKI dan SIKI](docs/audit-diagnosis.md)
