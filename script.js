const video = document.querySelector(".background-video");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const showFallback = () => document.body.classList.remove("video-playing");

video.addEventListener("playing", () => {
  if (!motion.matches) document.body.classList.add("video-playing");
});
for (const event of ["pause", "waiting", "error"]) {
  video.addEventListener(event, showFallback);
}

function updateBackground() {
  if (motion.matches) {
    showFallback();
    video.pause();
    video.hidden = true;
    return;
  }
  video.muted = true;
  video.hidden = false;
  video.play().catch(showFallback);
}

motion.addEventListener("change", updateBackground);
updateBackground();
