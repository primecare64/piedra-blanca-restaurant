(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '✕' : '☰';
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const dateInput = document.querySelector('[data-min-today]');
  if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);
  const filters = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('.menu-item[data-category]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('selected'));
    button.classList.add('selected');
    const filter = button.dataset.filter;
    items.forEach(item => item.hidden = filter !== 'all' && item.dataset.category !== filter);
  }));
  const form = document.querySelector('#reservation-form');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'Hello Piedra Blanca, I would like to make an enquiry.',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Preferred date: ${data.get('date')}`,
      `Preferred time: ${data.get('time')}`,
      `Guests: ${data.get('guests')}`,
      `Occasion: ${data.get('occasion')}`,
      data.get('notes') ? `Additional details: ${data.get('notes')}` : ''
    ].filter(Boolean).join('\n');
    const status = form.querySelector('.form-status');
    status.textContent = 'Your WhatsApp enquiry is ready. WhatsApp will open so you can review and send it.';
    window.open(`https://wa.me/254737190372?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
})();
