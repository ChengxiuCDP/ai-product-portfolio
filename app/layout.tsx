import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "尹承修｜AI 产品经理",
    template: "%s｜尹承修",
  },
  description:
    "AI 产品经理作品集：Agent Harness、Agent 质量评测与多模态内容创作。",
  openGraph: {
    title: "尹承修｜AI 产品经理",
    description: "让复杂 Agent 真正可用：可理解、可控制、可评测。",
    type: "website",
    locale: "zh_CN",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
