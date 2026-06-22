/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Printer, FileSpreadsheet, RotateCcw } from 'lucide-react';
import { StokPakanRecord } from '../types';

interface StockSummaryProps {
  hasRecords: boolean;
  onClearAll: () => void;
  onExportCSV: () => void;
  activeTabLabel: string;
}

export default function StockSummary({ hasRecords, onClearAll, onExportCSV, activeTabLabel }: StockSummaryProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xs border border-slate-200 p-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="stock-summary-section">
      
      {/* Connection system state or reference info */}
      <div className="flex items-center gap-2 text-xs text-slate-500 font-sans">
        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping shrink-0" />
        <span>Sistem Komputasi {activeTabLabel}: <b className="text-emerald-700 font-bold uppercase tracking-wider">AKTIF</b></span>
        <span className="hidden md:inline text-slate-300">•</span>
        <span className="hidden md:inline hover:text-indigo-650 transition-colors">Hasil kalkulator pakan di-update secara terus-menerus</span>
      </div>

      {/* Operational buttons */}
      <div className="flex items-center gap-2">
        
        <button
          onClick={handlePrint}
          disabled={!hasRecords}
          className="flex-1 sm:flex-none px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          id="print-summary-btn"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Cetak PDF</span>
        </button>

        <button
          onClick={onExportCSV}
          disabled={!hasRecords}
          className="flex-1 sm:flex-none px-4.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm shadow-indigo-100 flex items-center justify-center gap-1.5 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          id="export-csv-btn"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span>Ekspor Excel/CSV</span>
        </button>

        <button
          onClick={onClearAll}
          disabled={!hasRecords}
          className="p-3 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors border border-slate-200 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 cursor-pointer"
          title="Kosongkan Semua Data"
          id="wipe-database-btn"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

      </div>
    </div>
  );
}
