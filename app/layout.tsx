import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { MobileNav } from "@/components/MobileNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bikram Sharma | Full-Stack Developer",
  description:
    "Portfolio of Bikram Sharma — Full-Stack Developer crafting scalable, responsive, and user-friendly web applications.",
};

const themeScript = `(function(){try{var t=localStorage.getItem('pf-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t)}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@400,0&display=swap"
        />
      </head>
      <body className="flex min-h-full flex-col bg-bg pb-24 font-sans text-fg md:pb-0">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <MobileNav />
      </body>
    </html>
  );
}
