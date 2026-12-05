const backgroundVideo = document.querySelector(".background-video");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateBackground() {
  if (motionPreference.matches) {
    backgroundVideo.pause();
    backgroundVideo.hidden = true;
    return;
  }

  backgroundVideo.src ||= "./background.mp4";
  backgroundVideo.play().catch(() => {
    backgroundVideo.hidden = true;
  });
}

backgroundVideo.addEventListener("playing", () => {
  backgroundVideo.hidden = motionPreference.matches;
});
backgroundVideo.addEventListener("error", () => {
  backgroundVideo.hidden = true;
});
motionPreference.addEventListener("change", updateBackground);
updateBackground();
