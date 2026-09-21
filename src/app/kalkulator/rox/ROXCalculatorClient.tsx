"use client";

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Wind,
  Calculator,
  RotateCcw,
  Info,
  History,
  Trash2,
  Save,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { BlurFade } from '@/components/magicui/blur-fade';
import { cn } from '@/lib/utils';
import * as Motion from '@/lib/motion';

type RoxLevel = "fail" | "watch" | "success" | "info";

interface RoxEntry {
  id: string;
  ts: number;
  label: string;
  spo2: number;
  rr: number;
  fio2: number;
  flow: number | null;
  rox: number;
  jam: number;
  status: RoxLevel;
}

const STORAGE_KEY = "askep-rox-history";

function estimateFiO2FromFlow(flow: number): number {
  // Estimasi kasar: FiO2 ≈ 21 + (4 × flow), asumsi konsentrasi O2 device 100%.
  // Berlaku untuk nasal cannula (1–6 L/min) & pendekatan HFNC. Dibatasi 100%.
  return Math.min(100, Math.round(21 + 4 * flow));
}

function getStatus(rox: number, jam: number): {
  level: RoxLevel;
  cutoff: string;
  message: string;
} {
  if (jam < 1) {
    return {
      level: "info",
      cutoff: "Belum ada cutoff resmi di jam pertama",
      message:
        "ROX mulai bermakna dievaluasi di jam ke-2 terapi HFNC. Lanjutkan pemantauan serial.",
    };
  }

  if (jam <= 5) {
    if (rox < 2.85)
      return {
        level: "fail",
        cutoff: "Cutoff jam 1–5: < 2.85",
        message:
          "Risiko gagal HFNC tinggi — pertimbangkan evaluasi kebutuhan intubasi lebih awal.",
      };
    if (rox >= 4.88)
      return {
        level: "success",
        cutoff: "Cutoff jam 1–5: ≥ 4.88",
        message:
          "Probabilitas sukses HFNC tinggi. Lanjutkan terapi, tetap evaluasi serial.",
      };
    return {
      level: "watch",
      cutoff: "Zona abu-abu (2.85 – 4.87)",
      message:
        "Belum jelas — evaluasi ulang dalam 2–6 jam berikutnya. Jangan tunda penilaian klinis.",
    };
  }

  if (jam <= 11) {
    if (rox < 3.47)
      return {
        level: "fail",
        cutoff: "Cutoff jam 6–11: < 3.47",
        message:
          "Risiko gagal HFNC tinggi — pertimbangkan evaluasi kebutuhan intubasi lebih awal.",
      };
    if (rox >= 4.88)
      return {
        level: "success",
        cutoff: "Cutoff jam 6–11: ≥ 4.88",
        message:
          "Probabilitas sukses HFNC tinggi. Lanjutkan terapi, tetap evaluasi serial.",
      };
    return {
      level: "watch",
      cutoff: "Zona abu-abu (3.47 – 4.87)",
      message:
        "Belum jelas — evaluasi ulang dalam 2–6 jam berikutnya. Jangan tunda penilaian klinis.",
    };
  }

  // >= 12 jam
  if (rox < 3.85)
    return {
      level: "fail",
      cutoff: "Cutoff ≥ 12 jam: < 3.85",
      message:
        "Risiko gagal HFNC tinggi — pertimbangkan evaluasi kebutuhan intubasi lebih awal.",
    };
  if (rox >= 4.88)
    return {
      level: "success",
      cutoff: "Cutoff ≥ 12 jam: ≥ 4.88",
      message:
        "Probabilitas sukses HFNC tinggi. Lanjutkan terapi, tetap evaluasi serial.",
    };
  return {
    level: "watch",
    cutoff: "Zona abu-abu (3.85 – 4.87)",
    message:
      "Belum jelas — evaluasi ulang dalam 2–6 jam berikutnya. Jangan tunda penilaian klinis.",
  };
}

const statusStyles: Record<RoxLevel, { card: string; badge: string; label: string }> = {
  fail: {
    card: "from-rose-500 to-red-600",
    badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    label: "Risiko Gagal Tinggi",
  },
  watch: {
    card: "from-amber-400 to-orange-500",
    badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    label: "Zona Abu-abu",
  },
  success: {
    card: "from-emerald-500 to-teal-600",
    badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    label: "Kemungkinan Sukses",
  },
  info: {
    card: "from-sky-500 to-blue-600",
    badge: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    label: "Pemantauan Awal",
  },
};

