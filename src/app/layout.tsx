import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Striver A2Z DSA Tracker (Python) — Beginner to Advanced",
  description:
    "Track all 456 problems across 18 Steps of Striver's A2Z DSA Sheet in Python, with a beginner topic guide, GitHub sync, daily Gmail reminders, and browser notifications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
