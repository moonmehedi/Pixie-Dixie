const params = new URLSearchParams(window.location.search);
const game = params.get("game") === "writing" ? "writing" : "reading";
const letsPlayButton = document.getElementById("letsPlayButton");
const destinationHint = document.getElementById("destinationHint");

const targetUrl = game === "writing"
  ? "../writing game/index.html"
  : "../reading game/index.html";

const targetLabel = game === "writing" ? "writing game" : "reading game";

document.title = `Pixie-Dixie | Let's Play ${game === "writing" ? "Writing" : "Reading"}`;
letsPlayButton.setAttribute("aria-label", `Let's play the ${targetLabel}`);
destinationHint.textContent = `Press Let's Play to open the ${targetLabel}.`;

letsPlayButton.addEventListener("click", () => {
  window.location.href = targetUrl;
});
