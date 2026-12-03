/**
 * Generator script untuk membuat file diagnoses-complete.ts
 * Baca dari file JSON per kategori dan gabungkan jadi satu
 * Jalankan dengan Node.js 22+: node --experimental-strip-types src/data/generate-diagnoses.ts
 * Tambahkan --check untuk memvalidasi data tanpa menulis ulang hasil.
 */

import fs from 'fs';
import path from 'path';
import type { Diagnosis, IntervensiTindakan } from './diagnosis';

interface DiagnosisSource {
  code: string;
  name: string;
  definition: string;
  type: Diagnosis['tipe'];
  source_url: string;
  signs_and_symptoms?: {
    subjective?: string[] | null;
    objective?: string[] | null;
    groups?: Record<string, { subjective?: string[]; objective?: string[] }>;
  };
  related_factors?: string[];
  risk_factors?: string[];
  expected_outcomes?: { code: string; name: string; criteria: string[] };
  interventions: { code: string; name: string; tindakan?: IntervensiTindakan }[];
}

// Kategori dan namafilenya
const categories = [
  'respirasi',
  'sirkulasi',
  'nutrisi-cairan',
  'eliminasi',
  'aktivitas-istirahat',
  'neurosensori',
  'reproduksi-seksualitas',
  'nyeri-kenyamanan',
  'integritas-ego',
  'pertumbuhan-perkembangan',
  'kebersihan-diri',
  'penyuluhan-pembelajaran',
  'interaksi-sosial',
  'keamanan-proteksi'
];

