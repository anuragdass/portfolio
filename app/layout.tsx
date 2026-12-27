import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const title = "Anurag Das, AI Engineer | LangGraph, RAG and Text-to-SQL";
const description =
  "Anurag Das is an AI engineer in Dehradun, India, building LangGraph agents, RAG and text-to-SQL systems in Python and React on Google Cloud.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title,
  description,
  authors: [{ name: profile.name, url: profile.url }],
  alternates: { canonical: "/" },
  verification: { google: "twjPCW-LqXvrFzhhYCtdYAWTty6axJ5jV7TXjqM3Q70" },
  openGraph: { title, description, url: "/", siteName: profile.name, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export const viewport: Viewport = { themeColor: "#050505" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
