import Link from "next/link";

const featuredTools = [
  {
    name: "Media Converter",
    description:
      "Upload a file you own, choose an output goal, and present the workflow in a polished way.",
    href: "/tools/media-converter",
    status: "Featured",
  },
  {
    name: "Macro Analyzer",
    description:
      "A future workspace for FX, rates, and market note generation based on your own templates.",
    href: "#next-up",
    status: "Next",
  },
  {
    name: "Life Ops",
    description:
      "A place for spreadsheet helpers, routines, and small personal automations.",
    href: "#next-up",
    status: "Backlog",
  },
];

const notes = [
  "Build small tools that save time in real life.",
  "Turn research habits into repeatable systems.",
  "Share finished work through calm, useful interfaces.",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(30,144,255,0.18),_transparent_32%),linear-gradient(180deg,_#f8fbff_0%,_#eef4ff_48%,_#ffffff_100%)] text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-8 md:px-10 lg:px-12">
        <header className="flex flex-col gap-6 rounded-[32px] border border-white/70 bg-white/80 px-6 py-5 shadow-[0_18px_80px_rgba(37,99,235,0.08)] backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
              Leon AI Toolbox
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">
              A personal site for useful AI tools, systems, and creative work.
            </h1>
          </div>
          <nav className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700">
            <a className="rounded-full px-4 py-2 transition hover:bg-slate-100" href="#tools">
              Tools
            </a>
            <a className="rounded-full px-4 py-2 transition hover:bg-slate-100" href="#about">
              About
            </a>
            <Link
              className="rounded-full bg-blue-600 px-5 py-2.5 text-white shadow-[0_10px_30px_rgba(37,99,235,0.28)] transition hover:bg-blue-700"
              href="/tools/media-converter"
            >
              Open First Tool
            </Link>
          </nav>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[36px] border border-blue-100 bg-white px-7 py-8 shadow-[0_20px_90px_rgba(15,23,42,0.08)] md:px-10 md:py-10">
            <p className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blue-700">
              Personal Systems, Not Just Code
            </p>
            <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
              Build tools you actually use, then publish them as your body of work.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              This site is the public home for Leon&apos;s AI-assisted workflows:
              practical tools for research, life admin, and creative projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                href="/tools/media-converter"
              >
                Launch Media Converter
              </Link>
              <a
                className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                href="#tools"
              >
                Browse Toolbox
              </a>
            </div>
          </div>

          <aside className="grid gap-4 rounded-[36px] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_22px_80px_rgba(15,23,42,0.22)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Current Direction
            </p>
            <ul className="grid gap-3">
              {notes.map((note) => (
                <li
                  key={note}
                  className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-slate-200"
                >
                  {note}
                </li>
              ))}
            </ul>
            <div className="rounded-3xl border border-blue-400/30 bg-blue-500/10 px-4 py-5">
              <p className="text-sm font-medium leading-7 text-blue-100">
                First release focus: a polished media utility page you can share
                on Vercel, then expand into deeper local tools.
              </p>
            </div>
          </aside>
        </section>

        <section id="tools" className="grid gap-5">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
              Toolbox
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Start with one strong tool, then grow the system.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {featuredTools.map((tool) => (
              <article
                key={tool.name}
                className="group rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(15,23,42,0.1)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
                  {tool.status}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                  {tool.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {tool.description}
                </p>
                <Link
                  className="mt-6 inline-flex rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 transition group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700"
                  href={tool.href}
                >
                  Explore
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section
          id="about"
          className="grid gap-6 rounded-[32px] border border-slate-200 bg-white px-7 py-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] md:grid-cols-[1fr_1.2fr] md:px-10"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
              About This Site
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              A portfolio that works like a real tool shelf.
            </h2>
          </div>
          <div className="grid gap-4 text-sm leading-8 text-slate-600 md:text-base">
            <p>
              The goal is simple: build small interfaces around real-life needs,
              keep them elegant enough to share, and let the site itself become a
              living record of how you think.
            </p>
            <p id="next-up">
              Public deployments should stay on the safe side. For anything that
              touches third-party media platforms, this site can present the UI
              and product thinking, while heavier local-only workflows stay on
              your machine or move to a private backend later.
            </p>
          </div>
        </section>
      </section>
    </main>
  );
}
