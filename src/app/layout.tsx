import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tenride - Experience the World with Us",
  description: "Get the best-tailored quotation for your trip. Our travel experts will contact you within 30 minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="bg-white">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} antialiased bg-white`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
