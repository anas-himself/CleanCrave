import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CleanCrave — Hidden Sugar Translator",
  description:
    "AI-powered food label scanner that detects hidden sugars, calculates real sugar equivalents, and provides health scores. See the sugar they hide.",
  keywords: [
    "hidden sugar",
    "food scanner",
    "nutrition",
    "health score",
    "sugar detector",
    "food label",
    "CleanCrave",
  ],
  authors: [{ name: "CleanCrave" }],
  openGraph: {
    title: "CleanCrave — Hidden Sugar Translator",
    description: "See the sugar they hide. Scan food labels and uncover hidden sugars instantly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <div className="app-background" aria-hidden="true" />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
