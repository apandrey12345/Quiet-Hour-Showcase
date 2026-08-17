const offers = [
  {
    id: "morning-form",
    category: "coffee",
    categoryLabel: "Coffee",
    place: "Morning Form",
    title: "20% off coffee and a croissant",
    description: "A quiet late-morning set, available until the lunch rush begins.",
    discount: 20,
    distance: 0.8,
    minutes: 42,
    image: "assets/coffee-offer.jpg",
    code: "QH-C7M4",
    x: 67,
    y: 35,
  },
  {
    id: "bread-room",
    category: "bakery",
    categoryLabel: "Bakery",
    place: "Bread Room",
    title: "Second pastry for half price",
    description: "Choose any two buns or berry pastries from today's counter.",
    discount: 25,
    distance: 1.7,
    minutes: 78,
    image: "assets/bakery-offer.jpg",
    code: "QH-B2P8",
    x: 31,
    y: 58,
  },
  {
    id: "soft-corner",
    category: "dessert",
    categoryLabel: "Desserts",
    place: "Soft Corner",
    title: "Dessert set for 690 RUB",
    description: "One plated dessert and tea during the calm afternoon window.",
    discount: 18,
    distance: 3.4,
    minutes: 96,
    image: "assets/dessert-offer.jpg",
    code: "QH-D9K2",
    x: 70,
    y: 68,
  },
];

const state = {
  screen: "customer",
  category: "all",
  radius: 5,
  highDiscountOnly: false,
  customerView: "list",
  businessTab: "offers",
};

const offerList = document.querySelector("#offer-list");
const mapMarkers = document.querySelector("#map-markers");
const offerCount = document.querySelector("#offer-count");
const radiusInput = document.querySelector("#radius-input");
const radiusValue = document.querySelector("#radius-value");
const radiusRing = document.querySelector("#radius-ring");
const customerLayout = document.querySelector(".customer-layout");
const filterButton = document.querySelector(".filter-button");
const dialog = document.querySelector("#offer-dialog");
const toast = document.querySelector("#toast");

let toastTimer;

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function filteredOffers() {
  return offers.filter((offer) => {
    const categoryMatches = state.category === "all" || offer.category === state.category;
    const radiusMatches = offer.distance <= state.radius;
    const discountMatches = !state.highDiscountOnly || offer.discount >= 20;
    return categoryMatches && radiusMatches && discountMatches;
  });
}

function offerCardMarkup(offer) {
  return `
    <article class="offer-card" data-offer-id="${offer.id}">
      <div class="offer-photo">
        <img src="${offer.image}" alt="Fictional ${offer.categoryLabel.toLowerCase()} offer from ${offer.place}">
        <span class="discount-badge">${offer.discount}%</span>
      </div>
      <div class="offer-content">
        <div class="offer-place-row">
          <span class="offer-place">${offer.place}</span>
          <span class="offer-distance">${offer.distance.toFixed(1)} km away</span>
        </div>
        <p class="eyebrow">${offer.categoryLabel}</p>
        <h2>${offer.title}</h2>
        <p>${offer.description}</p>
        <div class="offer-meta">
          <span class="offer-status">Active now</span>
          <span>${offer.minutes} min remaining</span>
        </div>
        <button class="primary-button open-offer" type="button" data-offer-id="${offer.id}">Open offer</button>
      </div>
    </article>
  `;
}

function markerMarkup(offer) {
  return `
    <button
      class="map-marker"
      type="button"
      data-offer-id="${offer.id}"
      aria-label="Open ${offer.title} from ${offer.place}"
      style="left:${offer.x}%;top:${offer.y}%"
    >
      ${offer.discount}%
      <span>${offer.categoryLabel}</span>
    </button>
  `;
}

function renderOffers() {
  const visibleOffers = filteredOffers();
  offerCount.textContent = String(visibleOffers.length);

  if (visibleOffers.length === 0) {
    offerList.innerHTML = `
      <div class="empty-state">
        <h2>Quiet for now.</h2>
        <p>Adjust the radius or category to reveal another fictional offer.</p>
      </div>
    `;
  } else {
    offerList.innerHTML = visibleOffers.map(offerCardMarkup).join("");
  }

  mapMarkers.innerHTML = visibleOffers.map(markerMarkup).join("");
  radiusRing.style.width = `${150 + state.radius * 21}px`;
  radiusRing.style.height = `${150 + state.radius * 21}px`;
}

