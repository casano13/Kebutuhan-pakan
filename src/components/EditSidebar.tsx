/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Sparkles, AlertCircle, Save, HelpCircle } from 'lucide-react';
import { StokPakanRecord, calculateHasilPerkalian } from '../types';

interface EditSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  record: StokPakanRecord | null;
  onSave: (record: StokPakanRecord) => void;
}

export default function EditSidebar({ isOpen, onClose, record, onSave }: EditSidebarProps) {
  const [jenisBenang, setJenisBenang] = useState('');
  const [twistS, setTwistS] = useState('0');
  const [twistZ, setTwistZ] = useState('0');
  const [multiplier, setMultiplier] = useState('3');
  const [errorText, setErrorText] = useState('');

  // Sychronize with current selection
  useEffect(() => {
    if (record && isOpen) {
      setJenisBenang(record.jenisBenang);
      setTwistS(record.twistS.toString());
      setTwistZ(record.twistZ.toString());
      setMultiplier((record.multiplier || 3).toString());
      setErrorText('');
    }
  }, [record, isOpen]);

  if (!isOpen || !record) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!jenisBenang.trim()) {
      setErrorText('Nama / Jenis benang wajib diisi!');
      return;
    }

    const tS = parseFloat(twistS);
    const tZ = parseFloat(twistZ);
    const numMultiplier = parseFloat(multiplier);

    if (isNaN(tS) || tS < 0 || isNaN(tZ) || tZ < 0) {
      setErrorText('Nilai Twist tidak boleh berupa angka negatif!');
      return;
    }

    if (tS === 0 && tZ === 0) {
      setErrorText('Setidaknya salah satu twist harus lebih dari 0!');
      return;
    }

    if (isNaN(numMultiplier) || numMultiplier <= 0) {
      setErrorText('Pengali (multiplier) harus berupa angka positif!');
      return;
    }

    onSave({
      ...record,
      jenisBenang: jenisBenang.trim(),
      twistS: tS,
      twistZ: tZ,
      multiplier: numMultiplier,
      hasilPerkalian: calculateHasilPerkalian(tS, tZ, numMultiplier)
    });
    onClose();
  };

  const currentS = parseFloat(twistS) || 0;
  const currentZ = parseFloat(twistZ) || 0;
  const currentMulNum = parseFloat(multiplier) || 3;
  const computedTotalBobbins = currentS + currentZ;
  const computedOutcome = computedTotalBobbins * currentMulNum;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 transition-opacity"
        onClick={onClose}
        id="side-backdrop-overlay"
      />

      {/* Slide drawer frame */}
      <div 
        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col border-l border-slate-200 animate-slide-in-right"
        id="side-drawer"
      >
        {/* Header */}
        <div className="p-5 bg-slate-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <div>
              <h3 className="font-display font-black text-xs uppercase tracking-widest text-slate-100">Menu Samping</h3>
              <p className="text-[10px] text-slate-400 leading-none mt-1">Ubah Cepat Parameter Stok</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
            id="close-sidebar-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrolling Form Fields */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {errorText && (
            <div className="p-3 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4.5 h-4.5 shrink-0" />
              <span>{errorText}</span>
            </div>
          )}

          {/* Jenis Benang */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Jenis Benang</label>
            <input
              type="text"
              required
              value={jenisBenang}
              onChange={(e) => setJenisBenang(e.target.value)}
              className="w-full text-sm px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 font-semibold text-slate-850"
              id="side-input-jenis"
            />
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Twist S</label>
              <input
                type="number"
                step="any"
                min="0"
                required
                value={twistS}
                onChange={(e) => setTwistS(e.target.value)}
                className="w-full text-sm px-3.5 py-2.5 border border-slate-300 rounded-xl font-mono font-bold text-cyan-800 bg-cyan-50/20"
                id="side-input-twists"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Twist Z</label>
              <input
                type="number"
                step="any"
                min="0"
                required
                value={twistZ}
                onChange={(e) => setTwistZ(e.target.value)}
                className="w-full text-sm px-3.5 py-2.5 border border-slate-300 rounded-xl font-mono font-bold text-amber-800 bg-amber-50/20"
                id="side-input-twistz"
              />
            </div>
          </div>

          {/* Customize Multiplier Factor */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center justify-between">
                <span>Pengali Formula Pakan</span>
                <span className="text-[9px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-black font-mono">X3 Standar</span>
              </label>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Anda dapat menentukan angka pengali pakan purnajual bila pesanan pabrik memiliki variasi rasio tertentu.
              </p>
            </div>
            <div className="relative">
              <input
                type="number"
                step="any"
                min="0.1"
                required
                value={multiplier}
                onChange={(e) => setMultiplier(e.target.value)}
                className="w-full text-sm px-3.5 py-2.5 border border-slate-350 rounded-xl font-mono font-black text-indigo-900 bg-white"
                id="side-input-multiplier"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] font-black text-indigo-400 font-mono">VAL</span>
            </div>
          </div>

          {/* Mini result output screen */}
          <div className="p-4 bg-slate-900 text-white rounded-xl space-y-3">
            <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-widest block">Pratinjau Hasil Output</span>
            <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-800/85">
              <span className="text-slate-400">Total S + Z:</span>
              <span className="font-mono font-bold">{computedTotalBobbins} bobbin</span>
            </div>
            <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-800/85">
              <span className="text-slate-400">Pengali:</span>
              <span className="font-mono font-bold text-indigo-300">× {currentMulNum}</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-xs text-indigo-100 font-bold">Total (KG):</span>
              <span className="text-lg font-mono font-black text-white">{computedOutcome.toLocaleString('id-ID')} KG</span>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl flex gap-2 text-[10px] text-slate-500 leading-relaxed border border-slate-200/50">
            <HelpCircle className="w-4.5 h-4.5 text-slate-400 shrink-0" />
            <p className="font-sans">
              Menyetujui perubahan di sini akan secara menerus memperbarui baris data di grid utama dan merombak rekapitulasi total pakan jumbo.
            </p>
          </div>
        </form>

        {/* Buttons footer */}
        <div className="p-5 bg-slate-50 border-t border-slate-150 flex gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 bg-white border border-slate-350 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
            id="side-cancel-btn"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-2 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-150 flex items-center justify-center gap-1.5 cursor-pointer"
            id="side-save-btn"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Perubahan</span>
          </button>
        </div>
      </div>
    </>
  );
}
