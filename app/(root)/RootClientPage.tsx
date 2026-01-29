"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  IoChevronForwardOutline,
  IoImageOutline,
  IoLogoWindows,
  IoSettingsOutline,
  IoSparklesOutline,
} from "react-icons/io5";

export default function LandingPage() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="selection:bg-blue-100 overflow-x-hidden">
      <main>
        <section className="pt-32 pb-20 px-6">
          <div className="container mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Badge variant="secondary">v1.0.0 Available Now</Badge>
              <h1 className="mt-6 mb-8 text-5xl md:text-7xl font-black tracking-tighter">
                デスクトップを、
                <br />
                もっと心地よく。
              </h1>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
                <Button
                  size="lg"
                  className="h-16 px-10 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white gap-3 transition-all text-lg font-bold"
                  asChild
                >
                  <Link href="https://distribution.mashiro3.com/mashiro3tools-amd64-installer/1.0.0/mashiro3tools-amd64-installer.exe">
                    <IoLogoWindows size={24} />
                    Windowsダウンロード
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-16 px-10 rounded-2xl gap-2 table-cellext-lg"
                  asChild
                >
                  <Link href="/downloads">他のバージョンを見る</Link>
                </Button>
              </div>
            </motion.div>

            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative mx-auto max-w-250 perspective-1000"
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative rounded-2xl bg-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-slate-200 overflow-hidden"
              >
                <div className="absolute inset-0 bg-linear-to-br from-white/20 to-transparent pointer-events-none z-10" />
                <Image
                  src="/top.png"
                  alt="メイン画面"
                  width={1266}
                  height={1017}
                  className="w-full h-auto"
                  priority
                />
              </motion.div>
              <div className="absolute -bottom-10 left-10 right-10 h-20 bg-blue-400/10 blur-[60px] -z-10" />
            </div>
          </div>
        </section>

        <section className="py-24 px-6 bg-slate-50">
          <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                <IoImageOutline size={28} />
              </div>
              <h2 className="text-4xl font-bold mb-6">
                直感的な画像・動画加工。
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed">
                キャプチャから編集、保存まで数秒。
                リサイズ、トリミング、拡張子変更をアプリ内で完結。 <br />
                簡単な作業をわざわざ重たいアプリで行う必要がありません。クリエイティブな流れを加速させます。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="shadow-2xl rounded-xl overflow-hidden border border-slate-200"
            >
              <Image
                src="/edit-image.png"
                alt="編集画面"
                width={1266}
                height={1017}
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </section>

        <section className="py-24 px-6 bg-white">
          <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="order-2 md:order-1 shadow-2xl rounded-xl overflow-hidden border border-slate-200"
            >
              <Image
                src="/web-summary.png"
                alt="AI要約"
                width={1266}
                height={1017}
                className="w-full h-auto"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <IoSparklesOutline size={28} />
              </div>
              <h2 className="text-4xl font-bold mb-6">
                Gemini AI がWebを要約。
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed">
                長いニュースや技術資料を数行のポイントに。 Gemini 2.0 Flash-Lite
                連携による圧倒的な理解力で、情報収集を加速させます。
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 px-6 bg-primary text-white">
          <div className="container mx-auto">
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-3 mb-4 text-blue-400">
                <IoSettingsOutline size={24} />
                <span className="font-bold tracking-widest uppercase text-sm">
                  Integration
                </span>
              </div>
              <h2 className="text-4xl font-bold mb-6">
                すべての機能を自分専用に。
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                APIキーを設定するだけで、Twitchからのデータ取得やAI要約機能がアンロックされます。
                <br />
                データはすべてローカルで完結し、プライバシーは守られます。
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.15)]"
            >
              <Image
                src="/api-key.png"
                alt="設定パネル"
                width={1255}
                height={330}
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </section>

        <section className="py-32 text-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-12 tracking-tight">
              さあ、新しいデスクトップ体験へ。
            </h2>
            <div className="flex flex-col items-center gap-6">
              <Button
                size="lg"
                className="h-16 px-10 rounded-2xl bg-primary text-white gap-3 hover:scale-105 transition-all text-xl font-bold"
                asChild
              >
                <Link href="https://distribution.mashiro3.com/mashiro3tools-amd64-installer/1.0.0/mashiro3tools-amd64-installer.exe">
                  <IoLogoWindows size={28} />
                  Windowsダウンロード
                </Link>
              </Button>
              <Link href="/downloads">
                <button className="text-slate-400 hover:text-slate-600 transition flex items-center gap-1 font-medium group">
                  他のバージョンを見る
                  <IoChevronForwardOutline className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
