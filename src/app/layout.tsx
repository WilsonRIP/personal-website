import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "react-datepicker/dist/react-datepicker.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { WEBSITE_NAME } from "@/lib/types";
import { ThemeProvider } from "@/app/components/theme-provider";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Enhanced viewport configuration
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1315" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Enhanced metadata configuration
export const metadata: Metadata = {
  title: {
    template: `%s | ${WEBSITE_NAME}`,
    default: WEBSITE_NAME,
  },
  description: `Official website for ${WEBSITE_NAME}`,
  icons: {
    icon: "/icon.ico",
    apple: "/apple-touch-icon.png",
  },
  // Update with your actual domain when deploying
  metadataBase: new URL("https://example.com"),
  openGraph: {
    type: "website",
    siteName: WEBSITE_NAME,
    title: WEBSITE_NAME,
    description: `Official website for ${WEBSITE_NAME}`,
    images: [
      {
        url: "/icon.ico",
        width: 1200,
        height: 630,
        alt: WEBSITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: WEBSITE_NAME,
    description: `Official website for ${WEBSITE_NAME}`,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          storageKey="website-theme"
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <Navbar />
          <div id="main-content" className="flex flex-1 flex-col">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
