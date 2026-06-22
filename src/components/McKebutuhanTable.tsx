/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Edit, Trash2, Copy, FileSpreadsheet, Filter, Sparkles } from 'lucide-react';
import { KebutuhanPakanMcRecord } from '../types';

interface McKebutuhanTableProps {
  records: KebutuhanPakanMcRecord[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function McKebutuhanTable({
  records,
  onEdit,
  onDelete,
  onDuplicate,
  searchQuery,
  setSearchQuery
}: McKebutuhanTableProps) {

  const filtered = records.filter(item => 
    item.namaCorak.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Aggregates for filter set
  const totalKebutuhan = filtered.reduce((acc, r) => acc + r.total, 0);
  const avgRpm = filtered.length > 0 ? filtered.reduce((acc, r) => acc + r.rpm, 0) / filtered.length : 0;
  const avgEfisiensi = filtered.length > 0 ? filtered.reduce((acc, r) => acc + r.efisiensi, 0) / filtered.length : 0;

  if (records.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center shadow-xs" id="empty-mc-state">
        <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
          <FileSpreadsheet className="w-7 h-7 text-indigo-500" />
        </div>
        <h4 className="font-display font-semibold text-slate-700 text-sm mb-1.5 font-bold">Database Pakan/MC Kosong</h4>
        <p className="text-xs text-slate-450 max-w-sm mx-auto leading-relaxed">
          Belum ada rekapan kebutuhan pakan per mesin. Masukkan data corak di formulir kiri untuk memulai kalkulasi.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col h-full animate-fade-in" id="mc-table-card">
      
      {/* Search toolbar row */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-indigo-500" />
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Kalkulasi Kebutuhan Pakan/MC</span>
        </div>
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-4 focus:ring-indigo-100 focus:outline-none focus:border-indigo-500 transition-all font-medium text-slate-700 placeholder:text-slate-400"
            placeholder="Cari nama corak..."
            id="mc-table-search-input"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Grid view overflow container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse" id="mc-results-table">
          <thead>
            <tr className="bg-slate-100/85 border-b border-slate-200 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
              <th className="px-5 py-3.5">Nama Corak</th>
              <th className="px-4 py-3.5 text-right">RPM</th>
              <th className="px-4 py-3.5 text-right">Gear Pick</th>
              <th className="px-4 py-3.5 text-right">Konstanta</th>
              <th className="px-4 py-3.5 text-right">Efisiensi</th>
              <th className="px-4 py-3.5 text-right">Gramasi</th>
              <th className="px-5 py-3.5 text-right bg-indigo-50/15 text-indigo-950 font-black border-l border-slate-200/40">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-150">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-xs text-slate-400">
                  Tidak ada corak yang cocok dengan kata pencarian "{searchQuery}"
                </td>
              </tr>
            ) : (
              filtered.map((rec) => (
                <tr 
                  key={rec.id}
                  className="hover:bg-slate-50/75 transition-colors group"
                  id={`mc-row-${rec.id}`}
                >
                  {/* Nama Corak */}
                  <td className="px-5 py-4">
                    <div className="flex flex-col">
                      <span className="font-sans font-bold text-slate-800 text-xs">
                        {rec.namaCorak}
                      </span>
                      {/* Action trigger links */}
                      <div className="flex items-center gap-3 mt-1.5 opacity-90 transition-opacity">
                        <button
                          onClick={() => onEdit(rec.id)}
                          className="text-[10px] text-indigo-600 hover:text-indigo-800 hover:underline font-bold flex items-center gap-0.5 cursor-pointer"
                          title="Sunting entri ini"
                        >
                          <Edit className="w-2.5 h-2.5" />
                          <span>Edit</span>
                        </button>
                        <span className="text-[9px] text-slate-300">|</span>
                        <button
                          onClick={() => onDuplicate(rec.id)}
                          className="text-[10px] text-teal-600 hover:text-teal-800 hover:underline font-bold flex items-center gap-0.5 cursor-pointer"
                          title="Salin entri ini"
                        >
                          <Copy className="w-2.5 h-2.5" />
                          <span>Duplikat</span>
                        </button>
                        <span className="text-[9px] text-slate-300">|</span>
                        <button
                          onClick={() => onDelete(rec.id)}
                          className="text-[10px] text-rose-600 hover:text-rose-800 hover:underline font-bold flex items-center gap-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-2.5 h-2.5" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  </td>

                  {/* RPM */}
                  <td className="px-4 py-4 text-right font-mono text-xs font-semibold text-slate-600">
                    {rec.rpm.toLocaleString('id-ID')} RPM
                  </td>

                  {/* Gear Pick */}
                  <td className="px-4 py-4 text-right font-mono text-xs font-semibold text-slate-600">
                    {rec.gearPick.toLocaleString('id-ID')}
                  </td>

                  {/* Konstanta */}
                  <td className="px-4 py-4 text-right font-mono text-xs font-semibold text-slate-600">
                    {rec.konstanta.toLocaleString('id-ID')}
                  </td>

                  {/* Efisiensi */}
                  <td className="px-4 py-4 text-right font-mono text-xs font-semibold text-slate-605">
                    <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-black text-[10px] border border-emerald-500/10">
                      {rec.efisiensi}%
                    </span>
                  </td>

                  {/* Gramasi */}
                  <td className="px-4 py-4 text-right font-mono text-xs font-semibold text-slate-600">
                    {(rec.gramasiPakan || 120).toLocaleString('id-ID')} g/m
                  </td>

                  {/* Total */}
                  <td className="px-5 py-4 text-right bg-indigo-50/15 border-l border-slate-200/40">
                    <div className="flex items-center justify-end gap-3">
                      <div className="text-right">
                        <span className="font-mono text-sm font-black text-indigo-600">
                          {rec.total.toLocaleString('id-ID', { maximumFractionDigits: 3 })} KG
                        </span>
                        <span className="text-[8px] text-slate-400 font-sans block leading-none select-none">
                          ({rec.rpm} × {rec.konstanta}) / {rec.gearPick} × {rec.efisiensi}% × {rec.gramasiPakan || 120}g
                        </span>
                      </div>
                      <div className="flex gap-1 opacity-90 transition-opacity">
                        <button
                          onClick={() => onEdit(rec.id)}
                          className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-white rounded transition-colors border border-transparent hover:border-slate-200/50 cursor-pointer"
                          title="Sunting baris ini"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(rec.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 hover:bg-white rounded transition-colors border border-transparent hover:border-slate-200/50 cursor-pointer"
                          title="Hapus baris ini"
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
      <div className="bg-slate-900 text-white px-5 py-4.5 grid grid-cols-2 sm:grid-cols-4 items-center gap-5 text-xs font-display uppercase tracking-wider border-t border-slate-800" id="mc-row-summarizer">
        <div>
          <div className="text-[9px] text-slate-400 tracking-wider font-bold mb-0.5">Ringkasan Corak</div>
          <span className="font-mono font-bold text-indigo-300 text-xs">
            {new Set(filtered.map(r => r.namaCorak.toLowerCase().trim())).size} Jenis
          </span>
          <span className="text-[9px] text-slate-500 block font-sans tracking-normal lowercase italic mt-0.5 font-normal">
            ({filtered.length} Mesin/Corak)
          </span>
        </div>

        <div className="text-left sm:text-center shrink-0">
          <div className="text-[9px] text-slate-400 tracking-wider font-bold mb-0.5">Rata-Rata RPM</div>
          <span className="font-mono font-bold text-cyan-400 text-sm">
            {Math.round(avgRpm).toLocaleString('id-ID')} <span className="text-[10px] text-slate-500 font-sans tracking-normal font-normal">rpm</span>
          </span>
        </div>

        <div className="text-left sm:text-center shrink-0">
          <div className="text-[9px] text-slate-400 tracking-wider font-bold mb-0.5">Rata-Rata Efisiensi</div>
          <span className="font-mono font-bold text-amber-500 text-sm">
            {Math.round(avgEfisiensi)}%
          </span>
        </div>

        <div className="text-right">
          <div className="text-[9px] text-indigo-400 tracking-wider font-bold mb-0.5">Total Kebutuhan Pakan</div>
          <span className="font-mono text-base font-black text-indigo-300 block leading-none mt-0.5">
            {totalKebutuhan.toLocaleString('id-ID', { maximumFractionDigits: 3 })} <span className="text-[10px] text-indigo-400 font-sans tracking-normal font-normal">KG</span>
          </span>
        </div>
      </div>

    </div>
  );
}
