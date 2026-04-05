const paintings = [
  {
    id: 1,
    title: "Golden Reverie",
    collection: "Echoes of Light",
    medium: "Oil on canvas",
    size: "Large",
    dimensions: "36 x 48 in",
    price: 185000,
    status: "Available",
    year: 2025,
    mood: "luminous, layered, atmospheric",
    description: "A warm large-format painting built with amber tones and sweeping movement for statement walls.",
    accent: "linear-gradient(140deg, #b85c38, #f1b36d 58%, #433227)"
  },
  {
    id: 2,
    title: "Quiet Courtyard",
    collection: "House of Memory",
    medium: "Acrylic on canvas",
    size: "Medium",
    dimensions: "24 x 30 in",
    price: 78000,
    status: "Available",
    year: 2024,
    mood: "architectural, calm, earthy",
    description: "A balanced composition inspired by intimate spaces, textured walls, and late-afternoon light.",
    accent: "linear-gradient(140deg, #c99874, #efdbc9 55%, #54675f)"
  },
  {
    id: 3,
    title: "Festival Rain",
    collection: "City Pulse",
    medium: "Mixed media",
    size: "Large",
    dimensions: "40 x 54 in",
    price: 210000,
    status: "Commission",
    year: 2026,
    mood: "energetic, layered, cinematic",
    description: "An expressive cityscape concept with metallic undertones and gestural movement for contemporary interiors.",
    accent: "linear-gradient(140deg, #385247, #9cc1af 52%, #f0d4ad)"
  },
  {
    id: 4,
    title: "Blush Horizon",
    collection: "Afterglow Studies",
    medium: "Watercolor and ink",
    size: "Small",
    dimensions: "12 x 16 in",
    price: 32000,
    status: "Available",
    year: 2025,
    mood: "soft, airy, poetic",
    description: "A delicate work with a light palette, suited to quiet corners, reading rooms, and intimate gifting.",
    accent: "linear-gradient(140deg, #f2b5a7, #fff0df 56%, #c06f52)"
  },
  {
    id: 5,
    title: "River Hymn",
    collection: "Earth & Water",
    medium: "Oil on linen",
    size: "Medium",
    dimensions: "30 x 30 in",
    price: 98000,
    status: "Reserved",
    year: 2023,
    mood: "organic, fluid, contemplative",
    description: "A circular flow of greens and ochres capturing reflection, current, and a sense of grounded stillness.",
    accent: "linear-gradient(140deg, #5b7967, #cfe0bf 50%, #8e5a3c)"
  },
  {
    id: 6,
    title: "Velvet Procession",
    collection: "Wedding Studies",
    medium: "Oil on canvas",
    size: "Large",
    dimensions: "36 x 48 in",
    price: 165000,
    status: "Available",
    year: 2026,
    mood: "romantic, ceremonial, rich",
    description: "A wedding-inspired composition that previews the artist's ability to translate celebration into a collectible heirloom.",
    accent: "linear-gradient(140deg, #6f3240, #f0c7b6 56%, #d3a56a)"
  },
  {
    id: 7,
    title: "Whispered Orchard",
    collection: "Earth & Water",
    medium: "Acrylic on board",
    size: "Small",
    dimensions: "14 x 18 in",
    price: 28000,
    status: "Sold",
    year: 2024,
    mood: "fresh, natural, bright",
    description: "A compact landscape study with layered foliage marks and soft golden highlights.",
    accent: "linear-gradient(140deg, #7f9a58, #eef0ce 58%, #d29956)"
  },
  {
    id: 8,
    title: "Nocturne Window",
    collection: "House of Memory",
    medium: "Oil on wood",
    size: "Medium",
    dimensions: "22 x 28 in",
    price: 86000,
    status: "Commission",
    year: 2026,
    mood: "moody, intimate, layered",
    description: "A shadow-rich interior study that balances quiet architecture with glowing window light.",
    accent: "linear-gradient(140deg, #2d3944, #95aab5 54%, #c8aa74)"
  },
  {
    id: 9,
    title: "Saffron Tide",
    collection: "Echoes of Light",
    medium: "Mixed media",
    size: "Large",
    dimensions: "42 x 60 in",
    price: 235000,
    status: "Available",
    year: 2026,
    mood: "dramatic, radiant, immersive",
    description: "A museum-scale original with glowing ochres and textured contrast, ideal for luxury hospitality or statement homes.",
    accent: "linear-gradient(140deg, #df8a31, #ffdf9a 53%, #8d3b1c)"
  },
  {
    id: 10,
    title: "Rosewater Letter",
    collection: "Afterglow Studies",
    medium: "Watercolor and gouache",
    size: "Small",
    dimensions: "11 x 14 in",
    price: 25000,
    status: "Available",
    year: 2023,
    mood: "romantic, delicate, giftable",
    description: "A compact floral abstraction with soft pink tones and a refined paper texture.",
    accent: "linear-gradient(140deg, #dc8e9b, #fdece8 58%, #85565c)"
  },
  {
    id: 11,
    title: "Monsoon Arcade",
    collection: "City Pulse",
    medium: "Acrylic on canvas",
    size: "Medium",
    dimensions: "26 x 34 in",
    price: 92000,
    status: "Available",
    year: 2025,
    mood: "urban, rhythmic, reflective",
    description: "A contemporary scene with rain-slick surfaces, warm reflections, and confident brushwork.",
    accent: "linear-gradient(140deg, #3b4f60, #bad0dd 55%, #c8844f)"
  },
  {
    id: 12,
    title: "Ceremony Bloom",
    collection: "Wedding Studies",
    medium: "Oil and charcoal",
    size: "Medium",
    dimensions: "24 x 36 in",
    price: 118000,
    status: "Available",
    year: 2026,
    mood: "floral, celebratory, heirloom",
    description: "A layered wedding portrait study exploring floral atmosphere, silhouettes, and ceremonial warmth.",
    accent: "linear-gradient(140deg, #8f5664, #f2d5cf 56%, #c59a63)"
  }
];

