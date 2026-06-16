import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "经典电影",
  description: "经典电影浏览与搜索",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
