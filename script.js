const themeToggle = document.getElementById("themeToggle");
const promptForm = document.getElementById("promptForm");
const promptInput = document.getElementById("promptInput");
const randomPromptBtn = document.getElementById("randomPromptBtn");
const modelSelect = document.getElementById("modelSelect");
const countSelect = document.getElementById("countSelect");
const ratioSelect = document.getElementById("ratioSelect");
const imageGrid = document.getElementById("imageGrid");
const clearGalleryBtn = document.getElementById("clearGalleryBtn");
const emptyState = document.getElementById("emptyState");

const randomPrompts = [
  "A futuristic city floating in the clouds at sunset",
  "A magical forest with glowing mushrooms and tiny fairies",
  "A cyberpunk cat wearing neon glasses in Tokyo streets",
  "A royal palace made of crystal under moonlight",
  "An astronaut riding a horse on Mars",
  "A dreamy mountain village during snowfall",
  "A realistic portrait of a queen made of flowers",
  "An underwater temple with golden light rays"
];

function setThemeFromStorage() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i>`;
  }
}

setThemeFromStorage();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i>`;
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.innerHTML = `<i class="fa-solid fa-moon"></i>`;
  }
});

randomPromptBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * randomPrompts.length);
  promptInput.value = randomPrompts[randomIndex];
});

clearGalleryBtn.addEventListener("click", () => {
  imageGrid.innerHTML = `
    <div class="empty-state" id="emptyState">
      <i class="fa-regular fa-image"></i>
      <p>Your generated images will appear here</p>
    </div>
  `;
});

function getImageHeightClass(ratio) {
  if (ratio === "portrait") return "portrait";
  if (ratio === "landscape") return "landscape";
  return "";
}

function createLoaderCards(count, ratio) {
  imageGrid.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const card = document.createElement("div");
    card.className = "image-card loader";
    card.innerHTML = `
      <div class="image-wrapper ${getImageHeightClass(ratio)}">
        <div class="loader-box"></div>
      </div>
      <div class="image-info">
        <p>Generating image...</p>
      </div>
    `;
    imageGrid.appendChild(card);
  }
}

function createImageCard(imageUrl, prompt, model, ratio) {
  const card = document.createElement("div");
  card.className = "image-card";

  card.innerHTML = `
    <div class="image-wrapper ${getImageHeightClass(ratio)}">
      <img src="${imageUrl}" alt="Generated AI Art" />
    </div>
    <div class="image-info">
      <span class="tag">${model}</span>
      <p>${prompt}</p>
      <div class="image-actions">
        <a class="download-btn" href="${imageUrl}" download="ai-image.jpg">Download</a>
      </div>
    </div>
  `;

  return card;
}

function getDemoImage(prompt, ratio, index) {
  const encodedPrompt = encodeURIComponent(prompt.trim() || "AI Art");

  let width = 900;
  let height = 900;

  if (ratio === "portrait") {
    width = 800;
    height = 1100;
  } else if (ratio === "landscape") {
    width = 1200;
    height = 800;
  }

  return `https://picsum.photos/seed/${encodedPrompt}-${index}/${width}/${height}`;
}

promptForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const prompt = promptInput.value.trim();
  const model = modelSelect.value;
  const count = Number(countSelect.value);
  const ratio = ratioSelect.value;

  if (prompt === "") {
    alert("Please enter a prompt");
    return;
  }

  createLoaderCards(count, ratio);

  setTimeout(() => {
    imageGrid.innerHTML = "";

    for (let i = 0; i < count; i++) {
      const imageUrl = getDemoImage(prompt, ratio, i);
      const card = createImageCard(imageUrl, prompt, model, ratio);
      imageGrid.appendChild(card);
    }
  }, 1800);
});