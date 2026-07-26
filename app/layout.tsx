import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASSEP Website",
  description: "A modern platform for ASSEP program engagement and leadership development.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
