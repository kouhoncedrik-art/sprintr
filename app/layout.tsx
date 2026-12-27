
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sprintr — Ton coach sportif intelligent",
    template: "%s | Sprintr",
  },
  description:
    "Découvre Sprintr, ton coach sportif intelligent. Analyse ton terrain ou ton équipement en photo et obtiens des exercices personnalisés.",
  applicationName: "Sprintr",
  keywords: [
    "Sprintr",
    "coach sportif",
    "sport",
    "entraînement",
    "exercices sportifs",
    "intelligence artificielle",
  ],
  openGraph: {
    title: "Sprintr — Ton coach sportif intelligent",
    description:
      "Transforme ton environnement en espace d'entraînement avec ton coach sportif IA.",
    siteName: "Sprintr",
    locale: "fr_FR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0F1A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

