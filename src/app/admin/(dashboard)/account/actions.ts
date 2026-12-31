"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  createAdminSession,
  hashPassword,
  requireAdminSession,
  verifyPassword,
} from "@/lib/auth";

const schema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
    newPassword: z
      .string()
      .min(12, "Use at least 12 characters.")
      // bcrypt ignores everything after 72 bytes.
      .refine((v) => Buffer.byteLength(v) <= 72, "That password is too long.")
      // Once the seeded default, and still visible in this public repo's history.
      .refine((v) => v !== "ChangeMe123!", "Choose a password that hasn't been used here before."),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, "The new passwords don't match.")
  .refine((d) => d.newPassword !== d.currentPassword, "Choose a different password from your current one.");

export interface ChangePasswordState {
  ok: boolean;
  error: string | null;
}

export async function changePassword(
  _prevState: ChangePasswordState,
  formData: FormData,
): Promise<ChangePasswordState> {
  try {
    const session = await requireAdminSession();
    const parsed = schema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };

    const admin = await prisma.adminUser.findUniqueOrThrow({ where: { id: session.sub } });
    if (!(await verifyPassword(parsed.data.currentPassword, admin.passwordHash))) {
      return { ok: false, error: "Your current password is incorrect." };
    }

    const updated = await prisma.adminUser.update({
      where: { id: admin.id },
      data: { passwordHash: await hashPassword(parsed.data.newPassword) },
    });
    // Keeps this device signed in. Every other session stops working.
    await createAdminSession(updated);
    return { ok: true, error: null };
  } catch (err) {
    console.error("[admin] Password change failed:", err);
    return { ok: false, error: "Could not change your password. Please sign in again and retry." };
  }
}
