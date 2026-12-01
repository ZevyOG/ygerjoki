/**
 * Konfigurasi Harga dan Logika Kalkulasi Server-Side YgerJoki
 * Semua angka harga dan diskon tersentralisasi di sini.
 */

export const PRICING_CONFIG = {
  LEVEL: {
    PRICE_PER_LEVEL: 2000, // Rp2.000 per level
    DISCOUNT_STEP_LEVELS: 5, // Kelipatan 5 level (kelipatan Rp10.000)
    DISCOUNT_AMOUNT: 2000, // Potongan flat Rp2.000 (HANYA SEKALI per order)
    MIN_LEVELS: 1,
    MAX_LEVELS: 300,
    QUICK_PICKS: [5, 10, 20, 50, 100],
  },
  PRESTIGE: {
    STAGES: [
      { from: 0, to: 1, price: 35000 },
      { from: 1, to: 2, price: 65000 },
      { from: 2, to: 3, price: 75000 },
      { from: 3, to: 4, price: 82000 },
      { from: 4, to: 5, price: 95000 },
    ],
    MIN_PRESTIGE: 0,
    MAX_PRESTIGE: 5,
  },
} as const;

export interface PriceBreakdownItem {
  label: string;
  price: number;
}

export interface PriceCalculationResult {
  serviceType: "LEVEL" | "PRESTIGE";
  originalPrice: number;
  discount: number;
  totalPrice: number;
  detailSummary: string;
  breakdown: PriceBreakdownItem[];
}

/**
 * Kalkulasi harga Joki Level
 * Aturan Diskon:
 * - Jika total harga level kelipatan Rp10.000 (level kelipatan 5), dapat potongan Rp2.000.
 * - Potongan ini hanya berlaku SEKALI per order (bukan per blok Rp10.000).
 */
export function calculateLevelPrice(levels: number): PriceCalculationResult {
  if (!Number.isInteger(levels) || levels < PRICING_CONFIG.LEVEL.MIN_LEVELS) {
    throw new Error(`Jumlah level minimal ${PRICING_CONFIG.LEVEL.MIN_LEVELS} dan harus bilangan bulat.`);
  }
  if (levels > PRICING_CONFIG.LEVEL.MAX_LEVELS) {
    throw new Error(`Jumlah level maksimal ${PRICING_CONFIG.LEVEL.MAX_LEVELS} per pesanan.`);
  }

  const originalPrice = levels * PRICING_CONFIG.LEVEL.PRICE_PER_LEVEL;

  // Cek apakah originalPrice kelipatan Rp10.000 (ekuivalen levels % 5 === 0)
  const isMultipleOf10k = originalPrice % 10000 === 0;
  const discount = isMultipleOf10k ? PRICING_CONFIG.LEVEL.DISCOUNT_AMOUNT : 0;
  const totalPrice = originalPrice - discount;

  const breakdown: PriceBreakdownItem[] = [
    {
      label: `${levels} Level (Rp${PRICING_CONFIG.LEVEL.PRICE_PER_LEVEL.toLocaleString("id-ID")}/level)`,
      price: originalPrice,
    },
  ];

  if (discount > 0) {
    breakdown.push({
      label: `Diskon Kelipatan Rp10.000 (5 level)`,
      price: -discount,
    });
  }

  return {
    serviceType: "LEVEL",
    originalPrice,
    discount,
    totalPrice,
    detailSummary: `${levels} Level`,
    breakdown,
  };
}

/**
 * Kalkulasi harga Joki Prestige (tahap 0 s.d 5)
 * Total adalah akumulasi harga setiap tahap dari currentPrestige ke targetPrestige.
 * Tidak ada diskon.
 */
export function calculatePrestigePrice(
  currentPrestige: number,
  targetPrestige: number
): PriceCalculationResult {
  if (!Number.isInteger(currentPrestige) || !Number.isInteger(targetPrestige)) {
    throw new Error("Nilai prestige harus bilangan bulat.");
  }

  if (
    currentPrestige < PRICING_CONFIG.PRESTIGE.MIN_PRESTIGE ||
    targetPrestige > PRICING_CONFIG.PRESTIGE.MAX_PRESTIGE ||
    targetPrestige <= currentPrestige
  ) {
    throw new Error(
      `Prestige tujuan (${targetPrestige}) harus lebih besar dari prestige saat ini (${currentPrestige}) dan maksimal ${PRICING_CONFIG.PRESTIGE.MAX_PRESTIGE}.`
    );
  }

  const breakdown: PriceBreakdownItem[] = [];
  let originalPrice = 0;

  for (let p = currentPrestige; p < targetPrestige; p++) {
    const stage = PRICING_CONFIG.PRESTIGE.STAGES.find((s) => s.from === p && s.to === p + 1);
    if (!stage) {
      throw new Error(`Tahap Prestige ${p} → ${p + 1} tidak valid.`);
    }
    breakdown.push({
      label: `Prestige ${stage.from} → ${stage.to}`,
      price: stage.price,
    });
    originalPrice += stage.price;
  }

  return {
    serviceType: "PRESTIGE",
    originalPrice,
    discount: 0,
    totalPrice: originalPrice,
    detailSummary: `Prestige ${currentPrestige} → ${targetPrestige}`,
    breakdown,
  };
}

export type OrderPricePayload =
  | { serviceType: "LEVEL"; levels: number }
  | { serviceType: "PRESTIGE"; currentPrestige: number; targetPrestige: number };

/**
 * Dispatcher umum untuk menghitung harga order
 */
export function calculateOrderPrice(payload: OrderPricePayload): PriceCalculationResult {
  if (payload.serviceType === "LEVEL") {
    return calculateLevelPrice(payload.levels);
  }
  if (payload.serviceType === "PRESTIGE") {
    return calculatePrestigePrice(payload.currentPrestige, payload.targetPrestige);
  }
  throw new Error("Jenis layanan tidak valid.");
}
