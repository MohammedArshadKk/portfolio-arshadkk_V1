import { Suspense } from "react";
import type { Metadata } from "next";
import "@fontsource-variable/antonio";
import "@fontsource-variable/inter";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Navigation, ScrollEngine, ThemeToggle } from "@/components/interaction";
import { Footer } from "@/components/sections";
import { profile } from "@/content";

export const metadata: Metadata = {
  title: { default: `${profile.name} | ${profile.title}`, template: `%s | ${profile.name}` },
  description: profile.intro,
  robots: { index: !!process.env.SITE_URL },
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
