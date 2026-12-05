import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DSA Daily Mastery — 30-Day Ranked LeetCode Tracker",
  description:
    "Solve 3 ranked DSA problems daily across 27 topics in 30 days, synced to GitHub with daily anti-spam Gmail reminders and LinkedIn progress tracking.",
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
