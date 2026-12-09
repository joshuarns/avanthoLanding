import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AVANTHO",
  description:
    "Avantho residencial en Soledad de Graciano Sánchez, San Luis Potosí. Espacio para crecer: amenidades, residencial privada y vigilancia 24 hrs.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
