import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://wholisticpt.astralabs.store"),
  title: "Wholistic Physical Therapy · Brewster, NY & Midtown Manhattan",
  description:
    "Wholistic Physical Therapy, founded in 2002 by Scott van Niekerk, PT. One-on-one Myofascial Release physical therapy at 1591 Route 22, Brewster, NY and in Midtown Manhattan.",
  applicationName: "Wholistic Physical Therapy",
  keywords: [
    "physical therapy",
    "myofascial release",
    "Brewster NY",
    "Midtown Manhattan",
    "craniosacral therapy",
    "visceral manipulation",
    "Wholistic Physical Therapy",
  ],
  openGraph: {
    type: "website",
    title: "Wholistic Physical Therapy",
    description:
      "A Sacred space that treats the entire human being. One-on-one hours with a licensed Physical Therapist in Brewster, NY and Midtown Manhattan.",
    images: ["/assets/img/door-1400.webp"],
  },
  icons: {
    icon: "/assets/img/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#142a55",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;700;800&family=Open+Sans:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
