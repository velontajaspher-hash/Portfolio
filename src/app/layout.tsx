import "./globals.css";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "Jaspher D. Velonta | Portfolio",
  description:
    "Full-stack developer and automation specialist portfolio featuring database systems, business automation, and operational web projects.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Jaspher D. Velonta | Portfolio",
    description:
      "Full-stack developer and automation specialist focused on practical business systems and workflow automation.",
    type: "website",
    url: "https://example.com"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable}`}>
      <body className="antialiased bg-[#070a0f] text-slate-100">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
