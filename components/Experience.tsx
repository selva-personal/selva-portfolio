import { Award, GraduationCap } from "lucide-react";
import { awards, contributions, education, roles } from "@/data/resume";
import { SectionTitle } from "./SectionTitle";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="shell pt-14 lg:pt-20"
    >
      <SectionTitle id="experience-title">Experience</SectionTitle>

      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <ol className="relative space-y-5 pl-8 before:absolute before:bottom-6 before:left-[0.5625rem] before:top-6 before:w-0.5 before:rounded-full before:bg-linear-to-b before:from-pink before:via-indigo before:to-[#1b2a7a] sm:pl-11 sm:before:left-[0.8125rem]">
          {roles.map((role, i) => (
            <li key={role.id} className="panel settle relative p-6 sm:p-7">
              <span
                aria-hidden="true"
                className={`absolute -left-8 top-8 size-5 rounded-full border-[5px] border-bg sm:-left-11 sm:size-7 sm:border-[7px] ${
                  i === 0
                    ? "bg-pink shadow-[0_0_0_2px_#d95cff,0_0_1.5rem_#d95cff]"
                    : "bg-[#6a5bff] shadow-[0_0_0_2px_#4a3bd0]"
                }`}
              />
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <div>
                  <h3 className="text-xl font-semibold leading-snug tracking-tight">
                    {role.title}
                  </h3>
                  <p className="mt-0.5 font-medium text-[#c58bff]">
                    {role.company}
                  </p>
                </div>
                <p className="text-soft sm:text-right">
                  <span className="whitespace-nowrap font-medium text-ink">
                    {role.period}
                  </span>
                  <br />
                  {role.location}
                </p>
              </div>
              <ul className="mt-4 max-w-[76ch] list-disc space-y-1.5 pl-5 text-soft marker:text-violet">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="grid content-start gap-5 sm:max-lg:grid-cols-2">
          <section
            aria-labelledby="education-title"
            className="panel settle p-6 sm:p-7"
          >
            <h3
              id="education-title"
              className="flex items-center gap-3 text-xl font-semibold tracking-tight"
            >
              <GraduationCap
                size={24}
                aria-hidden="true"
                className="text-[#c58bff]"
              />
              Education
            </h3>
            <p className="mt-4 font-medium">{education.degree}</p>
            <p className="text-soft">
              {education.school},{" "}
              <span className="whitespace-nowrap">{education.period}</span>
            </p>
          </section>

          <section
            aria-labelledby="awards-title"
            className="panel settle p-6 sm:p-7"
          >
            <h3
              id="awards-title"
              className="flex items-center gap-3 text-xl font-semibold tracking-tight"
            >
              <Award
                size={24}
                aria-hidden="true"
                className="text-[#c58bff]"
              />
              Awards
            </h3>
            <ul className="mt-4 space-y-1.5">
              {awards.map((award) => (
                <li key={award}>{award}</li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="contributions-title"
            className="panel settle p-6 sm:max-lg:col-span-2 sm:p-7"
          >
            <h3
              id="contributions-title"
              className="text-xl font-semibold tracking-tight"
            >
              Technical contributions
            </h3>
            <ul className="mt-4 space-y-3">
              {contributions.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-[#4a3bd0] pl-4 text-soft"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
