/**
 * Membantu mengelompokkan daftar tindakan lama di arsip scrape.
 * Dataset utama memakai kategori yang tercantum di rujukan.
 */

const fs = require('fs');
const path = require('path');

// Keyword patterns untuk setiap kategori tindakan SIKI
const categories = {
  observasi: [
    /^identifikasi/i,
    /^monitor/i,
    /^palpasi/i,
    /^auskultasi/i,
    /^periksa/i,
    /^kaji/i,
    /^observasi/i,
    /^deteksi/i,
    /^evaluasi/i,
    /^idenfitikasi/i,
  ],
  edukasi: [
    /^jelaskan/i,
    /^anjurkan/i,
    /^ajarkan/i,
    /^informasikan/i,
    /^fasilitasi.*pembelajaran/i,
    /^beri.*edukasi/i,
    /^beri.*penjelasan/i,
    /^diskusikan/i,
    /^libatkan.*pasien/i,
    /^libatkan.*keluarga/i,
  ],
  kolaborasi: [
    /^kolaborasi/i,
  ],
};

function categorizeAction(action) {
  const trimmed = action.trim();
  
  // Check observasi
  for (const pattern of categories.observasi) {
    if (pattern.test(trimmed)) return 'observasi';
  }
  
  // Check edukasi
  for (const pattern of categories.edukasi) {
    if (pattern.test(trimmed)) return 'edukasi';
  }
  
  // Check kolaborasi
  for (const pattern of categories.kolaborasi) {
    if (pattern.test(trimmed)) return 'kolaborasi';
  }
  
  // Default: terapeutik
  return 'terapeutik';
}

const detailPath = path.join(__dirname, '../src/data/interventions-detail.json');
const detailData = JSON.parse(fs.readFileSync(detailPath, 'utf-8'));
let updated = 0;

for (const interventions of Object.values(detailData)) {
  for (const intervention of interventions) {
    if (!Array.isArray(intervention.tindakan)) continue;

    const grouped = {};
    for (const action of intervention.tindakan) {
      const category = categorizeAction(action);
      (grouped[category] ??= []).push(action);
    }
    intervention.tindakan = grouped;
    updated++;
  }
}

if (updated > 0) {
  fs.writeFileSync(detailPath, JSON.stringify(detailData, null, 2), 'utf-8');
}
console.log(`Daftar tindakan di arsip yang diperbarui: ${updated}`);
