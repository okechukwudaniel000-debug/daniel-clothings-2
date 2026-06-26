import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Inter, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daniel Clothings — Where Tradition Meets Modern Elegance",
  description:
    "Premium Nigerian fashion brand offering Ankara, Agbada, Senator, corporate suits and luxury women's wear. Crafted for confidence. Shop Daniel Clothings.",
  keywords:
    "Daniel Clothings, Nigerian fashion, Ankara, Agbada, Senator wear, luxury clothing Nigeria, corporate fashion, African fashion brand",
  authors: [{ name: "Daniel Clothings" }],
  creator: "Daniel Clothings",
  publisher: "Daniel Clothings",
  metadataBase: new URL("https://danielclothings.com"),
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://danielclothings.com",
    siteName: "Daniel Clothings",
    title: "Daniel Clothings — Where Tradition Meets Modern Elegance",
    description:
      "Premium Nigerian fashion brand offering Ankara, Agbada, Senator, corporate suits and luxury women's wear. Crafted for confidence.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Daniel Clothings — Premium Nigerian Fashion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Clothings — Where Tradition Meets Modern Elegance",
    description:
      "Daniel Clothings — Premium Nigerian Fashion. Ankara, Agbada, Senator, Corporate & Luxury Women's wear.",
    images: ["/og-image.jpg"],
    creator: "@danielclothings_",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const fontInter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const fontCinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  display: "swap",
});

const fontCormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const fontPlayfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const fontPoppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${fontInter.variable} ${fontCinzel.variable} ${fontCormorant.variable} ${fontPlayfair.variable} ${fontPoppins.variable}`}
    >
      <body className="bg-bg text-ink font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
