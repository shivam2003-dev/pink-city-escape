import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jaipur.shivam2003.com"),
  title: "Pink City Escape — A 48-Hour Jaipur Quest",
  description: "Six players. Three couples. One chaotic, cinematic Jaipur weekend adventure.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Pink City Escape",
    description: "6 players · 3 couples · 48 hours · 1 chaotic Jaipur quest",
    type: "website",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "Pink City Escape — 6 players, 3 couples, 48 hours" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pink City Escape",
    description: "6 players · 3 couples · 48 hours · 1 chaotic Jaipur quest",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
