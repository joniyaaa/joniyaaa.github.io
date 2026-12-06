const video = document.querySelector(".background-video");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

async function updateBackground() {
  if (motionPreference.matches) {
    document.body.classList.remove("video-playing");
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

video.addEventListener("playing", () => {
  if (!motionPreference.matches) document.body.classList.add("video-playing");
});
for (const eventName of ["error", "pause", "waiting"]) {
  video.addEventListener(eventName, () => document.body.classList.remove("video-playing"));
}
motionPreference.addEventListener("change", updateBackground);
updateBackground();
