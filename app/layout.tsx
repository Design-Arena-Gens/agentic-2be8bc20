import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "نظام أتمتة الموارد البشرية",
  description: "نظام متكامل لإدارة وأتمتة عمليات الموارد البشرية",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-gray-50">{children}</body>
    </html>
  );
}
