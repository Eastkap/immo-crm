import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ImmoCRM — Le CRM qui parle Jinka",
  description:
    "Gérez vos clients, biens et pipeline de vente dans une interface moderne avec synchronisation Jinka native. L'alternative moderne à La Boite Immo.",
  keywords: ["CRM immobilier", "Jinka", "agence immobilière", "gestion clients", "pipeline vente"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0f1e] text-gray-50`}
      >
        {children}
      </body>
    </html>
  );
}
