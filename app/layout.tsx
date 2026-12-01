import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "دليل بلدنا | كل خدمات بلدك في مكان واحد",
  description: "اكتشف المحلات والخدمات والأطباء والمطاعم في العياط، الجيزة.",
  applicationName: "دليل بلدنا",
  appleWebApp: { capable: true, title: "دليل بلدنا", statusBarStyle: "default" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
