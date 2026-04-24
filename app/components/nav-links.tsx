"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "主頁" },
  { href: "/guide", label: "說明" },
  { href: "/works", label: "作品" },
  { href: "/tools", label: "工具" },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-700">
      {links.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === "/"
            : pathname === link.href || pathname.startsWith(`${link.href}/`);

        return (
          <Link
            key={link.href}
            className={`rounded-full px-4 py-2 transition ${
              isActive
                ? "bg-blue-600 text-white shadow-[0_10px_30px_rgba(37,99,235,0.22)]"
                : "hover:bg-slate-100"
            }`}
            href={link.href}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
