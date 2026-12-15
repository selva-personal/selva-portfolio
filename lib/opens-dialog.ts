/**
 * Lets the browser itself open a dialog from a button, so a tap that lands
 * before the page's script has loaded still works. Browsers without support
 * ignore it, and the button's click handler does the job.
 */
export const opensDialog = (id: string) => ({
  command: "show-modal",
  commandfor: id,
});
