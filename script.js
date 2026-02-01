const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const message = document.getElementById("message");
const buttons = document.getElementById("buttons");
const app = document.getElementById("app");

const videoScreen = document.getElementById("videoScreen");
const player = document.getElementById("player");
const nextClip = document.getElementById("nextClip");

const flowers = document.querySelectorAll(".flower");
const bgMusic = document.getElementById("bgMusic");

let yesScale = 2;
let noScale = 1;
let noClicks = 0;
let clipIndex = 0;
let showTransition = false;
let inAct2 = false;

// configurable image width in pixels (change this number to resize)
const IMAGE_MAX_WIDTH = 250;

const clips = [
  "clips/Clip1.webm",
  "clips/Clip2.webm",
  "clips/Clip3.webm"
];

/* ======================
   FLOWER HELPERS (ACT 2)
   ====================== */

function showAct2Flowers() {
  flowers.forEach(flower => flower.classList.remove("hidden"));
}

function hideAct2Flowers() {
  flowers.forEach(flower => flower.classList.add("hidden"));
}

/* ======================
   BUTTON LOGIC
   ====================== */

noBtn.addEventListener("click", () => {
  if (inAct2) {
    bgMusic.pause();
    hideAct2Flowers();
    stopEmojiRain();
    stopTextPops();
    buttons.classList.add("hidden");

    question.textContent = "maybe next time 💔";
    message.textContent = "";

    inAct2 = false;
    return;
  }

  noClicks++;

  yesScale += 0.25;
  noScale -= 0.15;

  yesBtn.style.transform = `scale(${yesScale})`;
  noBtn.style.transform = `scale(${noScale})`;

  if (noClicks >= 5) {
    showPauseScreen();
  }
});

yesBtn.addEventListener("click", () => {
  question.textContent = "yayyyy you said yess im so happy";
  buttons.classList.add("hidden");
  message.textContent = "";

  // start Act 2 visuals/music (same behavior as resetToStart's Act 2)
  showAct2Flowers();
  startEmojiRain();
  startTextPops();
  bgMusic.play();
  inAct2 = true;

  // remove any existing next button or playlist container
  const existingNext = document.getElementById("yesNextBtn");
  if (existingNext) existingNext.remove();
  const existingPlaylist = document.getElementById("playlistContainer");
  if (existingPlaylist) existingPlaylist.remove();

  // create Next button to continue to playlist/letter stage
  const nextBtn = document.createElement("button");
  nextBtn.id = "yesNextBtn";
  nextBtn.textContent = "Next";
  nextBtn.className = "next-btn";
  app.appendChild(nextBtn);

  nextBtn.addEventListener("click", () => {
    nextBtn.remove();
    showPlaylistStage();
  });
});

function showPlaylistStage() {
  // clear message and show playlist + temporary letter text
  question.textContent = "I made a Spotify playlist about how I feel";
  message.textContent = "";

  // remove any existing container
  const existing = document.getElementById("playlistContainer");
  if (existing) existing.remove();

  const container = document.createElement("div");
  container.id = "playlistContainer";
  container.className = "playlist-stage";

  const link = document.createElement("a");
  link.href = "https://open.spotify.com/playlist/5CMsKXIgwB3yrVNX8R2Czc?si=d2de3847d9824e2f&pt=3a67e72a94b091e7c018e19aa963d43a";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open playlist";
  link.className = "playlist-link";
    // show an image (replace `images/loveletter.png` with your image file if desired)
    const letter = document.createElement("div");
    letter.id = "temporaryLetter";
    letter.className = "temporary-letter";

    const img = document.createElement("img");
    img.src = "images/loveletter.png";
    img.alt = "Love letter image";
    img.className = "love-letter-image";
  img.style.maxWidth = "250px";
  img.style.height = "auto";
  img.style.objectFit = "contain";

  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Next";
  nextBtn.className = "playlist-next-btn";
  nextBtn.style.marginLeft = "16px";

  // wrap image and button side by side
  const imageBtnWrap = document.createElement("div");
  imageBtnWrap.className = "image-button-wrap";
  imageBtnWrap.style.display = "flex";
  imageBtnWrap.style.alignItems = "flex-start";
  imageBtnWrap.style.gap = "16px";
  // center the wrap horizontally so the image+button sit in the middle
  imageBtnWrap.style.justifyContent = "center";

  imageBtnWrap.appendChild(img);
  imageBtnWrap.appendChild(nextBtn);
  letter.appendChild(imageBtnWrap);

  nextBtn.addEventListener("click", () => {
    container.remove();
    showPlaylistFeelStage();
  });

  const linksWrap = document.createElement("div");
  linksWrap.className = "image-links";
  linksWrap.style.marginTop = "8px";

  const openLink = document.createElement("a");
  openLink.href = img.src;
  openLink.target = "_blank";
  openLink.rel = "noopener noreferrer";
  openLink.textContent = "Open image";
  openLink.style.marginRight = "12px";

  const downloadLink = document.createElement("a");
  downloadLink.href = img.src;
  downloadLink.download = "loveletter.png";
  downloadLink.textContent = "Download image";

  linksWrap.appendChild(openLink);
  linksWrap.appendChild(downloadLink);

  // make the container full-screen so the image fits perfectly
  container.style.position = "fixed";
  container.style.top = "0";
  container.style.left = "0";
  container.style.width = "100vw";
  container.style.height = "100vh";
  container.style.display = "flex";
  container.style.justifyContent = "center";
  container.style.alignItems = "center";
  container.style.background = "rgba(0,0,0,0.0)";

  // place next button as an overlay at the right center
  nextBtn.style.position = "absolute";
  nextBtn.style.right = "24px";
  nextBtn.style.top = "50%";
  nextBtn.style.transform = "translateY(-50%)";
  nextBtn.style.zIndex = "999";

  // position links at bottom center
  linksWrap.style.position = "absolute";
  linksWrap.style.bottom = "20px";
  linksWrap.style.left = "50%";
  linksWrap.style.transform = "translateX(-50%)";

  container.appendChild(letter);
  container.appendChild(linksWrap);

  // remove the question text on the image page
  question.textContent = "";

  app.appendChild(container);
}

