import { Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteEffects from "@/components/SiteEffects";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${site.legalName}`,
  },
  description: site.description,
  icons: { icon: "/images/logo-icon.svg" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.legalName,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full">
        <SiteEffects />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
