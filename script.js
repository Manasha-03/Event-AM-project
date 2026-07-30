// In-memory storage of registrations (resets on page reload)
let registrations = [];
let idCounter = 1;

const form = document.getElementById('regForm');
const tableBody = document.getElementById('tableBody');
const emptyMsg = document.getElementById('emptyMsg');
const countBadge = document.getElementById('countBadge');
const searchInput = document.getElementById('search');
const emailError = document.getElementById('emailError');

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const rollno = document.getElementById('rollno').value.trim();
  const email = document.getElementById('email').value.trim();
  const department = document.getElementById('department').value;
  const event = document.getElementById('event').value;

  if (!isValidEmail(email)) {
    emailError.style.display = 'block';
    return;
  }
  emailError.style.display = 'none';

  // Prevent duplicate registration for the same event by same roll number
  const duplicate = registrations.find(r => r.rollno === rollno && r.event === event);
  if (duplicate) {
    alert('This student is already registered for this event!');
    return;
  }

  registrations.push({ id: idCounter++, name, rollno, email, department, event });
  form.reset();
  renderTable();
});

function renderTable(filter = '') {
  const filtered = registrations.filter(r => {
    const text = (r.name + r.rollno + r.event + r.department).toLowerCase();
    return text.includes(filter.toLowerCase());
  });

  tableBody.innerHTML = '';

  if (filtered.length === 0) {
    emptyMsg.style.display = 'block';
    emptyMsg.textContent = registrations.length === 0
      ? 'No registrations yet. Fill the form above to get started!'
      : 'No matching results found.';
  } else {
    emptyMsg.style.display = 'none';
    filtered.forEach((r, index) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${r.name}</td>
        <td>${r.rollno}</td>
        <td>${r.email}</td>
        <td>${r.department}</td>
        <td>${r.event}</td>
        <td><button class="btn btn-danger" onclick="deleteRegistration(${r.id})">Remove</button></td>
      `;
      tableBody.appendChild(row);
    });
  }

  countBadge.textContent = registrations.length;
}

function deleteRegistration(id) {
  registrations = registrations.filter(r => r.id !== id);
  renderTable(searchInput.value);
}

searchInput.addEventListener('input', function () {
  renderTable(this.value);
});

// Initial render
renderTable();