// Keyword mapping berdasarkan nama diagnosis
const keywordMap: Record<string, string[]> = {
  'Bersihan Jalan Napas': ['batuk', 'dahak', 'lendir', 'sesak', 'wheezing', 'rongkohan', 'sekre'],
  'Penyapihan Ventilator': ['ventilator', 'weaning', 'sesak', 'nafas cepat'],
  'Pertukaran Gas': ['sesak', 'sianosis', 'biru', 'hipoksia', 'spO2'],
  'Ventilasi Spontan': ['sesak', 'lemah', 'ventilasi'],
  'Pola Napas': ['sesak', 'dyspnea', 'nafas', 'pernapasan'],
  'Aspirasi': ['aspirasi', 'tersedak', 'menelan'],
  'Sirkulasi': ['sirkulasi', 'jantung', 'nadi', 'tekanan darah'],
  'Curah Jantung': ['jantung', 'curah jantung', 'gagal jantung', 'palpitasi'],
  'Perfusi': ['perfusi', 'pucat', 'dingin', 'nadi lemah'],
  'Perdarahan': ['perdarahan', 'darah', 'hemoragi', 'Hb'],
  'Gastrointestinal': ['gastrointestinal', 'mual', 'muntah', 'bising usus'],
  'Miokard': ['miokard', 'jantung', 'nyeri dada', 'infark'],
  'Renal': ['renal', 'ginjal', 'urin'],
  'Serebral': ['serebral', 'otak', 'kesadaran'],
  'Nutrisi': ['nutrisi', 'makan', 'makanan', 'gizi'],
  'Cairan': ['cairan', 'hidrasi', 'dehidrasi', 'edema'],
  'Diare': ['diare', 'mencret', 'BAB'],
  'Hipervolemia': ['hipervolemia', 'cairan berlebih', 'edema'],
  'Hipovolemia': ['hipovolemia', 'dehidrasi', 'cairan kurang'],
  'Ikterik': ['ikterik', 'kuning', 'bilirubin'],
  'Glukosa': ['glukosa', 'gula darah', 'diabetes'],
  'Menyusui': ['menyusui', 'ASI', 'laktasi', 'bayi'],
  'Obesitas': ['obesitas', 'gemuk', 'berat badan'],
  'Eliminasi': ['eliminasi', 'BAK', 'BAB'],
  'Inkontinensia': ['inkontinensia', 'beser', 'tidak tahan'],
  'Konstipasi': ['konstipasi', 'sembelit', 'sulit BAB'],
  'Retensi': ['retensi', 'tahan', 'tidak bisa BAK'],
  'Perilaku Bayi': ['bayi', 'disorganisasi', 'perilaku'],
  'Mobilitas': ['mobilitas', 'gerak', 'jalan', 'lumpuh'],
  'Tidur': ['tidur', 'insomnia', 'terjaga'],
  'Aktivitas': ['aktivitas', 'aktif', 'gerak'],
  'Keletihan': ['keletihan', 'lelah', 'capek', 'fatigue'],
  'Neurosensori': ['neurosensori', 'saraf', 'neurologis'],
  'Memori': ['memori', 'ingatan', 'lupa', 'pikun'],
  'Menelan': ['menelan', 'sulit makan', 'tersedak'],
  'Konfusi': ['konfusi', 'bingung', 'delirium'],
  'Intrakranial': ['intrakranial', 'tekanan otak'],
  'Seksual': ['seksual', 'seks', 'hubungan'],
  'Persalinan': ['persalinan', 'melahirkan', 'hamil'],
  'Nyaman': ['nyaman', 'tidak nyaman', 'comfort'],
  'Nyeri': ['nyeri', 'sakit', 'perih', 'sakit'],
  'Nausea': ['nausea', 'mual', 'muntah'],
  'Ansietas': ['ansietas', 'cemas', 'cemas', 'khawatir'],
  'Berduka': ['berduka', 'kematian', 'kehilangan'],
  'Spiritual': ['spiritual', 'agama', 'ibadah'],
  'Citra Tubuh': ['citra tubuh', 'body image', 'penampilan'],
  'Identitas': ['identitas', 'diri', 'kepribadian'],
  'Persepsi': ['persepsi', 'sensori', 'indra'],
  'Harga Diri': ['harga diri', 'self esteem', 'percaya diri'],
  'Keputusasaan': ['keputusasaan', 'putus asa', 'hopeless'],
  'Koping': ['koping', 'cope', 'adaptasi'],
  'Ketidakberdayaan': ['ketidakberdayaan', 'daya', 'kontrol'],
  'Penyangkalan': ['penyangkalan', 'denial', 'menyangkal'],
  'Tumbuh Kembang': ['tumbuh kembang', 'perkembangan', 'pertumbuhan'],
  'Perawatan Diri': ['perawatan diri', 'ADL', 'mandi', 'makan', 'berpakaian'],
  'Pengetahuan': ['pengetahuan', 'info', 'edukasi'],
  'Kepatuhan': ['kepatuhan', 'patuh', 'compliance'],
  'Manajemen': ['manajemen', 'pengelolaan', 'kesehatan'],
  'Interaksi': ['interaksi', 'sosial', 'berinteraksi'],
  'Komunikasi': ['komunikasi', 'bicara', 'berbicara'],
  'Keluarga': ['keluarga', 'family', 'proses keluarga'],
  'Isolasi': ['isolasi', 'menyendiri', 'terisolasi'],
  'Orang Tua': ['orang tua', 'parenting', 'pengasuhan'],
  'Perlekatan': ['perlekatan', 'bonding', 'attachment'],
  'Kulit': ['kulit', 'luka', 'integritas'],
  'Suhu': ['suhu', 'demam', 'hipertermia', 'hipotermia'],
  'Kekerasan': ['kekerasan', 'agresif', 'amarah'],
  'Pemulihan': ['pemulihan', 'penyembuhan', 'post operasi'],
  'Alergi': ['alergi', 'reaksi', 'hipersensitif'],
  'Bunuh Diri': ['bunuh diri', 'suicide', 'mengakhiri hidup'],
  'Cedera': ['cedera', 'luka', 'trauma'],
  'Infeksi': ['integrasi', 'kuman', 'bakteri', 'virus'],
  'Jatuh': ['jatuh', 'fall', 'tergelincir'],
  'Luka Tekan': ['luka tekan', 'decubitus', 'dekubitus'],
  'Mutilasi': ['mutilasi', 'self harm', 'menyakiti diri']
};

function getKeywords(name: string): string[] {
  for (const [key, keywords] of Object.entries(keywordMap)) {
    if (name.toLowerCase().includes(key.toLowerCase())) {
      return keywords;
    }
  }
  return [];
}

function createSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

const allDiagnoses: Diagnosis[] = [];
const codes = new Set<string>();
const slugs = new Set<string>();
const interventionNames = new Map<string, string>();
const diagnosisTypes = new Set(['Aktual', 'Risiko', 'Promosi Kesehatan']);
const actionGroups = new Set(['observasi', 'terapeutik', 'edukasi', 'kolaborasi']);

