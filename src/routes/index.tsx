import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/portfolio/About";
import { Achievements } from "@/components/portfolio/Achievements";
import { Education } from "@/components/portfolio/Education";
import { Certifications } from "@/components/portfolio/Certifications";
import { Career } from "@/components/portfolio/Career";
import { Contact } from "@/components/portfolio/Contact";
import { Experience } from "@/components/portfolio/Experience";
import { Footer } from "@/components/portfolio/Footer";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sourabh Kumar | Operations & Supply Chain Portfolio" },
      {
        name: "description",
        content:
          "Explore Sourabh Kumar's journey in operations and supply chain management, including his MBA education, business experience, projects, certifications and career direction.",
      },
      { property: "og:title", content: "Sourabh Kumar | Operations & Supply Chain Portfolio" },
      {
        property: "og:description",
        content:
          "MBA candidate with business operations experience, focused on operations, supply chain management and continuous learning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[100] -translate-y-24 rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Achievements />
        <Career />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
