import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
