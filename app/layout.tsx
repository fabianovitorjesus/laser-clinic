import type { Metadata, Viewport } from "next";
import { Belleza, Lexend } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// Substitutas livres: a fonte do kit (BC Novatica) veio sem arquivo e sem licença web.
const belleza = Belleza({ variable: "--font-belleza", weight: "400", subsets: ["latin"] });
const lexend = Lexend({ variable: "--font-lexend", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = { themeColor: "#4b1b30" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${belleza.variable} ${lexend.variable} antialiased`}>
      <body className="font-sans font-light text-olive">{children}</body>
    </html>
  );
}
