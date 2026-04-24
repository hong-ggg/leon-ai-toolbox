import type { Metadata } from "next";
import Link from "next/link";
import { LocalMediaConverter } from "./ui/local-media-converter";

export const metadata: Metadata = {
  title: "Media Converter | Leon AI Toolbox",
  description:
    "A browser-based media utility page for preparing personal audio and video files you own.",
};

const supportedOutputs = ["MP3", "MP4", "WAV", "M4A"];

export default function MediaConverterPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,_#eff6ff_0%,_#f8fafc_30%,_#ffffff_100%)] text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-8 md:px-10 lg:px-12">
        <header className="flex flex-col gap-5 rounded-[32px] border border-white/70 bg-white/85 px-6 py-5 shadow-[0_18px_80px_rgba(37,99,235,0.08)] backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
              Leon AI Toolbox
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
              Media Converter
            </h1>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-medium">
            <Link
              className="rounded-full border border-slate-200 px-4 py-2 text-slate-700 transition hover:bg-slate-50"
              href="/"
            >
              Back Home
            </Link>
            <a
              className="rounded-full bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
              href="#converter"
            >
              Try Demo
            </a>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[34px] border border-blue-100 bg-white px-7 py-8 shadow-[0_24px_90px_rgba(15,23,42,0.08)] md:px-10">
            <div className="flex flex-wrap gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-blue-600 md:text-base">
              <span>VIDEO</span>
              <span>TO</span>
              <span>AUDIO</span>
            </div>
            <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
              Prepare personal media into the format you need.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              This page is designed for files you own or have permission to use.
              Upload a local file, choose an output target, and package the
              request for your workflow or a local conversion step.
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
                Product Note
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                This public version avoids third-party site downloading. It keeps
                the experience safe to share on GitHub and Vercel while still
                demonstrating your product thinking and workflow design.
              </p>
            </div>
            <div className="rounded-[28px] border border-blue-400/30 bg-blue-500/10 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-200">
                Next Private Upgrade
              </p>
              <p className="mt-3 text-sm leading-7 text-blue-50">
                If you want a true local-only converter later, we can build that
                as a separate private app that runs on your own machine.
              </p>
            </div>
          </aside>
        </section>

        <LocalMediaConverter />

        <section className="grid gap-5 rounded-[32px] border border-slate-200 bg-white px-7 py-8 shadow-[0_18px_60px_rgba(15,23,42,0.06)] md:grid-cols-3 md:px-10">
          <article className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Step 1
            </p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">
              Upload your own file
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Keep the public site focused on media you own or control.
            </p>
          </article>
          <article className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Step 2
            </p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">
              Choose the output goal
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Audio extraction, archiving, editing prep, or transcription-ready
              export.
            </p>
          </article>
          <article className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Step 3
            </p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">
              Expand privately later
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Use this public site as the front door, then add deeper private
              workflows once you are ready.
            </p>
          </article>
        </section>
      </section>
    </main>
  );
}
