let clients = [];

const avatarColors = [
  '#3b82f6',
  '#8b5cf6',
  '#10b981',
  '#f59e0b',
  '#ef4444'
];

function getInitials(name) {

  return name
    .trim()
    .split(' ')
    .slice(0,2)
    .map(word => word[0]?.toUpperCase())
    .join('');
}

function getColor(name) {

  let hash = 0;

  for (let char of name) {
    hash = (hash * 31 + char.charCodeAt(0)) & 0xffff;
  }

  return avatarColors[Math.abs(hash) % avatarColors.length];
}

function showToast(message, error = false) {

  const toast = document.getElementById('toast');

  toast.textContent = message;

  toast.style.background = error
    ? 'linear-gradient(135deg,#ef4444,#dc2626)'
    : 'linear-gradient(135deg,#3b82f6,#8b5cf6)';

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function validateEmail(email) {

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function addClient() {

  const name = document.getElementById('inp-name').value.trim();

  const email = document.getElementById('inp-email').value.trim();

  const type = document.getElementById('inp-type').value;

  if (!name || !email || !type) {

    showToast('Completa todos los campos', true);

    return;
  }

  if (!validateEmail(email)) {

    showToast('Correo inválido', true);

    return;
  }

  clients.unshift({
    id: Date.now(),
    name,
    email,
    type
  });

  document.getElementById('inp-name').value = '';
  document.getElementById('inp-email').value = '';
  document.getElementById('inp-type').value = '';

  renderList();

  showToast('Cliente agregado correctamente');
}

function deleteClient(id) {

  clients = clients.filter(client => client.id !== id);

  renderList();

  showToast('Cliente eliminado');
}

function editClient(id) {

  const client = clients.find(c => c.id === id);

  if (!client) return;

  const newEmail = prompt(
    `Modificar correo de ${client.name}:`,
    client.email
  );

  if (newEmail === null) return;

  if (!validateEmail(newEmail)) {

    showToast('Correo inválido', true);

    return;
  }

  client.email = newEmail;

  renderList();

  showToast('Correo actualizado');
}

function renderList() {

  const query = document
    .getElementById('search-input')
    .value
    .toLowerCase();

  const filtered = clients.filter(client => {

    return (
      client.name.toLowerCase().includes(query) ||
      client.email.toLowerCase().includes(query)
    );
  });

  const table = document.getElementById('clients-table');

  const badge = document.getElementById('count-badge');

  badge.textContent = `${clients.length} clientes`;

  if (filtered.length === 0) {

    table.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">👥</div>
        <p>No hay resultados</p>
      </div>
    `;

    return;
  }

  table.innerHTML = filtered.map(client => `

    <div class="client-row">

      <div
        class="client-avatar"
        style="background:${getColor(client.name)}20;color:${getColor(client.name)}"
      >
        ${getInitials(client.name)}
      </div>

      <div class="client-info">
        <div><strong>${client.name}</strong></div>
        <div class="client-email">${client.email}</div>
      </div>

      <div class="client-actions">

        <button
          class="btn-edit"
          onclick="editClient(${client.id})"
          title="Editar correo"
        >
          ✏️
        </button>

        <button
          class="btn-del"
          onclick="deleteClient(${client.id})"
          title="Eliminar"
        >
          ✕
        </button>

      </div>

    </div>

  `).join('');
}

function sendMsg() {

  const name = document.getElementById('c-name').value.trim();

  const email = document.getElementById('c-email').value.trim();

  const message = document.getElementById('c-msg').value.trim();

  if (!name || !email || !message) {

    showToast('Completa el formulario', true);

    return;
  }

  if (!validateEmail(email)) {

    showToast('Correo inválido', true);

    return;
  }

  document.getElementById('c-name').value = '';

  document.getElementById('c-email').value = '';

  document.getElementById('c-msg').value = '';

  const success = document.getElementById('contact-success');

  success.style.display = 'block';

  setTimeout(() => {
    success.style.display = 'none';
  }, 3000);

  showToast('Mensaje enviado');
}

function runAI() {

  const messages = [
    '🤖 IA analizando datos...',
    '⚡ Automatización iniciada...',
    '📊 Predicción completada...',
    '🚀 Sistema inteligente activado...'
  ];

  const random = messages[Math.floor(Math.random() * messages.length)];

  showToast(random);
}

window.addEventListener('DOMContentLoaded', () => {
  renderList();
});