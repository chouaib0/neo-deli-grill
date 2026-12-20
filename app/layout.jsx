import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://neo-deli-grill-3t1r.zai-ai.site"),
  title: "NÉO Deli Grill — Deli & Grill · Bd d'Anfa, Casablanca",
  description:
    "Deli-grill au 215 boulevard d'Anfa, Casablanca : empanadas, salades fraîches, sandwichs deli et pièces braisées au grill. Commandez sur WhatsApp, par téléphone ou sur place.",
  icons: { icon: "/icon.png" },
  openGraph: {
    title: "NÉO Deli Grill — Bd d'Anfa, Casablanca",
    description:
      "Deli & grill : empanadas, salades, sandwichs deli, pièces braisées. 4,8/5 sur Google.",
    images: ["/images/hero.jpg"],
  },
};

export const viewport = {
  themeColor: "#0b0a08",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${inter.variable} ${bricolage.variable}`}>
      <body className="font-sans bg-ink text-cream antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
