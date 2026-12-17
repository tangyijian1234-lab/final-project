// Find the button and the paragraph for the light photo.
const button = document.querySelector("#story-button");
const story = document.querySelector("#story");

function toggleStory() {
  if (story.hidden) {
    story.hidden = false;
    button.textContent = "Hide story";
    button.setAttribute("aria-expanded", "true");
  } else {
    story.hidden = true;
    button.textContent = "Show story";
    button.setAttribute("aria-expanded", "false");
  }
}

button.addEventListener("click", toggleStory);
