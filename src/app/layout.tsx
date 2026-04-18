import type { Metadata } from "next";
import { inter, bebasNeue } from "@/lib/fonts";
import GSAPProvider from "@/lib/gsap-provider";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import ScrollProgressBar from "@/components/layout/scroll-progress-bar";
import CustomCursor from "@/components/layout/custom-cursor";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "M & J Construction | Premium Stucco & EIFS Contractors",
    template: "%s | M & J Construction",
  },
  description:
    "Premium Stucco & EIFS contractors serving Alexandria, Arlington, Fairfax, and the DC Metro Area. 5-star rated with over a decade of excellence in exterior finishing. Call (571) 263-7138.",
  keywords: [
    "stucco contractor",
    "EIFS contractor",
    "Alexandria VA",
    "Northern Virginia",
    "exterior finishing",
    "stucco repair",
    "commercial stucco",
    "residential stucco",
  ],
  openGraph: {
    title: "M & J Construction | Premium Stucco & EIFS Contractors",
    description:
      "Crafted to Last. Built to Impress. Premium exterior finishing serving the DC Metro Area.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <GSAPProvider>
          <CustomCursor />
          <ScrollProgressBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </GSAPProvider>
      </body>
    </html>
  );
}
