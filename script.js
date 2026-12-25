(() => {
  const nav = document.querySelector('.site-nav');
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = [...document.querySelectorAll('.site-nav a')];

  const closeMenu = () => {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !open);
    });
  }

  navLinks.forEach((link) => link.addEventListener('click', closeMenu));

  // Keep section content visible without scroll-triggered reveals.
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));

  // Project Details Modal
  const modal = document.querySelector('#project-modal');
  const modalTitle = document.querySelector('#modal-title');
  const modalType = document.querySelector('#modal-type');
  const modalDesc = document.querySelector('#modal-desc');
  const modalContrib = document.querySelector('#modal-contrib');
  const modalStack = document.querySelector('#modal-stack');

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.view-project-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!modal) return;
      modalTitle.textContent = btn.dataset.projectTitle || '';
      modalType.textContent = btn.dataset.projectType || '';
      modalDesc.textContent = btn.dataset.projectDesc || '';
      modalContrib.textContent = btn.dataset.projectContrib || '';
      const stack = (btn.dataset.projectStack || '').split(',').map((s) => s.trim()).filter(Boolean);
      modalStack.innerHTML = stack.map((item) => `<span>${item}</span>`).join('');
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      closeModal();
    }
  });

  // Contact Form Validation & Mailto Dispatch
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setError = (input, message) => {
    const label = input.closest('label');
    if (label) {
      const err = label.querySelector('.field-error');
      if (err) err.textContent = message;
    }
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  if (form && status) {
    form.querySelectorAll('input, textarea').forEach((input) => {
      input.addEventListener('input', () => setError(input, ''));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = form.elements.name;
      const email = form.elements.email;
      const message = form.elements.message;

      const validations = [
        [name, name.value.trim().length >= 2 ? '' : 'Please enter your name.'],
        [email, emailPattern.test(email.value.trim()) ? '' : 'Please enter a valid email address.'],
        [message, message.value.trim().length >= 10 ? '' : 'Please write at least 10 characters.']
      ];

      validations.forEach(([field, error]) => setError(field, error));
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) {
        status.textContent = 'Please check the highlighted fields and try again.';
        firstInvalid.focus();
        return;
      }

      const subject = encodeURIComponent(`Portfolio enquiry from ${name.value.trim()}`);
      const body = encodeURIComponent(
        `From: ${name.value.trim()}\nEmail: ${email.value.trim()}\n\n${message.value.trim()}`
      );
      status.textContent = 'Your email app should open with the message prepared. Please send it there; this form does not send email itself.';
      window.location.href = `mailto:rahulgosavi775@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  const yearEl = document.querySelector('#year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
