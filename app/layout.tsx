import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontOutfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "700", "900"],
});

const fontJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Md. Jahidul Islam | Designer & Marketing Specialist",
  description:
    "Personal portfolio of Md. Jahidul Islam, a creative graphic designer and marketing specialist helping businesses stand out and grow.",
  keywords: [
    "graphic designer",
    "social media marketer",
    "Facebook ads",
    "Instagram growth",
    "Md. Jahidul Islam",
  ],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4ebdd",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${fontOutfit.variable} ${fontJakarta.variable}`}>{children}</body>
    </html>
  );
}
