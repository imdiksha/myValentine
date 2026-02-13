const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

music.volume = 0.4;

function toggleMusic() {
  if (music.paused) {
    music.play();
    musicBtn.innerText = "🔇 Pause Music";
  } else {
    music.pause();
    musicBtn.innerText = "🔊 Play Music";
  }
}

function startExperience() {
  music.play();
  musicBtn.innerText = "🔇 Pause Music";
  nextScreen(2);
}

function nextScreen(num) {
  document.querySelectorAll('.screen').forEach(s =>
    s.classList.remove('active')
  );
  document.getElementById(`screen${num}`).classList.add('active');
}

function moveNo() {
  const noBtn = document.querySelector(".no");
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function yesClicked() {
  nextScreen(4);
  startHearts();
}

function startHearts() {
  const container = document.querySelector(".hearts");

  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }, 300);
}
