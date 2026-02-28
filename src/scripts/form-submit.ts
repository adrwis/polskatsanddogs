import { isBot } from './anti-bot';

/** Enhance form fields with aria-invalid toggling for accessibility (WCAG 3.3.1) */
export function enhanceFormA11y(form: HTMLFormElement): void {
  const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input:not([type="hidden"]):not([type="checkbox"]), textarea');
  fields.forEach((field) => {
    const errId = `${field.id}-error`;
    let errEl = document.getElementById(errId);
    if (!errEl) {
      errEl = document.createElement('span');
      errEl.id = errId;
      errEl.className = 'k-field-error';
      errEl.setAttribute('role', 'alert');
      field.parentElement?.appendChild(errEl);
    }
    field.setAttribute('aria-describedby', errId);
    field.setAttribute('aria-invalid', 'false');

    field.addEventListener('invalid', (e) => {
      e.preventDefault();
      field.setAttribute('aria-invalid', 'true');
      errEl!.textContent = field.validationMessage;
    });
    field.addEventListener('input', () => {
      if (field.validity.valid) {
        field.setAttribute('aria-invalid', 'false');
        errEl!.textContent = '';
      }
    });
  });
}

/** Restore bot token after form.reset() clears hidden fields */
function restoreBotToken(form: HTMLFormElement): void {
  const token = (window as any)._botToken;
  if (token) {
    const el = form.querySelector<HTMLInputElement>('input[name="_botcheck"]');
    if (el) el.value = token;
  }
}

interface SubmitTranslations {
  botSuccess: string;
  sending: string;
  success: string;
  error: string;
}

interface SubmitOptions {
  onSuccess?: () => void;
}

export async function handleFormSubmit(
  form: HTMLFormElement,
  statusEl: HTMLElement,
  t: SubmitTranslations,
  options?: SubmitOptions,
): Promise<void> {
  const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
  const originalBtnText = submitBtn.textContent;

  if (isBot(form)) {
    statusEl.classList.remove('error'); statusEl.classList.add('success');
    statusEl.textContent = t.botSuccess;
    statusEl.setAttribute('tabindex', '-1');
    statusEl.focus();
    form.reset();
    restoreBotToken(form);
    return;
  }

  statusEl.classList.remove('success', 'error');
  statusEl.textContent = '';
  submitBtn.disabled = true;
  submitBtn.textContent = t.sending;

  try {
    const formData = new FormData(form);
    const jsonData: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (key !== '_botcheck' && key !== '_honeypot') jsonData[key] = value.toString();
    });

    const response = await fetch(form.action, {
      method: 'POST',
      body: JSON.stringify(jsonData),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    });

    if (response.ok) {
      statusEl.classList.remove('error'); statusEl.classList.add('success');
      statusEl.textContent = t.success;
      statusEl.setAttribute('tabindex', '-1');
      statusEl.focus();
      form.reset();
      restoreBotToken(form);
      options?.onSuccess?.();
    } else {
      throw new Error('Submission failed');
    }
  } catch {
    statusEl.classList.remove('success'); statusEl.classList.add('error');
    statusEl.textContent = t.error;
    statusEl.setAttribute('tabindex', '-1');
    statusEl.focus();
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalBtnText;
  }
}