const weddingPackages = [
  {
    title: "Ceremony Sketch",
    price: 45000,
    note: "For intimate celebrations and minimalist keepsake storytelling.",
    tag: "Entry package",
    featured: false,
    features: [
      "On-site presence for up to 3 hours",
      "8 x 10 in or 10 x 12 in live composition",
      "Best for couple portrait or one key moment",
      "Studio finishing and protective sealing"
    ]
  },
  {
    title: "Signature Canvas",
    price: 95000,
    note: "Balanced live experience for most weddings with a fuller final artwork.",
    tag: "Most requested",
    featured: true,
    features: [
      "On-site painting for up to 5 hours",
      "16 x 20 in or 18 x 24 in premium canvas",
      "Pre-event consultation and palette planning",
      "Studio refinement, varnish, and ready-to-frame finish"
    ]
  },
  {
    title: "Heirloom Panorama",
    price: 165000,
    note: "A premium statement piece designed as a family keepsake and display artwork.",
    tag: "Luxury tier",
    featured: false,
    features: [
      "On-site painting for up to 8 hours",
      "24 x 36 in or 30 x 40 in statement canvas",
      "Venue detail storytelling with broader composition",
      "Priority finishing, premium packaging, and private review round"
    ]
  }
];

const state = {
  search: "",
  collection: "all",
  medium: "all",
  size: "all",
  price: 250000,
  status: "all",
  sort: "featured"
};

const galleryGrid = document.getElementById("galleryGrid");
const resultsSummary = document.getElementById("resultsSummary");
const artworkTotal = document.getElementById("artwork-total");
const collectionFilter = document.getElementById("collectionFilter");
const mediumFilter = document.getElementById("mediumFilter");
const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");
const priceFilterValue = document.getElementById("priceFilterValue");
const statusFilter = document.getElementById("statusFilter");
const sortFilter = document.getElementById("sortFilter");
const sizeFilterButtons = document.querySelectorAll("#sizeFilter .chip");
const resetFiltersButton = document.getElementById("resetFilters");
const packageGrid = document.getElementById("packageGrid");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const modal = document.getElementById("artModal");
const closeModalButton = document.getElementById("closeModal");

const modalElements = {
  visual: document.getElementById("modalVisual"),
  collection: document.getElementById("modalCollection"),
  title: document.getElementById("modalTitle"),
  price: document.getElementById("modalPrice"),
  description: document.getElementById("modalDescription"),
  meta: document.getElementById("modalMeta")
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

function populateSelect(selectElement, values, label) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value || label;
    selectElement.append(option);
  });
}

