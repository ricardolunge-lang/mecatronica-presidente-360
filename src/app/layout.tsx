import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", weight: ["400","500","600","700","800","900"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Mecatrônica Presidente | Centro Especialista em Transmissão",
  description: "Especialistas em câmbio automático, DSG, CVT e automatizado. Diagnóstico, troca de óleo, reparo, peças e leva e traz.",
  icons: { icon: "/simbolo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${inter.variable}`}>
      <body className="antialiased"><Suspense>{children}</Suspense></body>
    </html>
  );
}
