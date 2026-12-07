import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LE VERGER | Restaurant à Ngaoundéré",
  description: "Découvrez LE VERGER à Ngaoundéré. Un lieu de convivialité pour vos repas et vos événements.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
