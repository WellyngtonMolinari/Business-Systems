import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dieta Rica em Proteína | Plano Nutricional Otimizado",
  description: "Aplicativo moderno para acompanhar sua dieta rica em proteínas com interface interativa e animações sofisticadas",
  keywords: "dieta, proteína, nutrição, fitness, saúde",
  authors: [{ name: "Diet App" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}