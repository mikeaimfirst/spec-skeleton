import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HauntList",
  description: "Halloween scavenger-hunt checklist",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
