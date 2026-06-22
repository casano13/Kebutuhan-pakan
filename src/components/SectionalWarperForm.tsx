/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { Award, Sparkles, HelpCircle, ShieldAlert, Check, RefreshCw, Calendar } from 'lucide-react';
import { SectionalWarperRecord } from '../types';

interface SectionalWarperFormProps {
  onSave: (record: Omit<SectionalWarperRecord, 'id' | 'createdAt'> & { id?: string }) => void;
  editingRecord: SectionalWarperRecord | null;
  onCancelEdit: () => void;
}

const formatIndonesianDate = (timestamp: number) => {
  if (!timestamp) return '-';
  const date = new Date(timestamp);
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).replace(/\./g, ':');
};

const GRADE_OPTIONS = [
  { value: 'Grade A', label: 'Grade A (Ekspor / Prima)' },
  { value: 'Grade B', label: 'Grade B (Lokal / Standar)' },
  { value: 'Grade C', label: 'Grade C (Low Grade / BS)' },
  { value: 'Grade X', label: 'Grade X (jelek)' }
];

export default function SectionalWarperForm({
  onSave,
  editingRecord,
  onCancelEdit
}: SectionalWarperFormProps) {
  const [namaCorak, setNamaCorak] = useState('');
  const [band, setBand] = useState('8');
  const [panjangYard, setPanjangYard] = useState('1000');
  const [mesinTfo, setMesinTfo] = useState('');
  const [nomorBeam, setNomorBeam] = useState('');
  const [grade, setGrade] = useState('Grade A');
  const [errorText, setErrorText] = useState('');

  // Sychronize database item when editing modes trigger
  useEffect(() => {
    if (editingRecord) {
      setNamaCorak(editingRecord.namaCorak);
      setBand(editingRecord.band.toString());
      setPanjangYard(editingRecord.panjangYard.toString());
      setMesinTfo(editingRecord.mesinTfo || '');
      setNomorBeam(editingRecord.nomorBeam);
      setGrade(editingRecord.grade);
      setErrorText('');
    } else {
      setNamaCorak('');
      setBand('8');
      setPanjangYard('1000');
      setMesinTfo('');
      setNomorBeam('');
      setGrade('Grade A');
    }
  }, [editingRecord]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!namaCorak.trim()) {
      setErrorText('Nama Corak tidak boleh kosong!');
      return;
    }

    if (!nomorBeam.trim()) {
      setErrorText('Nomor Beam tidak boleh kosong!');
      return;
    }

    if (!band.trim()) {
      setErrorText('Jumlah Band tidak boleh kosong!');
      return;
    }

    const valPanjang = parseFloat(panjangYard);

    if (isNaN(valPanjang) || valPanjang <= 0) {
      setErrorText('Panjang warp harus berupa angka positif (> 0) dalam satuan Yard!');
      return;
    }

    if (!mesinTfo.trim()) {
      setErrorText('Mesin TFO tidak boleh kosong!');
      return;
    }

    onSave({
      id: editingRecord?.id,
      namaCorak: namaCorak.trim(),
      band: band.trim(),
      panjangYard: valPanjang,
      mesinTfo: mesinTfo.trim(),
      nomorBeam: nomorBeam.trim().toUpperCase(),
      grade
    });

    if (!editingRecord) {
      // Reset state on successful insert
      setNamaCorak('');
      setBand('8');
      setPanjangYard('1000');
      setMesinTfo('');
      setNomorBeam('');
      setGrade('Grade A');
      setErrorText('');
    }
  };

  const handleReset = () => {
    setNamaCorak('');
    setBand('8');
    setPanjangYard('1000');
    setMesinTfo('');
    setNomorBeam('');
    setGrade('Grade A');
    setErrorText('');
    if (editingRecord) {
      onCancelEdit();
    }
  };

  const currentPanjang = parseFloat(panjangYard) || 0;
  const totalMeters = currentPanjang * 0.9144; // standard yard to meter metric convert

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200/95 shadow-xs p-6 space-y-6 animate-fade-in" id="warper-form">
      <div>
        <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          {editingRecord ? 'Edit Catatan Produksi' : 'Catat Produksi Sectional Warper'}
        </h3>
        <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
          Input data produksi mesin warping sectional dengan detail nomor beam, band, yardage, dan grade kualitas hasil gulungan warping.
        </p>
      </div>

      {errorText && (
        <div className="p-3.5 bg-red-50 rounded-xl border border-red-100 flex items-start gap-2 text-xs text-red-600 animate-bounce" id="warper-form-error">
          <ShieldAlert className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <div className="font-medium">{errorText}</div>
        </div>
      )}

      <div className="space-y-4">
        {/* Input Nama Corak & Beam */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="warper-corak">
              Nama Corak *
            </label>
            <input
              type="text"
              id="warper-corak"
              value={namaCorak}
              onChange={(e) => {
                setNamaCorak(e.target.value);
                setErrorText('');
              }}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-hidden transition-all"
              placeholder="e.g. Oxford Blue Sky"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="warper-beam">
              Nomor Beam *
            </label>
            <input
              type="text"
              id="warper-beam"
              value={nomorBeam}
              onChange={(e) => {
                setNomorBeam(e.target.value);
                setErrorText('');
              }}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-800 uppercase focus:outline-hidden transition-all"
              placeholder="e.g. BMW-801"
              required
            />
          </div>
        </div>

        {/* Input Band & Panjang Yard */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="warper-band">
              Jumlah Band *
            </label>
            <input
              type="text"
              id="warper-band"
              value={band}
              onChange={(e) => {
                setBand(e.target.value);
                setErrorText('');
              }}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-800 focus:outline-hidden transition-all"
              placeholder="e.g. 8, atau 10/W"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="warper-panjang">
              Panjang (Yard) *
            </label>
            <input
              type="number"
              step="any"
              id="warper-panjang"
              value={panjangYard}
              onChange={(e) => {
                setPanjangYard(e.target.value);
                setErrorText('');
              }}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-800 focus:outline-hidden transition-all"
              placeholder="e.g. 1000"
              required
            />
          </div>
        </div>

        {/* Input Mesin TFO & Select Grade */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="warper-tfo">
              Mesin TFO *
            </label>
            <input
              type="text"
              id="warper-tfo"
              value={mesinTfo}
              onChange={(e) => {
                setMesinTfo(e.target.value);
                setErrorText('');
              }}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-hidden transition-all"
              placeholder="e.g. TFO-A1"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="warper-grade">
              Grade Kualitas *
            </label>
            <div className="relative">
              <select
                id="warper-grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:outline-hidden transition-all appearance-none cursor-pointer"
              >
                {GRADE_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-500">
                <span className="text-xs">▼</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Warping HUD Preview */}
      <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 relative overflow-hidden shadow-sm" id="warper-hud-panel">
        <div className="absolute right-0 top-0 translate-x-2 -translate-y-2 opacity-5 pointer-events-none">
          <Award className="w-24 h-24 text-emerald-500" />
        </div>

        <div className="space-y-3.5 relative z-10">
          <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold tracking-widest uppercase pb-2 border-b border-slate-800/80">
            <span>Pre-Kalkulasi Produksi</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Aktif
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-300 text-xs pb-1.5 border-b border-slate-800/40">
            <span>Konversi Panjang Warp (Meter):</span>
            <span className="font-mono font-bold text-slate-200">
              {totalMeters.toLocaleString('id-ID', { maximumFractionDigits: 2 })} m
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-300 text-xs pb-1.5 border-b border-slate-800/40">
            <span>Konfigurasi Band / Seksi:</span>
            <span className="font-mono font-bold text-slate-200">
              {band || '-'}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-300 text-xs pb-1.5 border-b border-slate-800/40">
            <span>Mesin TFO Terpilih:</span>
            <span className="font-mono font-bold text-slate-200">
              {mesinTfo || '-'}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-300 text-xs pb-1.5 border-b border-slate-800/40">
            <span>Grade Terpilih:</span>
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
              grade === 'Grade X' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35' :
              grade === 'Grade A' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/35' :
              grade === 'Grade B' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/35' :
              'bg-red-500/20 text-red-300 border border-red-500/30'
            }`}>
              {grade}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-300 text-xs pb-1.5 border-b border-slate-800/40">
            <span>Tanggal Produksi:</span>
            <span className="font-mono font-semibold text-slate-200">
              {editingRecord ? formatIndonesianDate(editingRecord.createdAt) : 'Otomatis (Real-time)'}
            </span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-bold flex items-center gap-1.5 text-slate-300">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Panjang Warp (Yard):</span>
            </span>
            <span className="text-base font-mono font-black text-white">
              {currentPanjang.toLocaleString('id-ID')} <span className="text-xs font-mono font-bold text-indigo-300">YDS</span>
            </span>
          </div>
        </div>
      </div>

      {/* Buttons row */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-slate-900 border border-slate-850 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98] shadow-xs"
        >
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{editingRecord ? 'Simpan Perubahan' : 'Catat ke Log Produksi'}</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/90 font-bold p-3 rounded-xl transition-all active:scale-[0.98] cursor-pointer"
          title="Reset input"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="p-3 bg-emerald-50/10 rounded-xl flex items-start gap-2 text-[10px] text-slate-500 leading-relaxed border border-emerald-100/10">
        <HelpCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
        <p>
          Data ini tersimpan pada penyimpanan browser lokal. Satu yard setara dengan <b>0.9144 meter</b>. Gunakan tombol aksi edit atau duplikat di tabel untuk memanipulasi baris data dengan cepat.
        </p>
      </div>
    </form>
  );
}
