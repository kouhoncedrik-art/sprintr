import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sprintr — Ton coach sport",
  description: "Ton coach sport gratuit, dans ta poche.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
