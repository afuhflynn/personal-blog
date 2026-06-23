import { Josefin_Sans } from "next/font/google";
import { Metadata } from "next";
import Link from "next/link"; // Import Link for navigation

import { ThemeProvider } from "@/components/Theme"; // Import ThemeProvider
import { ThemeToggle } from "@/components/Theme/ThemeToggle"; // Import ThemeToggle

import "@/styles/styles.css";
import "@/app/globals.css";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  description:
    "I build - Full Stack Developer | AI-Powered Solutions Builder and I am a CS Engineering Student | AI Enthusiast and aspiring Entrepreneur.",
  title: "Afuh Flynn Tembeng (@afuhflynn) | Personal Blog",
  authors: [
    {
      name: "Afuh Flynn Tembeng (@afuhflynn)",
      url: "https://portfolio.afuhflynn.me",
    },
  ],
  keywords: [
    "Afuh Flynn Tembeng",
    "Afuh Flyine Tembeng",
    "afuhflynn",
    "afuh flynn blog",
    "Developer blog",
    "Afuh Flynn blog",
    "Flynn",
    "Afuh",
    "Tembeng",
    "Blog template",
  ],
};

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
});

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${josefinSans.variable} ${josefinSans.className} antialiased bg-black`}
      >
        {/* <ThemeProvider> */}
        {/* Wrap content with ThemeProvider */}
        <header className="main-header">
          <nav>
            <Link href="/" prefetch>
              Home
            </Link>
            {/* Add more navigation links here if needed */}
          </nav>
          {/* <ThemeToggle />  */}
          {/* Add theme toggle button */}
        </header>

        <Suspense fallback={<div>Loading...</div>}>
          <main>{children}</main>
        </Suspense>
        <Footer />
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}
