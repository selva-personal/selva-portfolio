const EVENT = "contact:open";

/** Opens the message dialog from any button on the page. */
export function openContact() {
  window.dispatchEvent(new Event(EVENT));
}

export function onOpenContact(handler: () => void) {
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
