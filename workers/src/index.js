
import './style.css';

const API_URL = 'https://workers-server-a6gs.onrender.com/api/posts';

const loading = document.querySelector('#loading');
const postsContainer = document.querySelector('#posts');
const error = document.querySelector('#error');
const retryButton = document.querySelector('#retry');

async function loadPosts() {
  loading.classList.remove('hidden');
  postsContainer.classList.add('hidden');
  error.classList.add('hidden');

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }

    const posts = await response.json();

    postsContainer.innerHTML = posts
      .map(
        (post) => `
          <article class="post">
            <h2>${post.title}</h2>
            <p>${post.content}</p>
          </article>
        `,
      )
      .join('');

    loading.classList.add('hidden');
    postsContainer.classList.remove('hidden');
  } catch (err) {
    console.error('Не удалось загрузить новости:', err);

    loading.classList.add('hidden');
    error.classList.remove('hidden');
  }
}

retryButton.addEventListener('click', loadPosts);

loadPosts();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .catch((err) => {
        console.error('Ошибка регистрации Service Worker:', err);
      });
  });
}