/* ======================
   VIDEO / CLIP PHASE
   ====================== */

function showPauseScreen() {
  // leaving Act 2 → hide flowers
  inAct2 = false;
  hideAct2Flowers();
  stopEmojiRain();
  stopTextPops();



  document.body.style.background = "#ccc";
  question.textContent = "uhhh soo uhh maybe you're not in the mood";
  message.textContent = "watch something while you think";

  buttons.classList.add("hidden");
  videoScreen.classList.remove("hidden");

  clipIndex = 0;
  playClip();
}

function playClip() {
  player.src = clips[clipIndex];
  player.play();
}

nextClip.addEventListener("click", () => {
  clipIndex++;

  if (clipIndex < clips.length) {
    playClip();
  } else {
    resetToStart();
  }
});

const emojiContainer = document.getElementById("emojiContainer");

const emojiList = ["🥺", "🌸", "💗", "✨", "💕", "🌷"];

let emojiInterval = null;

function startEmojiRain() {
  emojiInterval = setInterval(() => {
    const emoji = document.createElement("div");
    emoji.className = "floating-emoji";
    emoji.textContent = emojiList[Math.floor(Math.random() * emojiList.length)];

    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.bottom = "-40px";

    emojiContainer.appendChild(emoji);

    setTimeout(() => emoji.remove(), 3000);
  }, 400);
}

const textPopContainer = document.getElementById("textPopContainer");

const textLines = [
  "be serious 😭",
  "my bbyyy 🥺🥺🥺",
  "yayyyy bbyyyy🥺🥺🥺",
  "yayyyyyyyyyyyyyyyyyyyyyy",
  "pretty please🥺🥺",
  "hello???"
];

let textInterval = null;

function startTextPops() {
  textInterval = setInterval(() => {
    const text = document.createElement("div");
    text.className = "text-pop";
    text.textContent = textLines[Math.floor(Math.random() * textLines.length)];

    text.style.left = Math.random() * 70 + 15 + "vw";
    text.style.top = Math.random() * 70 + 15 + "vh";

    textPopContainer.appendChild(text);

    setTimeout(() => text.remove(), 2500);
  }, 900);
}

function stopTextPops() {
  clearInterval(textInterval);
  textInterval = null;
}

function stopEmojiRain() {
  clearInterval(emojiInterval);
  emojiInterval = null;
}

/* ======================
   ACT 2 RESET / RETURN
   ====================== */

function resetToStart() {
  // stop video
  player.pause();
  player.currentTime = 0;
  videoScreen.classList.add("hidden");

  buttons.classList.add("hidden");

  // Act 2 begins here
  bgMusic.play();
  showAct2Flowers();
  startEmojiRain();
  startTextPops();



  if (showTransition) {
    const transition = document.getElementById("transition");
    transition.classList.remove("hidden");
    transition.textContent = "🌸 Act 2: Round 2 begins! 🌸";

    setTimeout(() => {
      transition.classList.add("hidden");
      showQuestionPhase();
    }, 1500);
  } else {
    showQuestionPhase();
  }
}

/* ======================
   QUESTION PHASE (ACT 2)
   ====================== */

function showQuestionPhase() {
  question.textContent = "Will you be my Valentine?";
  message.textContent = "Hope you had enough time to think";
  buttons.classList.remove("hidden");

  yesScale = 1;
  noScale = 1;
  noClicks = 0;

  yesBtn.style.transform = "scale(1)";
  noBtn.style.transform = "scale(1)";

  // mark we're in Act 2 question phase
  inAct2 = true;
}

/* ======================
   PLAYLIST FEEL STAGE
   ====================== */

function showPlaylistFeelStage() {
  hideAct2Flowers();
  stopEmojiRain();
  stopTextPops();
  bgMusic.pause();

  question.textContent = "i made a playlist about how i feel about you";
  message.textContent = "";

  // remove any existing container
  const existing = document.getElementById("playlistFeelContainer");
  if (existing) existing.remove();

  const container = document.createElement("div");
  container.id = "playlistFeelContainer";
  container.className = "playlist-feel-stage";

  const info = document.createElement("p");
  info.textContent = "i made a playlist about how i feel about you";
  info.style.fontWeight = "600";
  info.style.marginBottom = "8px";

  const playlistLink = document.createElement("a");
  playlistLink.href = "https://open.spotify.com/playlist/5CMsKXIgwB3yrVNX8R2Czc?si=d2de3847d9824e2f";
  playlistLink.target = "_blank";
  playlistLink.rel = "noopener noreferrer";
  playlistLink.textContent = "Open playlist";
  playlistLink.className = "playlist-link";

  container.appendChild(info);
  container.appendChild(playlistLink);

  // center container items
  container.style.display = "flex";
  container.style.flexDirection = "column";
  container.style.alignItems = "center";
  container.style.gap = "8px";
  container.style.marginTop = "12px";

  app.appendChild(container);
}
