import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import leaning from "@/assets/leaning.webp";
import { profile } from "@/data/resume";
import { ContactButton } from "./ContactButton";
import { socials } from "./SocialLinks";
import { WhatsAppLink } from "./whatsapp";

/** The contact banner and the footer share one sweep of light. */
export function SiteFooter() {
  return (
    <div className="relative isolate mt-16 overflow-x-clip lg:mt-24 xl:mt-36">
      <Hill />
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="border-y border-line bg-[linear-gradient(90deg,transparent_38%,#1a0a5c_70%,#1b12a0)]"
      >
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-6 py-8 sm:py-7 md:flex-nowrap">
          <div className="flex items-center gap-5 md:mx-auto md:pl-[10%] xl:pl-[13%]">
            {/* Stands on the banner's lower edge, head and shoulders above it. */}
            <div className="relative -mb-7 -mt-32 mr-3 shrink-0 self-end before:absolute before:-inset-x-20 before:-top-10 before:bottom-0 before:-z-10 before:bg-[radial-gradient(closest-side,#5a24f0b3,#3a17b84d_55%,transparent)] max-xl:hidden">
              <Image
                src={leaning}
                alt={`${profile.name}, leaning back with a hand in a pocket`}
                sizes="9rem"
                quality={90}
                className="h-60 w-auto"
              />
            </div>
            <span
              aria-hidden="true"
              className="grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-[#b43bff] to-[#4a1ff0] shadow-[0_0_2rem_-0.25rem_#7a3bff]"
            >
              <Mail size={27} />
            </span>
            <div>
              <h2
                id="contact-title"
                className="text-title font-bold tracking-tight"
              >
                Let&rsquo;s work together
              </h2>
              <p className="mt-0.5 max-w-[52ch] text-[#cfd0ea]">
                I&rsquo;m open to {profile.openTo[0]} and {profile.openTo[1]}{" "}
                roles, preferably in {profile.location}. Have a project in
                mind? Message me on WhatsApp at{" "}
                <span className="whitespace-nowrap">
                  {profile.whatsapp.display}
                </span>
                .
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-3 max-md:w-full min-[100rem]:flex-row">
            <WhatsAppLink>Let&rsquo;s Discuss Your Project</WhatsAppLink>
            <ContactButton className="button-line">
              Say hello
              <ArrowRight size={19} aria-hidden="true" className="lean" />
            </ContactButton>
          </div>
        </div>
      </section>

      {/* The space below and at the right is for the WhatsApp button and the
          badge Netlify adds, so neither covers a link. */}
      <footer className="shell pb-18 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pr-16">
          <p className="[text-shadow:0_0_0.5rem_#03020f]">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
          <ul className="flex flex-wrap gap-x-7">
            {socials.map(({ label, href }) => {
              const external = href.startsWith("http");
              return (
                <li key={label}>
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noreferrer" })}
                    className="flex min-h-11 items-center hover:text-[#d9b8ff]"
                  >
                    {label}
                    {external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </footer>
    </div>
  );
}

function Hill() {
  return (
    <svg
      viewBox="0 0 270 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute bottom-0 left-0 -z-10 h-full w-[max(17vw,11rem)] overflow-visible max-sm:h-2/5 max-sm:w-3/5"
    >
      <defs>
        <linearGradient id="hill" x1="0" y1="0" x2="0.5" y2="1">
          <stop stopColor="#7a22ff" />
          <stop offset="0.45" stopColor="#4a0fd0" />
          <stop offset="1" stopColor="#12043c" />
        </linearGradient>
        <linearGradient id="hill-edge" x1="0" x2="1">
          <stop stopColor="#e07bff" />
          <stop offset="0.5" stopColor="#a24bff" />
          <stop offset="1" stopColor="#5b3dff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 2C62 -6 112 22 158 52C196 77 228 92 270 100H0Z"
        fill="url(#hill)"
      />
      <path
        d="M0 2C62 -6 112 22 158 52C196 77 228 92 270 100"
        fill="none"
        stroke="url(#hill-edge)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
