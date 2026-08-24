import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Athira C T | Full Stack Developer",
  description: "Portfolio of Athira C T, a Full Stack Developer from Calicut, Kerala crafting scalable web solutions.",
  keywords: [
    "Athira C T",
    "Full Stack Developer",
    "Software Engineer",
    "MERN Stack",
    "React Developer",
    "Calicut",
    "Kerala"
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-gray-950 text-gray-50">{children}</body>
    </html>
  );
}
