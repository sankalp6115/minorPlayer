const API_URL = 'http://10.34.90.136:3000/api/songs';
const SONG_BASE = 'http://10.34.90.136:3000/songs';

const songList = document.getElementById('songList');
const audio = document.getElementById('audio');
const nowPlaying = document.getElementById('nowPlaying');

let offset = 0;
const limit = 20;
let loading = false;

async function loadSongs() {
  if (loading) return;
  loading = true;

  const res = await fetch(`${API_URL}?offset=${offset}&limit=${limit}`);
  const data = await res.json();

  data.songs.forEach(song => {
    const li = document.createElement('li');
    li.textContent = song.name;

    li.onclick = () => {
      audio.src = SONG_BASE + song.path;
      nowPlaying.textContent = song.name;
      audio.play();
    };

    songList.appendChild(li);
  });

  offset += limit;
  loading = false;
}

songList.addEventListener('scroll', () => {
  if (songList.scrollTop + songList.clientHeight >= songList.scrollHeight - 50) {
    loadSongs();
  }
});

loadSongs();
