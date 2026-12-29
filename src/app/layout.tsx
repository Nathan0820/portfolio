import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geist = localFont({
  src: "./fonts/Geist.woff2",
  weight: "100 900",
  variable: "--font-geist",
  display: "swap",
});

const martianMono = localFont({
  src: "./fonts/MartianMono.woff2",
  weight: "100 800",
  variable: "--font-martian",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 112.5%" }],
});

export const metadata: Metadata = {
  title: "Nathan Wong | Portfolio",
  description:
    "Nathan Wong is a Computer Science student at NUS and a software engineer intern who builds web apps, ML models and the odd arcade game.",
};

export const viewport: Viewport = { themeColor: "#0b0e13" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${martianMono.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
