import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "沐爪星球宠物洗护",
  description: "沐爪星球宠物洗护店单页面官网，提供猫狗洗护、美容修剪、SPA护理和预约服务。",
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
