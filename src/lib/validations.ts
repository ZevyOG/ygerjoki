import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Nama lengkap minimal 2 karakter"),
  email: z.string().trim().toLowerCase().email("Format email tidak valid"),
  password: z.string().min(6, "Kata sandi minimal 6 karakter"),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val: string | undefined) => !val || /^[0-9+ -]{8,20}$/.test(val),
      "Format nomor WhatsApp tidak valid"
    ),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Format email tidak valid"),
  password: z.string().min(1, "Kata sandi wajib diisi"),
});

export const createOrderSchema = z
  .object({
    robloxUsername: z
      .string()
      .trim()
      .min(3, "Username Roblox minimal 3 karakter")
      .max(40, "Username Roblox maksimal 40 karakter"),
    serviceType: z.enum(["LEVEL", "PRESTIGE"], {
      message: "Pilih jenis layanan yang valid",
    }),
    note: z.string().trim().max(300, "Catatan maksimal 300 karakter").optional(),
    levels: z
      .number()
      .int("Jumlah level harus bilangan bulat")
      .min(1, "Jumlah level minimal 1")
      .max(300, "Jumlah level maksimal 300 per pesanan")
      .optional(),
    currentPrestige: z.number().int().min(0).max(4).optional(),
    targetPrestige: z.number().int().min(1).max(5).optional(),
  })
  .superRefine((data: any, ctx: any) => {
    if (data.serviceType === "LEVEL") {
      if (!data.levels || data.levels < 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["levels"],
          message: "Jumlah level minimal 1",
        });
      }
    } else if (data.serviceType === "PRESTIGE") {
      if (data.currentPrestige === undefined) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["currentPrestige"],
          message: "Prestige saat ini wajib dipilih",
        });
      }
      if (data.targetPrestige === undefined) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["targetPrestige"],
          message: "Prestige tujuan wajib dipilih",
        });
      }
      if (
        data.currentPrestige !== undefined &&
        data.targetPrestige !== undefined &&
        data.targetPrestige <= data.currentPrestige
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["targetPrestige"],
          message: "Prestige tujuan harus lebih tinggi dari saat ini",
        });
      }
    }
  });

export const updateOrderStatusSchema = z.object({
  status: z.enum(["PENDING", "DIPROSES", "SELESAI", "DIBATALKAN"], {
    message: "Status pesanan tidak valid",
  }),
  adminNote: z.string().trim().max(500, "Catatan admin maksimal 500 karakter").optional(),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter"),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val: string | undefined) => !val || /^[0-9+ -]{8,20}$/.test(val),
      "Format nomor WhatsApp tidak valid"
    ),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Kata sandi saat ini wajib diisi"),
  newPassword: z.string().min(6, "Kata sandi baru minimal 6 karakter"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
