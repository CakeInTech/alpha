import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "AlphacInc - Clearance & Forwarding Services",
  description:
    "Expert clearance & forwarding services that simplify international trade. Fast, reliable, and cost-effective solutions for your business needs.",
  icons: {
    // Standard favicons
    icon: [
      { url: "/Favicon%20Converter%20(1)/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/Favicon%20Converter%20(1)/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/Favicon%20Converter%20(1)/favicon.ico", rel: "shortcut icon" },
      { url: "/Favicon%20Converter%20(1)/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/Favicon%20Converter%20(1)/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    // Apple touch icon
    apple: "/Favicon%20Converter%20(1)/apple-touch-icon.png",
    // Web manifest
    other: [
      { rel: "manifest", url: "/Favicon%20Converter%20(1)/site.webmanifest" },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
