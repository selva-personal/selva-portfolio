import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import Image from "next/image";
import type { Project, ProjectId } from "@/data/projects";
import { art, screenshots } from "./art";
import { Tags } from "./cards";

const roundButton =
  "grid size-11 place-items-center rounded-full border border-line bg-tile transition-colors hover:border-violet hover:bg-[#2a1466]";

/** One dialog holding every project. The arrows step through `listed` only. */
export function ProjectDialog({
  ref,
  all,
  listed,
  shown,
  onShow,
}: {
  ref: React.RefObject<HTMLDialogElement | null>;
  all: readonly Project[];
  listed: readonly Project[];
  shown: ProjectId;
  onShow: (id: ProjectId) => void;
}) {
  const at = listed.findIndex((project) => project.id === shown);
  const close = () => ref.current?.close();
  const step = (by: number) => {
    // A link in the project that is about to be hidden would take the focus with it.
    if (document.activeElement?.closest("article")) {
      ref.current?.querySelector("button")?.focus();
    }
    onShow(listed[(at + by + listed.length) % listed.length].id);
    ref.current?.scrollTo({ top: 0 });
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={`project-${shown}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      className="panel modal [--modal-width:62rem]"
    >
      {/* First, because a dialog opens scrolled to its first button. */}
      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className={`${roundButton} absolute right-3 top-3 z-10 sm:right-4 sm:top-4`}
      >
        <X size={21} aria-hidden="true" />
      </button>
      <div className="flex min-h-full flex-col p-5 sm:p-7">
        {all.map((project) => (
          <Details key={project.id} project={project} hidden={project.id !== shown} />
        ))}

        <div className="mt-auto flex items-center justify-between gap-4 pt-7">
          <p aria-live="polite" className="text-soft">
            <span className="sr-only">{listed[at]?.name}, </span>
            {at + 1} of {listed.length}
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
    </dialog>
  );
}

function Details({ project, hidden }: { project: Project; hidden: boolean }) {
  return (
    <article
      hidden={hidden}
      className="grid items-start gap-x-9 gap-y-6 not-[[hidden]]:animate-[settle_0.4s_var(--ease-out)] md:grid-cols-2 [&[hidden]]:hidden"
    >
      <figure>
        <Image
          src={art[project.id].src}
          alt={art[project.id].alt}
          sizes="(min-width: 48rem) 28rem, 92vw"
          quality={90}
          className="h-auto w-full rounded-xl max-md:aspect-[4/3] max-md:object-cover"
        />
        {!screenshots.includes(project.id) && (
          <figcaption className="mt-2 text-sm text-soft">
            Illustration, not a product screenshot.
          </figcaption>
        )}
      </figure>
      <div className="md:pt-2">
        {project.current && (
          <p className="mb-3 w-fit rounded-full bg-[#0c3b2c] px-3 py-1 text-sm font-semibold text-[#8ff0c6]">
            Current project
          </p>
        )}
        <h3
          id={`project-${project.id}`}
          className="text-3xl font-bold leading-tight tracking-tight md:pr-12"
        >
          {project.name}
        </h3>
        <p className="mt-1.5 text-lg font-medium leading-snug text-[#c58bff]">
          {project.kind}
        </p>
        <p className="mt-4 text-soft">{project.description}</p>
        {project.highlights && (
          <ul className="mt-4 list-disc space-y-1 pl-5 text-soft marker:text-violet">
            {project.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <div className="mt-5">
          <Tags items={project.tech} />
        </div>
        {project.links && (
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
            {project.links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-link inline-flex min-h-11 items-center gap-2 font-medium"
              >
                {label}
                <ExternalLink size={17} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}
