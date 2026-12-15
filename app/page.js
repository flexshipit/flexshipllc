import Hero from "@/components/Hero";
import About from "@/components/About";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Blog from "@/components/Blog";
import Cta from "@/components/Cta";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <CaseStudies />
      <Testimonials />
      <Faq />
      <Blog />
      <Cta />
    </>
  );
}
