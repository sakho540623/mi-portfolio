// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.nav');
if (navToggleButton && navigation) {
  navToggleButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    navToggleButton.setAttribute('aria-expanded', String(isOpen));
  });
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    navigation?.classList.remove('open');
    navToggleButton?.setAttribute('aria-expanded', 'false');
  });
});

// Footer year
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

// Reservation form validation and feedback
const reservationForm = document.getElementById('reservationForm');
const messageP = document.querySelector('.form-message');

function setMessage(text, isError = false) {
  if (!messageP) return;
  messageP.textContent = text;
  messageP.style.color = isError ? '#ffb3a5' : '#b8b8c0';
}

if (reservationForm) {
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!(form instanceof HTMLFormElement)) return;

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const people = Number(data.get('people') || 0);
    const date = String(data.get('date') || '').trim();
    const time = String(data.get('time') || '').trim();

    if (!name || !email || !people || !date || !time) {
      setMessage('Por favor, completa todos los campos obligatorios.', true);
      return;
    }

    // Simple email check
    const emailOk = /.+@+.\..+/.test(email);
    if (!emailOk) {
      setMessage('Introduce un email válido.', true);
      return;
    }

    if (people < 1 || people > 20) {
      setMessage('El número de personas debe estar entre 1 y 20.', true);
      return;
    }

    setMessage('Enviando la reserva');

    // Simulate async confirmation
    setTimeout(() => {
      setMessage('¡Reserva confirmada! Te hemos enviado un email de confirmación.');
      form.reset();
    }, 900);
  });
}
