const guideCards = [
  {
    title: "這個網站在做什麼",
    description:
      "把 Leon 平常會用到的工具、流程與創作，整理成一個可以持續擴充的個人網站。",
  },
  {
    title: "公開版先放什麼",
    description:
      "公開站先放安全、可展示、可分享的內容，例如產品頁、互動表單、作品集與工具介紹。",
  },
  {
    title: "私用版再放什麼",
    description:
      "真正需要本機執行、較重的處理流程，之後可以拆成只在你電腦跑的私人工具。",
  },
];

export default function GuidePage() {
  return (
    <main className="bg-[linear-gradient(180deg,_#f8fbff_0%,_#ffffff_100%)] text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:px-10 lg:px-12">
        <section className="rounded-[34px] border border-blue-100 bg-white px-7 py-9 shadow-[0_20px_70px_rgba(15,23,42,0.06)] md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
            說明
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            這個網站怎麼使用，之後會怎麼長大。
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
            第一版先把網站骨架建立好，讓主頁、工具、作品、說明各自有清楚的位置。
            之後每做完一個工具，就能自然地放進這個系統裡。
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {guideCards.map((card) => (
            <article
              key={card.title}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                {card.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {card.description}
              </p>
            </article>
          ))}
        </section>

        <section className="grid gap-5 rounded-[32px] border border-slate-200 bg-slate-950 px-7 py-8 text-white shadow-[0_18px_70px_rgba(15,23,42,0.12)] md:grid-cols-2 md:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">
              現在適合做的事
            </p>
            <ul className="mt-4 grid gap-3 text-sm leading-7 text-slate-200">
              <li>先把頁面內容寫得像你自己，而不是模板站。</li>
              <li>一個工具一個工具補進來，不要一開始就做太大。</li>
              <li>讓網站保持可公開分享，增加作品集價值。</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">
              之後可以加入
            </p>
            <ul className="mt-4 grid gap-3 text-sm leading-7 text-slate-200">
              <li>更多工具頁與真實功能。</li>
              <li>作品詳情頁、音樂或筆記展示。</li>
              <li>私用版 App 或本機流程工具。</li>
            </ul>
          </div>
        </section>
      </section>
    </main>
  );
}
