import { Mail } from "lucide-react";
import { profile } from "@/data/resume";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";

/** Add a profile here and it appears in the hero and the contact dialog. */
export const socials = [
  { label: "GitHub", href: profile.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
] as const;

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-3.5 ${className}`}>
      {socials.map(({ label, href, Icon }) => {
        const external = href.startsWith("http");
        return (
          <li key={label}>
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noreferrer" })}
              className="grid size-11 place-items-center rounded-full border border-[#20224a] bg-tile transition-[background-color,border-color,box-shadow] duration-300 hover:border-violet hover:bg-[#2a1466] hover:shadow-[0_0_1.5rem_-0.25rem_#7a3bff]"
            >
              <Icon size={21} aria-hidden="true" />
              <span className="sr-only">
                {label}
                {external && " (opens in a new tab)"}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
