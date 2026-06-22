/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Plus, Check, RotateCcw, AlertTriangle, Sparkles, HelpCircle, FileText } from 'lucide-react';
import { StokPakanRecord, calculateHasilPerkalian } from '../types';

interface StockFormProps {
  onSave: (record: Omit<StokPakanRecord, 'id' | 'createdAt'> & { id?: string }) => void;
  editingRecord: StokPakanRecord | null;
  onCancelEdit: () => void;
}

const PRESET_YARNS = [
  "Polyester DTY 150/48",
  "Cotton Combed 30s",
  "TC Weaving 45s",
  "Rayon Viscose 30s",
  "Nylon Yarn 70D",
  "CVC Grade AA 20s"
];

export default function StockForm({ onSave, editingRecord, onCancelEdit }: StockFormProps) {
  const [jenisBenang, setJenisBenang] = useState('');
  const [twistS, setTwistS] = useState('12');
  const [twistZ, setTwistZ] = useState('12');
  const [multiplier] = useState(3);
  const [errorText, setErrorText] = useState('');

  // Synchronize when editing
  useEffect(() => {
    if (editingRecord) {
      setJenisBenang(editingRecord.jenisBenang);
      setTwistS(editingRecord.twistS.toString());
      setTwistZ(editingRecord.twistZ.toString());
      setErrorText('');
    } else {
      setJenisBenang('');
      setTwistS('12');
      setTwistZ('12');
    }
  }, [editingRecord]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!jenisBenang.trim()) {
      setErrorText('Nama / Jenis benang tidak boleh kosong!');
      return;
    }

    const tS = parseFloat(twistS);
    const tZ = parseFloat(twistZ);

    if (isNaN(tS) || tS < 0 || isNaN(tZ) || tZ < 0) {
      setErrorText('Nilai Twist S dan Twist Z tidak boleh berupa angka negatif!');
      return;
    }

    if (tS === 0 && tZ === 0) {
      setErrorText('Setidaknya salah satu kuantitas Twist harus lebih dari 0!');
      return;
    }

    onSave({
      id: editingRecord?.id,
      jenisBenang: jenisBenang.trim(),
      twistS: tS,
      twistZ: tZ,
      multiplier,
      hasilPerkalian: calculateHasilPerkalian(tS, tZ, multiplier)
    });

    if (!editingRecord) {
      setJenisBenang('');
      setTwistS('12');
      setTwistZ('12');
    }
  };

  const currentS = parseFloat(twistS) || 0;
  const currentZ = parseFloat(twistZ) || 0;
  const instantSum = currentS + currentZ;
  const instantResult = instantSum * multiplier;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200/95 shadow-xs p-6 space-y-6" id="stock-form">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
            <FileText className="w-4 h-4" />
          </span>
          <h3 className="font-display font-bold text-slate-800 text-base">
            {editingRecord ? '✏️ Edit Entri Stok' : '📥 Input Data Stok'}
          </h3>
        </div>
        <p className="text-xs text-slate-500">
          Masukkan parameter benang serta nilai Twist S &amp; Twist Z untuk memperoleh kalkulasi stok pakan jumbo.
        </p>
      </div>

      {errorText && (
        <div className="p-3 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-xs font-semibold flex items-center gap-2" id="form-error">
          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
          <span>{errorText}</span>
        </div>
      )}

      <div className="space-y-4">
        {/* Jenis Benang */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="input-jenis-benang">
            Jenis Benang
          </label>
          <input
            type="text"
            required
            value={jenisBenang}
            onChange={(e) => setJenisBenang(e.target.value)}
            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all font-semibold text-slate-800 placeholder:text-slate-400"
            placeholder="Contoh: Polyester DTY 150/48"
            id="input-jenis-benang"
          />
          
          {/* Presets */}
          <div className="mt-2 flex flex-wrap gap-1">
            {PRESET_YARNS.map((preset) => (
              <button
                type="button"
                key={preset}
                onClick={() => setJenisBenang(preset)}
                className={`text-[10px] px-2.5 py-1 rounded-full border transition-all font-medium cursor-pointer ${
                  jenisBenang === preset
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Twist S Spec & Twist Z Spec */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center justify-between" htmlFor="input-twist-s">
              <span>Twist S</span>
              <span className="text-[9px] bg-cyan-50 text-cyan-700 px-1.5 py-0.5 rounded-sm font-bold font-mono">Bbn S</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="any"
                required
                value={twistS}
                onChange={(e) => setTwistS(e.target.value)}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all font-mono font-bold text-cyan-700"
                placeholder="0"
                id="input-twist-s"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 select-none">Bbn</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center justify-between" htmlFor="input-twist-z">
              <span>Twist Z</span>
              <span className="text-[9px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded-sm font-bold font-mono">Bbn Z</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="any"
                required
                value={twistZ}
                onChange={(e) => setTwistZ(e.target.value)}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all font-mono font-bold text-amber-700"
                placeholder="0"
                id="input-twist-z"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 select-none">Bbn</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Math Display Card */}
      <div className="p-4.5 bg-slate-900 text-white rounded-xl space-y-2 border border-slate-800" id="form-calculation-card">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Total Twist (Twist S + Twist Z):</span>
          <span className="font-mono font-bold text-slate-100 bg-slate-800 px-2.5 py-0.5 rounded">
            {currentS} + {currentZ} = {instantSum} Bobbin
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-slate-800/80 pt-2 text-indigo-200">
          <span className="text-xs font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>Total (KG):</span>
          </span>
          <span className="text-base font-mono font-black text-white hover:text-indigo-300 transition-colors">
            {instantResult.toLocaleString('id-ID')} KG
          </span>
        </div>
      </div>

      {/* Button controls */}
      <div className="flex gap-2.5">
        {editingRecord && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
            id="cancel-form-edit"
          >
            Batal
          </button>
        )}
        <button
          type="submit"
          className="flex-2 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-1.5 cursor-pointer"
          id="submit-record"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{editingRecord ? 'Terapkan Update' : 'Tambah Ke Tabel'}</span>
        </button>
      </div>

      <div className="p-3 bg-indigo-50/30 rounded-xl flex items-start gap-2 text-[10px] text-slate-500 leading-relaxed border border-indigo-100/10">
        <HelpCircle className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
        <p>
          Sesuai standar pakan jumbo, nilai Total (KG) dihitung dengan menjumlahkan Twist S &amp; Z lalu dikalikan 3.
        </p>
      </div>
    </form>
  );
}
