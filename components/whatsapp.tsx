import { profile } from "@/data/resume";
import { WhatsAppIcon } from "./brand-icons";

const { href, message } = profile.whatsapp;
const link = {
  href: `${href}?text=${encodeURIComponent(message)}`,
  target: "_blank",
  rel: "noreferrer",
};

/** Opens a chat in a new tab with the first message already written. */
export function WhatsAppLink({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a {...link} className={`button-whatsapp ${className}`}>
      <WhatsAppIcon size={21} />
      <span>
        {children}
        <span className="sr-only"> (opens WhatsApp in a new tab)</span>
      </span>
    </a>
  );
}

/**
 * Stays in the corner while the page scrolls, just above the badge Netlify
 * puts there. The label slides out on hover and focus.
 */
export function FloatingWhatsApp() {
  return (
    <aside aria-label="WhatsApp">
      <a
        {...link}
        className="button-whatsapp group fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-4 z-20 h-14 min-w-14 gap-0 px-3.5 py-0"
      >
        <WhatsAppIcon size={27} className="shrink-0" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity,padding] duration-300 ease-out group-hover:max-w-48 group-hover:pl-2.5 group-hover:opacity-100 group-focus-visible:max-w-48 group-focus-visible:pl-2.5 group-focus-visible:opacity-100">
          Chat on WhatsApp
        </span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </aside>
  );
}
