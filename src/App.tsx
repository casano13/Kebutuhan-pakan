/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Layers, HelpCircle, Award, Sparkles, BookOpen, Warehouse, ShieldAlert, Check, Info, Trash2, Activity, Cpu, RotateCcw } from 'lucide-react';
import { StokPakanRecord, calculateHasilPerkalian, KebutuhanPakanMcRecord, calculateKebutuhanMc, SectionalWarperRecord } from './types';
import StockForm from './components/StockForm';
import StockTable from './components/StockTable';
import StockSummary from './components/StockSummary';
import EditSidebar from './components/EditSidebar';
import McKebutuhanForm from './components/McKebutuhanForm';
import McKebutuhanTable from './components/McKebutuhanTable';
import SectionalWarperForm from './components/SectionalWarperForm';
import SectionalWarperTable from './components/SectionalWarperTable';

const DEFAULT_STOK_RECORDS: StokPakanRecord[] = [
  {
    id: "stok-poly-1",
    jenisBenang: "Polyester Filament DTY 150D",
    twistS: 12.5,
    twistZ: 12.5,
    multiplier: 3,
    hasilPerkalian: calculateHasilPerkalian(12.5, 12.5, 3),
    createdAt: Date.now() - 180000
  },
  {
    id: "stok-cotton-2",
    jenisBenang: "Cotton Combed Super-Weft 30s",
    twistS: 14.0,
    twistZ: 14.0,
    multiplier: 3,
    hasilPerkalian: calculateHasilPerkalian(14.0, 14.0, 3),
    createdAt: Date.now() - 120000
  },
  {
    id: "stok-cvc-3",
    jenisBenang: "TC Weaving Premium 45s",
    twistS: 11.5,
    twistZ: 11.5,
    multiplier: 3,
    hasilPerkalian: calculateHasilPerkalian(11.5, 11.5, 3),
    createdAt: Date.now() - 60000
  }
];

const DEFAULT_MC_RECORDS: KebutuhanPakanMcRecord[] = [
  {
    id: "mc-1",
    namaCorak: "Satin Weave 4/1 (Heavy-duty)",
    rpm: 550,
    gearPick: 44,
    konstanta: 0.54,
    efisiensi: 90,
    gramasiPakan: 150,
    total: calculateKebutuhanMc(550, 0.54, 44, 90, 150),
    createdAt: Date.now() - 180000
  },
  {
    id: "mc-2",
    namaCorak: "Twill Weave Denim 2/2",
    rpm: 600,
    gearPick: 48,
    konstanta: 0.65,
    efisiensi: 85,
    gramasiPakan: 180,
    total: calculateKebutuhanMc(600, 0.65, 48, 85, 180),
    createdAt: Date.now() - 120000
  },
  {
    id: "mc-3",
    namaCorak: "Plain Oxford weave premium",
    rpm: 500,
    gearPick: 36,
    konstanta: 0.54,
    efisiensi: 95,
    gramasiPakan: 130,
    total: calculateKebutuhanMc(500, 0.54, 36, 95, 130),
    createdAt: Date.now() - 60000
  }
];

