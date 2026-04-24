export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-6 py-8 text-sm text-slate-600 md:grid-cols-[1.2fr_0.8fr] md:px-10 lg:px-12">
        <div className="grid gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
            Leon AI Toolbox
          </p>
          <p className="leading-7">
            這裡用來整理 Leon 的 AI 小工具、工作流程、作品與日常系統。
            先把真正會用到的東西做出來，再把它們整理成可以分享的網站。
          </p>
        </div>
        <div className="grid gap-2">
          <p className="font-semibold text-slate-900">公開站點說明</p>
          <p className="leading-7">
            公開頁面以作品展示與安全互動為主；如果之後要接更深的本機功能，
            再拆成私用工具或獨立後端。
          </p>
        </div>
      </div>
    </footer>
  );
}
