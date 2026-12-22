import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://khaliletanamoh.com"),
  title: { default: "Khalil Etana | Engineer & Full-Stack Developer", template: "%s | Khalil Etana" },
  description: "Portfolio of Khalil Etana, an Industrial Engineering student and full-stack developer working with Python, C++, and web technologies.",
  applicationName: "Khalil Etana Portfolio",
  authors: [{ name: "Khalil Etana" }],
  creator: "Khalil Etana",
  keywords: ["Khalil Etana", "Industrial Engineering", "Full-Stack Web Developer", "Python", "C++", "Ethiopia"],
  openGraph: { type: "website", locale: "en_US", url: "https://khaliletanamoh.com", siteName: "Khalil Etana", title: "Khalil Etana | Engineer & Full-Stack Developer", description: "Explore Khalil Etana’s engineering background, software projects, and technical interests." },
  twitter: { card: "summary_large_image", title: "Khalil Etana | Portfolio", description: "Industrial Engineering student and full-stack developer." },
  robots: { index: true, follow: true },
  icons: { icon: "/images/favicon.ico" },
};

export const viewport = { width: "device-width", initialScale: 1 };

const themeScript = `try { var t = localStorage.getItem('portfolio-theme'); document.documentElement.dataset.theme = t === 'light' ? 'light' : 'dark'; } catch (_) { document.documentElement.dataset.theme = 'dark'; }`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
        {process.env.VERCEL === "1" && <SpeedInsights />}
      </body>
    </html>
  );
}
