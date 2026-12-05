const video = document.querySelector(".background-video");
const toggle = document.querySelector("#background-toggle");
const status = document.querySelector("#background-status");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

function stopBackground() {
  video.pause();
  video.hidden = true;
  toggle.textContent = "Play background";
}

async function playBackground() {
  status.textContent = "";
  video.muted = true;
  video.hidden = false;
  try {
    await video.play();
    if (!video.paused) toggle.textContent = "Pause background";
  } catch (error) {
    stopBackground();
    if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
      status.textContent = "Background video එක play කරන්න බැරි වුණා.";
    }
  }
}

toggle.hidden = false;
toggle.addEventListener("click", () => {
  if (video.hidden) playBackground();
  else stopBackground();
});
motion.addEventListener("change", () => {
  if (motion.matches) stopBackground();
});
if (!motion.matches) playBackground();
