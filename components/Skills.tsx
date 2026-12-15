"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import laptop from "@/assets/laptop.webp";
import { skillGroups, topSkills } from "@/data/resume";
import { SectionTitle } from "./SectionTitle";

const total = skillGroups.reduce((sum, group) => sum + group.items.length, 0);

export function Skills() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        id="skills"
        aria-labelledby="skills-title"
        className="panel relative isolate overflow-clip"
      >
        <Image
          src={laptop}
          alt="A laptop whose screen reads: Turning ideas into reality"
          priority
          sizes="(min-width: 80rem) 40rem, 1px"
          className="absolute right-0 top-0 -z-10 h-full w-[38%] min-[90rem]:w-[44%] object-cover object-[68%_60%] mix-blend-screen mask-[linear-gradient(90deg,transparent,#000_30%),linear-gradient(#000_80%,transparent)] mask-intersect max-xl:hidden"
        />
        <div className="p-5 sm:p-7 xl:w-[69%] min-[90rem]:w-[64%]">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <SectionTitle id="skills-title">My skills</SectionTitle>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="all-skills"
              onClick={() => setOpen(!open)}
              className="group flex min-h-11 items-center gap-2 font-medium text-[#c58bff] hover:text-ink"
            >
              {open ? "Show fewer" : `View all ${total} skills`}
              <ChevronDown
                size={19}
                aria-hidden="true"
                className="transition-transform duration-300 group-aria-expanded:rotate-180"
              />
            </button>
          </div>
          <ul className="mt-4 grid gap-2.5 min-[22rem]:grid-cols-2 sm:grid-cols-5 min-[96rem]:gap-3">
            {topSkills.map((skill) => (
              <li
                key={skill.name}
                className="group flex items-center gap-2 rounded-xl border border-[#1d2045] bg-tile px-2.5 py-3 text-[0.9375rem] min-[24rem]:gap-3 min-[24rem]:px-3 sm:flex-col sm:justify-center sm:gap-2.5 sm:px-1 sm:py-4 sm:text-center xl:text-sm min-[96rem]:text-[0.9375rem] font-medium leading-tight tracking-tight transition-[border-color,background-color,box-shadow] duration-300 hover:border-violet hover:bg-[#1c1747] hover:shadow-[0_0_1.75rem_-0.5rem_#7a3bff]"
              >
                <Image
                  src={`/icons/${skill.icon}.svg`}
                  alt=""
                  width={36}
                  height={36}
                  unoptimized
                  className="size-7 sm:size-9 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110"
                />
                {skill.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Its own row, so opening it leaves the two panels above alone. */}
      <div
        id="all-skills"
        data-open={open}
        className="expander -mt-4 xl:col-span-2 xl:-mt-5"
      >
        <div>
          <dl className="panel mt-4 grid gap-x-8 gap-y-6 p-6 sm:grid-cols-2 sm:p-7 xl:mt-5 xl:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.name}>
                <dt className="font-semibold">{group.name}</dt>
                <dd className="mt-1 text-soft">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}
