import type { StaticImageData } from "next/image";
import anpr from "@/assets/anpr.webp";
import attendance from "@/assets/attendance.webp";
import beetloop from "@/assets/beetloop.webp";
import cloud from "@/assets/cloud.webp";
import cogent from "@/assets/cogent.webp";
import dass from "@/assets/dass.webp";
import entitleguard from "@/assets/entitleguard.webp";
import healthcare from "@/assets/healthcare.webp";
import mirador from "@/assets/mirador.webp";
import plato from "@/assets/plato.webp";
import studyplaze from "@/assets/studyplaze.webp";
import talentflow from "@/assets/talentflow.webp";
import tamil from "@/assets/tamil.webp";
import toss from "@/assets/toss.webp";
import traqops from "@/assets/traqops.webp";
import twilio from "@/assets/twilio.webp";
import vidai from "@/assets/vidai.webp";
import vigilon from "@/assets/vigilon.webp";
import type { ProjectId } from "@/data/projects";

export const art: Record<ProjectId, { src: StaticImageData; alt: string }> = {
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
  talentflow: {
    src: talentflow,
    alt: "A resume on a monitor with a score ring and a checklist, beside a large tick",
  },
  attendance: {
    src: attendance,
    alt: "A camera and a hard hat before a screen that marks a face, a hard hat and a safety vest",
  },
  studyplaze: {
    src: studyplaze,
    alt: "A Class 10 Science video lesson on a screen, with an atom, books and a graduation cap",
  },
  vidai: {
    src: vidai,
    alt: "Six video thumbnails linked to a glowing cloud with an upload arrow",
  },
  cloud: {
    src: cloud,
    alt: "Three server racks connected to a cloud, with containers in front",
  },
  vigilon: {
    src: vigilon,
    alt: "An activity dashboard with a heatmap, above five linked figures",
  },
  dass: {
    src: dass,
    alt: "A portfolio page on a monitor, with a drawing tablet and colour swatches",
  },
  tamil: {
    src: tamil,
    alt: "A lit vanity mirror and a phone with a makeup studio's page, among cosmetics",
  },
  entitleguard: {
    src: entitleguard,
    alt: "Two buildings and a crane on a floor plan, behind a shield with a tick",
  },
  anpr: {
    src: anpr,
    alt: "A camera framing the number plate of a car at a raised barrier",
  },
};

/** Projects whose picture is a real screenshot, so the caption is left off. */
export const screenshots: readonly ProjectId[] = [];
