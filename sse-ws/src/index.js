import './css/style.css';

const usersList = document.querySelector('#users-list');
const messages = document.querySelector('#messages');
const messageForm = document.querySelector('#message-form');
const messageInput = document.querySelector('#message-input');
const SERVER_URL = 'http://localhost:3000';

let currentUser = null;

async function registerUser() {
  while (!currentUser) {
    const name = prompt('Введите ваше имя:');

    if (name === null) {
      return false;
    }

    if (!name.trim()) {
      alert('Имя не может быть пустым!');
      continue;
    }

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
        return true;
      }

      alert('Это имя уже занято. Выберите другое.');
    } catch (error) {
      alert('Не удалось подключиться к серверу чата.');
      console.error(error);
      return false;
    }
  }

  return true;
}

let socket = null;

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

async function init() {
  const registered = await registerUser();

  if (!registered) {
    return;
  }

  connectWebSocket();
}

init();

window.addEventListener('beforeunload', () => {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({
      type: 'exit',
      user: currentUser,
    }));
  }
});