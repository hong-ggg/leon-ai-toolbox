import Link from "next/link";

const tools = [
  {
    title: "Media Converter",
    description:
      "第一個公開工具頁。先做成安全可展示的版本，之後再決定要不要接本機真功能。",
    href: "/tools/media-converter",
    tag: "已建立",
  },
  {
    title: "Macro Analyzer",
    description:
      "之後可放市場、匯率、決策模板與分析生成器，會很貼近你的工作定位。",
    href: "/guide",
    tag: "規劃中",
  },
  {
    title: "Excel / Life Tools",
    description:
      "未來可加入整理表格、支出管理、例行流程自動化等生活型工具。",
    href: "/guide",
    tag: "待加入",
  },
];

export default function ToolsPage() {
  return (
    <main className="bg-[linear-gradient(180deg,_#f8fbff_0%,_#ffffff_100%)] text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:px-10 lg:px-12">
        <section className="rounded-[34px] border border-blue-100 bg-white px-7 py-9 shadow-[0_20px_70px_rgba(15,23,42,0.06)] md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            工具
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            這裡放你做出來、真的能代表你的工具。
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
            先從一個最實用、最容易展示的工具開始，讓網站快速變成作品集。之後每新增一個工具，
            這裡就會越來越完整。
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {tools.map((tool) => (
            <article
              key={tool.title}
              className="group rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(15,23,42,0.1)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
                {tool.tag}
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                {tool.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {tool.description}
              </p>
              <Link
                className="mt-6 inline-flex rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 transition group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700"
                href={tool.href}
              >
                前往頁面
              </Link>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
