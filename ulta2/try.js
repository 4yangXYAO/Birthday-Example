// ----------------------
// Music Player + Loader Integration
// ----------------------

// DOM Elements
let musicPlayer, musicClose, musicPlayPause, backgroundMusic;
let loader, menu, musicPopup;

// Inisialisasi music player
function initMusicPlayer() {
    musicPlayer = document.getElementById('musicPlayer');
    musicClose = document.getElementById('musicClose');
    musicPlayPause = document.getElementById('musicPlayPause');
    backgroundMusic = document.getElementById('backgroundMusic');

    if (!musicPlayer || !musicClose || !musicPlayPause || !backgroundMusic) {
        console.error('Music Player elements not found!');
        return;
    }

    // Tombol close
    musicClose.addEventListener('click', () => {
        musicPlayer.classList.remove('show');
    });

    // Tombol play/pause
    musicPlayPause.addEventListener('click', () => {
        if (backgroundMusic.paused) {
            backgroundMusic.play().catch(e => console.log('Audio play failed:', e));
            musicPlayPause.textContent = '⏸';
        } else {
            backgroundMusic.pause();
            musicPlayPause.textContent = '▶';
        }
    });
}

// Tampilkan music player & play musik
function showMusicPlayer() {
    if (musicPlayer && backgroundMusic) {
        musicPlayer.classList.add('show');
        backgroundMusic.play().catch(e => console.log('Audio play failed:', e));
        musicPlayPause.textContent = '⏸';
    }
}

// Hide music player
function hideMusicPlayer() {
    if (musicPlayer) musicPlayer.classList.remove('show');
}

// Main loader logic
window.addEventListener("load", () => {
    loader = document.getElementById("loader-section");
    menu = document.getElementById("menu-section");
    musicPopup = document.getElementById("music-pop-up");

    setTimeout(() => {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
            menu.classList.remove("hidden");
            menu.classList.add("visible");
            musicPopup.classList.remove("hidden-music");
            musicPopup.classList.remove("visible");

            // Inisialisasi music player setelah popup muncul
            initMusicPlayer();
            showMusicPlayer();
        }, 500);

    }, 2000); // durasi loader
});
