"use client";

import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  categories,
  featured,
  projects,
  type Category,
  type Project,
  type ProjectId,
} from "@/data/projects";
import { SectionTitle } from "../SectionTitle";
import { FeaturedCard, ProjectCard } from "./cards";
import { ProjectDialog } from "./ProjectDialog";

type View = "Featured" | "All" | Category;

const strongest: readonly Project[] = featured.map(
  (id) => projects.find((project) => project.id === id)!,
);
const others: readonly Project[] = projects.filter(
  (project) => !featured.includes(project.id),
);
/** Strongest first, in every list. */
const ordered = [...strongest, ...others];

const inView = (view: View): readonly Project[] => {
  if (view === "Featured") return strongest;
  if (view === "All") return ordered;
  return ordered.filter((project) => project.categories.includes(view));
};

export function Projects() {
  const [view, setView] = useState<View>("Featured");
  const [shown, setShown] = useState<ProjectId>(featured[0]);
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const listed = inView(view);
  const filtered = view !== "Featured" && view !== "All";

  const open = (project: Project) => {
    setShown(project.id);
    dialog.current?.showModal();
  };

  const toggleAll = () => {
    if (view === "Featured") {
      flushSync(() => setView("All"));
      // The button moves below the new cards; the keyboard carries on at the first.
      list.current?.querySelector("button")?.focus({ preventScroll: true });
    } else {
      flushSync(() => setView("Featured"));
      section.current?.scrollIntoView({ behavior: "instant" });
      section.current
        ?.querySelector<HTMLElement>("ul button")
        ?.focus({ preventScroll: true });
    }
  };

  return (
    <section
      ref={section}
      id="projects"
      aria-labelledby="projects-title"
      className="shell settle pt-12 lg:pt-14"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <SectionTitle id="projects-title">{view} projects</SectionTitle>
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {(["All", ...categories] as const).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={view === name}
              onClick={() => setView(name)}
              className="chip"
            >
              {name}
              <span className="text-[0.8125rem] font-normal opacity-80">
                {inView(name).length}
              </span>
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">
        {view !== "Featured" && `Showing ${listed.length} projects.`}
      </p>

      <ul
        hidden={filtered}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-5 [&[hidden]]:hidden"
      >
        {strongest.map((project, i) => (
          <FeaturedCard
            key={project.id}
            project={project}
            lead={i < 2}
            onOpen={() => open(project)}
          />
        ))}
      </ul>

      {view !== "Featured" && (
        <ul
          key={view}
          ref={list}
          className={`grid gap-4 md:grid-cols-2 xl:gap-5 min-[90rem]:grid-cols-4 ${filtered ? "" : "mt-4 xl:mt-5"}`}
        >
          {(filtered ? listed : others).map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={() => open(project)}
            />
          ))}
        </ul>
      )}

      <div className="mt-7 flex justify-center">
        <button
          type="button"
          aria-expanded={view !== "Featured"}
          onClick={toggleAll}
          className={`group max-sm:w-full ${view === "Featured" ? "button-solid min-h-14 px-9 text-lg" : "button-line"}`}
        >
          {view === "Featured"
            ? `View all ${projects.length} projects`
            : "Show featured only"}
          <ChevronDown
            size={20}
            aria-hidden="true"
            className="transition-transform duration-300 group-aria-expanded:rotate-180"
          />
        </button>
      </div>

      <ProjectDialog
        ref={dialog}
        all={ordered}
        listed={listed}
        shown={shown}
        onShow={setShown}
      />
    </section>
  );
}