function selectScreen(screen) {
  state.screen = screen;
  document.querySelectorAll("[data-screen-panel]").forEach((panel) => {
    const isSelected = panel.dataset.screenPanel === screen;
    panel.hidden = !isSelected;
    panel.classList.toggle("is-active", isSelected);
  });
  document.querySelectorAll("[data-screen]").forEach((button) => {
    const isSelected = button.dataset.screen === screen;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  history.replaceState(null, "", `#${screen}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectCustomerView(view) {
  state.customerView = view;
  customerLayout.dataset.customerView = view;
  document.querySelectorAll("[data-view]").forEach((button) => {
    const isSelected = button.dataset.view === view;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function selectBusinessTab(tabName) {
  state.businessTab = tabName;
  document.querySelectorAll("[data-business-panel]").forEach((panel) => {
    const isSelected = panel.dataset.businessPanel === tabName;
    panel.hidden = !isSelected;
    panel.classList.toggle("is-active", isSelected);
  });
  document.querySelectorAll("[data-business-tab]").forEach((button) => {
    const isSelected = button.dataset.businessTab === tabName;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-selected", String(isSelected));
  });
}

function openOffer(offerId) {
  const offer = offers.find((item) => item.id === offerId);
  if (!offer) return;

  document.querySelector("#dialog-image").src = offer.image;
  document.querySelector("#dialog-image").alt = `Fictional ${offer.categoryLabel.toLowerCase()} offer`;
  document.querySelector("#dialog-category").textContent = offer.categoryLabel;
  document.querySelector("#dialog-title").textContent = offer.title;
  document.querySelector("#dialog-place").textContent = offer.place;
  document.querySelector("#dialog-code").textContent = offer.code;
  document.querySelector("#dialog-distance").textContent = `${offer.distance.toFixed(1)} km away`;
  document.querySelector("#dialog-time").textContent = `Active for ${offer.minutes} min`;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function closeOffer() {
  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

document.addEventListener("click", (event) => {
  const brandLink = event.target.closest(".brand");
  if (brandLink) {
    event.preventDefault();
    selectScreen("customer");
    return;
  }

  const screenButton = event.target.closest("[data-screen]");
  if (screenButton) {
    selectScreen(screenButton.dataset.screen);
    return;
  }

  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    state.category = categoryButton.dataset.category;
    document.querySelectorAll("[data-category]").forEach((button) => {
      button.classList.toggle("is-active", button === categoryButton);
    });
    renderOffers();
    return;
  }

  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    selectCustomerView(viewButton.dataset.view);
    return;
  }

  const businessTab = event.target.closest("[data-business-tab]");
  if (businessTab) {
    selectBusinessTab(businessTab.dataset.businessTab);
    return;
  }

  const offerButton = event.target.closest("[data-offer-id]");
  if (offerButton) {
    openOffer(offerButton.dataset.offerId);
    return;
  }

  const mockAction = event.target.closest(".mock-action");
  if (mockAction) {
    showToast(mockAction.dataset.message || "Demo action complete");
  }
});

radiusInput.addEventListener("input", () => {
  state.radius = Number(radiusInput.value);
  radiusValue.textContent = String(state.radius);
  renderOffers();
});

filterButton.addEventListener("click", () => {
  state.highDiscountOnly = !state.highDiscountOnly;
  filterButton.setAttribute("aria-pressed", String(state.highDiscountOnly));
  showToast(state.highDiscountOnly ? "Showing offers of 20% or more" : "Showing every discount");
  renderOffers();
});

document.querySelector(".location-refresh").addEventListener("click", () => {
  const label = document.querySelector("#location-label");
  label.textContent = "Near Chistye Prudy, Moscow";
  showToast("Fictional location refreshed");
});

document.querySelector(".theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const enabled = document.body.classList.contains("dark-theme");
  localStorage.setItem("quietHourShowcaseTheme", enabled ? "dark" : "light");
});

document.querySelector(".dialog-close").addEventListener("click", closeOffer);
document.querySelector(".dialog-done").addEventListener("click", closeOffer);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeOffer();
});

if (localStorage.getItem("quietHourShowcaseTheme") === "dark") {
  document.body.classList.add("dark-theme");
}

const initialScreen = ["customer", "business", "project"].includes(location.hash.slice(1))
  ? location.hash.slice(1)
  : "customer";

renderOffers();
selectCustomerView("list");
selectBusinessTab("offers");
selectScreen(initialScreen);
