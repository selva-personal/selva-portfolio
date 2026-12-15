"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { opensDialog } from "@/lib/opens-dialog";
import { profile } from "@/data/resume";
import { Logo } from "./Logo";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

type SectionId = (typeof sections)[number]["id"];

export function SiteHeader() {
  const { current, scrolled, choose } = useCurrentSection();
  const menuRef = useRef<HTMLDialogElement>(null);

  // The menu button disappears on wide screens, so an open menu must too.
  useEffect(() => {
    const wide = matchMedia("(min-width: 64rem)");
    const close = () => {
      if (wide.matches) menuRef.current?.close();
    };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="fixed inset-x-0 top-0 z-30 border-b border-transparent transition-colors duration-300 data-[scrolled=true]:border-line data-[scrolled=true]:bg-bg/85 data-[scrolled=true]:backdrop-blur-lg"
    >
      <div className="shell">
        <div className="inset flex h-18 items-center justify-between gap-4">
          <Logo />

          <nav
            aria-label="Sections"
            className="isolate rounded-full border border-[#20224a] bg-[#07061a]/70 p-1.5 max-lg:hidden"
          >
            <ul className="flex">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={current === section.id ? "true" : undefined}
                    onClick={() => choose(section.id)}
                    className="relative flex min-h-10 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors before:absolute before:inset-0 before:-z-10 before:scale-90 before:rounded-full before:border before:border-[#7a3bff] before:bg-linear-to-b before:from-[#5f16e6] before:to-[#300b94] before:shadow-[0_0_1.5rem_-0.375rem_#7a3bff] before:opacity-0 before:transition-[opacity,scale] before:duration-300 hover:text-[#d9b8ff] aria-[current=true]:text-ink aria-[current=true]:before:scale-100 aria-[current=true]:before:opacity-100 forced-colors:aria-[current=true]:underline xl:px-5"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={profile.resumePath}
            download
            className="button-line min-h-11 text-[0.9375rem] max-lg:hidden"
          >
            <Download size={18} aria-hidden="true" />
            Download CV
          </a>

          <button
            type="button"
            {...opensDialog("menu")}
            onClick={() => menuRef.current?.showModal()}
            aria-haspopup="dialog"
            aria-label="Open menu"
            className="-mr-2.5 grid size-11 place-items-center rounded-full lg:hidden"
          >
            <Menu size={26} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="menu"
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-[radial-gradient(120%_60%_at_0%_100%,#4a12c8,transparent_70%)] bg-bg text-ink"
      >
        <div className="shell flex h-18 items-center justify-between">
          <p className="text-xl font-bold tracking-tight">{profile.name}</p>
          <button
            type="button"
            onClick={() => menuRef.current?.close()}
            aria-label="Close menu"
            className="-mr-2.5 grid size-11 place-items-center rounded-full"
          >
            <X size={26} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Menu" className="shell pt-4">
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={current === section.id ? "true" : undefined}
                  onClick={() => {
                    choose(section.id);
                    menuRef.current?.close();
                  }}
                  className="flex min-h-14 items-center gap-4 text-2xl font-semibold before:h-6 before:w-1.5 before:rounded-full before:bg-linear-to-b before:from-pink before:to-indigo before:opacity-0 aria-[current=true]:before:opacity-100"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resumePath}
            download
            className="button-solid mt-8 w-full"
          >
            <Download size={18} aria-hidden="true" />
            Download CV
          </a>
        </nav>
      </dialog>
    </header>
  );
}

/**
 * The section under the header. About and Skills sit side by side on wide
 * screens, so a clicked link keeps its highlight until the visitor scrolls.
 */
function useCurrentSection() {
  const [current, setCurrent] = useState<SectionId>("home");
  const [scrolled, setScrolled] = useState(false);
  const chosen = useRef(false);

  useEffect(() => {
    const update = () => {
      setScrolled(scrollY > 12);
      if (chosen.current) return;
      const atEnd =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      let found: SectionId = atEnd ? "contact" : "home";
      if (!atEnd) {
        let top = -Infinity;
        for (const { id } of sections) {
          const y = document.getElementById(id)?.getBoundingClientRect().top;
          // Strictly lower, so the first of two neighbours in a row wins.
          if (y !== undefined && y <= 160 && y > top + 1) {
            found = id;
            top = y;
          }
        }
      }
      setCurrent(found);
    };
    const release = () => {
      chosen.current = false;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    for (const type of ["wheel", "touchmove", "keydown"]) {
      addEventListener(type, release, { passive: true });
    }
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      for (const type of ["wheel", "touchmove", "keydown"]) {
        removeEventListener(type, release);
      }
    };
  }, []);

  const choose = (id: SectionId) => {
    chosen.current = true;
    setCurrent(id);
  };

  return { current, scrolled, choose };
}
