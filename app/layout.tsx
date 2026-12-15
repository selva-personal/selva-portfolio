import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { profile } from "@/data/resume";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const title = `${profile.name}, ${profile.titles[0]} in ${profile.location}`;
// Search results cut a description off at about 160 characters.
const description = `${profile.name} is a ${profile.titles[0]} in ${profile.location}, with ${profile.experience} of experience in React.js, Next.js, TypeScript, Java and Spring Boot.`;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: `${profile.name}, portfolio`,
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: profile.name,
    title,
    description,
    url: "/",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#03020f" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
