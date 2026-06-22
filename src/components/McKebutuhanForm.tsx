/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Plus, Check, RotateCcw, AlertTriangle, Sparkles, HelpCircle, Activity } from 'lucide-react';
import { KebutuhanPakanMcRecord, calculateKebutuhanMc } from '../types';

interface McKebutuhanFormProps {
  onSave: (record: Omit<KebutuhanPakanMcRecord, 'id' | 'createdAt'> & { id?: string }) => void;
  editingRecord: KebutuhanPakanMcRecord | null;
  onCancelEdit: () => void;
}

const PRESET_CORAK = [
  "Satin Weave 4/1",
  "Twill Weave 2/2",
  "Plain/Polos 1/1",
  "Oxford Weave",
  "Corak Jacquard B-2",
  "Herringbone Line"
];

export default function McKebutuhanForm({ onSave, editingRecord, onCancelEdit }: McKebutuhanFormProps) {
  const [namaCorak, setNamaCorak] = useState('');
  const [rpm, setRpm] = useState('500');
  const [gearPick, setGearPick] = useState('40');
  const [konstanta, setKonstanta] = useState('0.54');
  const [efisiensi, setEfisiensi] = useState('85');
  const [gramasiPakan, setGramasiPakan] = useState('120'); // weft grammage in grams (default 120g)
  const [errorText, setErrorText] = useState('');

  // Synchronize when editing
  useEffect(() => {
    if (editingRecord) {
      setNamaCorak(editingRecord.namaCorak);
      setRpm(editingRecord.rpm.toString());
      setGearPick(editingRecord.gearPick.toString());
      setKonstanta(editingRecord.konstanta.toString());
      setEfisiensi(editingRecord.efisiensi.toString());
      setGramasiPakan((editingRecord.gramasiPakan || 120).toString());
      setErrorText('');
    } else {
      setNamaCorak('');
      setRpm('500');
      setGearPick('40');
      setKonstanta('0.54');
      setEfisiensi('85');
      setGramasiPakan('120');
    }
  }, [editingRecord]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!namaCorak.trim()) {
      setErrorText('Nama corak tidak boleh kosong!');
      return;
    }

    const valRpm = parseFloat(rpm);
    const valGear = parseFloat(gearPick);
    const valKonstanta = parseFloat(konstanta);
    const valEfisiensi = parseFloat(efisiensi);
    const valGramasi = parseFloat(gramasiPakan);

    if (isNaN(valRpm) || valRpm <= 0) {
      setErrorText('Nilai RPM harus berupa angka positif lebih besar dari 0!');
      return;
    }

    if (isNaN(valGear) || valGear <= 0) {
      setErrorText('Nilai Gear Pick harus lebih besar dari 0 (Tidak boleh pembagian dengan nol)!');
      return;
    }

    if (isNaN(valKonstanta) || valKonstanta <= 0) {
      setErrorText('Nilai Konstanta harus berupa angka positif!');
      return;
    }

    if (isNaN(valEfisiensi) || valEfisiensi < 0 || valEfisiensi > 100) {
      setErrorText('Nilai Efisiensi harus berada di kisaran 0% - 100%!');
      return;
    }

    if (isNaN(valGramasi) || valGramasi <= 0) {
      setErrorText('Nilai Gramasi Pakan harus berupa angka positif lebih besar dari 0!');
      return;
    }

    onSave({
      id: editingRecord?.id,
      namaCorak: namaCorak.trim(),
      rpm: valRpm,
      gearPick: valGear,
      konstanta: valKonstanta,
      efisiensi: valEfisiensi,
      gramasiPakan: valGramasi,
      total: calculateKebutuhanMc(valRpm, valKonstanta, valGear, valEfisiensi, valGramasi)
    });

    if (!editingRecord) {
      setNamaCorak('');
      setRpm('500');
      setGearPick('40');
      setKonstanta('0.54');
      setEfisiensi('85');
      setGramasiPakan('120');
    }
  };

  const handleReset = () => {
    setNamaCorak('');
    setRpm('500');
    setGearPick('40');
    setKonstanta('0.54');
    setEfisiensi('85');
    setGramasiPakan('120');
    setErrorText('');
    if (editingRecord) {
      onCancelEdit();
    }
  };

  const currentRpm = parseFloat(rpm) || 0;
  const currentGear = parseFloat(gearPick) || 1; // avoid division by zero in UI display
  const currentKonstanta = parseFloat(konstanta) || 0;
  const currentEfisiensi = parseFloat(efisiensi) || 0;
  const currentGramasi = parseFloat(gramasiPakan) || 0;

  // Formula: (rpm * konstanta) / gearPick
  const teoritis = currentGear > 0 ? (currentRpm * currentKonstanta) / currentGear : 0;
  const totalAkhir = teoritis * (currentEfisiensi / 100) * (currentGramasi / 1000);

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200/95 shadow-xs p-6 space-y-6 animate-fade-in" id="mc-form">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
            <Activity className="w-4 h-4 ml-0.5" />
          </span>
          <h3 className="font-display font-bold text-slate-800 text-base">
            {editingRecord ? '✏️ Edit Kebutuhan Pakan/MC' : '📥 Input Kebutuhan Pakan/MC'}
          </h3>
        </div>
        <p className="text-xs text-slate-500">
          Masukkan nama corak, RPM, Gear Pick, Konstanta, dan tingkat Efisiensi untuk menghitung total kebutuhan pakan mesin.
        </p>
      </div>

      {errorText && (
        <div className="p-3 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-xs font-semibold flex items-center gap-2" id="mc-form-error">
          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
          <span>{errorText}</span>
        </div>
      )}

      <div className="space-y-4">
        {/* Nama Corak */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="namaCorak">
            Nama Corak *
          </label>
          <div className="relative">
            <input
              type="text"
              id="namaCorak"
              value={namaCorak}
              onChange={(e) => {
                setNamaCorak(e.target.value);
                setErrorText('');
              }}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden transition-all duration-150"
              placeholder="e.g. Satin, Twill, Corak Ayam 3"
              required
            />
          </div>

          {/* Preset Buttons */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {PRESET_CORAK.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setNamaCorak(preset);
                  setErrorText('');
                }}
                className={`text-[10px] px-2 py-1 rounded-md border font-medium transition-all cursor-pointer ${
                  namaCorak === preset
                    ? 'bg-indigo-50 text-indigo-600 border-indigo-200/50'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-500 border-slate-200/40'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs row 1: RPM & Gear Pick */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="rpm-field">
              RPM Mesin (Speed) *
            </label>
            <input
              type="number"
              step="any"
              id="rpm-field"
              value={rpm}
              onChange={(e) => {
                setRpm(e.target.value);
                setErrorText('');
              }}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-800 focus:bg-white focus:outline-hidden transition-all"
              placeholder="e.g. 500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="gear-pick-field">
              Gear Pick *
            </label>
            <input
              type="number"
              step="any"
              id="gear-pick-field"
              value={gearPick}
              onChange={(e) => {
                setGearPick(e.target.value);
                setErrorText('');
              }}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-800 focus:bg-white focus:outline-hidden transition-all"
              placeholder="e.g. 40"
              required
            />
          </div>
        </div>

        {/* Inputs row 2: Konstanta & Efisiensi */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="konstanta-field">
              Konstanta *
            </label>
            <input
              type="number"
              step="any"
              id="konstanta-field"
              value={konstanta}
              onChange={(e) => {
                setKonstanta(e.target.value);
                setErrorText('');
              }}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-800 focus:bg-white focus:outline-hidden transition-all"
              placeholder="e.g. 0.54"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="efisiensi-field">
              Efisiensi (%) *
            </label>
            <input
              type="number"
              step="any"
              id="efisiensi-field"
              value={efisiensi}
              onChange={(e) => {
                setEfisiensi(e.target.value);
                setErrorText('');
              }}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-800 focus:bg-white focus:outline-hidden transition-all"
              placeholder="e.g. 85"
              required
            />
          </div>
        </div>

        {/* Inputs row 3: Gramasi Pakan */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="gramasi-field">
            Gramasi Pakan (gram/m) *
          </label>
          <input
            type="number"
            step="any"
            id="gramasi-field"
            value={gramasiPakan}
            onChange={(e) => {
              setGramasiPakan(e.target.value);
              setErrorText('');
            }}
            className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-800 focus:bg-white focus:outline-hidden transition-all"
            placeholder="e.g. 120"
            required
          />
        </div>
      </div>

      {/* Instant Computation HUD Preview */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl relative overflow-hidden" id="mc-comp-hud">
        <div className="absolute right-0 bottom-0 translate-x-2 translate-y-2 opacity-5 pointer-events-none">
          <Sparkles className="w-20 h-20 text-white" />
        </div>

        <div className="space-y-2.5">
          <div className="flex justify-between items-center text-[10px] text-slate-400">
            <span>Formula Pokok:</span>
            <span className="font-mono text-slate-300 font-bold bg-slate-850 px-2 py-0.5 rounded-md border border-slate-750">
              (RPM × Konstanta) / Gear Pick
            </span>
          </div>

          <div className="flex items-center justify-between text-indigo-200 text-xs pb-1.5 border-b border-slate-800/40">
            <span>Kebutuhan Sandang Teoritis (100%):</span>
            <span className="font-mono font-bold text-indigo-300">
              {teoritis.toLocaleString('id-ID', { maximumFractionDigits: 3 })} m
            </span>
          </div>

          <div className="flex items-center justify-between text-indigo-200 text-xs pb-1.5 border-b border-slate-800/40">
            <span>Gramasi Pakan / weft Grammage:</span>
            <span className="font-mono font-bold text-indigo-300">
              {currentGramasi.toLocaleString('id-ID')} g/m
            </span>
          </div>

          <div className="flex items-center justify-between pt-1 text-slate-100">
            <span className="text-xs font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>Total Kebutuhan Pakan (KG):</span>
            </span>
            <span className="text-base font-mono font-black text-white hover:text-indigo-300 transition-colors">
              {totalAkhir.toLocaleString('id-ID', { maximumFractionDigits: 3 })} <span className="text-xs font-light text-slate-400">KG ({currentEfisiensi}%)</span>
            </span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-2 pt-2">
        <button
          type="submit"
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm shadow-indigo-100 cursor-pointer"
          id="mc-submit-btn"
        >
          {editingRecord ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          <span>{editingRecord ? 'Simpan Koreksi' : 'Tambahkan Kebutuhan'}</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2.5 bg-slate-150 hover:bg-slate-200 text-slate-600 rounded-xl text-xs transition-all flex items-center justify-center gap-1 font-semibold cursor-pointer"
          id="mc-reset-btn"
          title="Reset Formulir"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{editingRecord ? 'Batal' : 'Reset'}</span>
        </button>
      </div>

      <div className="p-3 bg-indigo-50/30 rounded-xl flex items-start gap-2 text-[10px] text-slate-500 leading-relaxed border border-indigo-100/10">
        <HelpCircle className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
        <p>
          Hasil <b>Total Kebutuhan (KG)</b> dihitung berdasarkan formula:
          <br />
          <code className="text-indigo-600 font-mono font-bold bg-indigo-50 px-1 py-0.5 rounded text-[9px] block mt-1">
            [(RPM × Konstanta) / Gear Pick] × (Efisiensi / 100) × (Gramasi Pakan / 1000)
          </code>
        </p>
      </div>
    </form>
  );
}
