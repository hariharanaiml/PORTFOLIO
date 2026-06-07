import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://hariharan-r-portfolio.vercel.app"),
  title: {
    default: "Hariharan R | AI/ML Student Portfolio",
    template: "%s | Hariharan R",
  },
  description:
    "Modern ATS-friendly student portfolio for Hariharan R, B.E CSE AI & ML student, full-stack developer, and machine learning enthusiast.",
  keywords: [
    "Hariharan R",
    "AI ML student",
    "machine learning portfolio",
    "full stack developer",
    "Next.js portfolio",
    "Python developer",
  ],
  authors: [{ name: "Hariharan R", url: "https://github.com/Balario7" }],
  creator: "Hariharan R",
  openGraph: {
    title: "Hariharan R | AI/ML Student Portfolio",
    description:
      "Projects, skills, education, internship experience, and machine learning showcase for Hariharan R.",
    url: "https://hariharan-r-portfolio.vercel.app",
    siteName: "Hariharan R Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hariharan R | AI/ML Student Portfolio",
    description:
      "AI/ML student portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