for (const category of categories) {
  const filePath = path.join(process.cwd(), 'src/data/diagnoses', `${category}.json`);
  const data: { category: string; diagnoses: Record<string, DiagnosisSource> } =
    JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  for (const [code, diag] of Object.entries(data.diagnoses)) {
    const slug = createSlug(diag.name);
    if (diag.code !== code || !/^D\.\d{4}$/.test(code) || codes.has(code)) {
      throw new Error(`Kode diagnosis tidak valid atau duplikat: ${code}`);
    }
    codes.add(code);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slugs.has(slug)) {
      throw new Error(`Slug diagnosis tidak valid atau duplikat: ${slug}`);
    }
    slugs.add(slug);

    if (!diagnosisTypes.has(diag.type)) {
      throw new Error(`Tipe diagnosis belum ditetapkan: ${code}`);
    }
    if (!/^https:\/\/perawat\.org\/[a-z0-9-]+\/$/.test(diag.source_url)) {
      throw new Error(`Sumber diagnosis tidak valid: ${code}`);
    }
    if ((diag.type !== 'Aktual' && diag.related_factors?.length) ||
        (diag.type !== 'Risiko' && diag.risk_factors?.length) ||
        (diag.type === 'Risiko' && diag.signs_and_symptoms)) {
      throw new Error(`Data diagnostik tidak sesuai dengan tipe ${code}`);
    }
    if ((diag.type === 'Aktual' && !diag.related_factors?.length) ||
        (diag.type === 'Risiko' && !diag.risk_factors?.length)) {
      throw new Error(`Faktor diagnostik belum diisi: ${code}`);
    }

    if (!diag.interventions.length) throw new Error(`Daftar intervensi kosong: ${code}`);
    const interventionCodes = new Set<string>();
    for (const intervention of diag.interventions) {
      if (!/^I\.\d{5}$/.test(intervention.code) || interventionCodes.has(intervention.code)) {
        throw new Error(`Kode intervensi tidak valid atau duplikat: ${code} ${intervention.code}`);
      }
      interventionCodes.add(intervention.code);
      const name = intervention.name.trim().toLowerCase();
      const knownName = interventionNames.get(intervention.code);
      if (!name || (knownName && knownName !== name)) {
        throw new Error(`Kode intervensi digunakan untuk nama yang berbeda: ${code} ${intervention.code}`);
      }
      interventionNames.set(intervention.code, name);

      const groups = Object.entries({ ...intervention.tindakan });
      if (!groups.length || groups.some(([group, items]) =>
        !actionGroups.has(group) || !items.length || items.some(item => !item.trim()),
      )) {
        throw new Error(`Rincian tindakan kosong atau tidak valid: ${code} ${intervention.code}`);
      }
    }

    allDiagnoses.push({
      id: code.replace('D.', ''),
      slug,
      kode: diag.code,
      nama: diag.name,
      definisi: diag.definition,
      kategori: data.category,
      tipe: diag.type,
      keluhan: getKeywords(diag.name),
      tandaGejala: diag.signs_and_symptoms && {
        subjektif: diag.signs_and_symptoms.subjective,
        objektif: diag.signs_and_symptoms.objective,
        kelompok: diag.signs_and_symptoms.groups && Object.entries(diag.signs_and_symptoms.groups)
          .map(([nama, group]) => ({ nama, subjektif: group.subjective, objektif: group.objective })),
      },
      faktorTerkait: diag.related_factors,
      faktorRisiko: diag.risk_factors,
      sumber: diag.source_url,
      slki: diag.expected_outcomes ? {
        kode: diag.expected_outcomes.code || '',
        nama: diag.expected_outcomes.name || '',
        kriteria: diag.expected_outcomes.criteria || []
      } : {
        kode: '',
        nama: '',
        kriteria: []
      },
      siki: diag.interventions.map(intervention => ({
        kode: intervention.code,
        nama: intervention.name,
        tindakan: intervention.tindakan,
      })),
    });
  }
}

for (let number = 1; number <= 149; number++) {
  const code = `D.${String(number).padStart(4, '0')}`;
  if (!codes.has(code)) throw new Error(`Diagnosis tidak ditemukan: ${code}`);
}
if (codes.size !== 149) throw new Error(`Ditemukan ${codes.size} kode diagnosis, seharusnya 149`);

// Urutkan berdasarkan kode
allDiagnoses.sort((a, b) => a.kode.localeCompare(b.kode, undefined, { numeric: true }));

// Generate output
const diagnosesJson = allDiagnoses.map(d => JSON.stringify(d, null, 2)).join(',\n');

const output = `// Data lengkap 149 Diagnosis Keperawatan SDKI
import type { Diagnosis } from './diagnosis';

export const allDiagnosesData: Diagnosis[] = [
${diagnosesJson}
];
`;

const outputPath = path.join(process.cwd(), 'src/data/diagnoses-complete.ts');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(outputPath, 'utf-8') !== output) {
    throw new Error('Dataset belum sesuai dengan sumber JSON. Jalankan generator kembali.');
  }
  console.log('149 diagnosis valid dengan rincian tindakan SIKI terisi.');
} else {
  fs.writeFileSync(outputPath, output);
  console.log(`Generated diagnoses-complete.ts dengan ${allDiagnoses.length} diagnosis`);
}
