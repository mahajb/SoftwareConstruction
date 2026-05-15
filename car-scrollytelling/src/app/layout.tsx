import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Smart Car Portal",
  description: "Rent, Lease, or Buy your next journey in seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} antialiased bg-[#0b0b0b] text-white min-h-screen`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
