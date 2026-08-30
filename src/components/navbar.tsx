"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { Logo } from "@/components/logo";
import { SearchBar } from "@/components/search-bar";
import { useCartStore, cartCount } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

const EDIT_LINKS = [
  { href: "/shop", label: "All Pieces" },
  { href: "/shop/office-edit", label: "Office Edit" },
  { href: "/shop/sunday-edit", label: "Sunday Edit" },
  { href: "/shop/date-edit", label: "Date Edit" },
  { href: "/shop/celebration-edit", label: "Celebration Edit" },
];

const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "price", label: "Price" },
];

const INFO_LINKS = [
  { href: "/our-story", label: "Our Story" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const pathname = usePathname();
  const lines = useCartStore((s) => s.lines);
  const count = cartCount(lines);

  const isShopActive = pathname.startsWith("/shop");

  return (
    <header className="sticky top-0 z-30 border-b border-cocoa/15 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <button
          className="text-espresso sm:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Logo className="sm:items-start" tagline={false} />

        <nav className="ml-3 hidden items-center gap-6 sm:flex lg:gap-8">
          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <Link
              href="/shop"
              className={cn(
                "flex items-center gap-1 font-sans text-lg tracking-wide transition-colors hover:text-terracotta",
                isShopActive ? "text-terracotta" : "text-espresso/75",
              )}
            >
              Shop
              <ChevronDown size={16} />
            </Link>

            <AnimatePresence>
              {shopOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="absolute left-0 top-full pt-3"
                >
                  <div className="w-64 rounded-xl border border-cocoa/15 bg-ivory p-5 shadow-lg">
                    <div className="flex flex-col gap-1">
                      {EDIT_LINKS.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className={cn(
                            "rounded-lg px-2 py-1.5 font-sans text-base transition-colors hover:bg-cocoa/10 hover:text-terracotta",
                            pathname === link.href ? "text-terracotta" : "text-espresso/80",
                          )}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>

                    <div className="mt-4 border-t border-cocoa/15 pt-4">
                      <p className="font-sans text-xs uppercase tracking-widest text-cocoa">
                        Sort by
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        {SORTS.map((s) => (
                          <Link
                            key={s.value}
                            href={s.value === "newest" ? "/shop" : `/shop?sort=${s.value}`}
                            className="rounded-full border border-cocoa/25 px-4 py-1 font-sans text-sm text-espresso/70 transition-colors hover:border-terracotta hover:text-terracotta"
                          >
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {INFO_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-sans text-lg tracking-wide transition-colors hover:text-terracotta",
                pathname === link.href ? "text-terracotta" : "text-espresso/75",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <SearchBar />
          <Link
            href="/cart"
            className={cn(
              "relative flex items-center transition-colors hover:text-terracotta",
              pathname === "/cart" ? "text-terracotta" : "text-espresso",
            )}
            aria-label="Cart"
          >
            <ShoppingBag size={22} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-[0.65rem] font-semibold text-ivory"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-cocoa/15 sm:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              <Link
                href="/search"
                onClick={() => setOpen(false)}
                className="py-2 font-sans text-lg text-espresso/80 hover:text-terracotta"
              >
                Search
              </Link>

              <p className="mt-2 font-sans text-xs uppercase tracking-widest text-cocoa">Shop</p>
              {EDIT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "py-2 pl-2 font-sans text-lg hover:text-terracotta",
                    pathname === link.href ? "text-terracotta" : "text-espresso/80",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-2 pb-2 pl-2 pt-1">
                {SORTS.map((s) => (
                  <Link
                    key={s.value}
                    href={s.value === "newest" ? "/shop" : `/shop?sort=${s.value}`}
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-cocoa/25 px-4 py-1 font-sans text-sm text-espresso/70 hover:border-terracotta hover:text-terracotta"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>

              <div className="mt-2 border-t border-cocoa/15 pt-2">
                {INFO_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block py-2 font-sans text-lg hover:text-terracotta",
                      pathname === link.href ? "text-terracotta" : "text-espresso/80",
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
