import type { Metadata } from "next";
import "./styles/globals.scss";
import "./styles/nav&button.scss";
import "./customForm.css";
import "./styles/tools.css";

import { Footer, Navbar } from "@/components";
import { ChatDrawer } from "@/components/ContactButton/ChatDrawer";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Home - TNC immigration",
  description:
    "Your Trusted Immigration Partner Gateway to Your Canadian Dream View Services About Us Temporary Residence Read More Permanent Residence Read More Family & Sponsorship Read More FlagPoling Application Read More 5 1 + Years of experience We have been the top 1% RCIC for the 5+ Golden Years About Us We’re Trusted Immigration Consultant Our",
  keywords: "",
  alternates: {
    canonical: "https://tncimmigration.com/",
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
  authors: [{ name: "TNC Immigration", url: "https://tncimmigration.com/" }],
  openGraph: {
    title: "Home - TNC immigration",
    description:
      "Your Trusted Immigration Partner Gateway to Your Canadian Dream View Services About Us Temporary Residence Read More Permanent Residence Read More Family & Sponsorship Read More FlagPoling Application Read More 5 1 + Years of experience We have been the top 1% RCIC for the 5+ Golden Years About Us We’re Trusted Immigration Consultant Our",
    url: "https://tncimmigration.com/",
    siteName: "tncimmigration",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "https://tncimmigration.com/images/tncimmigration-og.png",
        width: 1200,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://cdn.weavely.ai/embed.js"
          strategy="beforeInteractive"
        />
      </head>
      <body suppressHydrationWarning={true} className={` antialiased`}>
        <Navbar />
        {children}

        <Footer />
        <div className="fixed bottom-28 right-4 z-50">
          <ChatDrawer />
        </div>

        
        <Script
          src="https://mira.tncimmigration.com/mira/tnc-mira-widget.js?v=1"
          strategy="afterInteractive"
        />
        <Script
          src="https://mira.tncimmigration.com/mira/mira-addons.js?v=1"
          strategy="afterInteractive"
        />
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zbn9p3yd0g");`}
        </Script>
      </body>
    </html>
  );
}
