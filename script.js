// ===== SPINIT MAIN SCRIPT =====

// Elements
const songForm = document.getElementById('songForm');
const songList = document.getElementById('songList');

// Load existing songs from localStorage
let songs = JSON.parse(localStorage.getItem('songs')) || [];

// Render all songs on page load
renderSongs();

// Add new song
songForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const songName = document.getElementById('songName').value.trim();
    const artistName = document.getElementById('artistName').value.trim();

    if (songName === "") return;

    const newSong = {
        id: Date.now(),
        name: songName,
        artist: artistName,
        votes: 0
    };

    songs.push(newSong);
    saveSongs();
    renderSongs();

    songForm.reset();
});

// Upvote song
function upvoteSong(id) {
    songs = songs.map(song => {
        if (song.id === id) {
            return { ...song, votes: song.votes + 1 };
        }
        return song;
    });
    saveSongs();
    renderSongs();
}

// Save songs to localStorage
function saveSongs() {
    localStorage.setItem('songs', JSON.stringify(songs));
}

// Render song list
function renderSongs() {
    // Sort by votes (highest first)
    songs.sort((a, b) => b.votes - a.votes);

    songList.innerHTML = songs.map(song => `
        <li class="song-item">
            <div class="song-info">
                <span class="song-title">${song.name}</span>
                ${song.artist ? `<span class="song-artist"> - ${song.artist}</span>` : ""}
            </div>
            <div class="vote-section">
                <span class="vote-count">${song.votes}</span>
                <button onclick="upvoteSong(${song.id})" class="vote-btn">▲</button>
            </div>
        </li>
    `).join('');
}
