/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Edit, Eye, Trash2, Copy, FileSpreadsheet, Sparkles, Filter } from 'lucide-react';
import { StokPakanRecord } from '../types';

interface StockTableProps {
  records: StokPakanRecord[];
  onEdit: (id: string) => void;
  onEditSidebar: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function StockTable({
  records,
  onEdit,
  onEditSidebar,
  onDelete,
  onDuplicate,
  searchQuery,
  setSearchQuery
}: StockTableProps) {

  const filtered = records.filter(item => 
    item.jenisBenang.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Totals calculations
  const totalS = filtered.reduce((acc, r) => acc + r.twistS, 0);
  const totalZ = filtered.reduce((acc, r) => acc + r.twistZ, 0);
  const totalHasil = filtered.reduce((acc, r) => acc + r.hasilPerkalian, 0);

  if (records.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center shadow-xs" id="empty-stock-state">
        <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
          <FileSpreadsheet className="w-7 h-7 text-indigo-500" />
        </div>
        <h4 className="font-display font-semibold text-slate-700 text-sm mb-1.5">Database Masih Kosong</h4>
        <p className="text-xs text-slate-450 max-w-sm mx-auto leading-relaxed">
          Silakan masukkan jenis benang, serta nilai Twist S &amp; Z untuk memulai rekapitulasi.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col h-full" id="stock-table-card">
      
      {/* Search toolbar row */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-indigo-500" />
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Tabel Data &amp; Output Stok Pakan</span>
        </div>
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-4 focus:ring-indigo-100 focus:outline-none focus:border-indigo-500 transition-all font-medium text-slate-700 placeholder:text-slate-400"
            placeholder="Cari nama benang..."
            id="table-search-input"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Grid view overflow container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse" id="weaving-results-table">
          <thead>
            <tr className="bg-slate-100/85 border-b border-slate-200 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
              <th className="px-5 py-3.5">Jenis Benang</th>
              <th className="px-4 py-3.5 text-right">Twist S</th>
              <th className="px-4 py-3.5 text-right">Twist Z</th>
              <th className="px-5 py-3.5 text-right bg-indigo-55/15 text-indigo-950 font-black border-l border-slate-200/40">Total (KG)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-150">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-12 text-center text-xs text-slate-400">
                  Tidak ada benang yang cocok dengan kata pencarian "{searchQuery}"
                </td>
              </tr>
            ) : (
              filtered.map((rec) => (
                <tr 
                  key={rec.id}
                  className="hover:bg-slate-50/75 transition-colors group"
                  id={`row-${rec.id}`}
                >
                  {/* Jenis Benang with action links */}
                  <td className="px-5 py-4">
                    <span className="text-sm font-semibold text-slate-800 block truncate max-w-[170px]" title={rec.jenisBenang}>
                      {rec.jenisBenang}
                    </span>
                    <div className="flex items-center gap-2 mt-1.5 opacity-90 transition-opacity whitespace-nowrap">
                      <button
                        onClick={() => onEdit(rec.id)}
                        className="text-[10px] text-indigo-600 hover:text-indigo-800 font-bold uppercase tracking-tight cursor-pointer"
                        title="Edit via Form Kiri"
                      >
                        Form Kiri
                      </button>
                      <span className="text-slate-300 select-none text-[8px]">•</span>
                      <button
                        onClick={() => onEditSidebar(rec.id)}
                        className="text-[10px] text-amber-600 hover:text-amber-800 font-bold uppercase tracking-tight cursor-pointer"
                        title="Edit via Dialog Samping"
                      >
                        Menu Samping
                      </button>
                      <span className="text-slate-300 select-none text-[8px]">•</span>
                      <button
                        onClick={() => onDuplicate(rec.id)}
                        className="text-[10px] text-sky-600 hover:text-sky-800 font-medium uppercase tracking-tight cursor-pointer"
                        title="Duplikat baris data"
                      >
                        Salin
                      </button>
                      <span className="text-slate-300 select-none text-[8px]">•</span>
                      <button
                        onClick={() => onDelete(rec.id)}
                        className="text-[10px] text-rose-500 hover:text-rose-700 font-medium uppercase tracking-tight cursor-pointer"
                        title="Hapus baris ini"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>

                  {/* Twist S bobbins */}
                  <td className="px-4 py-4 text-right font-mono text-xs font-semibold text-slate-700">
                    {rec.twistS.toLocaleString('id-ID')} bbn
                  </td>

                  {/* Twist Z bobbins */}
                  <td className="px-4 py-4 text-right font-mono text-xs font-semibold text-slate-700">
                    {rec.twistZ.toLocaleString('id-ID')} bbn
                  </td>

                  {/* Outcome multiplied */}
                  <td className="px-5 py-4 text-right bg-indigo-50/15 border-l border-slate-200/40">
                    <div className="flex items-center justify-end gap-3">
                      <div className="text-right">
                        <span className="font-mono text-sm font-black text-indigo-600">
                          {rec.hasilPerkalian.toLocaleString('id-ID')}
                        </span>
                        <span className="text-[9px] text-slate-400 block font-sans lowercase">
                          ({rec.twistS} + {rec.twistZ}) × {rec.multiplier}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => onEditSidebar(rec.id)}
                          className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-white rounded transition-colors border border-transparent hover:border-slate-200/50 cursor-pointer"
                          title="Sesuaikan Pengali Samping"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(rec.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 hover:bg-white rounded transition-colors border border-transparent hover:border-slate-200/50 cursor-pointer"
                          title="Hapus baris data ini"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Aggregate Cumulative Row Summarizer */}
      <div className="bg-slate-900 text-white px-5 py-4.5 grid grid-cols-2 sm:grid-cols-4 items-center gap-5 text-xs font-display uppercase tracking-wider border-t border-slate-800" id="table-row-summarizer">
        <div>
          <div className="text-[9px] text-slate-400 tracking-wider font-bold mb-0.5">Jenis Benang</div>
          <span className="font-mono font-bold text-indigo-300 text-xs">
            {new Set(filtered.map(r => r.jenisBenang.toLowerCase().trim())).size} Jenis
          </span>
          <span className="text-[9px] text-slate-500 block font-sans tracking-normal lowercase italic mt-0.5 font-normal">
            ({filtered.length} Baris data)
          </span>
        </div>

        <div className="text-left sm:text-center shrink-0">
          <div className="text-[9px] text-slate-400 tracking-wider font-bold mb-0.5">Twist S</div>
          <span className="font-mono font-bold text-cyan-400 text-sm">
            {totalS.toLocaleString('id-ID')} <span className="text-[10px] text-slate-500 font-sans tracking-normal font-normal">bbn</span>
          </span>
        </div>

        <div className="text-left sm:text-center shrink-0">
          <div className="text-[9px] text-slate-400 tracking-wider font-bold mb-0.5">Twist Z</div>
          <span className="font-mono font-bold text-amber-500 text-sm">
            {totalZ.toLocaleString('id-ID')} <span className="text-[10px] text-slate-500 font-sans tracking-normal font-normal">bbn</span>
          </span>
        </div>

        <div className="text-right">
          <div className="text-[9px] text-indigo-400 tracking-wider font-bold mb-0.5">Total (KG)</div>
          <span className="font-mono text-base font-black text-indigo-300 block leading-none mt-0.5">
            {totalHasil.toLocaleString('id-ID')} <span className="text-[10px] text-indigo-400 font-sans tracking-normal font-normal">KG</span>
          </span>
        </div>
      </div>

    </div>
  );
}
