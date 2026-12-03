import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PumpkinPoll",
  description: "Vote for the best Halloween costume!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/*
       * overflow-x-hidden on body prevents any stray element from causing
       * horizontal scroll at 375 px viewport width.
       */}
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
