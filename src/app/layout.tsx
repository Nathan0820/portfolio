import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sofiaSans = localFont({
  src: "./fonts/SofiaSans.woff2",
  weight: "1 1000",
  variable: "--font-sofia",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nathan Wong | Portfolio",
  description:
    "Nathan Wong is a Computer Science student at NUS and a software engineer intern who builds web apps, ML models and the odd arcade game.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sofiaSans.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