function initializeFilters() {
  if (!collectionFilter || !mediumFilter || !artworkTotal || !priceFilterValue || !priceFilter) {
    return;
  }

  const collections = [...new Set(paintings.map((painting) => painting.collection))];
  const mediums = [...new Set(paintings.map((painting) => painting.medium))];

  populateSelect(collectionFilter, collections, "All collections");
  populateSelect(mediumFilter, mediums, "All mediums");

  artworkTotal.textContent = paintings.length;
  priceFilterValue.textContent = `Up to ${formatCurrency(Number(priceFilter.value))}`;
}

function getFilteredPaintings() {
  const query = state.search.trim().toLowerCase();

  return paintings
    .filter((painting) => {
      const matchesSearch =
        !query ||
        [painting.title, painting.collection, painting.mood, painting.medium]
          .join(" ")
          .toLowerCase()
          .includes(query);

      const matchesCollection = state.collection === "all" || painting.collection === state.collection;
      const matchesMedium = state.medium === "all" || painting.medium === state.medium;
      const matchesSize = state.size === "all" || painting.size === state.size;
      const matchesPrice = painting.price <= state.price;
      const matchesStatus = state.status === "all" || painting.status === state.status;

      return matchesSearch && matchesCollection && matchesMedium && matchesSize && matchesPrice && matchesStatus;
    })
    .sort((a, b) => {
      if (state.sort === "price-asc") {
        return a.price - b.price;
      }

      if (state.sort === "price-desc") {
        return b.price - a.price;
      }

      if (state.sort === "year-desc") {
        return b.year - a.year;
      }

      const featuredScore = (painting) => {
        if (painting.collection === "Wedding Studies") return 0;
        if (painting.status === "Available") return 1;
        return 2;
      };

      return featuredScore(a) - featuredScore(b);
    });
}

function renderGallery() {
  if (!galleryGrid || !resultsSummary) {
    return;
  }

  const filteredPaintings = getFilteredPaintings();

  resultsSummary.textContent = `${filteredPaintings.length} work${filteredPaintings.length === 1 ? "" : "s"} shown`;
  galleryGrid.innerHTML = "";

  if (!filteredPaintings.length) {
    const emptyCard = document.createElement("article");
    emptyCard.className = "art-card";
    emptyCard.innerHTML = `
      <div class="art-card__content">
        <p class="eyebrow">No match found</p>
        <h3>Try widening the filters.</h3>
        <p class="art-card__description">
          Increase the budget cap, switch to all collections, or clear the search term to see more artworks.
        </p>
      </div>
    `;
    galleryGrid.append(emptyCard);
    return;
  }

  filteredPaintings.forEach((painting) => {
    const card = document.createElement("article");
    card.className = "art-card reveal";
    card.innerHTML = `
      <div class="art-card__visual" style="background:${painting.accent}">
        <span class="art-card__status">${painting.status}</span>
        <span class="art-card__collection">${painting.collection}</span>
      </div>
      <div class="art-card__content">
        <div class="art-card__header">
          <div>
            <p class="eyebrow">${painting.medium}</p>
            <h3>${painting.title}</h3>
          </div>
          <span class="art-card__price">${formatCurrency(painting.price)}</span>
        </div>

        <dl class="art-card__meta">
          <div>
            <dt>Painting range</dt>
            <dd>${painting.size}</dd>
          </div>
          <div>
            <dt>Dimensions</dt>
            <dd>${painting.dimensions}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>${painting.year}</dd>
          </div>
          <div>
            <dt>Mood</dt>
            <dd>${painting.mood}</dd>
          </div>
        </dl>

        <p class="art-card__description">${painting.description}</p>

        <div class="art-card__footer">
          <span class="art-card__year">${painting.collection}</span>
          <button class="card-action" type="button" data-art-id="${painting.id}">View details</button>
        </div>
      </div>
    `;
    galleryGrid.append(card);
  });

  revealVisibleElements();
}

function renderPackages() {
  if (!packageGrid) {
    return;
  }

  packageGrid.innerHTML = "";

  weddingPackages.forEach((pkg) => {
    const card = document.createElement("article");
    card.className = `package-card${pkg.featured ? " featured" : ""}`;
    card.innerHTML = `
      <span class="package-tag">${pkg.tag}</span>
      <h3>${pkg.title}</h3>
      <p class="package-price">${formatCurrency(pkg.price)}</p>
      <p class="package-note">${pkg.note}</p>
      <ul class="package-features">
        ${pkg.features.map((feature) => `<li>${feature}</li>`).join("")}
      </ul>
      <a class="button ${pkg.featured ? "ghost" : "primary"}" href="#contact">Request this package</a>
    `;
    packageGrid.append(card);
  });
}

