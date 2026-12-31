import type { Metadata } from "next";
import { Shippori_Antique_B1, Yuji_Boku } from "next/font/google";
import "./globals.css";

const antique = Shippori_Antique_B1({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-shippori",
});

// Brush face for the kanji (御神籤, slip numbers); Google serves the Japanese glyphs by unicode-range.
const brush = Yuji_Boku({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yuji",
  preload: false,
});

export const metadata: Metadata = {
  title: "Naruto",
  description: "Naruto quotes to keep you going. Believe it!",
  icons: {
    icon: "/naruto.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${antique.variable} ${brush.variable}`}>
      {/* Browser extensions (e.g. Grammarly) add attributes to body before hydration. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
