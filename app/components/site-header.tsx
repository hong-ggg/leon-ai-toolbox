import Link from "next/link";
import { NavLinks } from "./nav-links";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/70 bg-white/88 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between md:px-10 lg:px-12">
        <div className="flex items-center justify-between gap-4">
          <Link className="flex flex-col" href="/">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
              Leon AI Toolbox
            </span>
            <span className="text-lg font-semibold tracking-tight text-slate-950">
              Leon 的 AI 工具網站
            </span>
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <NavLinks />
          <Link
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            href="/tools/media-converter"
          >
            第一個工具
          </Link>
        </div>
      </div>
    </header>
  );
}
