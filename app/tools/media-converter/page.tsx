import type { Metadata } from "next";
import { LocalMediaConverter } from "./ui/local-media-converter";

export const metadata: Metadata = {
  title: "Media Converter | Leon AI Toolbox",
  description: "把自己的影音檔整理成想要格式的第一個工具頁。",
};

const supportedOutputs = ["MP3", "MP4", "WAV", "M4A"];

export default function MediaConverterPage() {
  return (
    <main className="bg-[linear-gradient(180deg,_#eff6ff_0%,_#f8fafc_30%,_#ffffff_100%)] text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:px-10 lg:px-12">
        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[34px] border border-blue-100 bg-white px-7 py-8 shadow-[0_24px_90px_rgba(15,23,42,0.08)] md:px-10">
            <div className="flex flex-wrap gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-blue-600 md:text-base">
              <span>影音</span>
              <span>轉成</span>
              <span>想要的格式</span>
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
              Media Converter
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              這是網站的第一個工具頁。公開版本先專注在你自己擁有或有權使用的影音檔案，
              讓整體產品體驗可以先安全上線、先被看到。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {supportedOutputs.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <aside className="grid gap-4 rounded-[34px] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_22px_80px_rgba(15,23,42,0.22)]">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">
                目前定位
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                這一版重點是工具頁體驗、表單流程和產品呈現，讓網站先具備「像真的工具網站」的感覺。
              </p>
            </div>
            <div className="rounded-[28px] border border-blue-400/30 bg-blue-500/10 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-200">
                下一步可以做
              </p>
              <p className="mt-3 text-sm leading-7 text-blue-50">
                如果你想要更完整的版本，之後可以另外做只在本機執行的私用工具，把真正的轉檔能力補上。
              </p>
            </div>
          </aside>
        </section>

        <LocalMediaConverter />

        <section className="grid gap-5 rounded-[32px] border border-slate-200 bg-white px-7 py-8 shadow-[0_18px_60px_rgba(15,23,42,0.06)] md:grid-cols-3 md:px-10">
          <article className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              第一步
            </p>
            <h2 className="mt-3 text-xl font-semibold text-slate-950">
              上傳自己的檔案
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              先讓公開站聚焦在安全、可展示、可分享的使用情境。
            </p>
          </article>
          <article className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              第二步
            </p>
            <h2 className="mt-3 text-xl font-semibold text-slate-950">
              選擇輸出格式
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              讓工具介面直覺清楚，之後真的接功能時也不用重做整個頁面。
            </p>
          </article>
          <article className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              第三步
            </p>
            <h2 className="mt-3 text-xl font-semibold text-slate-950">
              之後升級私用版
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              公開網站當門面，私用工具做真功能，兩邊各自扮演不同角色。
            </p>
          </article>
        </section>
      </section>
    </main>
  );
}
