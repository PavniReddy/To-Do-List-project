const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('navLinks');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  let ok = true;

  if (!nameInput.value.trim()) {
    showError(nameError, 'Name is required.');
    ok = false;
  }
  if (!emailInput.value.trim()) {
    showError(emailError, 'Email is required.');
    ok = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    showError(emailError, 'Enter a valid email address.');
    ok = false;
  }
  if (!passwordInput.value.trim()) {
    showError(passwordError, 'Message is required.');
    ok = false;
  }

  if (ok) {
    formSuccess.textContent = 'Thanks! Your message has been submitted .';
    form.reset();
  }
});


const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const todoCount = document.getElementById('todoCount');
const clearCompletedBtn = document.getElementById('clearCompleted');


let items = [];

function render() {
  todoList.innerHTML = '';
  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = item.done;
    checkbox.addEventListener('change', () => {
      item.done = checkbox.checked;
      render();
    });

    const text = document.createElement('span');
    text.className = 'todo-text' + (item.done ? ' done' : '');
    text.textContent = item.text;
    text.addEventListener('click', () => {
      item.done = !item.done;
      render();
    });

    const del = document.createElement('button');
    del.className = 'todo-delete';
    del.setAttribute('aria-label', `Delete ${item.text}`);
    del.innerHTML = '🗑️';
    del.addEventListener('click', () => {
      items = items.filter((i) => i.id !== item.id);
      render();
    });

    li.append(checkbox, text, del);
    todoList.appendChild(li);
  });

  const remaining = items.filter(i => !i.done).length;
  const total = items.length;
  todoCount.textContent = total === 0 ? 'No tasks' : `${remaining}/${total} left`;
}

todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  items.push({ id: crypto.randomUUID(), text, done: false });
  todoInput.value = '';
  render();
});

clearCompletedBtn.addEventListener('click', () => {
  items = items.filter(i => !i.done);
  render();
});


items = [
  { id: crypto.randomUUID(), text: 'Task-1', done: true },
  { id: crypto.randomUUID(), text: 'Task-2', done: false },
  { id: crypto.randomUUID(), text: 'Task-3', done: false },
];
render();

document.addEventListener("DOMContentLoaded", function () {
 
  const sendBtn = document.querySelector("#contactForm button[type='submit']");
  const contactform = document.getElementById("contact");
  const todoSection = document.getElementById("todo");

  
  todoSection.style.display = "none";

  
  sendBtn.addEventListener("click", function (event) {
    event.preventDefault(); 
    todoSection.style.display = "block"; 
   
    contactform.style.display = "none";
    todoSection.scrollIntoView({ behavior: "smooth" });
  });
});
