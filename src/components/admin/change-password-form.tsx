"use client";

import { useActionState } from "react";
import { changePassword } from "@/app/admin/(dashboard)/account/actions";

const FIELDS = [
  { name: "currentPassword", label: "Current password", autoComplete: "current-password" },
  { name: "newPassword", label: "New password (12+ characters)", autoComplete: "new-password" },
  { name: "confirmPassword", label: "Repeat new password", autoComplete: "new-password" },
];

export function ChangePasswordForm({ email }: { email: string }) {
  const [state, formAction, pending] = useActionState(changePassword, {
    ok: false,
    error: null,
  });

  return (
    <form action={formAction} className="mt-8 flex max-w-md flex-col gap-4">
      {/* Lets password managers save the new password against the right account. */}
      <input type="text" name="username" autoComplete="username" value={email} readOnly hidden />

      {FIELDS.map((field) => (
        <label key={field.name} className="flex flex-col gap-1 font-sans text-base text-espresso/70">
          {field.label}
          <input
            required
            type="password"
            name={field.name}
            autoComplete={field.autoComplete}
            minLength={field.name === "currentPassword" ? undefined : 12}
            className="rounded-lg border border-cocoa/25 bg-cream px-4 py-3 text-lg text-espresso outline-none focus:border-terracotta"
          />
        </label>
      ))}

      <div aria-live="polite" className="font-sans text-base">
        {state.error && <p className="text-red-700">{state.error}</p>}
        {state.ok && (
          <p className="text-green-800">Password changed. Other devices have been signed out.</p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-terracotta px-8 py-3 font-sans text-lg text-ivory transition-transform hover:scale-[1.02] disabled:opacity-50"
      >
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}
