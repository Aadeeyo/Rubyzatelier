import Link from "next/link";
import { Logo } from "@/components/logo";
import { InstagramIcon, TikTokIcon } from "@/components/icons";
import {
  BUSINESS_PHONE,
  BUSINESS_PHONE_DISPLAY,
  INSTAGRAM_HANDLE,
  STORE_ADDRESS,
  TIKTOK_HANDLE,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-cocoa/15 bg-cream">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:flex-row sm:justify-between sm:px-8">
        <div className="flex flex-col gap-3">
          <Logo className="items-start" />
          <p className="max-w-xs font-sans text-base text-espresso/60">
            Affordable, elegant fashion for every moment — office, worship,
            dates, and celebration.
          </p>
          <div className="mt-1 flex items-center gap-4">
            {INSTAGRAM_HANDLE && (
              <a
                href={`https://www.instagram.com/${INSTAGRAM_HANDLE}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram @${INSTAGRAM_HANDLE}`}
                className="text-espresso/60 transition-colors hover:text-terracotta"
              >
                <InstagramIcon size={20} />
              </a>
            )}
            <a
              href={`https://www.tiktok.com/@${TIKTOK_HANDLE}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`TikTok @${TIKTOK_HANDLE}`}
              className="text-espresso/60 transition-colors hover:text-terracotta"
            >
              <TikTokIcon size={20} />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-10 sm:gap-16">
          <div className="flex flex-col gap-2">
            <span className="font-sans text-sm uppercase tracking-[0.2em] text-cocoa">
              Shop
            </span>
            <Link href="/shop/office-edit" className="text-espresso/70 hover:text-terracotta">
              Office Edit
            </Link>
            <Link href="/shop/sunday-edit" className="text-espresso/70 hover:text-terracotta">
              Sunday Edit
            </Link>
            <Link href="/shop/date-edit" className="text-espresso/70 hover:text-terracotta">
              Date Edit
            </Link>
            <Link href="/shop/celebration-edit" className="text-espresso/70 hover:text-terracotta">
              Celebration Edit
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-sans text-sm uppercase tracking-[0.2em] text-cocoa">
              Rubyzatelier
            </span>
            <Link href="/our-story" className="text-espresso/70 hover:text-terracotta">
              Our Story
            </Link>
            <Link href="/journal" className="text-espresso/70 hover:text-terracotta">
              Journal
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-sans text-sm uppercase tracking-[0.2em] text-cocoa">
              Support
            </span>
            <Link href="/support" className="text-espresso/70 hover:text-terracotta">
              Support
            </Link>
            <Link href="/contact" className="text-espresso/70 hover:text-terracotta">
              Contact
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-sans text-sm uppercase tracking-[0.2em] text-cocoa">
              Visit
            </span>
            <span className="max-w-52 text-espresso/70">{STORE_ADDRESS}</span>
            <a href={`tel:${BUSINESS_PHONE}`} className="text-espresso/70 hover:text-terracotta">
              {BUSINESS_PHONE_DISPLAY}
            </a>
            <span className="mt-1 text-sm text-espresso/50">
              Pickup available in Oriokuta, Ogijo
            </span>
            <span className="text-sm text-espresso/50">
              Delivering to Ogijo, Itaoluwo, Lukosi &amp; across Nigeria
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-cocoa/10 px-5 py-4 text-center font-sans text-sm text-espresso/50 sm:px-8">
        © {new Date().getFullYear()} Rubyzatelier. All rights reserved.
      </div>
    </footer>
  );
}
