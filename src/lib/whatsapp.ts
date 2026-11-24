/**
 * Generator Pesan dan Tautan WhatsApp Resmi YgerJoki
 */

import { formatNumber } from "./utils";

export interface WhatsAppOrderDetails {
  orderCode: string;
  customerName: string;
  robloxUsername: string;
  serviceType: "LEVEL" | "PRESTIGE";
  detailSummary: string;
  originalPrice: number;
  discount: number;
  totalPrice: number;
  note?: string | null;
}

/**
 * Format pesan order sesuai standar YgerJoki
 */
export function buildWhatsAppMessage(details: WhatsAppOrderDetails): string {
  const serviceLabel =
    details.serviceType === "LEVEL" ? "Joki Level" : "Joki Prestige";

  const lines = [
    "Halo YgerJoki, saya mau order joki AOTR.",
    "",
    `Kode Order: ${details.orderCode}`,
    `Nama: ${details.customerName}`,
    `Username Roblox: ${details.robloxUsername}`,
    `Layanan: ${serviceLabel}`,
    `Detail: ${details.detailSummary}`,
    `Harga: Rp${formatNumber(details.originalPrice)}`,
    `Diskon: Rp${formatNumber(details.discount)}`,
    `Total: Rp${formatNumber(details.totalPrice)}`,
    `Catatan: ${details.note && details.note.trim() ? details.note.trim() : "-"}`,
  ];

  return lines.join("\n");
}

/**
 * Membuat tautan wa.me lengkap dengan nomor internasional dan teks yang sudah di-encode
 */
export function generateWhatsAppLink(details: WhatsAppOrderDetails): string {
  const rawNumber = process.env.NEXT_PUBLIC_WA_NUMBER || "628139170063";
  // Pastikan hanya digit dan berawalan 62
  const cleanNumber = rawNumber.replace(/\D/g, "").replace(/^0/, "62");
  const message = buildWhatsAppMessage(details);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
