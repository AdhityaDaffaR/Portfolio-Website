//  Theme Mode
const toggleBtn = document.querySelector(".toggle-btn");
const icon = document.querySelector(".toggle-btn .icon");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});


// Music Player Section
const image = document.getElementById("cover"),
  title = document.getElementById("music-title"),
  artist = document.getElementById("music-artist"),
  currentTimeEl = document.getElementById("current-time"),
  durationEl = document.getElementById("duration"),
  progress = document.getElementById("progress"),
  playerProgress = document.getElementById("player-progress"),
  prevBtn = document.getElementById("prev"),
  nextBtn = document.getElementById("next"),
  playBtn = document.getElementById("play"),
  background = document.getElementById("bg-img");

const music = new Audio();

const songs = [
  {
    patch: "assets/1.mp3",
    displayName: "Multo",
    cover: "assets/1.png",
    artist: "Cup of Joe",
  },
  {
    patch: "assets/2.mp3",
    displayName: "Penyangkalan",
    cover: "assets/2.png",
    artist: "For Revenge",
  },
  {
    patch: "assets/3.mp3",
    displayName: "It Is The Answer",
    cover: "assets/3.png",
    artist: "Reality Club",
  },
  {
    patch: "assets/4.mp3",
    displayName: "Pastikan Riuh Akhiri Malammu",
    cover: "assets/4.png",
    artist: "Perunggu",
  },
  {
    patch: "assets/5.mp3",
    displayName: "XXL",
    cover: "assets/5.jpeg",
    artist: "LANY",
  },
  {
    patch: "assets/6.mp3",
    displayName: "Why",
    cover: "assets/6.jpeg",
    artist: "Bazzi",
  },
];

let musicIndex = 0;
let isPlaying = false;

function togglePlay() {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
}

function playMusic() {
  isPlaying = true;
  // Change play button icon
  playBtn.classList.replace("bx-play", "bx-pause");
  // Set button hover title
  playBtn.setAttribute("title", "Pause");
  music.play();
}

function pauseMusic() {
  isPlaying = false;
  // Change pause button icon
  playBtn.classList.replace("bx-pause", "bx-play");
  // Set button hover title
  playBtn.setAttribute("title", "Play");
  music.pause();
}

function loadMusic(song) {
  music.src = song.patch;
  image.src = song.cover;
  background.src = song.cover;


  // Music Player Text Animation 
  setMusicInfo(song.displayName, song.artist);
}

function setMusicInfo(title, artist) {
  const titleElement = document.getElementById("music-title");
  const artistElement = document.getElementById("music-artist");
  const titleWrapper = titleElement.parentElement;

  titleElement.textContent = title;
  artistElement.textContent = artist;

  // Reset
  titleElement.classList.remove("scroll-text");
  titleElement.style.animation = "none";
  titleWrapper.style.justifyContent = "center"; // default center

  setTimeout(() => {
    if (titleElement.scrollWidth > titleWrapper.clientWidth) {

      titleElement.classList.add("scroll-text");
      titleElement.style.animation = `scrollText ${titleElement.scrollWidth / 30}s linear infinite`;
      titleWrapper.style.justifyContent = "flex-start";
    } else {
      titleElement.style.animation = "none";
      titleWrapper.style.justifyContent = "center";
      titleElement.style.transform = "translateX(0)";
    }
  }, 0);
}


// Change Music
function ChangeMusic(direction) {
  musicIndex = (musicIndex + direction + songs.length) % songs.length;
  loadMusic(songs[musicIndex]);
  playMusic();
}

function updateProgressBar() {
  const { duration, currentTime } = music;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  const formatTime = (time) => String(Math.floor(time)).padStart(2, "0");
  durationEl.textContent =
  `${formatTime(duration / 60)}:${formatTime(duration % 60)}`;
currentTimeEl.textContent =
  `${formatTime(currentTime / 60)}:${formatTime(currentTime % 60)}`;

}

function setProgressBar(e) {
  const width = playerProgress.clientWidth;
  const clickX = e.offsetX;
  music.currentTime = (clickX / width) * music.duration;
}

playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", () => ChangeMusic(-1));
nextBtn.addEventListener("click", () => ChangeMusic(1));
music.addEventListener("ended", () => ChangeMusic(1));
music.addEventListener("timeupdate", updateProgressBar);
playerProgress.addEventListener("click", setProgressBar);

loadMusic(songs[musicIndex]);
