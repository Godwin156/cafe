export function initForms() {
  // Pre-select catering package from query string or card CTA click
  const packageSelect = document.querySelector('#catering-package');
  if (packageSelect) {
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get('package');
    if (pkg) packageSelect.value = pkg;

    document.querySelectorAll('[data-select-package]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-select-package');
        if (value) packageSelect.value = value;
      });
    });
  }

  // Generic validated client-side form handler
  document.querySelectorAll('[data-async-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const statusEl = form.querySelector('[data-form-status]');

      if (!form.checkValidity()) {
        form.reportValidity();
        if (statusEl) {
          statusEl.className = 'form-status is-error';
          statusEl.textContent = 'Please fill in all required fields before submitting.';
        }
        return;
      }

      const successMessage =
        form.getAttribute('data-success-message') ||
        'Thank you! We received your message and will reply within one business day.';

      if (statusEl) {
        statusEl.className = 'form-status is-success';
        statusEl.textContent = successMessage;
      }
      form.reset();
    });
  });
}
