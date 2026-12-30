import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Loja Virtual Infinity",
  description: "Projeto em Next para Loja Virtual"
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        
        <header className="text-orange-500 bg-gray-50 text-center text-5xl font-bold ">
          <div>
            <Link href="/">Loja Infinity</Link>
          </div>
        </header>

        <main>
          {children}
        </main>

        <footer className="text-center">
          <p>©{new Date().getFullYear()} - Todos os direitos reservados</p>
        </footer>

      </body>
    </html>
  );
}
