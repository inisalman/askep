"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, FlaskConical, Calculator, RotateCcw, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { BlurFade } from '@/components/magicui/blur-fade';
import { cn } from '@/lib/utils';
import * as Motion from '@/lib/motion';

type PrimaryDisorder =
  | "normal"
  | "asidosis-respiratorik"
  | "alkalosis-respiratorik"
  | "asidosis-metabolik"
  | "alkalosis-metabolik"
  | "campuran";

type CompensationLevel = "tanpa" | "parsial" | "penuh" | "campuran" | "none";

interface AGDResult {
  primary: PrimaryDisorder;
  compensation: CompensationLevel;
  label: string;
  detail: string;
  severity: "normal" | "mild" | "high";
}

const REF = {
  ph: { min: 7.35, max: 7.45 },
  paco2: { min: 35, max: 45 },
  hco3: { min: 22, max: 26 },
  be: { min: -2, max: 2 },
  ag: { min: 8, max: 12 },
  pao2: { min: 80, max: 100 },
};

function valStatus(v: number | null, ref: { min: number; max: number }) {
  if (v === null || isNaN(v)) return null;
  if (v < ref.min) return "rendah";
  if (v > ref.max) return "tinggi";
  return "normal";
}

function interpretAGD(ph: number, paco2: number, hco3: number): AGDResult {
  const phLow = ph < 7.35;
  const phHigh = ph > 7.45;
  const co2High = paco2 > 45;
  const co2Low = paco2 < 35;
  const hco3Low = hco3 < 22;
  const hco3High = hco3 > 26;

  // Semua normal
  if (!phLow && !phHigh && !co2High && !co2Low && !hco3Low && !hco3High) {
    return {
      primary: "normal",
      compensation: "none",
      label: "Normal",
      detail: "pH, PaCO₂, dan HCO₃ dalam rentang normal.",
      severity: "normal",
    };
  }

  // ---- pH abnormal ----
  if (phLow) {
    if (co2High && hco3Low)
      return {
        primary: "campuran",
        compensation: "campuran",
        label: "Asidosis Campuran (Respiratorik + Metabolik)",
        detail:
          "PaCO₂ meningkat DAN HCO₃ menurun — dua gangguan asidotik berjalan bersamaan. Korelasi klinis wajib.",
        severity: "high",
      };
    if (co2High)
      return {
        primary: "asidosis-respiratorik",
        compensation: hco3High ? "parsial" : "tanpa",
        label: "Asidosis Respiratorik",
        detail: hco3High
          ? "PaCO₂ ↑ (penyebab), HCO₃ sudah naik sebagai kompensasi ginjal tapi belum cukup menormalkan pH — kompensasi parsial."
          : "PaCO₂ ↑ dengan HCO₃ masih normal — kompensasi metabolik belum terbentuk. Gangguan respiratorik akut.",
        severity: "high",
      };
    if (hco3Low)
      return {
        primary: "asidosis-metabolik",
        compensation: co2Low ? "parsial" : "tanpa",
        label: "Asidosis Metabolik",
        detail: co2Low
          ? "HCO₃ ↓ (penyebab), PaCO₂ turun sebagai kompensasi hiperventilasi tapi belum cukup — parsial."
          : "HCO₃ ↓ dengan PaCO₂ normal — kompensasi respiratorik belum terbentuk.",
        severity: "high",
      };
    return {
      primary: "campuran",
      compensation: "campuran",
      label: "pH Rendah — Parameter Abnormal Tidak Jelas",
      detail:
        "pH < 7.35 tapi PaCO₂ dan HCO₃ normal/berlawanan. Kemungkinan gangguan campuran — korelasi klinis.",
      severity: "mild",
    };
  }

  if (phHigh) {
    if (co2Low && hco3High)
      return {
        primary: "campuran",
        compensation: "campuran",
        label: "Alkalosis Campuran (Respiratorik + Metabolik)",
        detail:
          "PaCO₂ menurun DAN HCO₃ meningkat — dua gangguan alkalotik bersamaan. Korelasi klinis wajib.",
        severity: "high",
      };
    if (co2Low)
      return {
        primary: "alkalosis-respiratorik",
        compensation: hco3Low ? "parsial" : "tanpa",
        label: "Alkalosis Respiratorik",
        detail: hco3Low
          ? "PaCO₂ ↓ (hiperventilasi, penyebab), HCO₃ turun sebagai kompensasi ginjal — parsial."
          : "PaCO₂ ↓ dengan HCO₃ normal — kompensasi metabolik belum terbentuk.",
        severity: "mild",
      };
    if (hco3High)
      return {
        primary: "alkalosis-metabolik",
        compensation: co2High ? "parsial" : "tanpa",
        label: "Alkalosis Metabolik",
        detail: co2High
          ? "HCO₃ ↑ (penyebab), PaCO₂ naik sebagai kompensasi hipoventilasi — parsial."
          : "HCO₃ ↑ dengan PaCO₂ normal — kompensasi respiratorik belum terbentuk.",
        severity: "mild",
      };
    return {
      primary: "campuran",
      compensation: "campuran",
      label: "pH Tinggi — Parameter Abnormal Tidak Jelas",
      detail:
        "pH > 7.45 tapi PaCO₂ dan HCO₃ normal/berlawanan. Kemungkinan gangguan campuran — korelasi klinis.",
      severity: "mild",
    };
  }

  // ---- pH normal (7.35–7.45), tapi ada parameter abnormal ----
  if (co2High && hco3High) {
    return ph < 7.40
      ? {
          primary: "asidosis-respiratorik",
          compensation: "penuh",
          label: "Asidosis Respiratorik — Terkompensasi Penuh",
          detail:
            "PaCO₂ ↑ dan HCO₃ ↑ (kompensasi ginjal), pH kembali normal dengan kecenderungan asam. Lihat pH < 7.40.",
          severity: "mild",
        }
      : ph > 7.40
      ? {
          primary: "alkalosis-metabolik",
          compensation: "penuh",
          label: "Alkalosis Metabolik — Terkompensasi Penuh",
          detail:
            "HCO₃ ↑ (penyebab) dan PaCO₂ ↑ (kompensasi respiratorik), pH normal dengan kecenderungan basa. Lihat pH > 7.40.",
          severity: "mild",
        }
      : {
          primary: "campuran",
          compensation: "penuh",
          label: "Terkompensasi — pH Tepat 7.40",
          detail:
            "PaCO₂ dan HCO₃ sama-sama tinggi dengan pH 7.40. Arah gangguan primer sulit ditentukan tanpa korelasi klinis.",
          severity: "mild",
        };
  }
  if (co2Low && hco3Low) {
    return ph < 7.40
      ? {
          primary: "asidosis-metabolik",
          compensation: "penuh",
          label: "Asidosis Metabolik — Terkompensasi Penuh",
          detail:
            "HCO₃ ↓ (penyebab) dan PaCO₂ ↓ (kompensasi hiperventilasi), pH normal dengan kecenderungan asam. Lihat pH < 7.40.",
          severity: "mild",
        }
      : ph > 7.40
      ? {
          primary: "alkalosis-respiratorik",
          compensation: "penuh",
          label: "Alkalosis Respiratorik — Terkompensasi Penuh",
          detail:
            "PaCO₂ ↓ (penyebab) dan HCO₃ ↓ (kompensasi ginjal), pH normal dengan kecenderungan basa. Lihat pH > 7.40.",
          severity: "mild",
        }
      : {
          primary: "campuran",
          compensation: "penuh",
          label: "Terkompensasi — pH Tepat 7.40",
          detail:
            "PaCO₂ dan HCO₃ sama-sama rendah dengan pH 7.40. Arah gangguan primer sulit ditentukan tanpa korelasi klinis.",
          severity: "mild",
        };
  }

  // Kombinasi abnormal lain dengan pH normal = gangguan campuran
  return {
    primary: "campuran",
    compensation: "campuran",
    label: "Gangguan Campuran — Korelasi Klinis Diperlukan",
    detail:
      "pH normal tapi PaCO₂ dan HCO₃ abnormal dengan arah tidak konsisten untuk kompensasi tunggal. Bisa jadi dua gangguan berlawanan yang saling menetralkan pH.",
    severity: "mild",
  };
}

