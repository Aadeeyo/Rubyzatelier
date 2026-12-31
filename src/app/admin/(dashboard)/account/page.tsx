import { requireAdminPage } from "@/lib/auth";
import { ChangePasswordForm } from "@/components/admin/change-password-form";

export default async function AccountPage() {
  const session = await requireAdminPage();

  return (
    <div>
      <h1 className="font-display text-3xl text-espresso">Change password</h1>
      <p className="mt-2 max-w-md font-sans text-lg text-espresso/60">
        Signed in as {session.email}. Changing your password signs out every
        other device.
      </p>
      <ChangePasswordForm email={session.email} />
    </div>
  );
}
