const works = [
  {
    title: "AI 工具原型",
    description: "把工作與生活中的需求拆成可重複使用的小工具，逐步累積自己的工具箱。",
  },
  {
    title: "研究與市場思考",
    description: "未來可以放 6+1 面分析、市場摘要、決策模板等內容，當成你的思考作品集。",
  },
  {
    title: "音樂與個人創作",
    description: "這裡也可以放鼓、音樂、夢境文字、短筆記，讓整個網站更像你本人。",
  },
];

export default function WorksPage() {
  return (
    <main className="bg-[linear-gradient(180deg,_#f5f9ff_0%,_#ffffff_100%)] text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:px-10 lg:px-12">
        <section className="grid gap-6 rounded-[34px] border border-slate-200 bg-white px-7 py-9 shadow-[0_20px_70px_rgba(15,23,42,0.06)] md:grid-cols-[1fr_1.1fr] md:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
              作品
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              不只放工具，也放你的風格與思考。
            </h1>
          </div>
          <p className="text-base leading-8 text-slate-600 md:text-lg">
            一個好的個人網站，不只是功能展示頁。它也應該讓人看見你如何思考、
            你在乎什麼、你把哪些東西做成了真正可分享的作品。
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {works.map((item) => (
            <article
              key={item.title}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </section>

        <section className="rounded-[32px] border border-blue-100 bg-blue-50 px-7 py-8 md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-700">
            下一步建議
          </p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-700">
            之後你可以先補兩到三個真實項目進來，例如一個 AI 工具頁、一個研究模板、
            一個音樂或筆記作品，網站就會很快從骨架變成有內容的作品集。
          </p>
        </section>
      </section>
    </main>
  );
}
