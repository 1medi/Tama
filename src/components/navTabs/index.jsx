"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavTabs({ tabs, label }) {
  const path = usePathname();
  return (
    <nav className="tm-tabs" aria-label={label}>
      {tabs.map((t) => (
        <Link key={t.href} href={t.href} aria-current={path === t.href ? "page" : undefined}>
          {t.name}
        </Link>
      ))}
    </nav>
  );
}
