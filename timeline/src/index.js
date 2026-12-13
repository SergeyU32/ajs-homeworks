import './style.css';
import parseCoordinates from './coordinates';

const timeline = document.querySelector('#timeline');
const postForm = document.querySelector('#post-form');
const postInput = document.querySelector('#post-input');

const modal = document.querySelector('#coordinate-modal');
const coordinateForm = document.querySelector('#coordinate-form');
const coordinateInput = document.querySelector('#coordinate-input');
const cancelModal = document.querySelector('#cancel-modal');

let pendingText = '';

function addPost(text, latitude, longitude) {
  const post = document.createElement('article');
  post.classList.add('post');

  const postText = document.createElement('div');
  postText.classList.add('post-text');
  postText.textContent = text;

  const postCoordinates = document.createElement('div');
  postCoordinates.classList.add('post-coordinates');
  postCoordinates.textContent = `${latitude}, ${longitude}`;

  const postDate = document.createElement('div');
  postDate.classList.add('post-date');
  postDate.textContent = new Date().toLocaleString('ru-RU');

  post.append(postText, postCoordinates, postDate);
  timeline.prepend(post);
}

function showCoordinateModal() {
  modal.classList.remove('hidden');
  coordinateInput.value = '';
  coordinateInput.focus();
}

function hideCoordinateModal() {
  modal.classList.add('hidden');
}

function requestGeolocation(text) {
  pendingText = text;

  if (!navigator.geolocation) {
    showCoordinateModal();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      addPost(
        pendingText,
        position.coords.latitude,
        position.coords.longitude,
      );
    },
    () => {
      showCoordinateModal();
    },
  );
}

postForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = postInput.value.trim();

  if (!text) {
    return;
  }

  requestGeolocation(text);
  postInput.value = '';
});

coordinateForm.addEventListener('submit', (event) => {
  event.preventDefault();

  try {
    const coordinates = parseCoordinates(coordinateInput.value);

    addPost(
      pendingText,
      coordinates.latitude,
      coordinates.longitude,
    );

    hideCoordinateModal();
  } catch (error) {
    coordinateInput.setCustomValidity(error.message);
    coordinateInput.reportValidity();
  }
});

coordinateInput.addEventListener('input', () => {
  coordinateInput.setCustomValidity('');
});

cancelModal.addEventListener('click', hideCoordinateModal);