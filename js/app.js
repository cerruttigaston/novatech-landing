// Menu responsive
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  if (nav.style.display === 'flex') nav.style.display = 'none';
  else nav.style.display = 'flex';
});

// Formulario (validación mínima y feedback)
const form = document.getElementById('formulario');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('mensaje').value.trim();

  if (!name || !email || !message) {
    feedback.style.color = 'crimson';
    feedback.innerText = 'Por favor completa todos los campos.';
    return;
  }

  // Simulamos envío
  feedback.style.color = 'green';
  feedback.innerText = '¡Mensaje enviado correctamente! Gracias.';
  form.reset();
});// validación básica agregada
// validación básica agregada

