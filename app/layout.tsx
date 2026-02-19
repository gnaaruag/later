import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Later - Smart Task Reminders",
  description: "Never forget important tasks with smart notifications",
  manifest: "/manifest.json",
  themeColor: "#407088",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Later",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: "cover",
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
        <link rel="apple-touch-icon" href="/ios/180.png" />
      </head>
      <body className={`${ebGaramond.variable} antialiased`}>
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
