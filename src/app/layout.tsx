import type { Metadata } from "next";
import { ThemeProvider } from "@/components/eds/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marker EDS · 组件库",
  description:
    "Marker System（Desktop）设计组件库的 React 实现 — eds.desktop 令牌与 Button、Input、Tag 等组件。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      data-theme="cregis"
      data-mode="light"
      suppressHydrationWarning
      className="h-full"
    >
      <body className="min-h-full">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}