
import './css/style.css';

const usersList = document.querySelector('#users-list');
const messages = document.querySelector('#messages');
const messageForm = document.querySelector('#message-form');
const messageInput = document.querySelector('#message-input');

const loginModal = document.querySelector('#login-modal');
const loginForm = document.querySelector('#login-form');
const usernameInput = document.querySelector('#username-input');

const SERVER_URL = 'http://localhost:3000';

let currentUser = null;
let socket = null;

async function registerUser(name) {
  try {
    const response = await fetch(`${SERVER_URL}/new-user`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: name.trim() }),
    });

    const result = await response.json();

    if (result.status === 'ok') {
      currentUser = result.user;
      loginModal.style.display = 'none';
      connectWebSocket();
      return;
    }

    alert('Это имя уже занято. Выберите другое.');
    usernameInput.focus();
  } catch (error) {
    alert('Не удалось подключиться к серверу чата.');
    console.error(error);
  }
}

function connectWebSocket() {
  socket = new WebSocket('ws://localhost:3000');

  socket.addEventListener('message', (event) => {
    const data = JSON.parse(event.data);

    if (Array.isArray(data)) {
      renderUsers(data);
    } else if (data.type === 'send') {
      renderMessage(data);
    }
  });
}

function renderUsers(users) {
  usersList.innerHTML = '';

  users.forEach((user) => {
    const li = document.createElement('li');
    li.textContent = user.id === currentUser.id
      ? `${user.name} (Вы)`
      : user.name;

    usersList.append(li);
  });
}

function renderMessage(data) {
  const message = document.createElement('div');
  message.classList.add('message');

  const isOwn = data.user.id === currentUser.id;

  if (isOwn) {
    message.classList.add('own');
  }

  const author = document.createElement('div');
  author.classList.add('message-author');
  author.textContent = isOwn ? 'You' : data.user.name;

  const text = document.createElement('div');
  text.textContent = data.message;

  message.append(author, text);
  messages.append(message);

  messages.scrollTop = messages.scrollHeight;
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = usernameInput.value.trim();

  if (!name) {
    alert('Введите имя!');
    return;
  }

  registerUser(name);
});

messageForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const message = messageInput.value.trim();

  if (!message || !socket || socket.readyState !== WebSocket.OPEN) {
    return;
  }

  socket.send(JSON.stringify({
    type: 'send',
    message,
    user: currentUser,
  }));

  messageInput.value = '';
});

window.addEventListener('beforeunload', () => {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({
      type: 'exit',
      user: currentUser,
    }));
  }
});
