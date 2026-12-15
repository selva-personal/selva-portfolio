import portrait from "@/assets/portrait.webp";
import {
  awards,
  education,
  profile,
  projects,
  roles,
  skillGroups,
} from "@/data/resume";
import { absolute } from "./site";

const home = absolute("/");
const person = `${home}#person`;
const site = `${home}#website`;

/** Schema.org description of the page, taken from the resume and nothing else. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": site,
      url: home,
      name: profile.name,
      inLanguage: "en-IN",
      publisher: { "@id": person },
    },
    {
      "@type": "ProfilePage",
      "@id": `${home}#page`,
      url: home,
      name: `${profile.name}, ${profile.titles[0]}`,
      inLanguage: "en-IN",
      isPartOf: { "@id": site },
      mainEntity: { "@id": person },
    },
    {
      "@type": "Person",
      "@id": person,
      name: profile.name,
      url: home,
      image: absolute(portrait.src),
      jobTitle: profile.titles[0],
      description: `${profile.titles[0]} with ${profile.experience} of experience in web applications and enterprise software.`,
      email: `mailto:${profile.email}`,
      sameAs: [profile.linkedin, profile.github],
      address: {
        "@type": "PostalAddress",
        addressLocality: profile.location.split(",")[0],
        addressCountry: "IN",
      },
      worksFor: { "@type": "Organization", name: roles[0].company },
      alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
      award: [...awards],
      knowsAbout: skillGroups.flatMap((group) => [...group.items]),
    },
    {
      "@type": "ItemList",
      "@id": `${home}#projects`,
      name: "Selected projects",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: project.name,
          description: project.description,
          contributor: { "@id": person },
        },
      })),
    },
  ],
};