function updateState(partialState) {
  Object.assign(state, partialState);
  renderGallery();
}

function openArtworkModal(id) {
  if (
    !modal ||
    !modalElements.visual ||
    !modalElements.collection ||
    !modalElements.title ||
    !modalElements.price ||
    !modalElements.description ||
    !modalElements.meta
  ) {
    return;
  }

  const painting = paintings.find((item) => item.id === Number(id));
  if (!painting) return;

  modalElements.visual.style.background = painting.accent;
  modalElements.collection.textContent = painting.collection;
  modalElements.title.textContent = painting.title;
  modalElements.price.textContent = `${formatCurrency(painting.price)} | ${painting.status}`;
  modalElements.description.textContent = painting.description;
  modalElements.meta.innerHTML = `
    <div>
      <dt>Medium</dt>
      <dd>${painting.medium}</dd>
    </div>
    <div>
      <dt>Painting range</dt>
      <dd>${painting.size}</dd>
    </div>
    <div>
      <dt>Dimensions</dt>
      <dd>${painting.dimensions}</dd>
    </div>
    <div>
      <dt>Year</dt>
      <dd>${painting.year}</dd>
    </div>
    <div>
      <dt>Collection</dt>
      <dd>${painting.collection}</dd>
    </div>
    <div>
      <dt>Style note</dt>
      <dd>${painting.mood}</dd>
    </div>
  `;

  modal.showModal();
}

function closeArtworkModal() {
  if (modal && modal.open) {
    modal.close();
  }
}

function resetFilters() {
  if (
    !searchInput ||
    !collectionFilter ||
    !mediumFilter ||
    !priceFilter ||
    !statusFilter ||
    !sortFilter ||
    !priceFilterValue
  ) {
    return;
  }

  state.search = "";
  state.collection = "all";
  state.medium = "all";
  state.size = "all";
  state.price = 250000;
  state.status = "all";
  state.sort = "featured";

  searchInput.value = "";
  collectionFilter.value = "all";
  mediumFilter.value = "all";
  priceFilter.value = "250000";
  statusFilter.value = "all";
  sortFilter.value = "featured";
  priceFilterValue.textContent = `Up to ${formatCurrency(250000)}`;

  sizeFilterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.size === "all");
  });

  renderGallery();
}

function revealVisibleElements() {
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((element) => observer.observe(element));
}

function bindEvents() {
  if (collectionFilter) {
    collectionFilter.addEventListener("change", (event) => {
      updateState({ collection: event.target.value });
    });
  }

  if (mediumFilter) {
    mediumFilter.addEventListener("change", (event) => {
      updateState({ medium: event.target.value });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      updateState({ search: event.target.value });
    });
  }

  if (priceFilter && priceFilterValue) {
    priceFilter.addEventListener("input", (event) => {
      const value = Number(event.target.value);
      priceFilterValue.textContent = `Up to ${formatCurrency(value)}`;
      updateState({ price: value });
    });
  }

  if (statusFilter) {
    statusFilter.addEventListener("change", (event) => {
      updateState({ status: event.target.value });
    });
  }

  if (sortFilter) {
    sortFilter.addEventListener("change", (event) => {
      updateState({ sort: event.target.value });
    });
  }

  sizeFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      sizeFilterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      updateState({ size: button.dataset.size });
    });
  });

  if (resetFiltersButton) {
    resetFiltersButton.addEventListener("click", resetFilters);
  }

  if (galleryGrid) {
    galleryGrid.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-art-id]");
      if (trigger) {
        openArtworkModal(trigger.dataset.artId);
      }
    });
  }

  if (closeModalButton) {
    closeModalButton.addEventListener("click", closeArtworkModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.dataset.close === "true") {
        closeArtworkModal();
      }
    });
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
      });
    });
  }

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeArtworkModal();
    }
  });
}

initializeFilters();
renderGallery();
renderPackages();
bindEvents();
revealVisibleElements();
