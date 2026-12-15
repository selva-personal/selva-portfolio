"use client";

import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import beetloop from "@/assets/beetloop.webp";
import cogent from "@/assets/cogent.webp";
import healthcare from "@/assets/healthcare.webp";
import mirador from "@/assets/mirador.webp";
import plato from "@/assets/plato.webp";
import toss from "@/assets/toss.webp";
import traqops from "@/assets/traqops.webp";
import twilio from "@/assets/twilio.webp";
import { projects, type ProjectId } from "@/data/resume";
import { SectionTitle } from "./SectionTitle";

type Project = (typeof projects)[number];

const art: Record<ProjectId, { src: StaticImageData; alt: string }> = {
  beetloop: {
    src: beetloop,
    alt: "A monitor showing an inventory dashboard, beside stacked parcels",
  },
  mirador: {
    src: mirador,
    alt: "A control room with screens of analysed video and charts",
  },
  twilio: {
    src: twilio,
    alt: "A phone on an AI voice call, between sound waves",
  },
  traqops: {
    src: traqops,
    alt: "A metro train running along a neon-lit track",
  },
  plato: {
    src: plato,
    alt: "A screen of reusable interface parts, between building blocks",
  },
  toss: {
    src: toss,
    alt: "A task board on a monitor, beside headphones and a parcel",
  },
  cogent: {
    src: cogent,
    alt: "A glowing sphere inside a network of connected points",
  },
  healthcare: {
    src: healthcare,
    alt: "A health dashboard with charts, beside capsules and a medical cross",
  },
};

/** Projects whose picture is a real screenshot, so the caption is left off. */
const screenshots: ProjectId[] = [];

const FEATURED = 4;

export function Projects() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const show = (project: Project) => {
    setShown(projects.indexOf(project));
    dialog.current?.showModal();
  };
  const cards = (list: readonly Project[]) => (
    <ul className="grid gap-4 md:grid-cols-2 xl:gap-5 min-[90rem]:grid-cols-4">
      {list.map((project) => (
        <Card key={project.id} project={project} onOpen={() => show(project)} />
      ))}
    </ul>
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="shell settle pt-12 lg:pt-14"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <SectionTitle id="projects-title">Featured projects</SectionTitle>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="more-projects"
          onClick={() => setOpen(!open)}
          className="group flex min-h-11 items-center gap-2 font-medium text-[#c58bff] hover:text-ink"
        >
          {open ? "Show fewer" : `View all ${projects.length} projects`}
          <ChevronDown
            size={19}
            aria-hidden="true"
            className="transition-transform duration-300 group-aria-expanded:rotate-180"
          />
        </button>
      </div>

      {cards(projects.slice(0, FEATURED))}
      <div id="more-projects" data-open={open} className="expander">
        <div>
          <div className="pt-4 xl:pt-5">{cards(projects.slice(FEATURED))}</div>
        </div>
      </div>

      <Details ref={dialog} shown={shown} onShow={setShown} />
    </section>
  );
}

/** The whole card is the target: the button's ::after covers it. */
function Card({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <li className="panel group relative flex min-w-0 gap-4 p-2 transition-[box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_1rem_3rem_-1rem_#5b3dff] has-focus-visible:shadow-[0_0_0_2px_#fff]">
      <div className="relative min-h-40 w-[37%] shrink-0 overflow-hidden rounded-xl">
        <Image
          src={art[project.id].src}
          alt={art[project.id].alt}
          fill
          sizes="(min-width: 90rem) 11rem, (min-width: 48rem) 18vw, 38vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-107"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col py-2.5 pr-2">
        <h3 className="text-lg font-semibold leading-snug tracking-tight">
          {project.name}
        </h3>
        <p className="mt-1 text-[0.9375rem] leading-snug text-soft">
          {project.summary}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <Tags project={project} />
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => {
              // Safari doesn't focus a clicked button, and closing returns here.
              event.currentTarget.focus();
              onOpen();
            }}
            className="button-line size-10 min-h-0 shrink-0 p-0 outline-none after:absolute after:inset-0 after:rounded-2xl"
          >
            <ArrowUpRight
              size={19}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:rotate-45"
            />
            <span className="sr-only">About {project.name}</span>
          </button>
        </div>
      </div>
    </li>
  );
}

function Tags({ project }: { project: Project }) {
  return (
    <ul aria-label="Topics" className="flex flex-wrap gap-1.5">
      {project.tags.map((tag, i) => (
        <li
          key={tag}
          className={`rounded-full px-2 py-1 text-xs font-medium leading-none ${
            i % 2
              ? "bg-[#0e3340] text-[#b5f0ff]"
              : "bg-[#17296e] text-[#d3dcff]"
          }`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

/** One dialog with every project in it, one of them showing. */
function Details({
  ref,
  shown,
  onShow,
}: {
  ref: React.RefObject<HTMLDialogElement | null>;
  shown: number;
  onShow: (index: number) => void;
}) {
  const close = () => ref.current?.close();
  const step = (by: number) => {
    onShow((shown + by + projects.length) % projects.length);
    ref.current?.scrollTo({ top: 0 });
  };
  const roundButton =
    "grid size-11 place-items-center rounded-full border border-line bg-tile transition-colors hover:border-violet hover:bg-[#2a1466]";

  return (
    <dialog
      ref={ref}
      aria-labelledby={`project-${projects[shown].id}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      className="panel modal [--modal-width:58rem]"
    >
      <div className="flex min-h-full flex-col p-5 sm:p-7">
        {projects.map((project, i) => (
          <article
            key={project.id}
            hidden={i !== shown}
            className="grid gap-x-9 gap-y-6 not-[[hidden]]:animate-[settle_0.4s_var(--ease-out)] md:grid-cols-2 [&[hidden]]:hidden"
          >
            <figure>
              <Image
                src={art[project.id].src}
                alt={art[project.id].alt}
                sizes="(min-width: 48rem) 26rem, 92vw"
                quality={90}
                className="h-auto w-full rounded-xl max-md:aspect-[4/3] max-md:object-cover"
              />
              {!screenshots.includes(project.id) && (
                <figcaption className="mt-2 text-sm text-soft">
                  Illustration, not a product screenshot.
                </figcaption>
              )}
            </figure>
            <div className="md:pr-12 md:pt-2">
              {project.current && (
                <p className="mb-3 w-fit rounded-full bg-[#0c3b2c] px-3 py-1 text-sm font-semibold text-[#8ff0c6]">
                  Current project
                </p>
              )}
              <h3
                id={`project-${project.id}`}
                className="text-3xl font-bold tracking-tight"
              >
                {project.name}
              </h3>
              {project.kind && (
                <p className="mt-1 text-lg font-medium text-[#c58bff]">
                  {project.kind}
                </p>
              )}
              <p className="mt-4 text-soft">{project.description}</p>
              <div className="mt-5">
                <Tags project={project} />
              </div>
            </div>
          </article>
        ))}

        <div className="mt-auto flex items-center justify-between gap-4 pt-7">
          <p aria-live="polite" className="text-soft">
            <span className="sr-only">{projects[shown].name}, </span>
            {shown + 1} of {projects.length}
          </p>
          <div className="flex gap-2.5">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => step(-1)}
              className={roundButton}
            >
              <ChevronLeft size={21} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => step(1)}
              className={roundButton}
            >
              <ChevronRight size={21} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className={`${roundButton} absolute right-3 top-3 sm:right-4 sm:top-4`}
      >
        <X size={21} aria-hidden="true" />
      </button>
    </dialog>
  );
}
