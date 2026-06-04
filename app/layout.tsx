import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "최지우의 오답노트",
  description: "중학교 AI 오답노트 - 문제 사진으로 유사 문제 생성",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
