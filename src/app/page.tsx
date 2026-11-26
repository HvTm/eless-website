import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { ProjectFinder } from "@/components/ProjectFinder";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Services } from "@/components/Services";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { WhyEless } from "@/components/WhyEless";

export default function Home() {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-red px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-4 focus:right-4"
      >
        تخطَّ إلى المحتوى
      </a>
      <ScrollProgress />
      <div className="page-grid pointer-events-none fixed inset-0" aria-hidden="true" />
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <ProjectFinder />
        <About />
        <WhyEless />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </MotionProvider>
  );
}
