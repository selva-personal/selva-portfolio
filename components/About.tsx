import { ArrowRight } from "lucide-react";
import Image from "next/image";
import code from "@/assets/code.webp";
import { profile } from "@/data/resume";
import { SectionTitle } from "./SectionTitle";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="panel flex items-center overflow-clip max-sm:flex-col"
    >
      {/* Its black background drops out, so the glow lies on the panel. */}
      <Image
        src={code}
        alt=""
        sizes="(min-width: 40rem) 15rem, 16rem"
        className="w-[41%] shrink-0 self-center sm:max-xl:w-60 xl:-ml-2 xl:-mr-3 mix-blend-screen mask-[radial-gradient(closest-side,#000_72%,transparent)] max-sm:-mb-4 max-sm:w-64"
      />
      <div className="py-7 pr-7 max-sm:px-6 max-sm:pt-0 sm:max-xl:pl-4 xl:pl-2">
        <SectionTitle id="about-title">About me</SectionTitle>
        <p className="mt-4 max-w-[62ch] text-soft">
          I&rsquo;m a {profile.titles[0]} who builds responsive, scalable web
          applications and enterprise software, from reusable components to
          dynamic dashboards and complete business workflows.
        </p>
        <a href="#experience" className="button-line mt-5 min-h-11">
          See my experience
          <ArrowRight size={18} aria-hidden="true" className="lean" />
        </a>
      </div>
    </section>
  );
}
