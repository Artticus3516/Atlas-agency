import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";
import otherData from "@/data/others.json";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${otherData.agencyName} | B2B IT Solutions Agency`,
  description: otherData.metaDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#0b0f19] text-slate-100">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <footer className="border-t border-slate-800 bg-[#070a11] py-8 text-center text-sm text-slate-500">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p>© {new Date().getFullYear()} {otherData.agencyName}. All rights reserved.</p>
            <p className="mt-2 text-slate-600">
              {otherData.address} | Phone: {otherData.phone}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
