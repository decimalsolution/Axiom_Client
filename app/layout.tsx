import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Extend the Window interface to include trackingFunctions
declare global {
  interface Window {
    trackingFunctions: {
      onLoad: (options: { appId: string }) => void;
    };
  }
}
import { Red_Hat_Display } from "next/font/google";
import dynamic from "next/dynamic";
import Script from "next/script"; // Import Script component

const Header = dynamic(() => import("./components/Header/Header"));
const Footer = dynamic(() => import("./components/Footer/Footer"));

export const Red = Red_Hat_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-red-hat-display",
});

const geistSans = localFont({
  src: "/fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});

const geistMono = localFont({
  src: "/fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  title: "Top IT Consulting Company for Innovative Digital Solutions",
  description:
    "Leading IT consulting company offering advanced digital solutions to optimize business performance with expert consulting and technology innovations.",
  icons: {
    icon: "/favicon.ico",
  },
  alternates: {
    canonical: "https://axiom.com",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content="tzrpDPpkyOAGygtqUWRmDVVcSp79h7Rl2aV5OlQA2ik" />

        {/* Google Tag Manager Script (HEAD) */}
        <Script
          id="gtm-head"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-PN7Z37K8');
            `,
          }}
        />

        {/* Apollo Tracking Script */}
        <Script
          id="apollo-tracker"
          src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js"
          async
          defer
          onLoad={() => window.trackingFunctions.onLoad({ appId: "67d327c92209390015bdd7af" })}
        />

        {/* JSON-LD Schema */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Axiom",
              url: "https://Axiom.com",
              logo: "https://res.cloudinary.com/ddmanxpsb/image/upload/v1728063186/Axiom_Logo_copy_n4y5vv.png",
              description: "Axiom provides full-stack development, QA engineering, and Unity expertise.",
              founders: [
                {
                  "@type": "Person",
                  name: "Dr. Tehseen Riaz Abbasi",
                  jobTitle: "CEO",
                },
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Default Address",
                addressLocality: "Islamabad",
                addressRegion: "Pakistan",
                postalCode: "44790",
                addressCountry: "PK",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+92-XXX-XXXXXXX",
                contactType: "Customer Support",
                areaServed: "PK and US",
                availableLanguage: ["English", "Urdu"],
              },
              sameAs: [
                "https://www.facebook.com/decimalsolution",
                "https://www.instagram.com/decimalsolution",
                "https://www.linkedin.com/company/decimalsolution",
                "https://www.youtube.com/@decimalsolution",
              ],
            }),
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${Red.variable} antialiased`}>
        {/* Google Tag Manager NoScript (BODY) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PN7Z37K8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
