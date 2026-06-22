/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Edit, Trash2, Copy, FileSpreadsheet, Filter, Award, Tag, Calendar } from 'lucide-react';
import { SectionalWarperRecord } from '../types';

interface SectionalWarperTableProps {
  records: SectionalWarperRecord[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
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

export default function SectionalWarperTable({
  records,
  onEdit,
  onDelete,
  onDuplicate,
  searchQuery,
  setSearchQuery
}: SectionalWarperTableProps) {

  const filtered = records.filter(item => 
    item.namaCorak.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.nomorBeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.mesinTfo && item.mesinTfo.toLowerCase().includes(searchQuery.toLowerCase())) ||
    item.grade.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Computations for filter set
  const totalYards = filtered.reduce((acc, r) => acc + r.panjangYard, 0);
  const totalMeters = totalYards * 0.9144;
  const totalBands = filtered.reduce((acc, r) => acc + (parseFloat(r.band) || 0), 0);
  
  // Grade distribution counters
  const gradeCounts = filtered.reduce((acc: Record<string, number>, r) => {
    acc[r.grade] = (acc[r.grade] || 0) + 1;
    return acc;
  }, {});

  if (records.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center shadow-xs animate-fade-in" id="empty-warper-state">
        <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
          <Award className="w-7 h-7 text-emerald-500" />
        </div>
        <h4 className="font-display font-semibold text-slate-700 text-sm mb-1.5 font-bold">Log Produksi Warper Kosong</h4>
        <p className="text-xs text-slate-450 max-w-sm mx-auto leading-relaxed">
          Belum ada rekapan data produksi Sectional Warper. Masukkan rincian corak, nomor beam, panjang, band, dan grade di sebelah kiri untuk melacak produksi Anda.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col h-full animate-fade-in animate-fade-in-up" id="warper-table-card">
      
      {/* Search toolbar row */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Log Produksi Sectional Warper</span>
        </div>
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-4 focus:ring-emerald-100 focus:outline-hidden focus:border-emerald-500 transition-all font-medium text-slate-700 placeholder:text-slate-400 font-mono"
            placeholder="Cari Corak, Beam, TFO, Grade..."
            id="warper-table-search-input"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Grid view container */}
      <div className="overflow-x-auto select-none flex-1">
        <table className="w-full text-left border-collapse" id="warper-results-table">
          <thead>
            <tr className="bg-slate-100/85 border-b border-slate-200 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
              <th className="px-5 py-3.5">Nama Corak / Motif</th>
              <th className="px-4 py-3.5">Nomor Beam</th>
              <th className="px-4 py-3.5">Tanggal Produksi</th>
              <th className="px-4 py-3.5 text-right">Band</th>
              <th className="px-4 py-3.5 text-right">Panjang (Yard)</th>
              <th className="px-4 py-3.5">Mesin TFO</th>
              <th className="px-4 py-3.5 text-right">Panjang (Meter)</th>
              <th className="px-4 py-3.5 text-center">Grade</th>
              <th className="px-5 py-3.5 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-5 py-12 text-center text-xs text-slate-400">
                  Tidak ada data produksi yang cocok dengan kata kunci "{searchQuery}"
                </td>
              </tr>
            ) : (
              filtered.map((rec) => (
                <tr key={rec.id} className="group hover:bg-slate-50/70 transition-colors">
                  {/* Corak Name */}
                  <td className="px-5 py-4 font-semibold text-slate-900 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span className="truncate max-w-[150px]">{rec.namaCorak}</span>
                    </div>
                  </td>

                  {/* Beam Number */}
                  <td className="px-4 py-4 font-mono text-xs font-bold text-slate-700 uppercase">
                    {rec.nomorBeam}
                  </td>

                  {/* Tanggal Produksi */}
                  <td className="px-4 py-4 text-xs text-slate-500 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{formatIndonesianDate(rec.createdAt)}</span>
                    </div>
                  </td>

                  {/* Band Count */}
                  <td className="px-4 py-4 text-right font-mono text-xs font-semibold text-slate-600">
                    {rec.band} <span className="text-[10px] text-slate-400 font-sans">Bnd</span>
                  </td>

                  {/* Panjang Yard */}
                  <td className="px-4 py-4 text-right font-mono text-xs font-bold text-slate-900">
                    {rec.panjangYard.toLocaleString('id-ID')} YDS
                  </td>

                  {/* Mesin TFO */}
                  <td className="px-4 py-4 text-xs font-semibold text-slate-700 whitespace-nowrap">
                    <span className="bg-slate-100 px-2 py-1 rounded-md text-slate-700 border border-slate-200/50">
                      {rec.mesinTfo || '-'}
                    </span>
                  </td>

                  {/* Panjang Meter (Derived) */}
                  <td className="px-4 py-4 text-right font-mono text-xs text-slate-550">
                    {(rec.panjangYard * 0.9144).toLocaleString('id-ID', { maximumFractionDigits: 1 })} m
                  </td>

                  {/* Grade */}
                  <td className="px-4 py-4 text-center">
                    <span className={`inline-block px-2.5 py-0.5 rounded-md text-[9px] font-extrabold uppercase select-none tracking-wide ${
                      rec.grade === 'Grade X' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                      rec.grade === 'Grade A' ? 'bg-indigo-100 text-indigo-800 border border-indigo-200' :
                      rec.grade === 'Grade B' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                      'bg-red-100 text-red-850 border border-red-200'
                    }`}>
                      {rec.grade === 'Grade X' ? 'Grade X' : rec.grade === 'Grade A' ? 'Grade A' : rec.grade === 'Grade B' ? 'Grade B' : 'Grade C'}
                    </span>
                  </td>

                  {/* Operational actions: Edit, Copy, Delete */}
                  <td className="px-5 py-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => onEdit(rec.id)}
                        className="p-1 text-slate-400 hover:text-slate-800 hover:bg-slate-150 rounded-md transition-all cursor-pointer"
                        title="Edit data ini"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDuplicate(rec.id)}
                        className="p-1 text-slate-400 hover:text-slate-650 hover:bg-slate-150 rounded-md transition-all cursor-pointer"
                        title="Duplikat baris data"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(rec.id)}
                        className="p-1 text-slate-400 hover:text-red-650 hover:bg-red-50 rounded-md transition-all cursor-pointer"
                        title="Hapus data ini"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Aggregate KPI Statistics Panel at Footer */}
      <div className="bg-slate-900 text-white p-4.5 border-t border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        
        {/* Left widget: Total yardage and meters */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 shrink-0 border border-emerald-500/15">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[9px] text-slate-400 tracking-wider font-bold uppercase mb-0.5">Total Kuantitas Produksi</div>
            <span className="font-mono text-sm font-black text-white block">
              {totalYards.toLocaleString('id-ID')} <span className="text-[10px] text-emerald-400">YDS</span>
              <span className="text-slate-500 font-sans font-normal text-[10px] ml-1.5">
                ({totalMeters.toLocaleString('id-ID', { maximumFractionDigits: 1 })} m)
              </span>
            </span>
          </div>
        </div>

        {/* Center widget: Total Beam and bands */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 shrink-0 border border-indigo-500/15">
            <Tag className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[9px] text-slate-400 tracking-wider font-bold uppercase mb-0.5">Jumlah Beam & Band Terlacak</div>
            <span className="font-mono text-sm font-black text-white block">
              {filtered.length} <span className="text-[10px] text-indigo-400 font-sans font-normal">Active Beams</span>
              <span className="text-slate-500 font-sans font-normal text-[10px] ml-1.5">
                ({totalBands} Bands)
              </span>
            </span>
          </div>
        </div>

        {/* Right widget: Grade performance ratios */}
        <div className="flex items-center gap-2 md:justify-end">
          <div className="text-right shrink-0 mr-1 hidden sm:block">
            <div className="text-[8px] text-slate-400 tracking-wider font-extrabold uppercase">Rasio Grade Utama</div>
            <span className="text-[10px] text-slate-300 font-semibold block mt-0.5">
              Distribusi Kualitas
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[9px] leading-none font-bold uppercase font-mono">
            <div className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-1 rounded">
              X: {gradeCounts['Grade X'] || 0}
            </div>
            <div className="bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-2 py-1 rounded">
              A: {gradeCounts['Grade A'] || 0}
            </div>
            <div className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-1 rounded">
              B: {gradeCounts['Grade B'] || 0}
            </div>
            <div className="bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-1 rounded">
              C/C+: {gradeCounts['Grade C'] || 0}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
