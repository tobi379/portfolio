import { Header } from "@/components/header";
import { Hero } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { OtherWork } from "@/components/sections/other-work";
import { Skills } from "@/components/sections/skills";
import { About } from "@/components/sections/about";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div id="top">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <FeaturedProjects />
        <OtherWork />
        <Skills />
        <About />
      </main>
      <Footer />
    </div>
  );
}
