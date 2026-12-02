"use client";

import { usePathname } from "next/navigation";
import {
  SITE_INSTAGRAM_HANDLE,
  SITE_INSTAGRAM_URL,
  SITE_WHATSAPP_DISPLAY,
  SITE_WHATSAPP_URL,
} from "@/lib/seo";
import { InstagramIcon, WhatsAppIcon } from "./illustrations";

/** Persistent bottom-right storefront dock for one-tap WhatsApp and Instagram contact. */
export default function FloatingContact() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname === "/age-gate") {
    return null;
  }

  return (
    <div
      aria-label="Direct contact links"
      className="fixed right-3 bottom-3 z-30 flex items-center gap-2 sm:right-5 sm:bottom-5"
    >
      <a
        href={SITE_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Momo Eliquid on WhatsApp (${SITE_WHATSAPP_DISPLAY})`}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-ink bg-lime px-3.5 text-xs font-extrabold text-ink shadow-[4px_4px_0_var(--color-ink)] transition-transform hover:-translate-y-0.5 sm:h-11 sm:px-4 sm:text-sm"
      >
        <WhatsAppIcon className="size-4" />
        <span className="sm:hidden">WhatsApp</span>
        <span className="hidden sm:inline">
          WhatsApp · {SITE_WHATSAPP_DISPLAY}
        </span>
      </a>
      <a
        href={SITE_INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Follow ${SITE_INSTAGRAM_HANDLE} on Instagram`}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-ink bg-pink px-3.5 text-xs font-extrabold text-ink shadow-[4px_4px_0_var(--color-ink)] transition-transform hover:-translate-y-0.5 sm:h-11 sm:px-4 sm:text-sm"
      >
        <InstagramIcon className="size-4" />
        <span>{SITE_INSTAGRAM_HANDLE}</span>
      </a>
    </div>
  );
}
