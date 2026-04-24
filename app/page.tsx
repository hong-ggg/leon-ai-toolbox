import Link from "next/link";

const toolCards = [
  {
    name: "Media Converter",
    description: "把你自己的影音檔整理成想要的格式，作為第一個公開展示工具。",
    href: "/tools/media-converter",
    status: "已上線",
  },
  {
    name: "Macro Analyzer",
    description: "未來會放匯率、市場摘要、模板分析等工作型工具。",
    href: "/tools",
    status: "規劃中",
  },
  {
    name: "Life Ops",
    description: "整理 Excel、日常流程、自動化小功能，讓網站更有生活感。",
    href: "/guide",
    status: "待加入",
  },
];

const highlights = [
  "把日常需求做成真的可用的小工具",
  "把工作思考整理成可以重複使用的系統",
  "把作品與工具放在同一個網站，建立個人風格",
];

export default function Home() {
  return (
    <main className="bg-[radial-gradient(circle_at_top_left,_rgba(30,144,255,0.18),_transparent_32%),linear-gradient(180deg,_#f8fbff_0%,_#eef4ff_48%,_#ffffff_100%)] text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-12 md:px-10 lg:px-12">
        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[36px] border border-blue-100 bg-white px-7 py-9 shadow-[0_20px_90px_rgba(15,23,42,0.08)] md:px-10 md:py-10">
            <p className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blue-700">
              個人工具網站
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
              把平常真的會用到的 AI 工具，整理成自己的網站。
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              這裡不是單純放程式碼，而是把研究、生活、創作裡有價值的小工具，
              做成可以自己使用、也可以對外展示的作品集。
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                href="/tools"
              >
                查看工具
              </Link>
              <Link
                className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                href="/works"
              >
                看作品
              </Link>
            </div>
          </div>

          <aside className="grid gap-4 rounded-[36px] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_22px_80px_rgba(15,23,42,0.22)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              這個網站的方向
            </p>
            <ul className="grid gap-3">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-slate-200"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="rounded-3xl border border-blue-400/30 bg-blue-500/10 px-4 py-5">
              <p className="text-sm font-medium leading-7 text-blue-100">
                目前第一版先放網站骨架、中文內容與第一個工具頁，之後再慢慢把真正的功能補進來。
              </p>
            </div>
          </aside>
        </section>

        <section className="grid gap-5">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
              網站分類
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              像一般網站一樣，有清楚的頁面結構。
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <article className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
                主頁
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                網站入口
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                讓第一次進來的人知道你是誰、這個網站在做什麼、有哪些工具與作品。
              </p>
            </article>
            <article className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
                說明
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                使用方式與定位
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                說明網站怎麼用、工具之後會怎麼發展、哪些功能會放公開版、哪些會放私用版。
              </p>
            </article>
            <article className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
                作品
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                工具與創作集合
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                之後可以放音樂、研究筆記、AI 小工具、想法原型，讓這個站更像你自己的系統。
              </p>
            </article>
          </div>
        </section>

        <section className="grid gap-5">
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
                第一批工具
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                先從一個能代表你的工具開始。
              </h2>
            </div>
            <Link className="text-sm font-semibold text-blue-700" href="/tools">
              前往工具頁
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {toolCards.map((tool) => (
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
                  查看內容
                </Link>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
