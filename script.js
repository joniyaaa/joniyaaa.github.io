const video = document.querySelector(".background-video");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

async function updateBackground() {
  if (motionPreference.matches) {
    video.pause();
    video.hidden = true;
    return;
  }

  video.muted = true;
  video.hidden = false;
  try {
    await video.play();
  } catch {
    if (video.paused) video.hidden = true;
  }
}

motionPreference.addEventListener("change", updateBackground);
updateBackground();
