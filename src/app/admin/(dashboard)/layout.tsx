import Link from "next/link";
import { redirect } from "next/navigation";
import { Toaster } from "sonner";
import { getAdminSession } from "@/lib/auth";
import { logoutAdmin } from "../login/actions";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/journal", label: "Journal" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/inventory", label: "Inventory" },
  { href: "/admin/procurement", label: "Procurement" },
  { href: "/admin/suppliers", label: "Suppliers" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/account", label: "Password" },
];

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen flex-col bg-ivory md:flex-row">
      <aside className="flex flex-shrink-0 flex-col border-b border-cocoa/15 bg-cream px-5 py-4 md:w-64 md:border-b-0 md:border-r md:py-6">
        <span className="font-script text-terracotta text-3xl">
          Rubyzatelier
        </span>
        <span className="mt-1 font-sans text-xs uppercase tracking-[0.3em] text-cocoa">
          Admin
        </span>

        <nav className="mt-3 flex gap-1 overflow-x-auto md:mt-10 md:flex-col">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 font-sans text-lg text-espresso/70 transition-colors hover:bg-cocoa/10 hover:text-terracotta"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-3 flex items-center justify-between gap-3 border-t border-cocoa/15 pt-3 md:mt-auto md:block md:pt-4">
          <p className="font-sans text-sm text-espresso/50">{session.name}</p>
          <p className="font-sans text-xs uppercase tracking-widest text-cocoa">
            {session.role}
          </p>
          <form action={logoutAdmin}>
            <button className="font-sans text-sm text-espresso/60 md:mt-3 hover:text-terracotta">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main className="min-w-0 flex-1 overflow-y-auto px-5 py-6 md:px-8 md:py-8">{children}</main>
      <Toaster theme="light" richColors position="top-right" />
    </div>
  );
}
