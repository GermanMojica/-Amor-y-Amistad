import type { Metadata, Viewport } from "next";
import "./globals.css";
import AmbientParticles from "@/components/AmbientParticles";
import ChristmasGarland from "@/components/ChristmasGarland";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://sorteo-fin-de-ano.vercel.app"),
  title: "Sorteo Fin de Año · Tecnoparque",
  description: "Fiesta de Fin de Año Tecnoparque — Descubre a quién te corresponde en el intercambio de regalos.",
  openGraph: {
    title: "Sorteo Fin de Año · Tecnoparque",
    description: "Fiesta de Fin de Año Tecnoparque — Intercambio de regalos.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sorteo Fin de Año Tecnoparque",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sorteo Fin de Año · Tecnoparque",
    description: "Fiesta de Fin de Año Tecnoparque — Intercambio de regalos.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#FAF5EB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <div className="ambient-bg" />
        <AmbientParticles />
        <ChristmasGarland />
        <main className="app-container">{children}</main>
      </body>
    </html>
  );
}
