import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Central de Monitoramento Jurídico",
  description: "Gestão de processos trabalhistas"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}