export default function ROXCalculatorClient() {
  const [spo2, setSpo2] = useState('');
  const [rr, setRr] = useState('');
  const [jam, setJam] = useState('');
  const [fio2Mode, setFio2Mode] = useState<"direct" | "flow">("direct");
  const [fio2, setFio2] = useState('');
  const [flow, setFlow] = useState('');
  const [labelPasien, setLabelPasien] = useState('');
  const [hasil, setHasil] = useState<{
    rox: number;
    status: ReturnType<typeof getStatus>;
    fio2Final: number;
    ratio: number;
    estimasi: boolean;
  } | null>(null);
  const [riwayat, setRiwayat] = useState<RoxEntry[]>([]);
  const [showInfo, setShowInfo] = useState(false);
  const [saved, setSaved] = useState(false);

  // Load history from localStorage (guard SSR/hydration)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setRiwayat(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(riwayat));
    } catch {
      /* ignore */
    }
  }, [riwayat]);

  const fio2Final = useMemo(() => {
    if (fio2Mode === "flow") {
      const f = parseFloat(flow);
      if (!f || f <= 0) return null;
      return estimateFiO2FromFlow(f);
    }
    const v = parseFloat(fio2);
    if (!v || v <= 0) return null;
    return v;
  }, [fio2Mode, fio2, flow]);

  const hitungROX = () => {
    const s = parseFloat(spo2);
    const r = parseFloat(rr);
    const j = parseFloat(jam);

    if (!s || !r || !j || !fio2Final || r <= 0 || j <= 0) {
      setHasil(null);
      return;
    }

    const f2 = Math.min(100, Math.max(21, fio2Final));
    const ratio = s / (f2 / 100);
    const rox = ratio / r;
    const status = getStatus(rox, j);
    setHasil({
      rox,
      status,
      fio2Final: f2,
      ratio,
      estimasi: fio2Mode === "flow",
    });
    setSaved(false);
  };

  const resetForm = () => {
    setSpo2('');
    setRr('');
    setJam('');
    setFio2('');
    setFlow('');
    setLabelPasien('');
    setHasil(null);
    setSaved(false);
  };

  const simpanRiwayat = () => {
    if (!hasil) return;
    const entry: RoxEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      ts: Date.now(),
      label: labelPasien.trim() || "Tanpa label",
      spo2: parseFloat(spo2),
      rr: parseFloat(rr),
      fio2: hasil.fio2Final,
      flow: fio2Mode === "flow" ? parseFloat(flow) : null,
      rox: hasil.rox,
      jam: parseFloat(jam),
      status: hasil.status.level,
    };
    setRiwayat((prev) => [entry, ...prev].slice(0, 50));
    setSaved(true);
  };

  const hapusEntry = (id: string) => {
    setRiwayat((prev) => prev.filter((e) => e.id !== id));
  };

  const hapusSemua = () => setRiwayat([]);

  const formatJam = (ts: number) =>
    new Date(ts).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });

  const trendIcon = (entry: RoxEntry, index: number) => {
    const prev = riwayat[index + 1];
    if (!prev) return <Minus className="w-4 h-4 text-muted-foreground" />;
    if (entry.rox > prev.rox)
      return <TrendingUp className="w-4 h-4 text-emerald-500" />;
    if (entry.rox < prev.rox)
      return <TrendingDown className="w-4 h-4 text-rose-500" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      {/* Back button */}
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

      {/* Header */}
      <BlurFade delay={0.1}>
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center shadow-lg"
          >
            <Wind className="w-6 h-6 text-white" />
          </motion.div>
          <div>
            <motion.h1
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="heading-lg"
            >
              ROX Index
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm text-muted-foreground"
            >
              Prediksi keberhasilan terapi HFNC
            </motion.p>
          </div>
        </div>
      </BlurFade>

      {/* Calculator Form */}
      <BlurFade delay={0.2}>
        <Card className="mb-6 overflow-hidden">
          <CardContent className="p-5 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="spo2">SpO₂ (%)</Label>
              <Input
                id="spo2"
                type="number"
                min={1}
                max={100}
                value={spo2}
                onChange={(e) => setSpo2(e.target.value)}
                placeholder="Contoh: 94"
                className="h-12 border-2 focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rr">Frekuensi Napas (x/menit)</Label>
              <Input
                id="rr"
                type="number"
                min={1}
                value={rr}
                onChange={(e) => setRr(e.target.value)}
                placeholder="Contoh: 28"
                className="h-12 border-2 focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="jam">Lama Terapi HFNC (jam)</Label>
              <Input
                id="jam"
                type="number"
                min={0.5}
                step={0.5}
                value={jam}
                onChange={(e) => setJam(e.target.value)}
                placeholder="Contoh: 2"
                className="h-12 border-2 focus:border-primary transition-colors"
              />
              <p className="text-xs text-muted-foreground">
                Cutoff interpretasi berbeda per rentang waktu (1–5, 6–11, ≥12 jam).
              </p>
            </div>

            {/* FiO2 mode */}
            <div className="space-y-2">
              <Label>FiO₂</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant={fio2Mode === "direct" ? "default" : "outline"}
                  onClick={() => setFio2Mode("direct")}
                  className={cn(
                    "w-full text-xs sm:text-sm transition-all duration-300",
                    fio2Mode === "direct"
                      ? "bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white shadow-md border-rose-500"
                      : "hover:bg-rose-50 dark:hover:bg-rose-950/30 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-700"
                  )}
                >
                  Nilai Langsung
                </Button>
                <Button
                  type="button"
                  variant={fio2Mode === "flow" ? "default" : "outline"}
                  onClick={() => setFio2Mode("flow")}
                  className={cn(
                    "w-full text-xs sm:text-sm transition-all duration-300",
                    fio2Mode === "flow"
                      ? "bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white shadow-md border-rose-500"
                      : "hover:bg-rose-50 dark:hover:bg-rose-950/30 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-700"
                  )}
                >
                  Estimasi dari Flow
                </Button>
              </div>
            </div>

            {fio2Mode === "direct" ? (
              <div className="space-y-2">
                <Label htmlFor="fio2">FiO₂ (%)</Label>
                <Input
                  id="fio2"
                  type="number"
                  min={21}
                  max={100}
                  value={fio2}
                  onChange={(e) => setFio2(e.target.value)}
                  placeholder="Contoh: 50 (HFNC 50%)"
                  className="h-12 border-2 focus:border-primary transition-colors"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="flow">Aliran HFNC (L/menit)</Label>
                <Input
                  id="flow"
                  type="number"
                  min={1}
                  max={60}
                  value={flow}
                  onChange={(e) => setFlow(e.target.value)}
                  placeholder="Contoh: 40"
                  className="h-12 border-2 focus:border-primary transition-colors"
                />
                {fio2Final !== null && (
                  <p className="text-xs text-muted-foreground">
                    Estimasi FiO₂ ≈ <strong>{fio2Final}%</strong> (rumus 21 + 4×flow,
                    asumsi konsentrasi O₂ device 100%)
                  </p>
                )}
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1"
              >
                <Button
                  onClick={hitungROX}
                  className="w-full gap-2 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white shadow-md hover:shadow-lg transition-all"
                >
                  <Calculator className="w-4 h-4" />
                  Hitung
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

      {/* Result */}
      <AnimatePresence>
        {hasil && (
          <BlurFade delay={0.1}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <Card
                className={cn(
                  "bg-gradient-to-br text-white mb-3 overflow-hidden relative",
                  statusStyles[hasil.status.level].card
                )}
              >
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <CardContent className="p-5 relative">
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-white/80 text-sm mb-1"
                  >
                    ROX Index
                  </motion.p>
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                    className="flex items-baseline gap-2 mb-3"
                  >
                    <span className="text-5xl font-bold">
                      {hasil.rox.toFixed(2)}
                    </span>
                    <span className="text-white/80 text-sm">
                      ({statusStyles[hasil.status.level].label})
                    </span>
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-white/90 text-sm font-medium"
                  >
                    {hasil.status.cutoff}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35 }}
                    className="text-white/80 text-sm mt-1"
                  >
                    {hasil.status.message}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-white/60 text-xs mt-3 font-mono"
                  >
                    ({spo2}/{hasil.fio2Final}%) = {hasil.ratio.toFixed(1)} ÷ RR{" "}
                    {rr} = {hasil.rox.toFixed(2)}
                    {hasil.estimasi ? " · FiO₂ estimasi dari flow" : ""}
                  </motion.p>
                  {parseFloat(spo2) < 80 && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.45 }}
                      className="text-white/80 text-xs mt-2 bg-white/10 rounded-lg p-2"
                    >
                      ⚠ SpO₂ &lt; 80% tidak reliabel untuk ROX — pertimbangkan
                      PaO₂ (rasio P/F).
                    </motion.p>
                  )}
                </CardContent>
              </Card>

              {/* Save to history */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex gap-2 mb-6"
              >
                <Input
                  value={labelPasien}
                  onChange={(e) => setLabelPasien(e.target.value)}
                  placeholder="Label pasien (opsional) — mis. Ruang 2 / Ny. S"
                  className="h-11 border-2"
                />
                <Button
                  onClick={simpanRiwayat}
                  variant={saved ? "outline" : "default"}
                  className={cn(
                    "gap-2 h-11 shrink-0",
                    !saved &&
                      "bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white shadow-md"
                  )}
                >
                  <Save className="w-4 h-4" />
                  {saved ? "Tersimpan" : "Simpan"}
                </Button>
              </motion.div>
            </motion.div>
          </BlurFade>
        )}
      </AnimatePresence>

      {/* History / Trend */}
      {riwayat.length > 0 && (
        <BlurFade delay={0.15}>
          <Card className="mb-4">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <History className="w-4 h-4 text-muted-foreground" />
                  <h3 className="font-semibold text-sm">Riwayat Pemantauan Serial</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={hapusSemua}
                  className="text-muted-foreground text-xs gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus semua
                </Button>
              </div>
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {riwayat.map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="flex items-center gap-3 p-3 rounded-xl border bg-muted/30"
                  >
                    <div
                      className={cn(
                        "w-9 h-9 rounded-lg flex items-center justify-center text-[11px] font-bold text-white shrink-0",
                        statusStyles[entry.status].card
                      )}
                    >
                      {entry.rox.toFixed(1)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{entry.label}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {formatJam(entry.ts)} · jam ke-{entry.jam} · SpO₂{" "}
                        {entry.spo2}% · RR {entry.rr} · FiO₂ {entry.fio2}%
                        {entry.flow ? ` (flow ${entry.flow} L/mnt)` : ""}
                      </p>
                      <p className="text-[11px] font-medium text-muted-foreground">
                        {statusStyles[entry.status].label}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {trendIcon(entry, index)}
                      <motion.div whileTap={{ scale: 0.9 }}>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-7 h-7 text-muted-foreground"
                          onClick={() => hapusEntry(entry.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <p className="text-[11px] text-muted-foreground mt-3">
                Tersimpan lokal di perangkat ini (maks 50 entri). Panah = tren ROX
                dibanding penilaian sebelumnya.
              </p>
            </CardContent>
          </Card>
        </BlurFade>
      )}

      {/* Info Section */}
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
                      <p className="font-medium mb-1">Rumus:</p>
                      <div className="bg-gradient-to-r from-rose-500/10 to-red-500/5 rounded-lg p-3 font-mono text-center">
                        ROX = (SpO₂ / FiO₂) / Frekuensi Napas
                      </div>
                    </div>
                    <div>
                      <p className="font-medium mb-1">Interpretasi (berdasarkan lama terapi):</p>
                      <ul className="space-y-1 text-muted-foreground text-xs">
                        <li>• <strong>Jam 1–5:</strong> &lt; 2.85 = risiko gagal tinggi · ≥ 4.88 = kemungkinan sukses</li>
                        <li>• <strong>Jam 6–11:</strong> &lt; 3.47 = risiko gagal tinggi · ≥ 4.88 = kemungkinan sukses</li>
                        <li>• <strong>≥ 12 jam:</strong> &lt; 3.85 = risiko gagal tinggi · ≥ 4.88 = kemungkinan sukses</li>
                        <li>• Nilai di antara = zona abu-abu, evaluasi ulang serial</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium mb-1">Referensi:</p>
                      <ul className="space-y-1 text-muted-foreground text-xs list-disc pl-4">
                        <li>
                          Roca O, et al. Predicting success of high-flow nasal cannula in
                          pneumonia patients with hypoxemic respiratory failure: the utility
                          of the ROX index. J Crit Care. 2016;35:200-5 (cutoff ≥ 4.88 di jam
                          ke-12).
                        </li>
                        <li>
                          Roca O, et al. An index combining respiratory rate and oxygenation
                          to predict outcome of nasal high-flow therapy. Am J Respir Crit
                          Care Med. 2019;199(11):1368-76 (validasi cutoff 2.85 / 3.47 /
                          3.85 per timepoint).
                        </li>
                      </ul>
                    </div>
                    <div className="bg-amber-500/10 rounded-lg p-3 text-xs text-muted-foreground">
                      <p className="font-medium text-amber-600 dark:text-amber-400 mb-1">Catatan:</p>
                      <p>
                        ROX adalah alat <strong>pemantauan serial</strong> (jam 2/6/12), bukan
                        penilaian tunggal. Tidak reliabel jika SpO₂ &lt; 80% atau perfusi
                        buruk. Keputusan intubasi tetap berdasarkan penilaian klinis
                        menyeluruh, bukan angka tunggal.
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