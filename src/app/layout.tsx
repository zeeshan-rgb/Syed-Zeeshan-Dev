import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import { SceneBackdrop } from "@/components/layout/SceneBackdrop";
import { AppChrome } from "@/components/layout/AppChrome";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://syedzeeshanmehdi.dev"),
  title: {
    default: "Syed Zeeshan Mehdi — Software Engineer | AI Engineer | Polarion Developer",
    template: "%s | Syed Zeeshan Mehdi",
  },
  description:
    "Building Intelligent Software, Enterprise Automation, and AI-Powered Solutions. Software Engineer specializing in Polarion ALM, AI integrations, and enterprise workflow automation.",
  keywords: [
    "Syed Zeeshan Mehdi",
    "Software Engineer",
    "AI Engineer",
    "Polarion Developer",
    "Automation Engineer",
    "Enterprise Software",
    "Full Stack Developer",
    "Prompt Engineer",
    "Workflow Automation",
    "Portfolio",
  ],
  authors: [{ name: "Syed Zeeshan Mehdi" }],
  creator: "Syed Zeeshan Mehdi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://syedzeeshanmehdi.dev",
    title: "Syed Zeeshan Mehdi — Software Engineer | AI Engineer",
    description:
      "Building Intelligent Software, Enterprise Automation, and AI-Powered Solutions.",
    siteName: "Syed Zeeshan Mehdi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Zeeshan Mehdi — Software Engineer | AI Engineer",
    description:
      "Building Intelligent Software, Enterprise Automation, and AI-Powered Solutions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Syed Zeeshan Mehdi",
              url: "https://syedzeeshanmehdi.dev",
              jobTitle: "Software Engineer",
              description:
                "Building Intelligent Software, Enterprise Automation, and AI-Powered Solutions.",
              sameAs: [
                "https://www.linkedin.com/in/syed-zeeshan-3abaa9331/",
                "https://github.com/zeeshan-rgb",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} antialiased noise-overlay`}
      >
        <SceneBackdrop />
        <AppChrome />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
