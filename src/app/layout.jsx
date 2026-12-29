import { Suspense } from "react";
import { Figtree, Literata } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const literata = Literata({ subsets: ["latin"], variable: "--font-literata" });

export const metadata = { title: "BookNook | Home" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${figtree.variable} ${literata.variable} flex min-h-screen flex-col font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light">
          <Suspense fallback={<div className="h-16 bg-surface" />}>
            <Navbar />
          </Suspense>
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
