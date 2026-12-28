import { Figtree, Literata } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const literata = Literata({ subsets: ["latin"], variable: "--font-literata" });

export const metadata = { title: "BookNook" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${figtree.variable} ${literata.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light">
          <Navbar />
          <main className="mx-auto min-h-screen max-w-6xl px-4 py-8">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}