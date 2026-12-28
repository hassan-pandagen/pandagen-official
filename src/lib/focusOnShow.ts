/**
 * For a message that replaces what the visitor was using: a thank-you in place of a form, results in
 * place of a button. Put `ref={focusOnShow} tabIndex={-1}` on its heading or text. The page scrolls to
 * it, and keyboard and screen reader users carry on from there.
 *
 * 28 Dec 2026: without it, the contact page's thank-you sat above the screen on a phone, so a visitor
 * who had just sent their message saw no sign of it.
 */
export function focusOnShow(element: HTMLElement | null) {
  element?.focus();
}
