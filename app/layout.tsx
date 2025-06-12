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

        {/* Google Analytics 4 (GA4) */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-WN5CTSTLQV" />
        <Script
          id="gtag"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-WN5CTSTLQV');
            `,
          }}
        />

        {/* Microsoft Clarity */}
        <Script
          id="clarity-script"
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "rgeg8p4h1j");
            `,
          }}
        />

        {/* LinkedIn Insight Tag */}
        <Script
          id="linkedin-insight-tag"
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              _linkedin_partner_id = "8416649";
              window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
              window._linkedin_data_partner_ids.push(_linkedin_partner_id);
            `,
          }}
        />
        <Script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              (function(l) {
                if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
                window.lintrk.q=[]}
                var s = document.getElementsByTagName("script")[0];
                var b = document.createElement("script");
                b.type = "text/javascript";b.async = true;
                b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
                s.parentNode.insertBefore(b, s);
              })(window.lintrk);
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none", visibility: "hidden" }}
            alt=""
            src="https://px.ads.linkedin.com/collect/?pid=8416649&fmt=gif"
          />
        </noscript>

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
