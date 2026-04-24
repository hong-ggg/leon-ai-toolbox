"use client";

import { ChangeEvent, useMemo, useState } from "react";

const formatOptions = [
  {
    value: "mp3",
    label: "MP3",
    detail: "適合隨身聽、快速收聽與一般整理。",
  },
  {
    value: "mp4",
    label: "MP4",
    detail: "適合一般影片播放與保存。",
  },
  {
    value: "wav",
    label: "WAV",
    detail: "適合剪輯流程與高品質音訊。",
  },
  {
    value: "m4a",
    label: "M4A",
    detail: "音訊體積較小，格式也很常見。",
  },
];

const qualityOptions = [
  { value: "standard", label: "標準", detail: "日常使用的平衡設定" },
  { value: "high", label: "高品質", detail: "更適合收聽與整理" },
  { value: "max", label: "最高品質", detail: "優先保留品質，不先考慮體積" },
];

function formatBytes(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "未知大小";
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
      return "等待設定";
    }

    return `${formatItem.label} ・ ${qualityItem.label}`;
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
            工具互動區
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            先把需求整理清楚，再決定後面怎麼做成真功能。
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
            這一版先把產品流程整理出來：檔案、格式、品質、摘要一目了然。這樣之後無論要做瀏覽器版，
            還是私用本機版，都有一個清楚的 UI 骨架可以延伸。
          </p>
        </div>

        <label className="grid gap-3 rounded-[28px] border border-dashed border-blue-200 bg-blue-50/50 p-6">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
            來源檔案
          </span>
          <span className="text-lg font-semibold text-slate-950">
            {selectedFile ? selectedFile.name : "選擇一個音訊或影片檔案"}
          </span>
          <span className="text-sm leading-7 text-slate-600">
            現在先用最穩定的檔案選擇器。之後如果你想要，再加拖拉上傳、預覽或真正轉檔流程。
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
              輸出格式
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
              品質設定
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
            目前摘要
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">
            {outputLabel}
          </h3>
        </div>

        <div className="grid gap-3 rounded-[24px] border border-white/10 bg-white/5 p-5 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">檔案名稱</span>
            <span className="text-right font-medium text-white">
              {selectedFile?.name ?? "尚未選擇"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">檔案大小</span>
            <span className="font-medium text-white">
              {selectedFile ? formatBytes(selectedFile.size) : "等待中"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">目標格式</span>
            <span className="font-medium text-white">
              {format.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">品質</span>
            <span className="font-medium text-white">
              {qualityOptions.find((item) => item.value === quality)?.label}
            </span>
          </div>
        </div>

        <div className="rounded-[24px] border border-blue-400/30 bg-blue-500/10 p-5 text-sm leading-7 text-blue-50">
          公開版目前先專注在產品展示與互動流程。如果你要，我下一步可以把它進一步做成真的本機轉檔工具規格。
        </div>

        <button
          className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
          type="button"
        >
          下一步規劃私用版
        </button>
      </aside>
    </section>
  );
}
