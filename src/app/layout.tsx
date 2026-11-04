import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import { SITE_NAME } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_NAME} | Clinical Research & Life Science Careers`,
  description:
    "Career-focused training in Clinical Data Management, Medical Coding, Applied Genomics & Bioinformatics, and Clinical Research. Learn from industry mentors through live sessions, projects, internships, and career guidance.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
