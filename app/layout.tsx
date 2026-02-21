import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://dashio-viraatdas-projects.vercel.app"),
  title: "DashIO",
  description: "Ambient dashboard with flip clock, SF news, and Hacker News",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "DashIO",
  },
  openGraph: {
    title: "DashIO",
    description: "Ambient dashboard with flip clock, SF news, and Hacker News",
    siteName: "DashIO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DashIO",
    description: "Ambient dashboard with flip clock, SF news, and Hacker News",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
