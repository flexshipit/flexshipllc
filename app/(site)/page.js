import Hero from "@/components/Hero";
import About from "@/components/About";
import Process from "@/components/Process";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Blog from "@/components/Blog";
import Cta from "@/components/Cta";
import { getContent } from "@/lib/content";

export default async function Home() {
  const content = await getContent();
  return (
    <>
      <Hero hero={content.hero} sectors={content.sectors} />
      <About about={content.about} team={content.team} />
      <Process process={content.process} />
      <CaseStudies cases={content.cases} categories={content.categories} heading={content.workPage.homeHeading} />
      <Testimonials testimonials={content.testimonials} />
      <Faq faqs={content.faqs} faqSection={content.faqSection} />
      <Blog posts={content.posts} blogSection={content.blogSection} />
      <Cta heading={content.cta.heading} button={content.cta.button} />
    </>
  );
}
