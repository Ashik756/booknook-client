import { Figtree, Literata } from "next/font/google";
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
      <body className={`${figtree.variable} ${literata.variable} flex min-h-screen flex-col bg-base-200 font-sans`}>
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}