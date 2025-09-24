import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/navbar";
import ItalianFlag from "@/components/italian-flag";
import Footer from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BREXE - Empowering the Future of Technology",
  description:
    "We design, build, and scale world-class solutions in software, AI, cybersecurity, and smart systems. Built in Italy. Engineered for the world.",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-W8DLYNF4T0"
        />  
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-W8DLYNF4T0');
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <ItalianFlag />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
