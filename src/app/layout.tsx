import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  variable: "--font-bricolage",
});

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = "Kofi Amoateng | Paintings in charcoal and oil, Accra";
const description =
  "Paintings by Ghanaian artist Kofi Amoateng: charcoal figures on walls of pure colour, and portraits on patched second-hand denim. Made in Accra.";

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Kofi Amoateng" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#eceeef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body>{children}</body>
    </html>
  );
}
