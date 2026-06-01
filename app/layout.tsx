import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "そらへ。ペット葬儀 | 大切な家族を、丁寧にお見送り",
  description: "24時間対応のペット火葬・葬儀サービス。個別火葬・合同火葬・訪問火葬。明朗会計・安心価格で大切なご家族をお見送りします。",
  keywords: "ペット火葬, ペット葬儀, 個別火葬, 訪問火葬, 24時間対応",
  openGraph: {
    title: "そらへ。ペット葬儀 | 大切な家族を、丁寧にお見送り",
    description: "24時間対応のペット火葬・葬儀サービス。明朗会計・安心価格。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;600;700&family=Noto+Serif+JP:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
