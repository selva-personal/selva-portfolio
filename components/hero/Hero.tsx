import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import gemA from "@/assets/gem-a.webp";
import gemB from "@/assets/gem-b.webp";
import gemC from "@/assets/gem-c.webp";
import portrait from "@/assets/portrait.webp";
import { projects } from "@/data/projects";
import { awards, profile } from "@/data/resume";
import { ContactButton } from "../ContactButton";
import { SocialLinks } from "../SocialLinks";
import { HeroFrame } from "./HeroFrame";
import { Flare, LitPanel, RingBack, RingFront } from "./hero-art";
import s from "./hero.module.css";

const stats = [
  { value: profile.experience.replace(" years", ""), label: "Years of experience" },
  { value: String(projects.length), label: "Selected projects" },
  { value: String(awards.length), label: "Company awards" },
];

export function Hero() {
  const [first, last] = [profile.name.slice(0, 5), profile.name.slice(5)];

  return (
    <HeroFrame>
      <div className="shell relative">
        <div className={`inset ${s.copy}`}>
          <div className={s.words}>
            <p className="flex w-fit items-center gap-2.5 rounded-lg border border-[#20244f] bg-[#0b0e26]/80 px-3.5 py-2 text-[0.9375rem] font-medium">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full bg-[#14e08f] shadow-[0_0_0.625rem_#14e08f]"
              />
              {profile.titles[0]}
            </p>
            <h1 className="mt-5">
              <span className="block text-[clamp(1.625rem,1.2rem+1.1vw,2.25rem)] font-medium leading-tight">
                Hello, I&rsquo;m{" "}
              </span>
              <span className="mt-1 block text-name font-black tracking-[-0.035em]">
                <span className={s.first}>{first}</span>
                <span className={s.last}>{last}</span>
              </span>
            </h1>
            <p className="mt-4 max-w-[31ch] text-[clamp(1.25rem,1.05rem+0.6vw,1.5625rem)] font-medium leading-snug">
              Building scalable web applications and enterprise software
            </p>
            <p className="mt-3.5 max-w-[46ch] text-soft">
              {profile.experience} of experience with React.js, Next.js and
              TypeScript, backed by Java, Spring Boot and Node.js.
            </p>
            {/* Narrower on small phones, beside the floating WhatsApp button. */}
            <div className="mt-7 flex flex-wrap gap-3 max-[24rem]:pr-15 max-sm:*:flex-1 max-sm:*:whitespace-nowrap max-sm:*:px-3 sm:gap-3.5">
              <a href="#projects" className="button-solid">
                View my projects
                <ArrowRight size={19} aria-hidden="true" className="lean" />
              </a>
              <ContactButton className="button-line">
                <Mail size={19} aria-hidden="true" />
                Contact me
              </ContactButton>
            </div>
            <SocialLinks className="mt-5" />
          </div>
        </div>

        <div className={s.stage}>
          <div className={`${s.layer} ${s.glow}`} data-depth="far" />
          <div className={s.layer} data-depth="far">
            <Flare className={s.art} />
          </div>
          <div className={s.layer} data-depth="mid">
            <LitPanel className={s.art} />
          </div>
          <div className={s.layer} data-depth="near">
            <RingBack className={s.art} />
          </div>
          <div className={s.layer} data-depth="body">
            <Image
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              priority
              quality={90}
              sizes="(min-width: 93rem) 35rem, (min-width: 80rem) 38vw, (min-width: 64rem) 41vw, (min-width: 48rem) 47vw, min(90vw, 27rem)"
              className={s.portrait}
            />
          </div>
          <div className={s.layer} data-depth="near">
            <RingFront className={s.art} />
          </div>
          <div className={s.layer} data-depth="front">
            <Image src={gemB} alt="" sizes="5rem" className={s.gemA} />
            <Image src={gemA} alt="" sizes="5rem" className={s.gemB} />
            <Image src={gemC} alt="" sizes="5rem" className={s.gemC} />
          </div>
        </div>

        <dl className={`panel ${s.stats}`}>
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm leading-snug text-soft">
                {stat.label}
              </dt>
              <dd className="text-[1.75rem] font-bold leading-none tracking-tight">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </HeroFrame>
  );
}
