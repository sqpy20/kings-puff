"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/nav";

export function NavLinkList({ pathname }: { pathname?: string }) {
  return (
    <nav className="hidden gap-[35px] md:flex md:justify-self-center">
      {navLinks.map((l) => {
        const active = pathname !== undefined && l.match(pathname);
        return (
          <Link
            key={l.label}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`border-y-2 border-t-transparent py-1 text-lg leading-6 font-semibold whitespace-nowrap ${
              active ? "border-b-ink" : "border-b-transparent"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Desktop nav links with the current page underlined. */
export default function NavLinks() {
  return <NavLinkList pathname={usePathname()} />;
}
