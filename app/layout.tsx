import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Manuel Ramos · Java Backend Developer",
  description:
    "Java and Spring Boot backend developer in Barranquilla, Colombia. I build secure, tested APIs and take them all the way to production with Docker, CI/CD and AWS.",
  openGraph: {
    title: "Manuel Ramos · Java Backend Developer",
    description: "Secure, tested Java APIs, all the way to production.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0a0a0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
