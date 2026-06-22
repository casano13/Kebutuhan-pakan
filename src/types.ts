/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StokPakanRecord {
  id: string;
  jenisBenang: string;      // Jenis / nama benang
  twistS: number;           // Twist S Spec
  twistZ: number;           // Twist Z Spec
  multiplier: number;       // Standard multiplier is 3
  hasilPerkalian: number;   // (twistS + twistZ) * multiplier
  createdAt: number;
}

export function calculateHasilPerkalian(twistS: number, twistZ: number, multiplier: number = 3): number {
  return (twistS + twistZ) * multiplier;
}

export interface KebutuhanPakanMcRecord {
  id: string;
  namaCorak: string;      // Nama corak / motif
  rpm: number;            // RPM mesin (Loom RPM speed)
  gearPick: number;       // Gear pick / ppi setting
  konstanta: number;      // Konstanta pakan
  efisiensi: number;      // Efisiensi dalam % (e.g., 90)
  gramasiPakan: number;   // Gramasi pakan dalam gram (e.g., 120g)
  total: number;          // Hasil: [((rpm * konstanta) / gearPick) * (efisiensi / 105)] * (gramasiPakan / 1000) (dalam KG)
  createdAt: number;
}

export function calculateKebutuhanMc(
  rpm: number,
  konstanta: number,
  gearPick: number,
  efisiensi: number = 100,
  gramasiPakan: number = 1000 // default 1000 so gramasiPakan/1000 = 1 for backwards compatibility if omitted
): number {
  if (gearPick === 0) return 0;
  const base = (rpm * konstanta) / gearPick;
  return base * (efisiensi / 100) * (gramasiPakan / 1000);
}

export interface SectionalWarperRecord {
  id: string;
  namaCorak: string;      // Nama corak / motif kain
  band: string;           // Jumlah band sectional warper (string)
  panjangYard: number;    // Panjang warp dalam satuan Yard
  mesinTfo: string;       // Nama/Nomor mesin TFO
  nomorBeam: string;      // Nomor beam warping
  grade: 'A' | 'B' | 'C' | 'X' | 'Lainnya' | string; // Grade kualitas
  createdAt: number;
}

