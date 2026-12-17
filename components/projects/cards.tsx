import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { art } from "./art";

type CardProps = { project: Project; onOpen: () => void };

/** The whole card is the target: the button's ::after covers it. */
const cover =
  "focus-visible:outline-hidden after:absolute after:inset-0 after:z-10 after:rounded-2xl";
const lift =
  "panel group relative isolate min-w-0 transition-[box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_1rem_3rem_-1rem_#5b3dff] has-focus-visible:shadow-[0_0_0_2px_#fff]";

/** A large picture on top. The first two also span two columns when wide. */
export function FeaturedCard({
  project,
  lead,
  onOpen,
}: CardProps & { lead: boolean }) {
  return (
    <li
      className={`${lift} flex flex-col overflow-hidden ${lead ? "xl:col-span-2" : ""}`}
    >
      <Picture
        project={project}
        sizes={
          lead
            ? "(min-width: 80rem) 50vw, (min-width: 48rem) 48vw, 92vw"
            : "(min-width: 80rem) 25vw, (min-width: 48rem) 48vw, 92vw"
        }
        className={`-z-10 mask-[linear-gradient(#000_68%,transparent)] ${
          lead ? "aspect-[16/10] xl:aspect-[2/1]" : "aspect-[5/4]"
        }`}
      />
      {project.current && (
        <p className="absolute right-4 top-4 rounded-full bg-[#0c3b2c] px-3 py-1 text-sm font-semibold text-[#8ff0c6]">
          Current project
        </p>
      )}
      {/* Not positioned, or the button would only cover the text. */}
      <div
        className={`-mt-7 flex flex-1 flex-col px-5 pb-5 ${lead ? "xl:-mt-12 xl:px-7 xl:pb-6" : ""}`}
      >
        <h3
          className={`font-bold leading-snug tracking-tight ${lead ? "text-2xl xl:text-[1.75rem]" : "text-xl"}`}
        >
          {project.name}
        </h3>
        <p className="mt-0.5 font-medium text-[#c58bff]">{project.kind}</p>
        <p className="mt-2.5 max-w-[62ch] text-soft">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-4 pt-5">
          <Tags items={project.tech.slice(0, lead ? 5 : 3)} />
          <DetailsButton
            name={project.name}
            onOpen={onOpen}
            className="inline-flex min-h-10 items-center gap-2 font-semibold"
          >
            View details
            <Arrow />
          </DetailsButton>
        </div>
      </div>
    </li>
  );
}

/** The picture beside the text, for the longer lists. */
export function ProjectCard({
  project,
  index,
  onOpen,
}: CardProps & { index: number }) {
  return (
    <li
      style={{ "--i": index } as React.CSSProperties}
      className={`${lift} arrive flex gap-4 p-2`}
    >
      <Picture
        project={project}
        sizes="(min-width: 90rem) 11rem, (min-width: 48rem) 18vw, 38vw"
        className="min-h-44 w-[36%] shrink-0 rounded-xl"
      />
      <div className="flex min-w-0 flex-1 flex-col py-2.5 pr-2">
        <h3 className="text-lg font-semibold leading-snug tracking-tight">
          {project.name}
        </h3>
        <p className="mt-0.5 text-[0.9375rem] font-medium leading-snug text-[#c58bff]">
          {project.kind}
        </p>
        <p className="mt-1.5 text-[0.9375rem] leading-snug text-soft">
          {project.summary}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <Tags items={project.tech.slice(0, 2)} />
          <DetailsButton
            name={project.name}
            onOpen={onOpen}
            className="shrink-0"
          >
            <span className="sr-only">View details</span>
            <Arrow />
          </DetailsButton>
        </div>
      </div>
    </li>
  );
}

function DetailsButton({
  name,
  onOpen,
  className,
  children,
}: {
  name: string;
  onOpen: () => void;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(event) => {
        // Safari doesn't focus a clicked button, and closing returns here.
        event.currentTarget.focus();
        onOpen();
      }}
      className={`${cover} ${className}`}
    >
      {children}
      <span className="sr-only"> of {name}</span>
    </button>
  );
}

function Arrow() {
  return (
    <span className="button-line grid size-10 min-h-0 place-items-center p-0">
      <ArrowUpRight
        size={19}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:rotate-45"
      />
    </span>
  );
}

/** Shimmers until the picture is there, then shows it. */
function Picture({
  project,
  sizes,
  className,
}: {
  project: Project;
  sizes: string;
  className: string;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      className={`relative overflow-hidden ${loaded ? "" : "skeleton"} ${className}`}
    >
      <Image
        src={art[project.id].src}
        alt={art[project.id].alt}
        fill
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className="object-cover object-[50%_25%] transition-transform duration-500 ease-out group-hover:scale-105"
      />
    </div>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
      {items.map((item, i) => (
        <li
          key={item}
          className={`rounded-full px-2.5 py-1 text-xs font-medium leading-none ${
            i % 2 ? "bg-[#0e3340] text-[#b5f0ff]" : "bg-[#17296e] text-[#d3dcff]"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
