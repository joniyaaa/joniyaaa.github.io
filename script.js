const video = document.querySelector(".background-video");
const button = document.querySelector("#background-toggle");
const status = document.querySelector("#background-status");

button.addEventListener("click", async () => {
  status.textContent = "";
  video.hidden = false;
  video.muted = true;
  try {
    await video.play();
    document.body.classList.add("video-playing");
    button.textContent = "Background playing";
  } catch {
    video.hidden = true;
    status.textContent = "වීඩියෝව play කරන්න බැරි වුණා.";
  }
});
