const canvas = document.getElementById("confetti");
const ctx = canvas ? canvas.getContext("2d") : null;
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

const guestName = new URLSearchParams(window.location.search).get("name");
if (guestName !== "Harika" && guestName !== "m.harika") {
  window.location.replace("index.html");
} else {
  document.querySelectorAll("[data-person-name]").forEach((element) => {
    element.textContent = guestName;
  });
  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    const destination = new URL(link.href);
    destination.searchParams.set("name", guestName);
    link.href = destination.href;
  });
}

function resizeCanvas() {
  if (!canvas || !ctx) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function launchConfetti() {
  if (!canvas || !ctx) return;
  const colors = ["#d88da2", "#f3c8d1", "#fffaf5", "#728272", "#8d475e"];
  const pieces = Array.from({ length: 130 }, () => ({
    x: window.innerWidth * (.25 + Math.random() * .5),
    y: -20 - Math.random() * window.innerHeight * .25,
    vx: (Math.random() - .5) * 5,
    vy: 2 + Math.random() * 5,
    size: 5 + Math.random() * 8,
    angle: Math.random() * Math.PI,
    spin: (Math.random() - .5) * .2,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    pieces.forEach((piece) => {
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.vy += .025;
      piece.angle += piece.spin;
      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.angle);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size * .55);
      ctx.restore();
    });
    frame += 1;
    if (frame < 180) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
  animate();
}

if (canvas) window.addEventListener("resize", resizeCanvas);
resizeCanvas();

if (document.body.dataset.page === "home") launchConfetti();

document.querySelectorAll("[data-celebrate]").forEach((button) => {
  button.addEventListener("click", launchConfetti);
});

const wishButton = document.getElementById("wishButton");
if (wishButton) {
  wishButton.addEventListener("click", () => {
    launchConfetti();
    wishButton.innerHTML = "<span>&starf;</span> birthday wish sent";
    wishButton.disabled = true;
  });
}

const wishJarButton = document.getElementById("wishJarButton");
if (wishJarButton) {
  const wishJarMessage = document.getElementById("wishJarMessage");
  const jarWishes = [
    "May today surprise you with a hundred little reasons to smile. ✨",
    "You deserve all the laughter, lovely surprises, and extra cake today. 🎂",
    "A little reminder from the jar: you make the world brighter just by being you. 💖",
    "May this new year bring you sweet moments and memories worth keeping. 🌷",
    "If wishes were sprinkles, this one would cover your whole birthday in joy. 🎉",
    "Here's hoping your birthday feels as wonderful as you make other people feel. 💌"
  ];
  let previousWishIndex = -1;

  wishJarButton.addEventListener("click", () => {
    let wishIndex = Math.floor(Math.random() * jarWishes.length);
    if (jarWishes.length > 1 && wishIndex === previousWishIndex) {
      wishIndex = (wishIndex + 1) % jarWishes.length;
    }
    previousWishIndex = wishIndex;
    wishJarMessage.textContent = jarWishes[wishIndex];
    wishJarMessage.hidden = false;
  });
}

const moreNotesButton = document.getElementById("moreNotesButton");
if (moreNotesButton) {
  moreNotesButton.addEventListener("click", () => {
    document.getElementById("extra-notes").scrollIntoView({ behavior: "smooth" });
  });
}

const birthdayQuoteDialog = document.getElementById("birthdayQuote");
if (birthdayQuoteDialog) {
  const birthdayQuotes = [
    "I thought the candles would be the brightest part of this page... then I remembered who's looking at it. 😉",
    "Make a wish, gorgeous. If I get one too, I'm wishing for another moment that makes me smile as much as you do. ❤️",
    "A new year of you? That's a pretty unfair gift to the rest of us—you just keep getting more impossible not to adore. Happy birthday, beautiful. ✨"
  ];
  const birthdayQuoteText = document.getElementById("birthdayQuoteText");
  const candleProgress = document.getElementById("candleProgress");
  const candleUnlock = document.getElementById("candleUnlock");
  const collectedCandles = new Set();

  document.querySelectorAll("[data-candle]").forEach((candle, index) => {
    candle.addEventListener("click", () => {
      collectedCandles.add(index);
      candle.classList.add("is-collected");
      candle.setAttribute("aria-pressed", "true");
      candleProgress.textContent = `Birthday wishes discovered: ${collectedCandles.size} of ${birthdayQuotes.length}`;
      if (collectedCandles.size === birthdayQuotes.length) {
        candleProgress.textContent = "All three birthday wishes discovered! Your final surprise is ready.";
        candleUnlock.hidden = false;
      }

      birthdayQuoteText.textContent = birthdayQuotes[index];
      birthdayQuoteDialog.showModal();
    });
  });

  document.getElementById("closeBirthdayQuote").addEventListener("click", () => {
    birthdayQuoteDialog.close();
  });

  const finalSurprise = document.getElementById("finalSurprise");
  document.getElementById("openFinalSurprise").addEventListener("click", () => {
    finalSurprise.showModal();
  });
  document.getElementById("closeFinalSurprise").addEventListener("click", () => {
    finalSurprise.close();
  });

  const finalPhoto = document.querySelector("[data-final-photo]");
  const finalPhotoPlaceholder = document.getElementById("finalPhotoPlaceholder");
  if (finalPhoto && finalPhotoPlaceholder) {
    const updateFinalPhoto = () => {
      const photoLoaded = finalPhoto.complete && finalPhoto.naturalWidth > 0;
      finalPhoto.hidden = !photoLoaded;
      finalPhotoPlaceholder.hidden = photoLoaded;
    };
    finalPhoto.addEventListener("load", updateFinalPhoto);
    finalPhoto.addEventListener("error", updateFinalPhoto);
    updateFinalPhoto();
  }
}

let audioContext;
let musicTimer;
let isPlaying = false;

function playTone(frequency, start, duration) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(.0001, start);
  gain.gain.exponentialRampToValueAtTime(.09, start + .03);
  gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + .05);
}

function playMelody() {
  const notes = [261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
    261.63, 261.63, 293.66, 261.63, 392, 349.23];
  const now = audioContext.currentTime + .05;
  notes.forEach((note, index) => playTone(note, now + index * .38, .32));
  musicTimer = setTimeout(playMelody, notes.length * 380 + 900);
}

if (musicButton && musicLabel) {
  musicButton.addEventListener("click", () => {
    if (!isPlaying) {
      audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      playMelody();
      isPlaying = true;
      musicLabel.textContent = "pause music";
    } else {
      clearTimeout(musicTimer);
      isPlaying = false;
      musicLabel.textContent = "play a song";
    }
  });
}

document.querySelectorAll("a[href]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target ||
      link.hasAttribute("download")
    ) return;

    const destination = new URL(link.href, window.location.href);
    if (
      destination.origin !== window.location.origin ||
      !destination.pathname.toLowerCase().endsWith(".html") ||
      destination.pathname === window.location.pathname
    ) return;

    event.preventDefault();
    document.body.classList.add("is-leaving");
    window.setTimeout(() => window.location.assign(destination.href), 200);
  });
});
