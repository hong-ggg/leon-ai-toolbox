"use client";

import { ChangeEvent, useMemo, useState } from "react";

const formatOptions = [
  {
    value: "mp3",
    label: "MP3",
    detail: "Portable listening and quick reference audio",
  },
  {
    value: "mp4",
    label: "MP4",
    detail: "General video playback and archiving",
  },
  {
    value: "wav",
    label: "WAV",
    detail: "Editing workflows and uncompressed audio",
  },
  {
    value: "m4a",
    label: "M4A",
    detail: "Compact audio with a modern container",
  },
];

const qualityOptions = [
  { value: "standard", label: "Standard", detail: "Balanced for everyday use" },
  { value: "high", label: "High", detail: "Better for listening and review" },
  { value: "max", label: "Maximum", detail: "Prefer quality over file size" },
];

function formatBytes(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "Unknown size";
  }

  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toFixed(value >= 10 || unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

export function LocalMediaConverter() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [format, setFormat] = useState("mp3");
  const [quality, setQuality] = useState("high");

  const outputLabel = useMemo(() => {
    const formatItem = formatOptions.find((item) => item.value === format);
    const qualityItem = qualityOptions.find((item) => item.value === quality);

    if (!formatItem || !qualityItem) {
      return "Ready to configure";
    }

    return `${formatItem.label} · ${qualityItem.label}`;
  }, [format, quality]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const nextFile = event.target.files?.[0] ?? null;
    setSelectedFile(nextFile);
  }

  return (
    <section
      id="converter"
      className="grid gap-6 rounded-[36px] border border-slate-200 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] lg:grid-cols-[1.15fr_0.85fr] lg:p-8"
    >
      <div className="grid gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
            Interactive Demo
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Package a conversion request in one clean screen.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
            This public page demonstrates the product UX. It captures a file,
            target format, and quality preference so you can present the tool on
            your site today and decide later whether to keep conversion in the
            browser or move it into a private local workflow.
          </p>
        </div>

        <label className="grid gap-3 rounded-[28px] border border-dashed border-blue-200 bg-blue-50/50 p-6">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
            Source File
          </span>
          <span className="text-lg font-semibold text-slate-950">
            {selectedFile ? selectedFile.name : "Choose an audio or video file"}
          </span>
          <span className="text-sm leading-7 text-slate-600">
            Drag-and-drop can come later. For now, the simplest reliable upload
            control is enough to ship the first version.
          </span>
          <input
            className="block rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 file:mr-4 file:rounded-full file:border-0 file:bg-slate-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
            type="file"
            accept="audio/*,video/*"
            onChange={handleFileChange}
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-3 rounded-[28px] border border-slate-200 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Output Format
            </p>
            <div className="grid gap-3">
              {formatOptions.map((item) => (
                <label
                  key={item.value}
                  className={`rounded-3xl border px-4 py-4 transition ${
                    format === item.value
                      ? "border-blue-200 bg-blue-50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950">{item.label}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                    <input
                      checked={format === item.value}
                      name="format"
                      type="radio"
                      value={item.value}
                      onChange={() => setFormat(item.value)}
                    />
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-3 rounded-[28px] border border-slate-200 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Quality
            </p>
            <div className="grid gap-3">
              {qualityOptions.map((item) => (
                <label
                  key={item.value}
                  className={`rounded-3xl border px-4 py-4 transition ${
                    quality === item.value
                      ? "border-blue-200 bg-blue-50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950">{item.label}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                    <input
                      checked={quality === item.value}
                      name="quality"
                      type="radio"
                      value={item.value}
                      onChange={() => setQuality(item.value)}
                    />
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <aside className="grid gap-5 rounded-[30px] bg-slate-950 p-6 text-white">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">
            Request Summary
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">
            {outputLabel}
          </h3>
        </div>

        <div className="grid gap-3 rounded-[24px] border border-white/10 bg-white/5 p-5 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">File</span>
            <span className="text-right font-medium text-white">
              {selectedFile?.name ?? "No file selected"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">Size</span>
            <span className="font-medium text-white">
              {selectedFile ? formatBytes(selectedFile.size) : "Waiting"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">Target</span>
            <span className="font-medium text-white">
              {format.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">Quality</span>
            <span className="font-medium text-white">
              {qualityOptions.find((item) => item.value === quality)?.label}
            </span>
          </div>
        </div>

        <div className="rounded-[24px] border border-blue-400/30 bg-blue-500/10 p-5 text-sm leading-7 text-blue-50">
          Public deployment note: this page is safe to host because it focuses on
          owned media uploads and product UX. If you want real conversion logic
          next, we can add browser-side processing or a private local backend in
          the next step.
        </div>

        <button
          className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
          type="button"
        >
          Prepare Private Workflow Next
        </button>
      </aside>
    </section>
  );
}
