import { Plus_Jakarta_Sans } from "next/font/google";
import { getContent } from "@/lib/content";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

function resolveFavicon(site) {
  const favicon = String(site.favicon || "");
  const logo = String(site.logo || "");
  if (!favicon || favicon === logo || /(?:^|\/)logo\.png(?:$|\?)/i.test(favicon)) {
    return "/images/favicon.png";
  }
  return favicon;
}

export async function generateMetadata() {
  const { site, connect } = await getContent();
  return {
    metadataBase: new URL(site.url),
    title: {
      default: site.title,
      template: `%s · ${site.legalName}`,
    },
    description: site.description,
    icons: {
      icon: [
        { url: resolveFavicon(site), type: "image/png" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: "/images/apple-icon.png",
    },
    verification: connect?.searchConsole ? { google: connect.searchConsole } : undefined,
    openGraph: {
      title: site.title,
      description: site.description,
      url: site.url,
      siteName: site.legalName,
      locale: "en_US",
      type: "website",
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
