"use client";

import { Check, Copy, Download, Send, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { profile } from "@/data/resume";
import { onOpenContact } from "./contact-event";
import { SocialLinks } from "./SocialLinks";
import { WhatsAppLink } from "./whatsapp";

const OTHER = "Something else";
const topics = [...profile.openTo.map((role) => `${role} role`), OTHER];

type Errors = { name?: string; message?: string };
type Status = "idle" | "invalid" | "opened" | "copied" | "copy-failed";

export function ContactDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => onOpenContact(() => ref.current?.showModal()), []);
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      id="contact-dialog"
      aria-labelledby="dialog-contact-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="panel modal [--modal-width:58rem]"
    >
      <div className="grid min-h-full md:grid-cols-5">
        <div className="bg-[radial-gradient(90%_55%_at_0%_100%,#5a14e0,transparent),linear-gradient(160deg,#1b0c5a,#0a0826_70%)] p-6 pr-16 sm:p-8 md:col-span-2 md:pr-8">
          <h2
            id="dialog-contact-title"
            className="text-3xl font-bold tracking-tight"
          >
            Say hello
          </h2>
          <p className="mt-3 text-[#cfd0ea]">
            Write a message, or reach me directly by email or on WhatsApp.
          </p>
          <EmailAddress />
          <div className="mt-6">
            <p className="font-medium">{profile.whatsapp.display}</p>
            <WhatsAppLink className="mt-3">Chat on WhatsApp</WhatsAppLink>
          </div>
          <SocialLinks className="mt-6" />
          <a
            href={profile.resumePath}
            download
            className="text-link mt-5 inline-flex min-h-11 items-center gap-2 font-medium"
          >
            <Download size={18} aria-hidden="true" />
            Download CV
          </a>
        </div>
        <MessageForm />
      </div>
      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className="absolute right-3 top-3 grid size-11 place-items-center rounded-full border border-line bg-tile transition-colors hover:border-violet hover:bg-[#2a1466] sm:right-4 sm:top-4"
      >
        <X size={21} aria-hidden="true" />
      </button>
    </dialog>
  );
}

function EmailAddress() {
  const [copied, setCopied] = useState<boolean | null>(null);

  // "Copied" is only news for a moment.
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => setCopied(await copyText(profile.email));
  const [user, host] = profile.email.split("@");

  return (
    <div className="mt-6">
      <a
        href={`mailto:${profile.email}`}
        className="text-link wrap-anywhere font-medium tracking-tight"
      >
        {user}
        <wbr />@{host}
      </a>
      <button
        type="button"
        onClick={copy}
        className="button-line mt-4 flex min-h-11"
      >
        {copied ? (
          <Check size={18} aria-hidden="true" />
        ) : (
          <Copy size={18} aria-hidden="true" />
        )}
        {copied ? "Copied" : "Copy address"}
      </button>
      <span role="status" className={copied === false ? "mt-2 block" : "sr-only"}>
        {copied && "Email address copied."}
        {copied === false &&
          "Copying is blocked in this browser. Select the address instead."}
      </span>
    </div>
  );
}

/**
 * The fields are uncontrolled: text typed or restored before hydration stays.
 */
function MessageForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  /** Returns the finished message, or null after pointing at the first gap. */
  const compose = () => {
    const form = formRef.current;
    if (!form) return null;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const name = read("name");
    const message = read("message");
    const topic = read("topic");

    const found: Errors = {};
    if (!name) found.name = "Add your name.";
    if (!message) found.message = "Write a message.";
    setErrors(found);
    const first = found.name ? "name" : found.message ? "message" : null;
    if (first) {
      setStatus("invalid");
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return null;
    }
    return {
      body: `${message}\n\n${name}`,
      role: topic && topic !== OTHER ? topic : null,
      name,
    };
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const draft = compose();
    if (!draft) return;
    const subject = draft.role ?? `Message from ${draft.name}`;
    // RFC 6068 wants CRLF line breaks in a mailto body.
    const body = draft.body.replace(/\r?\n/g, "\r\n");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
  };

  const onCopy = async () => {
    const draft = compose();
    if (!draft) return;
    const text = draft.role
      ? `About: ${draft.role}\n\n${draft.body}`
      : draft.body;
    setStatus((await copyText(text)) ? "copied" : "copy-failed");
  };

  /** An edit makes the last status and that field's error out of date. */
  const onEdit = (event: React.FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus("idle");
  };

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      onChange={onEdit}
      aria-label="Write a message"
      className="p-6 sm:p-8 md:col-span-3"
    >
      <fieldset>
        <legend className="font-semibold">What is it about?</legend>
        <div className="mt-1">
          {topics.map((option) => (
            <label key={option} className="flex min-h-10 items-center gap-3">
              <input
                type="radio"
                name="topic"
                value={option}
                className="radio"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor={`${id}-name`} className="font-semibold">
          Your name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
          className="field"
        />
        {errors.name && (
          <p id={`${id}-name-error`} className="mt-1.5 text-[#ff9dbf]">
            {errors.name}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor={`${id}-message`} className="font-semibold">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          className="field resize-y"
        />
        {errors.message && (
          <p id={`${id}-message-error`} className="mt-1.5 text-[#ff9dbf]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="button-solid">
          <Send size={18} aria-hidden="true" />
          Open in email app
        </button>
        <button type="button" onClick={onCopy} className="button-line">
          Copy message
        </button>
      </div>
      <p className="mt-4 text-[0.9375rem] text-soft">
        Your email app sends the message. This site doesn&rsquo;t store it.
      </p>
      <p role="status" className="mt-2 min-h-[2lh] text-[0.9375rem]">
        {status === "invalid" &&
          Object.values(errors).filter(Boolean).join(" ")}
        {status === "opened" &&
          "Your email app should now have the draft. If nothing opened, copy the message instead."}
        {status === "copied" && `Message copied. Send it to ${profile.email}.`}
        {status === "copy-failed" &&
          "Copying is blocked in this browser. Select the text and copy it instead."}
      </p>
    </form>
  );
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
