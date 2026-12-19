import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteEffects from "@/components/SiteEffects";
import Tracking from "@/components/Tracking";
import { getContent } from "@/lib/content";

export default async function SiteLayout({ children }) {
  const content = await getContent();
  return (
    <>
      <Tracking
        connect={{
          pixelId: content.connect?.pixelId,
          googleId: content.connect?.googleId,
          searchConsole: content.connect?.searchConsole,
        }}
      />
      <SiteEffects />
      <Header nav={content.nav} site={content.site} />
      <main>{children}</main>
      <Footer footer={content.footer} site={content.site} />
    </>
  );
}
