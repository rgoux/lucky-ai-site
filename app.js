function setActiveNav() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav]').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });
}

function wireContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name=name]').value.trim();
    const email = form.querySelector('[name=email]').value.trim();
    const company = form.querySelector('[name=company]').value.trim();
    const message = form.querySelector('[name=message]').value.trim();

    const subject = encodeURIComponent('Lucky AI — Inquiry');
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\n\nMessage:\n${message}\n`
    );

    // Update this email to the real inbox once you have one.
    const to = 'hello@luckyai.example';

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

setActiveNav();
wireContactForm();
