import { About } from "@/components/About";
import { ContactDialog } from "@/components/ContactDialog";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/hero/Hero";
import { Projects } from "@/components/projects/Projects";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Skills } from "@/components/Skills";
import { FloatingWhatsApp } from "@/components/whatsapp";
import { structuredData } from "@/lib/structured-data";

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="button-solid fixed left-4 top-3 z-40 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <div className="shell relative z-10 grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] xl:gap-5">
          <About />
          <Skills />
        </div>
        <Projects />
        <Experience />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
      <ContactDialog />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
