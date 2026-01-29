import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Link from "next/link";
import {
  IoChevronForwardOutline,
  IoDocumentTextOutline,
  IoLogoWindows,
  IoTimeOutline,
} from "react-icons/io5";

const versionData = [
  {
    version: "1.0.0",
    date: "2026-01-29",
    description: "初回リリース",
    changes: ["初回リリースのため、なし。"],
    downloadUrl:
      "https://distribution.mashiro3.com/mashiro3tools-amd64-installer/1.0.0/mashiro3tools-amd64-installer.exe",
    isLatest: true,
  },
];

export const metadata: Metadata = {
  title: "ダウンロード",
  description: "ましろ㌠ツールの最新のインストーラーと過去のアーカイブです。",
};

const DownloadsPage = () => {
  return (
    <main>
      <div className="bg-slate-50 border-b">
        <div className="container mx-auto px-6 pt-24 pb-12">
          <h1 className="text-4xl font-black tracking-tighter mb-4 text-slate-900">
            ダウンロード
          </h1>
          <p className="text-slate-500 text-lg">
            最新のインストーラーと過去のアーカイブを公開しています。
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 max-w-5xl">
        <section className="mb-20">
          <div className="flex items-center gap-2 mb-6 text-slate-400">
            <IoDocumentTextOutline size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">
              Version
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {versionData.map((v) => (
              <a
                key={v.version}
                href={`#v${v.version}`}
                className="group p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-mono font-bold text-slate-900">
                    {v.version}
                  </span>
                  {v.isLatest && (
                    <Badge className="bg-blue-600 hover:bg-blue-600 h-5">
                      最新
                    </Badge>
                  )}
                </div>
                <div className="flex items-center text-slate-400 text-xs gap-1 group-hover:text-blue-600 transition-colors">
                  詳細を見る <IoChevronForwardOutline />
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="space-y-16">
          <div className="flex items-center gap-2 mb-8 text-slate-400">
            <IoTimeOutline size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">
              Update History
            </span>
          </div>

          {versionData.map((v) => (
            <div
              key={v.version}
              id={`v${v.version}`}
              className="scroll-mt-24 border-b border-slate-100 pb-12 last:border-0"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-black text-slate-900">
                      Version {v.version}
                    </h2>
                    <span className="text-slate-400 text-sm">{v.date}</span>
                  </div>
                  <p className="text-slate-600 font-medium mb-6">
                    {v.description}
                  </p>

                  <div className="space-y-2">
                    <h3 className="text-xs font-bold text-slate-400 mb-3">
                      修正・変更内容
                    </h3>
                    <ul className="space-y-2">
                      {v.changes.map((change, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-300 shrink-0" />
                          {change}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="shrink-0">
                  <Button
                    className={`h-12 px-8 rounded-xl gap-2 font-bold shadow-sm transition-all hover:scale-105 ${
                      v.isLatest
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary-foreground text-primary border border-slate-200"
                    }`}
                    asChild
                  >
                    <Link href={v.downloadUrl}>
                      <IoLogoWindows size={20} />
                      ダウンロード {v.version}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
};

export default DownloadsPage;