const severityStyles = {
  normal: { card: "from-emerald-500 to-teal-600", badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  mild: { card: "from-amber-400 to-orange-500", badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  high: { card: "from-rose-500 to-red-600", badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
};

function RowValue({ label, value, unit, status }: { label: string; value: string; unit: string; status: string | null }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-border/40 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="flex items-center gap-2">
        {status && (
          <span
            className={cn(
              "text-[10px] px-1.5 py-0.5 rounded-full font-medium",
              status === "normal" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
              status === "tinggi" && "bg-rose-500/10 text-rose-600 dark:text-rose-400",
              status === "rendah" && "bg-sky-500/10 text-sky-600 dark:text-sky-400"
            )}
          >
            {status}
          </span>
        )}
        <span className="text-sm font-semibold tabular-nums">
          {value} <span className="text-xs text-muted-foreground font-normal">{unit}</span>
        </span>
      </span>
    </div>
  );
}

export default function AGDCalculatorClient() {
  const [ph, setPh] = useState('');
  const [paco2, setPaco2] = useState('');
  const [hco3, setHco3] = useState('');
  const [be, setBe] = useState('');
  const [na, setNa] = useState('');
  const [cl, setCl] = useState('');
  const [pao2, setPao2] = useState('');
  const [fio2, setFio2] = useState('');
  const [hasil, setHasil] = useState<{
    result: AGDResult;
    phS: string | null;
    co2S: string | null;
    hco3S: string | null;
    beS: string | null;
    ag: number | null;
    agS: string | null;
    pao2S: string | null;
    oksigenasi: string | null;
    gagalNapas: string | null;
    pf: number | null;
    pfS: string | null;
    winters: { expected: number; adecuate: boolean } | null;
  } | null>(null);
  const [showInfo, setShowInfo] = useState(false);

  const hitungAGD = () => {
    const p = parseFloat(ph);
    const c = parseFloat(paco2);
    const h = parseFloat(hco3);

    if (!p || !c || !h) {
      setHasil(null);
      return;
    }

    const result = interpretAGD(p, c, h);

    const naV = parseFloat(na);
    const clV = parseFloat(cl);
    let ag: number | null = null;
    let agS: string | null = null;
    if (naV && clV) {
      ag = Math.round((naV - (clV + h)) * 10) / 10;
      agS = ag > REF.ag.max ? "tinggi" : ag < REF.ag.min ? "rendah" : "normal";
    }

    const pao2V = parseFloat(pao2);
    let oksigenasi: string | null = null;
    let gagalNapas: string | null = null;
    let pf: number | null = null;
    let pfS: string | null = null;
    if (pao2V) {
      if (pao2V >= 80) oksigenasi = "Oksigenasi normal";
      else if (pao2V >= 60) oksigenasi = "Hipoksemia ringan (60–79 mmHg)";
      else if (pao2V >= 40) oksigenasi = "Hipoksemia sedang (40–59 mmHg)";
      else oksigenasi = "Hipoksemia berat (< 40 mmHg)";

      if (pao2V < 60) {
        gagalNapas = c > 45 ? "Gagal napas tipe II (hipoksemia + hiperkapnia)" : "Gagal napas tipe I (hipoksemia)";
      } else if (c > 45) {
        gagalNapas = "Hiperkapnia (PaCO₂ > 45 mmHg)";
      }

      const fiO2V = parseFloat(fio2);
      if (fiO2V && fiO2V >= 21) {
        pf = Math.round((pao2V / (fiO2V / 100)) * 10) / 10;
        if (pf >= 300) pfS = "Rasio normal (≥ 300)";
        else if (pf >= 200) pfS = "Gangguan ringan (200–299)";
        else if (pf >= 100) pfS = "Gangguan sedang (100–199)";
        else pfS = "Gangguan berat (< 100)";
      }
    }

    // Winter's untuk asidosis metabolik
    let winters: { expected: number; adecuate: boolean } | null = null;
    if (result.primary === "asidosis-metabolik") {
      const expected = 1.5 * h + 8;
      winters = {
        expected: Math.round(expected * 10) / 10,
        adecuate: Math.abs(c - expected) <= 2,
      };
    }

    setHasil({
      result,
      phS: valStatus(p, REF.ph),
      co2S: valStatus(c, REF.paco2),
      hco3S: valStatus(h, REF.hco3),
      beS: be ? valStatus(parseFloat(be), REF.be) : null,
      ag,
      agS,
      pao2S: pao2V ? valStatus(pao2V, REF.pao2) : null,
      oksigenasi,
      gagalNapas,
      pf,
      pfS,
      winters,
    });
  };

  const resetForm = () => {
    setPh('');
    setPaco2('');
    setHco3('');
    setBe('');
    setNa('');
    setCl('');
    setPao2('');
    setFio2('');
    setHasil(null);
  };

  const compLabel = (comp: CompensationLevel) => {
    switch (comp) {
      case "tanpa": return "Belum ada kompensasi";
      case "parsial": return "Kompensasi parsial";
      case "penuh": return "Terkompensasi penuh";
      case "campuran": return "Gangguan campuran";
      default: return "";
    }
  };

  const primaryColor: Record<PrimaryDisorder, string> = {
    "normal": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    "asidosis-respiratorik": "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    "asidosis-metabolik": "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    "alkalosis-respiratorik": "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    "alkalosis-metabolik": "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    "campuran": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <BlurFade>
        <Link href="/kalkulator">
          <motion.div whileHover={{ x: -4 }} whileTap={{ scale: 0.95 }}>
            <Button variant="ghost" size="sm" className="mb-6 gap-2">
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>
          </motion.div>
        </Link>
      </BlurFade>

      <BlurFade delay={0.1}>
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg"
          >
            <FlaskConical className="w-6 h-6 text-white" />
          </motion.div>
          <div>
            <motion.h1
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="heading-lg"
            >
              Interpretasi AGD
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm text-muted-foreground"
            >
              Analisis Gas Darah — asam-basa & oksigenasi
            </motion.p>
          </div>
        </div>
      </BlurFade>

      <BlurFade delay={0.2}>
        <Card className="mb-6 overflow-hidden">
          <CardContent className="p-5 space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-2">
                <Label htmlFor="ph">pH</Label>
                <Input
                  id="ph"
                  type="number"
                  step={0.01}
                  min={6.5}
                  max={7.9}
                  value={ph}
                  onChange={(e) => setPh(e.target.value)}
                  placeholder="7.40"
                  className="h-12 border-2 focus:border-primary transition-colors text-center"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="paco2">PaCO₂ (mmHg)</Label>
                <Input
                  id="paco2"
                  type="number"
                  step={0.1}
                  value={paco2}
                  onChange={(e) => setPaco2(e.target.value)}
                  placeholder="40"
                  className="h-12 border-2 focus:border-primary transition-colors text-center"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hco3">HCO₃ (mEq/L)</Label>
                <Input
                  id="hco3"
                  type="number"
                  step={0.1}
                  value={hco3}
                  onChange={(e) => setHco3(e.target.value)}
                  placeholder="24"
                  className="h-12 border-2 focus:border-primary transition-colors text-center"
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              pH, PaCO₂, HCO₃ wajib. Sisanya opsional untuk analisis lebih dalam.
            </p>

            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-2">
                <Label htmlFor="be">BE (opsional)</Label>
                <Input
                  id="be"
                  type="number"
                  step={0.1}
                  value={be}
                  onChange={(e) => setBe(e.target.value)}
                  placeholder="0"
                  className="h-12 border-2 focus:border-primary transition-colors text-center"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="na">Na⁺ (opsional)</Label>
                <Input
                  id="na"
                  type="number"
                  step={0.1}
                  value={na}
                  onChange={(e) => setNa(e.target.value)}
                  placeholder="140"
                  className="h-12 border-2 focus:border-primary transition-colors text-center"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cl">Cl⁻ (opsional)</Label>
                <Input
                  id="cl"
                  type="number"
                  step={0.1}
                  value={cl}
                  onChange={(e) => setCl(e.target.value)}
                  placeholder="104"
                  className="h-12 border-2 focus:border-primary transition-colors text-center"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label htmlFor="pao2">PaO₂ mmHg (opsional)</Label>
                <Input
                  id="pao2"
                  type="number"
                  step={0.1}
                  value={pao2}
                  onChange={(e) => setPao2(e.target.value)}
                  placeholder="90"
                  className="h-12 border-2 focus:border-primary transition-colors text-center"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fio2">FiO₂ % (opsional)</Label>
                <Input
                  id="fio2"
                  type="number"
                  min={21}
                  max={100}
                  value={fio2}
                  onChange={(e) => setFio2(e.target.value)}
                  placeholder="21 (udara ruangan)"
                  className="h-12 border-2 focus:border-primary transition-colors text-center"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                <Button
                  onClick={hitungAGD}
                  className="w-full gap-2 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-md hover:shadow-lg transition-all"
                >
                  <Calculator className="w-4 h-4" />
                  Interpretasi
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="icon" onClick={resetForm}>
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </BlurFade>

      <AnimatePresence>
        {hasil && (
          <BlurFade delay={0.1}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Main diagnosis card */}
              <Card
                className={cn(
                  "bg-gradient-to-br text-white mb-3 overflow-hidden relative",
                  severityStyles[hasil.result.severity].card
                )}
              >
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <CardContent className="p-5 relative">
                  <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-white/80 text-sm mb-1">
                    Gangguan Asam-Basa
                  </motion.p>
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                    className="mb-2"
                  >
                    <span className="text-2xl font-bold">{hasil.result.label}</span>
                  </motion.div>
                  {hasil.result.compensation !== "none" && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="inline-block text-xs font-semibold bg-white/15 rounded-full px-2.5 py-1 mb-2"
                    >
                      {compLabel(hasil.result.compensation)}
                    </motion.span>
                  )}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35 }}
                    className="text-white/85 text-sm"
                  >
                    {hasil.result.detail}
                  </motion.p>
                </CardContent>
              </Card>

              {/* Nilai detail */}
              <Card className="mb-3">
                <CardContent className="p-5">
                  <h3 className="font-semibold text-sm mb-2">Nilai vs Rentang Normal</h3>
                  <div>
                    <RowValue label="pH (7.35–7.45)" value={ph} unit="" status={hasil.phS} />
                    <RowValue label="PaCO₂ (35–45 mmHg)" value={paco2} unit="mmHg" status={hasil.co2S} />
                    <RowValue label="HCO₃ (22–26 mEq/L)" value={hco3} unit="mEq/L" status={hasil.hco3S} />
                    {be && (
                      <RowValue label="BE (–2 s/d +2)" value={be} unit="mEq/L" status={hasil.beS} />
                    )}
                    {hasil.pao2S !== null && pao2 && (
                      <RowValue label="PaO₂ (80–100 mmHg)" value={pao2} unit="mmHg" status={hasil.pao2S} />
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Winter's */}
              {hasil.winters && (
                <Card className="mb-3">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-sm mb-1">Cek Kompensasi (Winter's Formula)</h3>
                    <div className="bg-gradient-to-r from-violet-500/10 to-purple-600/5 rounded-lg p-3 font-mono text-center text-sm mb-2">
                      PaCO₂ harapan = 1.5 × HCO₃ + 8 ± 2 = {hasil.winters.expected} ± 2
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {hasil.winters.adecuate
                        ? `PaCO₂ aktual (${paco2}) sesuai rentang harapan (${hasil.winters.expected - 2}–${hasil.winters.expected + 2}) — kompensasi respiratorik adekuat.`
                        : `PaCO₂ aktual (${paco2}) di luar rentang harapan (${hasil.winters.expected - 2}–${hasil.winters.expected + 2}) — kemungkinan ada gangguan respiratorik tambahan (campuran).`}
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Anion gap */}
              {hasil.ag !== null && (
                <Card className="mb-3">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-sm">Anion Gap</h3>
                      <span className="text-lg font-bold tabular-nums">
                        {hasil.ag}{" "}
                        <span
                          className={cn(
                            "text-[10px] px-2 py-0.5 rounded-full font-medium align-middle",
                            hasil.agS === "tinggi" && "bg-rose-500/10 text-rose-600 dark:text-rose-400",
                            hasil.agS === "normal" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                            hasil.agS === "rendah" && "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                          )}
                        >
                          {hasil.agS}
                        </span>
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {hasil.agS === "tinggi"
                        ? "AG > 12 — asidosis metabolik AG meningkat. DDx: MUDPILES (metanol, uremia, DKA, propilen glikol, infeksi/laktat, etilen glikol, salisilat). Korelasi klinis."
                        : hasil.agS === "rendah"
                        ? "AG < 8 — bisa indikasi hipoalbuminemia, mieloma, atau kesalahan pengukuran. Korelasi klinis."
                        : "AG normal (8–12) — asidosis metabolik AG normal (hiperkloremik) bila disertai HCO₃ rendah."}
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Oksigenasi */}
              {hasil.oksigenasi && (
                <Card className="mb-3">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-sm mb-1">Oksigenasi & Ventilasi</h3>
                    <p className="text-sm font-medium">{hasil.oksigenasi}</p>
                    {hasil.gagalNapas && (
                      <p className="text-xs text-rose-600 dark:text-rose-400 font-medium mt-1">{hasil.gagalNapas}</p>
                    )}
                    {hasil.pf !== null && (
                      <div className="mt-2 bg-gradient-to-r from-violet-500/10 to-purple-600/5 rounded-lg p-3">
                        <p className="font-mono text-sm">
                          Rasio P/F = PaO₂/FiO₂ = {pao2} / {fio2}% ={" "}
                          <strong className="text-base">{hasil.pf}</strong>
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{hasil.pfS}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </BlurFade>
        )}
      </AnimatePresence>

      <BlurFade delay={0.3}>
        <div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowInfo(!showInfo)}
              className="text-muted-foreground gap-2"
            >
              <Info className="w-4 h-4" />
              Informasi &amp; Referensi
            </Button>
          </motion.div>

          <AnimatePresence>
            {showInfo && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <Card className="mt-3">
                  <CardContent className="p-4 text-sm space-y-3">
                    <div>
                      <p className="font-medium mb-1">Rentang normal:</p>
                      <ul className="space-y-1 text-muted-foreground text-xs">
                        <li>• pH 7.35–7.45 · PaCO₂ 35–45 mmHg · HCO₃ 22–26 mEq/L</li>
                        <li>• BE –2 s/d +2 · Anion gap 8–12 · PaO₂ 80–100 mmHg</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium mb-1">Alur interpretasi:</p>
                      <ul className="space-y-1 text-muted-foreground text-xs list-disc pl-4">
                        <li>pH &lt; 7.35 = asidosis, &gt; 7.45 = alkalosis</li>
                        <li>
                          PaCO₂ ↑ + pH ↓ = respiratorik asidosis; PaCO₂ ↓ + pH ↑ =
                          respiratorik alkalosis
                        </li>
                        <li>
                          HCO₃ ↓ + pH ↓ = metabolik asidosis; HCO₃ ↑ + pH ↑ = metabolik
                          alkalosis
                        </li>
                        <li>
                          Kompensasi: parameter pasangan bergeser menormalkan pH — tanpa
                          (pasangan normal), parsial (pasangan abnormal, pH belum normal),
                          penuh (pH normal, dua-duanya abnormal)
                        </li>
                        <li>
                          Anion gap (AG) = Na⁺ − (Cl⁻ + HCO₃). AG tinggi → MUDPILES
                        </li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium mb-1">Referensi:</p>
                      <ul className="space-y-1 text-muted-foreground text-xs list-disc pl-4">
                        <li>
                          Narins RG, Emmett M. Simple and mixed acid-base disorders: a
                          practical approach. Medicine (Baltimore). 1980;59(3):161-87
                          (rumus kompensasi &amp; Winter's).
                        </li>
                        <li>
                          Berend K, de Vries APJ, Gans ROB. Physiological approach to
                          assessment of acid-base disturbances. N Engl J Med.
                          2014;371:1434-45.
                        </li>
                      </ul>
                    </div>
                    <div className="bg-amber-500/10 rounded-lg p-3 text-xs text-muted-foreground">
                      <p className="font-medium text-amber-600 dark:text-amber-400 mb-1">
                        Catatan:
                      </p>
                      <p>
                        Interpretasi otomatis ini alat bantu — keputusan klinis tetap
                        berdasarkan korelasi dengan kondisi pasien, elektrolit lain,
                        laktat, dan riwayat. Rentang rujukan lab bisa sedikit berbeda.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </BlurFade>
    </div>
  );
}