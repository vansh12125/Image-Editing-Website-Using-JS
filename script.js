const filters = [
  {
    name: "Brightness",
    value: 100,
    default: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  {
    name: "Contrast",
    value: 100,
    default: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  {
    name: "Saturation",
    value: 100,
    default: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  {
    name: "Grayscale",
    value: 0,
    min: 0,
    default: 0,
    max: 100,
    unit: "%",
  },
  {
    name: "Hue",
    value: 0,
    default: 0,
    min: 0,
    max: 360,
    unit: "°",
  },
  {
    name: "Blur",
    value: 0,
    default: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  {
    name: "Sepia",
    value: 0,
    default: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  {
    name: "Invert",
    value: 0,
    default: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
];

const presets = [
  {
    name: "Cinematic",
    filters: {
      Brightness: 92,
      Contrast: 130,
      Saturation: 85,
      Grayscale: 0,
      Hue: 8,
      Blur: 0,
      Sepia: 8,
    },
  },

  {
    name: "Vintage",
    filters: {
      Brightness: 105,
      Contrast: 90,
      Saturation: 80,
      Grayscale: 0,
      Hue: 0,
      Blur: 0,
      Sepia: 35,
    },
  },

  {
    name: "Dreamy",
    filters: {
      Brightness: 110,
      Contrast: 85,
      Saturation: 115,
      Grayscale: 0,
      Hue: 5,
      Blur: 2,
      Sepia: 10,
    },
  },

  {
    name: "Black & White",
    filters: {
      Brightness: 102,
      Contrast: 135,
      Saturation: 0,
      Grayscale: 100,
      Hue: 0,
      Blur: 0,
      Sepia: 0,
    },
  },

  {
    name: "Noir",
    filters: {
      Brightness: 90,
      Contrast: 170,
      Saturation: 20,
      Grayscale: 100,
      Hue: 0,
      Blur: 0,
      Sepia: 8,
    },
  },

  {
    name: "Vibrant",
    filters: {
      Brightness: 105,
      Contrast: 120,
      Saturation: 145,
      Grayscale: 0,
      Hue: 0,
      Blur: 0,
      Sepia: 0,
    },
  },

  {
    name: "Pastel",
    filters: {
      Brightness: 112,
      Contrast: 88,
      Saturation: 75,
      Grayscale: 0,
      Hue: 18,
      Blur: 1,
      Sepia: 6,
    },
  },

  {
    name: "Soft Matte",
    filters: {
      Brightness: 104,
      Contrast: 78,
      Saturation: 92,
      Grayscale: 0,
      Hue: 0,
      Blur: 1,
      Sepia: 5,
    },
  },

  {
    name: "Instagram",
    filters: {
      Brightness: 104,
      Contrast: 115,
      Saturation: 120,
      Grayscale: 0,
      Hue: 4,
      Blur: 0,
      Sepia: 8,
    },
  },
];

const filterContainer = document.querySelector("#filter-cont");
const selectImageInput = document.querySelector("#select-img");
const imageCanvas = document.querySelector("#image-canvas");
const canvasContext = imageCanvas.getContext("2d");
const noImgSelectElements = document.querySelectorAll(".no-img-select");
const imagePlaceHolderElement = document.querySelector(".placeholder");
let currentImage = null;
const imageContainer = document.querySelector("#image-cont");
const resetFilterButton = document.querySelector("#reset-btn");
const downloadImageButton = document.querySelector("#download-btn");

let imageData = null;

const addFilterInUi = () => {
  filterContainer.innerHTML = "";
  filters.forEach((filter) => {
    const div = document.createElement("div");
    div.className = "filters";

    div.innerHTML = `
    <div class="filter-title">
      <label for="${filter.name.toLowerCase()}">${filter.name}</label>
      <span class="filter-value">${filter.value}${filter.unit}</span>
    </div>
    <input
      type="range"
      name="${filter.name.toLowerCase()}"
      id="${filter.name.toLowerCase()}"
      min="${filter.min}"
      max="${filter.max}"
      value="${filter.value}"
    />
  `;
    filterContainer.appendChild(div);
  });
};

const addPresetInUi = () => {
  const presetCont = document.querySelector("#presets-cont");
  presetCont.innerHTML = "";
  const h2 = document.createElement("h2");
  h2.textContent = "Presets";
  presetCont.appendChild(h2);
  const ul = document.createElement("ul");
  ul.classList.add("presets-list");
  presets.forEach((p) => {
    const li = document.createElement("li");
    li.classList.add("preset");
    li.textContent = p.name;
    li.id = p.name;
    li.name = p.name;
    ul.appendChild(li);
    li.addEventListener("click", (e) => {
      applyPreset(e.target.name);
    });
  });
  presetCont.appendChild(ul);
};

selectImageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  imageData = {
    name: file.name,
    type: file.type,
  };
  const img = new Image();
  img.src = URL.createObjectURL(file);
  imagePlaceHolderElement.classList.remove("hide");

  img.onload = () => {
    hideNoImageSelectedElements();
    currentImage = img;
    requestAnimationFrame(() => {
      drawImage(img);
    });
  };

  addFilterInUi();
  addPresetInUi();
});

const hideNoImageSelectedElements = () => {
  noImgSelectElements.forEach((e) => {
    e.classList.add("hide");
  });
};

function drawImage(img) {
  const rect = imageContainer.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  imageCanvas.width = rect.width * dpr;
  imageCanvas.height = rect.height * dpr;

  imageCanvas.style.width = rect.width + "px";
  imageCanvas.style.height = rect.height + "px";

  canvasContext.setTransform(dpr, 0, 0, dpr, 0, 0);

  const brightness = filters.find((f) => f.name === "Brightness").value;
  const contrast = filters.find((f) => f.name === "Contrast").value;
  const saturation = filters.find((f) => f.name === "Saturation").value;
  const grayscale = filters.find((f) => f.name === "Grayscale").value;
  const hue = filters.find((f) => f.name === "Hue").value;
  const blur = filters.find((f) => f.name === "Blur").value;
  const sepia = filters.find((f) => f.name === "Sepia").value;
  const invert = filters.find((f) => f.name === "Invert").value;

  canvasContext.filter = `
  brightness(${brightness}%)
  contrast(${contrast}%)
  saturate(${saturation}%)
  grayscale(${grayscale}%)
  hue-rotate(${hue}deg)
  blur(${blur}px)
  sepia(${sepia}%)
  invert(${invert}%)
`;

  filters.forEach((filter) => {
    const input = document.getElementById(filter.name.toLowerCase());
    const value = input.previousElementSibling.querySelector(".filter-value");

    input.value = filter.value;
    value.textContent = `${filter.value}${filter.unit}`;
  });

  const cw = rect.width;
  const ch = rect.height;

  const iw = img.width;
  const ih = img.height;

  const scale = Math.min(cw / iw, ch / ih);

  const dw = iw * scale;
  const dh = ih * scale;

  const dx = (cw - dw) / 2;
  const dy = (ch - dh) / 2;

  canvasContext.clearRect(0, 0, cw, ch);
  canvasContext.drawImage(img, dx, dy, dw, dh);
}

window.addEventListener("resize", () => {
  if (!currentImage) return;

  imageCanvas.width = imageCanvas.clientWidth;
  imageCanvas.height = imageCanvas.clientHeight;

  drawImage(currentImage);
});

filterContainer.addEventListener("input", (e) => {
  if (e.target.tagName !== "INPUT" || e.target.type !== "range") {
    return;
  }

  const filterElement = e.target;
  handleFilterChange(filterElement);
});

const handleFilterChange = (filterElement) => {
  if (!filterElement) return;

  const filter = filters.find((f) => f.name.toLowerCase() === filterElement.id);

  if (!filter) return;

  filter.value = filterElement.value;

  applyFilters();
};

const applyFilters = () => {
  drawImage(currentImage);
};

const resetFilter = () => {
  filters.map((e) => (e.value = e.default));

  filters.forEach((filter) => {
    const input = document.getElementById(filter.name.toLowerCase());
    const value = input.previousElementSibling.querySelector(".filter-value");

    input.value = filter.value;
    value.textContent = `${filter.value}${filter.unit}`;
  });
};

resetFilterButton.addEventListener("click", (e) => {
  if (!currentImage) {
    return;
  }
  resetFilter();
  drawImage(currentImage);
});

const downloadImage = () => {
  if (!currentImage || !imageData) return;

  const tempCanvas = document.createElement("canvas");
  const ctx = tempCanvas.getContext("2d");

  tempCanvas.width = currentImage.width;
  tempCanvas.height = currentImage.height;

  const brightness = filters.find((f) => f.name === "Brightness").value;
  const contrast = filters.find((f) => f.name === "Contrast").value;
  const saturation = filters.find((f) => f.name === "Saturation").value;
  const grayscale = filters.find((f) => f.name === "Grayscale").value;
  const hue = filters.find((f) => f.name === "Hue").value;
  const blur = filters.find((f) => f.name === "Blur").value;
  const sepia = filters.find((f) => f.name === "Sepia").value;

  ctx.filter = `
    brightness(${brightness}%)
    contrast(${contrast}%)
    saturate(${saturation}%)
    grayscale(${grayscale}%)
    hue-rotate(${hue}deg)
    blur(${blur}px)
    sepia(${sepia}%)
  `;

  ctx.drawImage(currentImage, 0, 0);

  const link = document.createElement("a");
  link.download = "Edited " + imageData.name;
  link.href = tempCanvas.toDataURL(imageData.type);
  link.click();
};

downloadImageButton.addEventListener("click", () => {
  downloadImage();
});

const applyPreset = (name) => {
  if (!name || !currentImage) {
    return;
  }
  const preset = presets.find((p) => p.name === name);
  if (!preset) return;

  filters.forEach((filter) => {
    filter.value = preset.filters[filter.name];
  });

  drawImage(currentImage);
};