const DEFAULT_WARPER_RECORDS: SectionalWarperRecord[] = [
  {
    id: "warper-1",
    namaCorak: "CVC Oxford premium dye",
    band: "10",
    panjangYard: 1500,
    mesinTfo: "TFO-A1",
    nomorBeam: "BMW-520-X",
    grade: "Grade X",
    createdAt: Date.now() - 150000
  },
  {
    id: "warper-2",
    namaCorak: "Poly-Denim twill raw wash",
    band: "12",
    panjangYard: 2200,
    mesinTfo: "TFO-B4",
    nomorBeam: "BMW-602-Y",
    grade: "Grade A",
    createdAt: Date.now() - 100000
  },
  {
    id: "warper-3",
    namaCorak: "Rayon Plain weave summer",
    band: "8",
    panjangYard: 1200,
    mesinTfo: "TFO-A2",
    nomorBeam: "BMW-315-Z",
    grade: "Grade B",
    createdAt: Date.now() - 50000
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'jumbo-stock' | 'pakan-mc' | 'sectional-warper'>('jumbo-stock');
  const [records, setRecords] = useState<StokPakanRecord[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [sidebarEditRecord, setSidebarEditRecord] = useState<StokPakanRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // States for Perhitungan Kebutuhan Pakan / MC
  const [mcRecords, setMcRecords] = useState<KebutuhanPakanMcRecord[]>([]);
  const [editingMcId, setEditingMcId] = useState<string | null>(null);
  const [searchMcQuery, setSearchMcQuery] = useState('');

  // States for Produksi Sectional Warper
  const [warperRecords, setWarperRecords] = useState<SectionalWarperRecord[]>([]);
  const [editingWarperId, setEditingWarperId] = useState<string | null>(null);
  const [searchWarperQuery, setSearchWarperQuery] = useState('');

  const [notification, setNotification] = useState<{
    message: string;
    description?: string;
    type: 'success' | 'merge' | 'delete' | 'info';
  } | null>(null);

  // Auto Dismiss Toast Notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Hydrate from localStorage with default seeds fallbacks
  useEffect(() => {
    // 1. Hydrate Stok Jumbo Records
    try {
      const saved = localStorage.getItem('weaving_stok_jumbo_records');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRecords(parsed);
        } else {
          setRecords(DEFAULT_STOK_RECORDS);
          localStorage.setItem('weaving_stok_jumbo_records', JSON.stringify(DEFAULT_STOK_RECORDS));
        }
      } else {
        setRecords(DEFAULT_STOK_RECORDS);
        localStorage.setItem('weaving_stok_jumbo_records', JSON.stringify(DEFAULT_STOK_RECORDS));
      }
    } catch (e) {
      console.error('Error parsing local storage records', e);
      setRecords(DEFAULT_STOK_RECORDS);
    }

    // 2. Hydrate MC Kebutuhan Records
    try {
      const savedMc = localStorage.getItem('weaving_mc_records');
      if (savedMc) {
        const parsedMc = JSON.parse(savedMc);
        if (Array.isArray(parsedMc) && parsedMc.length > 0) {
          setMcRecords(parsedMc);
        } else {
          setMcRecords(DEFAULT_MC_RECORDS);
          localStorage.setItem('weaving_mc_records', JSON.stringify(DEFAULT_MC_RECORDS));
        }
      } else {
        setMcRecords(DEFAULT_MC_RECORDS);
        localStorage.setItem('weaving_mc_records', JSON.stringify(DEFAULT_MC_RECORDS));
      }
    } catch (e) {
      console.error('Error parsing local storage MC records', e);
      setMcRecords(DEFAULT_MC_RECORDS);
    }

    // 3. Hydrate Sectional Warper Records
    try {
      const savedWarper = localStorage.getItem('weaving_sectional_warper_records');
      if (savedWarper) {
        const parsedWarper = JSON.parse(savedWarper);
        if (Array.isArray(parsedWarper) && parsedWarper.length > 0) {
          setWarperRecords(parsedWarper);
        } else {
          setWarperRecords(DEFAULT_WARPER_RECORDS);
          localStorage.setItem('weaving_sectional_warper_records', JSON.stringify(DEFAULT_WARPER_RECORDS));
        }
      } else {
        setWarperRecords(DEFAULT_WARPER_RECORDS);
        localStorage.setItem('weaving_sectional_warper_records', JSON.stringify(DEFAULT_WARPER_RECORDS));
      }
    } catch (e) {
      console.error('Error parsing local storage Warper records', e);
      setWarperRecords(DEFAULT_WARPER_RECORDS);
    }
  }, []);

  const saveToStorage = (updatedList: StokPakanRecord[]) => {
    localStorage.setItem('weaving_stok_jumbo_records', JSON.stringify(updatedList));
  };

  const saveMcToStorage = (updatedList: KebutuhanPakanMcRecord[]) => {
    localStorage.setItem('weaving_mc_records', JSON.stringify(updatedList));
  };

  const saveWarperToStorage = (updatedList: SectionalWarperRecord[]) => {
    localStorage.setItem('weaving_sectional_warper_records', JSON.stringify(updatedList));
  };

  const handleSaveRecord = (input: Omit<StokPakanRecord, 'id' | 'createdAt'> & { id?: string }) => {
    const inputNameNormal = input.jenisBenang.trim().toLowerCase();

    if (input.id) {
      // Modify existing
      const duplicateIndex = records.findIndex(
        item => item.id !== input.id && item.jenisBenang.trim().toLowerCase() === inputNameNormal
      );

      if (duplicateIndex !== -1) {
        // Name matches another record: merge them!
        const duplicateItem = records[duplicateIndex];
        const newTwistS = duplicateItem.twistS + input.twistS;
        const newTwistZ = duplicateItem.twistZ + input.twistZ;
        const multiplierToUse = duplicateItem.multiplier;

        const updatedDuplicate: StokPakanRecord = {
          ...duplicateItem,
          twistS: newTwistS,
          twistZ: newTwistZ,
          hasilPerkalian: calculateHasilPerkalian(newTwistS, newTwistZ, multiplierToUse)
        };

        const updated = records
          .filter(item => item.id !== input.id)
          .map(item => item.id === duplicateItem.id ? updatedDuplicate : item);

        setRecords(updated);
        saveToStorage(updated);
        setEditingId(null);
        setNotification({
          message: 'Data Benang Digabungkan!',
          description: `Benang "${input.jenisBenang}" digabungkan ke data yang cocok. Twist S & Twist Z telah dijumlahkan.`,
          type: 'merge'
        });
      } else {
        // Just standard update
        const updated = records.map(item => {
          if (item.id === input.id) {
            return {
              ...item,
              ...input,
              id: item.id,
              createdAt: item.createdAt
            } as StokPakanRecord;
          }
          return item;
        });
        setRecords(updated);
        saveToStorage(updated);
        setEditingId(null);
        setNotification({
          message: 'Data Benang Diperbarui!',
          description: `Perubahan pada benang "${input.jenisBenang}" berhasil disimpan.`,
          type: 'success'
        });
      }
    } else {
      // Create new
      const duplicateIndex = records.findIndex(
        item => item.jenisBenang.trim().toLowerCase() === inputNameNormal
      );

      if (duplicateIndex !== -1) {
        // Name matches an existing record: merge automatically!
        const duplicateItem = records[duplicateIndex];
        const newTwistS = duplicateItem.twistS + input.twistS;
        const newTwistZ = duplicateItem.twistZ + input.twistZ;
        const multiplierToUse = duplicateItem.multiplier;

        const updatedDuplicate: StokPakanRecord = {
          ...duplicateItem,
          twistS: newTwistS,
          twistZ: newTwistZ,
          hasilPerkalian: calculateHasilPerkalian(newTwistS, newTwistZ, multiplierToUse)
        };

        const updated = records.map(item => item.id === duplicateItem.id ? updatedDuplicate : item);
        setRecords(updated);
        saveToStorage(updated);
        setNotification({
          message: 'Berhasil Akumulasi Twist!',
          description: `Jenis benang sama terdeteksi. Twist S (+${input.twistS}) & Twist Z (+${input.twistZ}) ditambahkan ke "${duplicateItem.jenisBenang}".`,
          type: 'merge'
        });
      } else {
        // Normal creation
        const nextRecord: StokPakanRecord = {
          ...input,
          id: `stok_${Date.now()}`,
          createdAt: Date.now()
        };
        const updated = [nextRecord, ...records];
        setRecords(updated);
        saveToStorage(updated);
        setNotification({
          message: 'Entri Baru Ditambahkan!',
          description: `Benang "${input.jenisBenang}" berhasil direkam.`,
          type: 'success'
        });
      }
    }
  };

  const handleTriggerEdit = (id: string) => {
    setEditingId(id);
    const formElement = document.getElementById('stock-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTriggerSidebar = (id: string) => {
    const original = records.find(r => r.id === id);
    if (original) {
      setSidebarEditRecord(original);
    }
  };

  const handleSaveSidebarRecord = (updated: StokPakanRecord) => {
    const inputNameNormal = updated.jenisBenang.trim().toLowerCase();

    // Check if ANOTHER record has the same name
    const duplicateIndex = records.findIndex(
      item => item.id !== updated.id && item.jenisBenang.trim().toLowerCase() === inputNameNormal
    );

    if (duplicateIndex !== -1) {
      // Merge with the duplicate record!
      const duplicateItem = records[duplicateIndex];
      const newTwistS = duplicateItem.twistS + updated.twistS;
      const newTwistZ = duplicateItem.twistZ + updated.twistZ;
      const multiplierToUse = updated.multiplier;

      const updatedDuplicate: StokPakanRecord = {
        ...duplicateItem,
        twistS: newTwistS,
        twistZ: newTwistZ,
        multiplier: multiplierToUse,
        hasilPerkalian: calculateHasilPerkalian(newTwistS, newTwistZ, multiplierToUse)
      };

      const updatedList = records
        .filter(item => item.id !== updated.id)
        .map(item => item.id === duplicateItem.id ? updatedDuplicate : item);

      setRecords(updatedList);
      saveToStorage(updatedList);
      setSidebarEditRecord(null);
      setNotification({
        message: 'Penggabungan Menu Samping!',
        description: `Melakukan merger ke "${duplicateItem.jenisBenang}". Nilai Twist S & Z terjumlah otomatis.`,
        type: 'merge'
      });
    } else {
      const updatedList = records.map(item => (item.id === updated.id ? updated : item));
      setRecords(updatedList);
      saveToStorage(updatedList);
      setSidebarEditRecord(null);
      setNotification({
        message: 'Menu Samping Disimpan!',
        description: `Koreksi data "${updated.jenisBenang}" telah diterapkan.`,
        type: 'success'
      });
    }
  };

  const handleDuplicateRecord = (id: string) => {
    const original = records.find(r => r.id === id);
    if (!original) return;

    const duplicateItem: StokPakanRecord = {
      ...original,
      id: `stok_dup_${Date.now()}`,
      jenisBenang: `${original.jenisBenang} (Copy)`,
      createdAt: Date.now()
    };

    const updatedList = [duplicateItem, ...records];
    setRecords(updatedList);
    saveToStorage(updatedList);
    setNotification({
      message: 'Baris Data Diduplikat!',
      description: `Salinan baru "${duplicateItem.jenisBenang}" ditambahkan.`,
      type: 'info'
    });
  };

  const handleDeleteRecord = (id: string) => {
    const target = records.find(item => item.id === id);
    const updated = records.filter(item => item.id !== id);
    setRecords(updated);
    saveToStorage(updated);

    if (editingId === id) {
      setEditingId(null);
    }
    setNotification({
      message: 'Baris Data Dihapus!',
      description: target ? `Entri "${target.jenisBenang}" berhasil dikeluarkan.` : undefined,
      type: 'delete'
    });
  };

  const handleClearAll = () => {
    if (window.confirm("Apakah Anda yakin ingin mengosongkan seluruh isi data stok pakan jumbo?")) {
      setRecords([]);
      localStorage.setItem('weaving_stok_jumbo_records', JSON.stringify([]));
      setEditingId(null);
      setSidebarEditRecord(null);
      setNotification({
        message: 'Database Dikosongkan!',
        description: 'Seluruh isi data rekapitulasi benang pakan telah berhasil dihapus.',
        type: 'delete'
      });
    }
  };

  const currentEditingRecord = editingId ? records.find(r => r.id === editingId) || null : null;

  // Handlers for MC Kebutuhan Pakan
  const handleSaveMcRecord = (input: Omit<KebutuhanPakanMcRecord, 'id' | 'createdAt'> & { id?: string }) => {
    if (input.id) {
      // Modify existing
      const updated = mcRecords.map(item => {
        if (item.id === input.id) {
          return {
            ...item,
            ...input,
            id: item.id,
            createdAt: item.createdAt
          } as KebutuhanPakanMcRecord;
        }
        return item;
      });
      setMcRecords(updated);
      saveMcToStorage(updated);
      setEditingMcId(null);
      setNotification({
        message: 'Kalkulasi MC Diperbarui!',
        description: `Perubahan pada corak "${input.namaCorak}" berhasil disimpan.`,
        type: 'success'
      });
    } else {
      // Create new
      const nextRecord: KebutuhanPakanMcRecord = {
        ...input,
        id: `mc_${Date.now()}`,
        createdAt: Date.now()
      };
      const updated = [nextRecord, ...mcRecords];
      setMcRecords(updated);
      saveMcToStorage(updated);
      setNotification({
        message: 'Kalkulasi MC Ditambahkan!',
        description: `Kebutuhan pakan untuk corak "${input.namaCorak}" berhasil direkam.`,
        type: 'success'
      });
    }
  };

  const handleTriggerMcEdit = (id: string) => {
    setEditingMcId(id);
    const formElement = document.getElementById('mc-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDeleteMcRecord = (id: string) => {
    const target = mcRecords.find(item => item.id === id);
    const updated = mcRecords.filter(item => item.id !== id);
    setMcRecords(updated);
    saveMcToStorage(updated);
    if (editingMcId === id) {
      setEditingMcId(null);
    }
    setNotification({
      message: 'Kalkulasi MC Dihapus!',
      description: target ? `Entri corak "${target.namaCorak}" berhasil dihapus dari sistem.` : undefined,
      type: 'delete'
    });
  };

  const handleDuplicateMcRecord = (id: string) => {
    const original = mcRecords.find(r => r.id === id);
    if (!original) return;

    const duplicateItem: KebutuhanPakanMcRecord = {
      ...original,
      id: `mc_dup_${Date.now()}`,
      namaCorak: `${original.namaCorak} (Copy)`,
      createdAt: Date.now()
    };

    const updatedList = [duplicateItem, ...mcRecords];
    setMcRecords(updatedList);
    saveMcToStorage(updatedList);
    setNotification({
      message: 'Kalkulasi MC Diduplikat!',
      description: `Salinan baru corak "${duplicateItem.namaCorak}" berhasil dibuat.`,
      type: 'info'
    });
  };

  const handleClearAllMc = () => {
    if (window.confirm("Apakah Anda yakin ingin mengosongkan seluruh kalkulasi kebutuhan pakan/mc?")) {
      setMcRecords([]);
      localStorage.setItem('weaving_mc_records', JSON.stringify([]));
      setEditingMcId(null);
      setNotification({
        message: 'Kalkulasi MC Dikosongkan!',
        description: 'Seluruh isi data kebutuhan pakan per mesin telah berhasil dihapus.',
        type: 'delete'
      });
    }
  };

  const handleExportMcCSV = () => {
    if (mcRecords.length === 0) return;

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Nama Corak,RPM,Gear Pick,Konstanta,Efisiensi (%),Gramasi Pakan (g),Total Kebutuhan (KG)\n";

    mcRecords.forEach(r => {
      csvContent += `"${r.namaCorak}",${r.rpm},${r.gearPick},${r.konstanta},${r.efisiensi},${r.gramasiPakan || 1000},${r.total}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `rekap_kebutuhan_pakan_mc_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJumboCSV = () => {
    if (records.length === 0) return;

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Jenis Benang,Twist S (Bbn),Twist Z (Bbn),Multiplier,Total (KG)\n";

    records.forEach(r => {
      csvContent += `"${r.jenisBenang}",${r.twistS},${r.twistZ},${r.multiplier},${r.hasilPerkalian}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `rekap_stok_pakan_jumbo_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handlers for Sectional Warper
  const handleSaveWarperRecord = (input: Omit<SectionalWarperRecord, 'id' | 'createdAt'> & { id?: string }) => {
    if (input.id) {
      // Edit existing
      const updated = warperRecords.map(item => {
        if (item.id === input.id) {
          return {
            ...item,
            ...input,
            id: item.id,
            createdAt: item.createdAt
          } as SectionalWarperRecord;
        }
        return item;
      });
      setWarperRecords(updated);
      saveWarperToStorage(updated);
      setEditingWarperId(null);
      setNotification({
        message: 'Produksi Warper Diperbarui!',
        description: `Entri beam "${input.nomorBeam}" (Corak: ${input.namaCorak}) berhasil diperbarui.`,
        type: 'success'
      });
    } else {
      // Create new
      const nextRecord: SectionalWarperRecord = {
        ...input,
        id: `warper_${Date.now()}`,
        createdAt: Date.now()
      };
      const updated = [nextRecord, ...warperRecords];
      setWarperRecords(updated);
      saveWarperToStorage(updated);
      setNotification({
        message: 'Produksi Warper Ditambahkan!',
        description: `Data beam "${input.nomorBeam}" berhasil direkam.`,
        type: 'success'
      });
    }
  };

  const handleTriggerWarperEdit = (id: string) => {
    setEditingWarperId(id);
    const formElement = document.getElementById('warper-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDeleteWarperRecord = (id: string) => {
    const target = warperRecords.find(item => item.id === id);
    const updated = warperRecords.filter(item => item.id !== id);
    setWarperRecords(updated);
    saveWarperToStorage(updated);
    if (editingWarperId === id) {
      setEditingWarperId(null);
    }
    setNotification({
      message: 'Produksi Warper Dihapus!',
      description: target ? `Entri beam "${target.nomorBeam}" berhasil dihapus.` : undefined,
      type: 'delete'
    });
  };

  const handleDuplicateWarperRecord = (id: string) => {
    const original = warperRecords.find(r => r.id === id);
    if (!original) return;

    const duplicateItem: SectionalWarperRecord = {
      ...original,
      id: `warper_dup_${Date.now()}`,
      nomorBeam: `${original.nomorBeam}-DUP`,
      createdAt: Date.now()
    };

    const updatedList = [duplicateItem, ...warperRecords];
    setWarperRecords(updatedList);
    saveWarperToStorage(updatedList);
    setNotification({
      message: 'Produksi Warper Diduplikat!',
      description: `Salinan baru dengan nomor beam "${duplicateItem.nomorBeam}" berhasil dibuat.`,
      type: 'info'
    });
  };

  const handleClearAllWarper = () => {
    if (window.confirm("Apakah Anda yakin ingin mengosongkan seluruh log produksi Sectional Warper?")) {
      setWarperRecords([]);
      localStorage.setItem('weaving_sectional_warper_records', JSON.stringify([]));
      setEditingWarperId(null);
      setNotification({
        message: 'Log Warper Dikosongkan!',
        description: 'Seluruh isi data produksi warping seksi telah berhasil dihapus.',
        type: 'delete'
      });
    }
  };

  const handleExportWarperCSV = () => {
    if (warperRecords.length === 0) return;

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Tanggal Produksi,Nama Corak,Nomor Beam,Band,Panjang (Yard),Panjang (Meter),Mesin TFO,Grade\n";

    warperRecords.forEach(r => {
      const dateStr = new Date(r.createdAt).toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).replace(/\./g, ':');
      csvContent += `"${dateStr}","${r.namaCorak}","${r.nomorBeam}","${r.band}",${r.panjangYard},${r.panjangYard * 0.9144},"${r.mesinTfo || '-'}","${r.grade}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `rekap_produksi_sectional_warper_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const currentEditingMcRecord = editingMcId ? mcRecords.find(r => r.id === editingMcId) || null : null;
  const currentEditingWarperRecord = editingWarperId ? warperRecords.find(r => r.id === editingWarperId) || null : null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between" id="applet-viewport">
      
      {/* Top Header Navigation */}
      <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-xs" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-650 rounded-xl flex items-center justify-center font-display font-bold text-white shadow-sm border border-indigo-500/20">
              <Warehouse className="w-5 h-5 text-indigo-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-black text-white text-[15px] tracking-tight leading-none">Stok Pakan Jumbo</h1>
                <span className="text-[8px] bg-emerald-500/20 text-emerald-400 font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">v3.1</span>
              </div>
              <p className="text-[10px] text-slate-400 font-sans mt-0.5 leading-none">Aplikasi Analisis Kebutuhan Pakan Tenun</p>
            </div>
          </div>

          {/* Operational system status info */}
          <div className="flex items-center space-x-3 text-xs">
            <div className="hidden md:flex items-center gap-2 bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-750 font-medium">
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
              <span>Pakan Jumbo (S+Z) × 3</span>
            </div>
            <div className="h-6 w-px bg-slate-800 hidden sm:block" />
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-slate-850 border border-slate-700 flex items-center justify-center font-black text-indigo-400 text-xs">SP</div>
              <span className="text-slate-200 text-xs font-semibold hidden sm:inline">Stok Operator</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Panel Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full space-y-6">
        
        {/* Dynamic Segmented Tabs System */}
        <div className="flex bg-slate-200/60 p-1 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-indigo-100 max-w-lg shadow-xs" id="applet-tabs-chooser">
          <button
            onClick={() => setActiveTab('jumbo-stock')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer ${
              activeTab === 'jumbo-stock'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
            }`}
          >
            <Warehouse className="w-4 h-4 text-indigo-400" />
            <span className="hidden sm:inline">Rekap Stok Jumbo</span>
            <span className="inline sm:hidden">Stok</span>
          </button>
          
          <button
            onClick={() => setActiveTab('pakan-mc')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer ${
              activeTab === 'pakan-mc'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
            }`}
          >
            <Activity className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span className="hidden sm:inline">Kebutuhan Pakan / MC</span>
            <span className="inline sm:hidden">Pakan</span>
          </button>

          <button
            onClick={() => setActiveTab('sectional-warper')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer ${
              activeTab === 'sectional-warper'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
            }`}
          >
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Produksi Sec. Warper</span>
            <span className="inline sm:hidden">Warper</span>
          </button>
        </div>

        {/* Dynamic Context description block */}
        <section className="bg-slate-950 text-white p-5 rounded-2xl border border-slate-850/70 relative overflow-hidden shadow-sm animate-fade-in" id="jumbo-context-box">
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-5 pointer-events-none">
            {activeTab === 'jumbo-stock' ? (
              <Warehouse className="w-36 h-36 text-indigo-500" />
            ) : activeTab === 'pakan-mc' ? (
              <Cpu className="w-36 h-36 text-indigo-500" />
            ) : (
              <Award className="w-36 h-36 text-emerald-505" />
            )}
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 z-10 relative">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-indigo-50/10 text-indigo-300 rounded-xl mt-0.5 shrink-0">
                {activeTab === 'jumbo-stock' ? (
                  <Award className="w-5 h-5 text-indigo-400" />
                ) : activeTab === 'pakan-mc' ? (
                  <Activity className="w-5 h-5 text-indigo-400" />
                ) : (
                  <Cpu className="w-5 h-5 text-emerald-400" />
                )}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-100 tracking-tight">
                  {activeTab === 'jumbo-stock' ? 'Kalkulator Akurasi Stok Pakan Jumbo' : 
                   activeTab === 'pakan-mc' ? 'Kalkulator Kebutuhan Pakan per Mesin (MC)' : 
                   'Manajemen Produksi Sectional Warper'}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed max-w-2xl">
                  {activeTab === 'jumbo-stock' ? (
                    'Sistem inventori ini menghitung kebutuhan pakan dengan standar pengali (×3) atas total kuantitas bobbin Twist S dan Twist Z. Kelola data secara fleksibel menggunakan formulir utama atau panel penyesuaian samping.'
                  ) : activeTab === 'pakan-mc' ? (
                    'Hitung pemakaian pakan per unit mesin tenun berdasarkan parameter Corak, Loom RPM, Gear Pick, Konstanta, dan Efisiensi (%) operasional secara presisi dengan formula matematika terstandarisasi.'
                  ) : (
                    'Pantau hasil warping kain tenun per corak motif, band warping, panjang beam (Yard/Meter), kode nomor beam, dan klasifikasi standar kontrol grade kualitas (X, A, B, C) secara dinamis.'
                  )}
                </p>
              </div>
            </div>
            
            <div className={`shrink-0 flex items-center gap-2 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-xl font-mono text-[10px] font-bold tracking-wider ${activeTab === 'sectional-warper' ? 'text-emerald-450' : 'text-indigo-350'}`}>
              {activeTab === 'jumbo-stock' ? '● MULTIPLIER STANDARD' : 
               activeTab === 'pakan-mc' ? '● FORMULA PRODUKSI' : 
               '● SECTIONAL WARPING LOG'}
            </div>
          </div>
        </section>

        {/* Aggregate KPI counts list widget card */}
        <section id="statistic-cards">
          {activeTab === 'jumbo-stock' ? (
            <StockSummary 
              hasRecords={records.length > 0}
              onClearAll={handleClearAll}
              onExportCSV={handleExportJumboCSV}
              activeTabLabel="Stok Jumbo"
            />
          ) : activeTab === 'pakan-mc' ? (
            <StockSummary 
              hasRecords={mcRecords.length > 0}
              onClearAll={handleClearAllMc}
              onExportCSV={handleExportMcCSV}
              activeTabLabel="Kebutuhan MC"
            />
          ) : (
            <StockSummary 
              hasRecords={warperRecords.length > 0}
              onClearAll={handleClearAllWarper}
              onExportCSV={handleExportWarperCSV}
              activeTabLabel="Log Warper"
            />
          )}
        </section>

        {/* Weaving stock controller split bento screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="applet-interface-grid">
          
          {activeTab === 'jumbo-stock' ? (
            <>
              {/* Input side Form column */}
              <div className="lg:col-span-5 h-fit shrink-0">
                <StockForm 
                  onSave={handleSaveRecord}
                  editingRecord={currentEditingRecord}
                  onCancelEdit={() => setEditingId(null)}
                />
              </div>

              {/* Database Output listing Table column */}
              <div className="lg:col-span-7 flex flex-col justify-start">
                <StockTable
                  records={records}
                  onEdit={handleTriggerEdit}
                  onEditSidebar={handleTriggerSidebar}
                  onDelete={handleDeleteRecord}
                  onDuplicate={handleDuplicateRecord}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />
              </div>
            </>
          ) : activeTab === 'pakan-mc' ? (
            <>
              {/* Input side MC Form column */}
              <div className="lg:col-span-12 xl:col-span-5 h-fit shrink-0">
                <McKebutuhanForm 
                  onSave={handleSaveMcRecord}
                  editingRecord={currentEditingMcRecord}
                  onCancelEdit={() => setEditingMcId(null)}
                />
              </div>

              {/* Database Output listing MC Table column */}
              <div className="lg:col-span-12 xl:col-span-7 flex flex-col justify-start">
                <McKebutuhanTable
                  records={mcRecords}
                  onEdit={handleTriggerMcEdit}
                  onDelete={handleDeleteMcRecord}
                  onDuplicate={handleDuplicateMcRecord}
                  searchQuery={searchMcQuery}
                  setSearchQuery={setSearchMcQuery}
                />
              </div>
            </>
          ) : (
            <>
              {/* Input side Sectional Warper Form column */}
              <div className="lg:col-span-12 xl:col-span-5 h-fit shrink-0">
                <SectionalWarperForm
                  onSave={handleSaveWarperRecord}
                  editingRecord={currentEditingWarperRecord}
                  onCancelEdit={() => setEditingWarperId(null)}
                />
              </div>

              {/* Database Output listing Sectional Warper Table column */}
              <div className="lg:col-span-12 xl:col-span-7 flex flex-col justify-start">
                <SectionalWarperTable
                  records={warperRecords}
                  onEdit={handleTriggerWarperEdit}
                  onDelete={handleDeleteWarperRecord}
                  onDuplicate={handleDuplicateWarperRecord}
                  searchQuery={searchWarperQuery}
                  setSearchQuery={setSearchWarperQuery}
                />
              </div>
            </>
          )}

        </div>

      </main>

      {/* Side Slide-Over Edit Sheet Drawer */}
      <EditSidebar
        isOpen={!!sidebarEditRecord}
        onClose={() => setSidebarEditRecord(null)}
        record={sidebarEditRecord}
        onSave={handleSaveSidebarRecord}
      />

      {/* Persistent Information footer */}
      <footer className="py-3 bg-slate-100 border-t border-slate-200 px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 uppercase tracking-tight gap-2" id="app-footer">
        <div className="flex space-x-4 font-semibold">
          <span>Stok Pakan: Sinkron</span>
          <span>•</span>
          <span>Saringan Pencarian: Aktif</span>
          {activeTab === 'jumbo-stock' && <span className="hidden md:inline">• Standar Pengali: ×3</span>}
        </div>
        <div className="font-medium">
          &copy; {new Date().getFullYear()} WeaveStock Inc. All Rights Reserved.
        </div>
      </footer>

      {/* Floating HUD Alert Toast Notifications */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-2xl p-4.5 flex gap-3.5 items-start animate-fade-in" id="applet-toast">
          <div className={`p-2 rounded-xl shrink-0 ${
            notification.type === 'merge' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
            notification.type === 'success' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
            notification.type === 'delete' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
            'bg-sky-500/10 text-sky-400 border border-sky-500/20'
          }`}>
            {notification.type === 'merge' && <Layers className="w-5 h-5 animate-pulse" />}
            {notification.type === 'success' && <Check className="w-5 h-5" />}
            {notification.type === 'delete' && <Trash2 className="w-5 h-5" />}
            {notification.type === 'info' && <Info className="w-5 h-5" />}
          </div>
          <div className="flex-1 min-w-0">
            <h5 className="text-xs font-bold text-slate-100 leading-tight">
              {notification.message}
            </h5>
            {notification.description && (
              <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                {notification.description}
              </p>
            )}
          </div>
          <button 
            onClick={() => setNotification(null)}
            className="text-slate-500 hover:text-slate-350 transition-colors p-0.5 cursor-pointer text-xs"
            title="Sembunyikan"
          >
            ✕
          </button>
        </div>
      )}

    </div>
  );
}
