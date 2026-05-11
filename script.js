const form = document.querySelector("#scheme-form");
const seedColorInput = document.querySelector("#seed-color");
const modeSelect = document.querySelector("#scheme-mode");
const swatches = document.querySelector("#swatches");
const statusMessage = document.querySelector("#status");
const swatchTemplate = document.querySelector("#swatch-template");

const API_BASE_URL = "https://www.thecolorapi.com/scheme";
const COLOR_COUNT = 5;

const fallbackPalette = [
  { hex: "#F55A5A", name: "Persimmon" },
  { hex: "#2B283A", name: "Ebony" },
  { hex: "#FBF3AB", name: "Picasso" },
  { hex: "#AAD1B6", name: "Gum Leaf" },
  { hex: "#A626D3", name: "Purple Heart" },
];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generateScheme();
});

swatches.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy-color]");

  if (!button) return;

  const hex = button.dataset.copyColor;
  await copyColor(hex);
});

generateScheme();

async function generateScheme() {
  const hex = seedColorInput.value.replace("#", "");
  const mode = modeSelect.value;
  const requestUrl = `${API_BASE_URL}?hex=${hex}&mode=${mode}&count=${COLOR_COUNT}`;

  setStatus("Loading palette...");
  form.setAttribute("aria-busy", "true");

  try {
    const response = await fetch(requestUrl);

    if (!response.ok) {
      throw new Error(`The Color API returned ${response.status}`);
    }

    const data = await response.json();
    const colors = data.colors.map((color) => ({
      hex: color.hex.value,
      name: color.name.value,
    }));

    renderSwatches(colors);
    setStatus("Palette ready", true);
  } catch (error) {
    console.error(error);
    renderSwatches(fallbackPalette);
    setStatus("Showing fallback palette", true);
  } finally {
    form.removeAttribute("aria-busy");
  }
}

function renderSwatches(colors) {
  swatches.replaceChildren(
    ...colors.map((color) => {
      const node = swatchTemplate.content.cloneNode(true);
      const card = node.querySelector(".swatch-card");
      const colorButton = node.querySelector(".swatch-color");
      const hexButton = node.querySelector(".hex-button");
      const colorName = node.querySelector(".color-name");

      card.style.setProperty("--swatch", color.hex);
      colorButton.style.backgroundColor = color.hex;
      colorButton.dataset.copyColor = color.hex;
      colorButton.ariaLabel = `Copy ${color.hex}`;
      hexButton.textContent = color.hex;
      hexButton.dataset.copyColor = color.hex;
      hexButton.ariaLabel = `Copy ${color.hex}`;
      colorName.textContent = color.name;

      return node;
    }),
  );
}

async function copyColor(hex) {
  try {
    await navigator.clipboard.writeText(hex);
    setStatus(`${hex} copied`, true);
  } catch {
    setStatus(hex, true);
  }
}

function setStatus(message, autoHide = false) {
  statusMessage.textContent = message;
  statusMessage.classList.add("is-visible");

  if (autoHide) {
    window.clearTimeout(setStatus.timeout);
    setStatus.timeout = window.setTimeout(() => {
      statusMessage.classList.remove("is-visible");
    }, 1800);
  }
}
