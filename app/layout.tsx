import Header from "@/components/Header";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const lineSeedJP = localFont({
  src: [
    {
      path: "./fonts/LINESeedJP_OTF_Th.woff2",
      weight: "100",
      style: "normal",
    },

    {
      path: "./fonts/LINESeedJP_OTF_Rg.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/LINESeedJP_OTF_Bd.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/LINESeedJP_OTF_Eb.woff2",
      weight: "800",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: {
    template: "%s / ましろ㌠ツール",
    default: "ましろ㌠ツール",
  },
  description: "ましろ㌠のの便利ツールです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning className={lineSeedJP.className}>
      <body className="antialiased">
        <div className="min-h-dvh">
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}
