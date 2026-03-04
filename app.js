const STORAGE_KEY = 'signo_songs';

const form = document.getElementById('song-form');
const songList = document.getElementById('song-list');
const emptyState = document.getElementById('empty-state');
const clearCompletedButton = document.getElementById('clear-completed');
const template = document.getElementById('song-item-template');

let songs = loadSongs();

render();

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const song = {
    id: crypto.randomUUID(),
    title: document.getElementById('title').value.trim(),
    artist: document.getElementById('artist').value.trim(),
    deadline: document.getElementById('deadline').value,
    status: document.getElementById('status').value,
    memo: document.getElementById('memo').value.trim(),
  };

  songs.unshift(song);
  saveSongs();
  render();
  form.reset();
});

clearCompletedButton.addEventListener('click', () => {
  songs = songs.filter((song) => song.status !== '完了');
  saveSongs();
  render();
});

function render() {
  songList.innerHTML = '';

  songs.forEach((song) => {
    const fragment = template.content.cloneNode(true);
    const item = fragment.querySelector('.song-item');
    const title = fragment.querySelector('.song-title');
    const meta = fragment.querySelector('.song-meta');
    const memo = fragment.querySelector('.song-memo');
    const statusSelect = fragment.querySelector('.status-select');
    const deleteButton = fragment.querySelector('.delete');

    title.textContent = song.title;
    meta.textContent = `${song.artist} | 期限: ${song.deadline}`;
    memo.textContent = song.memo || 'メモなし';
    statusSelect.value = song.status;

    if (song.status === '完了') {
      item.classList.add('completed');
    }

    statusSelect.addEventListener('change', () => {
      song.status = statusSelect.value;
      saveSongs();
      render();
    });

    deleteButton.addEventListener('click', () => {
      songs = songs.filter((entry) => entry.id !== song.id);
      saveSongs();
      render();
    });

    songList.appendChild(fragment);
  });

  emptyState.hidden = songs.length > 0;
}

function loadSongs() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSongs() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
}
