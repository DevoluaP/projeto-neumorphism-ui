let playing = false;
document.getElementById("playBtn").addEventListener("click", function () {
  playing = !playing;
  this.textContent = playing ? "⏸" : "▶";
});
