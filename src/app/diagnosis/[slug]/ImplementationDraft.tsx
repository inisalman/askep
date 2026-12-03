"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Diagnosis } from "@/data/diagnosis";

const fieldClass =
  "w-full min-w-0 rounded-lg border-2 border-muted-foreground bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function ImplementationDraft({ diagnosis }: { diagnosis: Diagnosis }) {
  const [reference, setReference] = useState("");
  const [draft, setDraft] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [ready, setReady] = useState(false);
  const preview = useRef<HTMLTextAreaElement>(null);
  const actionInput = useRef<HTMLTextAreaElement>(null);
  const interventions = diagnosis.siki.map(({ kode, nama, tindakan }) => ({
    kode,
    nama,
    actions: [...new Set(Object.values(tindakan ?? {}).flat())],
  })).filter(({ actions }) => actions.length > 0);
  const [interventionCode, actionIndex] = reference.split(":");
  const intervention = interventions.find(({ kode }) => kode === interventionCode);
  const selectedAction = intervention?.actions[Number(actionIndex)];

  useEffect(() => setReady(true), []);

  function clearDraft() {
    setDraft("");
    setCopyStatus("");
  }

  function useReference() {
    const field = actionInput.current;
    if (!field || !selectedAction) return;
    field.value = [field.value.trim(), selectedAction].filter(Boolean).join("\n");
    clearDraft();
    field.focus();
  }

  function createDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const date = String(form.get("tanggal"));
    const time = String(form.get("waktu"));
    const action = String(form.get("tindakan")).trim();
    const response = String(form.get("respons")).trim();
    if (!action || !response) {
      setCopyStatus("Isi tindakan yang dilakukan dan respons pasien.");
      return;
    }

    setDraft([
      `Diagnosis: ${diagnosis.nama} (${diagnosis.kode})`,
      `Waktu pelaksanaan: ${date.split("-").reverse().join("/")} ${time}`,
      ...(intervention ? [`Referensi SIKI: ${intervention.nama} (${intervention.kode})`] : []),
      `Tindakan yang dilakukan:\n${action}`,
      `Respons pasien:\n${response}`,
    ].join("\n\n"));
    setCopyStatus("Draf siap disalin.");
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Draf disalin.");
    } catch {
      preview.current?.focus();
      preview.current?.select();
      setCopyStatus("Salin teks yang sudah dipilih dari pratinjau.");
    }
  }

  return (
    <section aria-labelledby="implementasi" className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-6">
      <h2 id="implementasi" className="text-lg font-semibold text-foreground">Implementasi keperawatan</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Susun draf dari tindakan yang sudah dilakukan dan respons pasien. Draf tersedia selama halaman ini terbuka.
      </p>

      <form onSubmit={createDraft} onChange={clearDraft} className="mt-5">
        <fieldset disabled={!ready} className="min-w-0 space-y-4">
          {interventions.length > 0 && (
            <div className="space-y-2">
              <label htmlFor="implementasi-referensi" className="block text-sm font-medium">Referensi tindakan SIKI (opsional)</label>
              <select
                id="implementasi-referensi"
                className={`${fieldClass} min-h-11`}
                value={reference}
                onChange={(event) => setReference(event.target.value)}
              >
                <option value="">Pilih tindakan SIKI</option>
                {interventions.map(({ kode, nama, actions }) => (
                  <optgroup key={kode} label={`${nama} (${kode})`}>
                    {actions.map((action, index) => (
                      <option key={index} value={`${kode}:${index}`}>{action}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {selectedAction && (
                <div className="space-y-2 rounded-lg bg-muted p-3">
                  <p className="break-words text-sm">{selectedAction}</p>
                  <Button type="button" variant="outline" className="min-h-11" onClick={useReference}>Masukkan teks referensi</Button>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="min-w-0 space-y-2 text-sm font-medium">
              <span className="block">Tanggal pelaksanaan</span>
              <Input type="date" name="tanggal" required className="h-11 min-w-0 border-muted-foreground" />
            </label>
            <label className="min-w-0 space-y-2 text-sm font-medium">
              <span className="block">Jam pelaksanaan</span>
              <Input type="time" name="waktu" required className="h-11 min-w-0 border-muted-foreground" />
            </label>
          </div>
          <label className="block space-y-2 text-sm font-medium">
            <span className="block">Tindakan yang dilakukan</span>
            <textarea ref={actionInput} name="tindakan" required rows={3} className={fieldClass} />
          </label>
          <label className="block space-y-2 text-sm font-medium">
            <span className="block">Respons pasien</span>
            <textarea name="respons" required rows={3} className={fieldClass} />
          </label>
          <Button type="submit" size="lg">Buat draf</Button>
        </fieldset>
      </form>

      <p role="status" className="mt-3 text-sm text-muted-foreground">{copyStatus}</p>
      {draft && (
        <div className="mt-3 space-y-3">
          <div className="space-y-2">
            <label htmlFor="implementasi-pratinjau" className="block text-sm font-medium">Pratinjau draf</label>
            <textarea id="implementasi-pratinjau" ref={preview} readOnly value={draft} rows={8} className={fieldClass} />
          </div>
          <Button type="button" onClick={copyDraft} variant="outline" size="lg">Salin draf</Button>
        </div>
      )}
    </section>
  );
}
