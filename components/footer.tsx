import Link from "next/link";
import { getCatalogs } from "@/lib/catalog-data";
import {
  SITE_INSTAGRAM_HANDLE,
  SITE_INSTAGRAM_URL,
  SITE_WHATSAPP_DISPLAY,
  SITE_WHATSAPP_URL,
} from "@/lib/seo";
import { InstagramIcon, WhatsAppIcon } from "./illustrations";

type FooterLink = { label: string; href: string };

const help: FooterLink[] = [
  { label: "FAQ", href: "/faq" },
  { label: "UK Buyer Guides", href: "/guides" },
  { label: "Shipping & availability", href: "/faq" },
  { label: "About & quality", href: "/about" },
  { label: "Press & Partners", href: "/press" },
  { label: "Contact us", href: "/faq#contact" },
];

function Column({ title, items }: { title: string; items: FooterLink[] }) {
  return (
    <div className="pt-0.75">
      <h3 className="text-[11px] leading-4 font-bold tracking-[0.12em] uppercase">
        {title}
      </h3>
      <ul className="mt-1.5">
        {items.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="block py-1 text-[17px] leading-7">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Footer() {
  const categories = await getCatalogs();
  const shop: FooterLink[] = [
    { label: "All products", href: "/shop" },
    ...categories.map((c) => ({
      label: c.label,
      href: `/shop/${c.slug}`,
    })),
  ];

  return (
    <footer className="bg-ink pt-12 pb-10 text-white lg:pt-18.5 lg:pb-11.25">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[2.1fr_1fr_1fr] lg:gap-9">
          <div className="col-span-2 lg:col-span-1">
            <div className="text-[36px] leading-none lg:text-[45px] font-extrabold tracking-[-0.04em]">
              Momo Eliquid
              <sup className="relative top-[-1.6em] ml-px text-[9px] tracking-normal">
                ®
              </sup>
            </div>
            <p className="mt-3 inline-flex h-7 items-center rounded-full border border-white/20 bg-white/10 px-3 text-[11px] font-bold tracking-[0.12em] text-lime uppercase">
              Est. 2016 · Over a decade of UK craft
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={SITE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-lime px-4 text-sm font-extrabold text-ink transition hover:opacity-90"
              >
                <WhatsAppIcon className="size-4" />
                <span>WhatsApp · {SITE_WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href={SITE_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-pink px-4 text-sm font-extrabold text-ink transition hover:opacity-90"
              >
                <InstagramIcon className="size-4" />
                <span>{SITE_INSTAGRAM_HANDLE}</span>
              </a>
            </div>
            <p className="mt-4.5 text-[17px] leading-7">
              Order before 2PM for same-day dispatch!
            </p>
            <form className="mt-4.5 flex flex-col gap-2.25 min-[480px]:flex-row">
              <input
                type="email"
                placeholder="you@email.com"
                aria-label="Email address"
                className="h-13.75 w-full min-[480px]:w-75 rounded-xl border-2 border-white bg-transparent px-4.5 text-lg outline-none placeholder:text-white/75"
              />
              <button
                type="submit"
                className="h-13.75 rounded-full bg-lime px-6.25 text-lg font-bold text-ink"
              >
                Join the court
              </button>
            </form>
          </div>
          <Column title="Shop" items={shop} />
          <Column title="Help" items={help} />
        </div>
        <hr className="mt-11 border-white/20" />
        <p className="mt-3.5 text-sm leading-5.5">
          © 2016–2026 Momo Eliquid. All rights reserved. ·{" "}
          <Link href="#" className="underline underline-offset-2">
            Terms
          </Link>{" "}
          ·{" "}
          <Link href="#" className="underline underline-offset-2">
            Privacy
          </Link>{" "}
          ·{" "}
          <Link href="/faq" className="underline underline-offset-2">
            Shipping policy
          </Link>
        </p>
      </div>
    </footer>
  );
}
