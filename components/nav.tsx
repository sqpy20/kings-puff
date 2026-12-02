import Link from "next/link";
import { Suspense } from "react";
import {
  SITE_INSTAGRAM_HANDLE,
  SITE_INSTAGRAM_URL,
  SITE_WHATSAPP_DISPLAY,
  SITE_WHATSAPP_URL,
} from "@/lib/seo";
import CartLink from "./cart-link";
import { InstagramIcon, WhatsAppIcon } from "./illustrations";
import MobileNav from "./mobile-nav";
import NavLinks, { NavLinkList } from "./nav-links";

export default function Nav() {
  return (
    <>
      <div className="bg-ink text-xs text-white sm:text-sm">
        <div className="shell flex min-h-10 flex-col items-center justify-between gap-1.5 py-2 md:min-h-11 md:flex-row md:gap-4">
          <p className="text-center font-semibold text-lime md:text-left">
            Order before 2PM for same-day dispatch!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:gap-x-4 md:flex-nowrap md:justify-end">
            <a
              href={SITE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 font-bold whitespace-nowrap text-white transition hover:text-lime"
            >
              <WhatsAppIcon className="size-3.5 shrink-0 text-lime" />
              <span>WhatsApp: {SITE_WHATSAPP_DISPLAY}</span>
            </a>
            <span aria-hidden="true" className="hidden text-white/30 sm:inline">
              |
            </span>
            <a
              href={SITE_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 font-bold whitespace-nowrap text-white transition hover:text-lime"
            >
              <InstagramIcon className="size-3.5 shrink-0 text-pink" />
              <span>{SITE_INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream">
        <div className="shell flex h-17 items-center justify-between md:grid md:h-21.75 md:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            className="inline-flex shrink-0 items-baseline text-[26px] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap md:justify-self-start md:text-[32px]"
          >
            Momo Eliquid
            <sup className="relative top-[-1.1em] ml-px text-[8px] tracking-normal">
              ®
            </sup>
          </Link>
          {/* usePathname can suspend on unknown dynamic routes; fall back to no highlight. */}
          <Suspense fallback={<NavLinkList />}>
            <NavLinks />
          </Suspense>
          <div className="flex shrink-0 items-center gap-5 md:justify-self-end md:gap-7.5">
            <Link href="/shop#search" aria-label="Search products">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.6-3.6" />
              </svg>
            </Link>
            <CartLink />
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}
