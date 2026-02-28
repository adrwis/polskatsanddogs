/**
 * Shared anti-bot utilities for forms.
 * Honeypot field + JS token + timing check.
 */

/** Initialize anti-bot tokens on all forms (called once per page load) */
export function initAntiBot(): void {
  if (typeof (window as any)._formLoadTime === 'undefined') {
    (window as any)._formLoadTime = Date.now();
    (window as any)._botToken = 'human-' + Math.random().toString(36).slice(2);
    document.querySelectorAll<HTMLInputElement>('input[name="_botcheck"]').forEach(el => {
      el.value = (window as any)._botToken;
    });
  }
}

/** Check if form submission is from a bot */
export function isBot(form: HTMLFormElement): boolean {
  const honeypot = form.querySelector<HTMLInputElement>('input[name="_honeypot"]');
  if (honeypot && honeypot.value) return true;
  const token = form.querySelector<HTMLInputElement>('input[name="_botcheck"]');
  if (!token || !token.value.startsWith('human-')) return true;
  if (Date.now() - (window as any)._formLoadTime < 3000) return true;
  return false;
}
