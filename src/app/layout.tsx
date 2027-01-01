import { Suspense } from "react";
import type { Metadata } from "next";
import "@fontsource-variable/antonio";
import "@fontsource-variable/inter";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Navigation, ScrollEngine, ThemeToggle } from "@/components/interaction";
import { Footer } from "@/components/sections";
import { profile } from "@/content";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const defaultTitle = `${profile.name} | Software Development Engineer — Flutter, Node.js, Backend & IoT`;
const defaultDescription =
  "Mohammed Arshad KK (Arshad KK) is a Software Development Engineer and Mobile Application Developer building Flutter apps, Node.js backend APIs, full-stack platforms, and real-time IoT systems including RFID, MQTT, WebSockets, and WebRTC. Explore EAMS, PROTM, TIMS, PMS, VPMS, Hub & Spoke, and msal_auth_plugin.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: defaultTitle,
    template: `%s | ${profile.name}`,
  },
  description: defaultDescription,
  keywords: [
    "Mohammed Arshad KK",
    "Arshad KK",
    "MohammedArshadKk",
    "Software Engineer",
    "Software Development Engineer",
    "Software Developer",
    "Mobile Application Developer",
    "Mobile App Developer",
    "Flutter Developer",
    "Node.js Developer",
    "Backend Developer",
    "Full-Stack Developer",
    "IoT Development",
    "IoT Systems",
    "Real-Time Systems",
    "RFID",
    "MQTT",
    "WebSockets",
    "WebRTC",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "msal_auth_plugin",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl ? "/" : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: siteUrl
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark"}catch{}',
          }}
        />
      </head>
      <body>
        <Suspense fallback={null}>
          <ScrollEngine />
        </Suspense>
        <Suspense fallback={null}>
          <Navigation />
        </Suspense>
        <ThemeToggle />
        <main id="top" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
