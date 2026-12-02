import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import Script from "next/script";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { CompareProvider } from "@/context/CompareContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CompareBar from "@/components/CompareBar";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import { PLAY_STORE_URL } from "@/lib/auth-errors";
import "./globals.css";
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://codexacademy.store"),
  title: {
    default: "Codex Academy Store | متجر ومعرض الكورسات البرمجية",
    template: "%s | Codex Academy Store",
  },
  description:
    "تصفح جميع الكورسات البرمجية والمسارات التعليمية المعتمدة من منصة Codex Academy. استعرض تفاصيل الدورات، المناهج، الأسعار، وحالة اشتراكك بسهولة.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "Codex Academy",
    "كوديكس أكاديمي",
    "كورسات برمجة",
    "تعلم البرمجة",
    "Flutter",
    "Next.js",
    "Python",
    "مسارات برمجية",
  ],
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: "Codex Academy Store",
    title: "Codex Academy Store | متجر ومعرض الكورسات البرمجية",
    description:
      "استعرض أحدث الكورسات والمسارات البرمجية في منصة Codex Academy وتابع تفاصيل المناهج واشتراكاتك.",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Codex Academy Store | متجر ومعرض الكورسات البرمجية",
    description:
      "استعرض أحدث الكورسات والمسارات البرمجية في منصة Codex Academy.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0d12" },
    { media: "(prefers-color-scheme: light)", color: "#f3f6f9" },
  ],
  colorScheme: "dark light",
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://codexacademy.store";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Codex Academy",
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
      sameAs: [PLAY_STORE_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Codex Academy Store",
      inLanguage: "ar",
      publisher: { "@id": `${siteUrl}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/courses?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.add('light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-cairo antialiased text-stone-100 min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>
          <LocaleProvider>
            <AuthProvider>
              <CompareProvider>
                <div className="flex flex-col min-h-screen overflow-x-clip">
                  <Navbar />
                  <main className="flex-1">{children}</main>
                  <Footer />
                  <BackToTop />
                  <CompareBar />
                </div>
              </CompareProvider>
            </AuthProvider>
          </LocaleProvider>
        </ThemeProvider>
        <ServiceWorkerRegister />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}