import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AXC Global — Logistics & Commerce Platform",
  description:
    "AXC Global provides premium Air Freight, B2B/B2C Marketplace, and Ocean Freight services across the United States, Canada, and Pakistan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
