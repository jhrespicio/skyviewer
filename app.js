"use strict";

const GEOCODING_ENDPOINT = "https://geocoding-api.open-meteo.com/v1/search";
const TIMEZONE_LOOKUP_ENDPOINT = "https://api.open-meteo.com/v1/forecast";
const CITY_SEARCH_RESULT_LIMIT = 8;
const LOCATION_CLOCK_REFRESH_MS = 30000;

const BRIGHT_STARS = [
  { name: "Sirius", ra: 6.7525, dec: -16.7161, mag: -1.46 },
  { name: "Canopus", ra: 6.3992, dec: -52.6957, mag: -0.74 },
  { name: "Arcturus", ra: 14.261, dec: 19.1824, mag: -0.05 },
  { name: "Rigil Kentaurus", ra: 14.6601, dec: -60.8339, mag: -0.27 },
  { name: "Vega", ra: 18.6156, dec: 38.7837, mag: 0.03 },
  { name: "Capella", ra: 5.2782, dec: 45.9979, mag: 0.08 },
  { name: "Rigel", ra: 5.2423, dec: -8.2016, mag: 0.12 },
  { name: "Procyon", ra: 7.655, dec: 5.225, mag: 0.34 },
  { name: "Achernar", ra: 1.6286, dec: -57.2368, mag: 0.46 },
  { name: "Betelgeuse", ra: 5.9195, dec: 7.4071, mag: 0.5 },
  { name: "Hadar", ra: 14.0637, dec: -60.373, mag: 0.61 },
  { name: "Altair", ra: 19.8464, dec: 8.8683, mag: 0.77 },
  { name: "Acrux", ra: 12.4433, dec: -63.0991, mag: 0.76 },
  { name: "Aldebaran", ra: 4.5987, dec: 16.5093, mag: 0.85 },
  { name: "Spica", ra: 13.4199, dec: -11.1614, mag: 0.98 },
  { name: "Antares", ra: 16.4901, dec: -26.432, mag: 1.06 },
  { name: "Pollux", ra: 7.7553, dec: 28.0262, mag: 1.14 },
  { name: "Fomalhaut", ra: 22.9608, dec: -29.6222, mag: 1.16 },
  { name: "Deneb", ra: 20.6905, dec: 45.2803, mag: 1.25 },
  { name: "Mimosa", ra: 12.7954, dec: -59.6888, mag: 1.25 },
  { name: "Regulus", ra: 10.1395, dec: 11.9672, mag: 1.35 },
  { name: "Adhara", ra: 6.9771, dec: -28.9721, mag: 1.5 },
  { name: "Castor", ra: 7.5766, dec: 31.8883, mag: 1.58 },
  { name: "Shaula", ra: 17.5601, dec: -37.1038, mag: 1.62 },
  { name: "Gacrux", ra: 12.5194, dec: -57.1132, mag: 1.63 },
  { name: "Bellatrix", ra: 5.4189, dec: 6.3497, mag: 1.64 },
  { name: "Elnath", ra: 5.4382, dec: 28.6075, mag: 1.65 },
  { name: "Miaplacidus", ra: 9.220, dec: -69.7172, mag: 1.67 },
  { name: "Alnilam", ra: 5.6036, dec: -1.2019, mag: 1.69 },
  { name: "Alnitak", ra: 5.6793, dec: -1.9426, mag: 1.74 },
  { name: "Mintaka", ra: 5.5334, dec: -0.2991, mag: 2.23 },
  { name: "Alnair", ra: 22.1372, dec: -46.9609, mag: 1.74 },
  { name: "Alioth", ra: 12.9005, dec: 55.9598, mag: 1.76 },
  { name: "Dubhe", ra: 11.0621, dec: 61.7508, mag: 1.79 },
  { name: "Mirfak", ra: 3.4054, dec: 49.8612, mag: 1.79 },
  { name: "Kaus Australis", ra: 18.4029, dec: -34.3846, mag: 1.79 },
  { name: "Wezen", ra: 7.1399, dec: -26.3932, mag: 1.83 },
  { name: "Alkaid", ra: 13.7924, dec: 49.3133, mag: 1.85 },
  { name: "Sargas", ra: 17.6219, dec: -42.9978, mag: 1.86 },
  { name: "Avior", ra: 8.3752, dec: -59.5095, mag: 1.86 },
  { name: "Menkalinan", ra: 5.9921, dec: 44.9474, mag: 1.9 },
  { name: "Atria", ra: 16.8111, dec: -69.0277, mag: 1.91 },
  { name: "Alhena", ra: 6.6285, dec: 16.3993, mag: 1.93 },
  { name: "Peacock", ra: 20.4275, dec: -56.735, mag: 1.94 },
  { name: "Polaris", ra: 2.5303, dec: 89.2641, mag: 1.98 },
  { name: "Mirzam", ra: 6.3783, dec: -17.9559, mag: 1.98 },
  { name: "Hamal", ra: 2.1196, dec: 23.4624, mag: 2.0 },
  { name: "Nunki", ra: 18.9211, dec: -26.2967, mag: 2.05 },
  { name: "Menkent", ra: 14.1114, dec: -36.3701, mag: 2.06 },
  { name: "Saiph", ra: 5.7959, dec: -9.6696, mag: 2.06 },
  { name: "Rasalhague", ra: 17.5822, dec: 12.56, mag: 2.07 },
  { name: "Kochab", ra: 14.8451, dec: 74.1555, mag: 2.08 },
  { name: "Alpheratz", ra: 0.1398, dec: 29.0904, mag: 2.06 },
  { name: "Denebola", ra: 11.8177, dec: 14.5721, mag: 2.14 },
  { name: "Algol", ra: 3.1361, dec: 40.9557, mag: 2.12 },
  { name: "Sadr", ra: 20.3705, dec: 40.2567, mag: 2.23 },
  { name: "Albireo", ra: 19.5126, dec: 27.9597, mag: 3.05 },
  { name: "Merak", ra: 11.0307, dec: 56.3824, mag: 2.37 },
  { name: "Phecda", ra: 11.8972, dec: 53.6948, mag: 2.43 },
  { name: "Megrez", ra: 12.2571, dec: 57.0326, mag: 3.31 },
  { name: "Mizar", ra: 13.3987, dec: 54.9254, mag: 2.23 },
  { name: "Markab", ra: 23.0793, dec: 15.2052, mag: 2.49 },
  { name: "Scheat", ra: 23.0629, dec: 28.0828, mag: 2.44 },
  { name: "Algenib", ra: 0.2206, dec: 15.1836, mag: 2.83 },
  { name: "Graffias", ra: 16.0906, dec: -19.8055, mag: 2.56 },
  { name: "Dschubba", ra: 16.0056, dec: -22.6217, mag: 2.29 },
  { name: "Delta Crucis", ra: 12.2524, dec: -58.7489, mag: 2.79 },
  { name: "Epsilon Crucis", ra: 12.356, dec: -60.4012, mag: 3.59 },
  { name: "Gienah", ra: 20.7707, dec: 33.9703, mag: 2.46 }
];

const LANDMARKS = [
  { id: "statue-of-liberty", name: "Statue of Liberty", place: "New York City, USA", region: "North America", latitude: 40.6892, longitude: -74.0445 },
  { id: "golden-gate-bridge", name: "Golden Gate Bridge", place: "San Francisco, USA", region: "North America", latitude: 37.8199, longitude: -122.4783 },
  { id: "grand-canyon", name: "Grand Canyon South Rim", place: "Arizona, USA", region: "North America", latitude: 36.057, longitude: -112.1438 },
  { id: "chichen-itza", name: "Chichen Itza", place: "Yucatan, Mexico", region: "North America", latitude: 20.6843, longitude: -88.5678 },
  { id: "cn-tower", name: "CN Tower", place: "Toronto, Canada", region: "North America", latitude: 43.6426, longitude: -79.3871 },
  { id: "christ-the-redeemer", name: "Christ the Redeemer", place: "Rio de Janeiro, Brazil", region: "South America", latitude: -22.9519, longitude: -43.2105 },
  { id: "machu-picchu", name: "Machu Picchu", place: "Cusco Region, Peru", region: "South America", latitude: -13.1631, longitude: -72.545 },
  { id: "iguazu-falls", name: "Iguazu Falls", place: "Argentina and Brazil", region: "South America", latitude: -25.6953, longitude: -54.4367 },
  { id: "eiffel-tower", name: "Eiffel Tower", place: "Paris, France", region: "Europe", latitude: 48.8584, longitude: 2.2945 },
  { id: "colosseum", name: "Colosseum", place: "Rome, Italy", region: "Europe", latitude: 41.8902, longitude: 12.4922 },
  { id: "big-ben", name: "Big Ben", place: "London, United Kingdom", region: "Europe", latitude: 51.5007, longitude: -0.1246 },
  { id: "acropolis", name: "Acropolis of Athens", place: "Athens, Greece", region: "Europe", latitude: 37.9715, longitude: 23.7257 },
  { id: "sagrada-familia", name: "Sagrada Familia", place: "Barcelona, Spain", region: "Europe", latitude: 41.4036, longitude: 2.1744 },
  { id: "stonehenge", name: "Stonehenge", place: "Wiltshire, United Kingdom", region: "Europe", latitude: 51.1789, longitude: -1.8262 },
  { id: "giza", name: "Great Pyramid of Giza", place: "Giza, Egypt", region: "Africa", latitude: 29.9792, longitude: 31.1342 },
  { id: "table-mountain", name: "Table Mountain", place: "Cape Town, South Africa", region: "Africa", latitude: -33.9628, longitude: 18.4098 },
  { id: "victoria-falls", name: "Victoria Falls", place: "Zambia and Zimbabwe", region: "Africa", latitude: -17.9243, longitude: 25.8572 },
  { id: "kilimanjaro", name: "Mount Kilimanjaro", place: "Tanzania", region: "Africa", latitude: -3.0674, longitude: 37.3556 },
  { id: "taj-mahal", name: "Taj Mahal", place: "Agra, India", region: "Asia and Middle East", latitude: 27.1751, longitude: 78.0421 },
  { id: "petra", name: "Petra", place: "Ma'an, Jordan", region: "Asia and Middle East", latitude: 30.3285, longitude: 35.4444 },
  { id: "burj-khalifa", name: "Burj Khalifa", place: "Dubai, United Arab Emirates", region: "Asia and Middle East", latitude: 25.1972, longitude: 55.2744 },
  { id: "angkor-wat", name: "Angkor Wat", place: "Siem Reap, Cambodia", region: "Asia and Middle East", latitude: 13.4125, longitude: 103.867 },
  { id: "great-wall", name: "Great Wall at Badaling", place: "Beijing, China", region: "Asia and Middle East", latitude: 40.3602, longitude: 116.0204 },
  { id: "mount-fuji", name: "Mount Fuji", place: "Japan", region: "Asia and Middle East", latitude: 35.3606, longitude: 138.7274 },
  { id: "marina-bay-sands", name: "Marina Bay Sands", place: "Singapore", region: "Asia and Middle East", latitude: 1.2834, longitude: 103.8607 },
  { id: "sydney-opera-house", name: "Sydney Opera House", place: "Sydney, Australia", region: "Oceania", latitude: -33.8568, longitude: 151.2153 },
  { id: "uluru", name: "Uluru", place: "Northern Territory, Australia", region: "Oceania", latitude: -25.3444, longitude: 131.0369 }
];

const CONSTELLATIONS = [
  {
    name: "Orion",
    lines: [
      ["Betelgeuse", "Bellatrix"],
      ["Betelgeuse", "Alnilam"],
      ["Bellatrix", "Mintaka"],
      ["Mintaka", "Alnilam"],
      ["Alnilam", "Alnitak"],
      ["Alnitak", "Saiph"],
      ["Alnilam", "Rigel"],
      ["Rigel", "Saiph"]
    ]
  },
  {
    name: "Taurus",
    lines: [
      ["Aldebaran", "Elnath"]
    ]
  },
  {
    name: "Ursa Major",
    lines: [
      ["Dubhe", "Merak"],
      ["Merak", "Phecda"],
      ["Phecda", "Megrez"],
      ["Megrez", "Alioth"],
      ["Alioth", "Mizar"],
      ["Mizar", "Alkaid"]
    ]
  },
  {
    name: "Crux",
    lines: [
      ["Acrux", "Mimosa"],
      ["Mimosa", "Gacrux"],
      ["Mimosa", "Delta Crucis"],
      ["Delta Crucis", "Acrux"],
      ["Gacrux", "Epsilon Crucis"]
    ]
  },
  {
    name: "Scorpius",
    lines: [
      ["Graffias", "Dschubba"],
      ["Dschubba", "Antares"],
      ["Antares", "Shaula"],
      ["Shaula", "Sargas"]
    ]
  },
  {
    name: "Pegasus",
    lines: [
      ["Alpheratz", "Scheat"],
      ["Scheat", "Markab"],
      ["Markab", "Algenib"],
      ["Algenib", "Alpheratz"]
    ]
  },
  {
    name: "Cygnus",
    lines: [
      ["Deneb", "Sadr"],
      ["Sadr", "Albireo"],
      ["Sadr", "Gienah"]
    ]
  }
];

const STAR_CONSTELLATIONS = buildStarConstellationMap(CONSTELLATIONS);
const FAINT_STARS = createFaintStars(360, 90210);

const form = document.querySelector("#controls");
const landmarkSelect = document.querySelector("#landmark-select");
const citySearchInput = document.querySelector("#city-search");
const cityResultsEl = document.querySelector("#city-results");
const latitudeInput = document.querySelector("#latitude");
const longitudeInput = document.querySelector("#longitude");
const datetimeInput = document.querySelector("#datetime");
const liveModeInput = document.querySelector("#live-mode");
const useLocationButton = document.querySelector("#use-location");
const statusEl = document.querySelector("#status");
const selectedInstantEl = document.querySelector("#selected-instant");
const sunSummaryEl = document.querySelector("#sun-summary");
const moonSummaryEl = document.querySelector("#moon-summary");
const highlightsSummaryEl = document.querySelector("#highlights-summary");
const canvasShell = document.querySelector(".canvas-shell");
const canvas = document.querySelector("#sky-canvas");
const ctx = canvas.getContext("2d");
const skyTooltipEl = document.querySelector("#sky-tooltip");
const skyTooltipLabelEl = document.querySelector("#sky-tooltip-label");
const skyTooltipMetaEl = document.querySelector("#sky-tooltip-meta");

let liveTimer = null;
let locationClockTimer = null;
let lastRenderState = null;
let lastRenderContext = { activeCity: null };
let selectedCity = null;
let citySearchResults = [];
let citySearchActiveIndex = -1;
let citySearchDebounceTimer = null;
let citySearchAbortController = null;
let locationTimeZoneAbortController = null;
let hoverTargets = { starTargets: [], constellationTargets: [] };
let locationTimeZoneState = {
  key: "",
  status: "idle",
  timeZone: "",
  abbreviation: ""
};
const locationTimeZoneCache = new Map();

window.addEventListener("error", (event) => {
  statusEl.textContent = `Runtime error: ${event.message}`;
});

window.addEventListener("unhandledrejection", (event) => {
  statusEl.textContent = `Unhandled promise rejection: ${String(event.reason)}`;
});

initialize();

function initialize() {
  populateLandmarkSelect();
  setDateTimeInput(new Date());
  bindEvents();
  startLocationClock();
  renderFromInputs();
  syncLiveMode();
}

function bindEvents() {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    renderFromInputs();
  });

  landmarkSelect.addEventListener("change", handleLandmarkSelection);
  citySearchInput.addEventListener("input", handleCitySearchInput);
  citySearchInput.addEventListener("focus", handleCitySearchFocus);
  citySearchInput.addEventListener("keydown", handleCitySearchKeydown);
  cityResultsEl.addEventListener("click", handleCityResultClick);
  document.addEventListener("click", handleDocumentClick);
  latitudeInput.addEventListener("change", renderFromInputs);
  longitudeInput.addEventListener("change", renderFromInputs);
  datetimeInput.addEventListener("change", renderFromInputs);
  liveModeInput.addEventListener("change", syncLiveMode);
  canvas.addEventListener("pointermove", handleCanvasPointerMove);
  canvas.addEventListener("pointerleave", hideSkyTooltip);
  window.addEventListener("resize", redrawLastState);

  useLocationButton.addEventListener("click", () => {
    if (!("geolocation" in navigator)) {
      setStatus("Geolocation is not available in this browser.");
      return;
    }

    clearSelectedCity();
    setStatus("Fetching your coordinates...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        latitudeInput.value = position.coords.latitude.toFixed(4);
        longitudeInput.value = position.coords.longitude.toFixed(4);
        setStatus("Coordinates updated from your device.");
        renderFromInputs();
      },
      (error) => {
        setStatus(`Could not fetch location: ${error.message}`);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  });
}

function handleCitySearchInput() {
  selectedCity = null;

  if (citySearchDebounceTimer) {
    clearTimeout(citySearchDebounceTimer);
    citySearchDebounceTimer = null;
  }

  clearCitySearchResults();

  const query = citySearchInput.value.trim();
  if (query.length === 0) {
    return;
  }

  if (query.length < 2) {
    renderCitySearchState("Type at least 2 characters to search.");
    return;
  }

  renderCitySearchState("Searching cities...");
  citySearchDebounceTimer = window.setTimeout(() => {
    fetchCitySearchResults(query);
  }, 220);
}

function handleCitySearchFocus() {
  const query = citySearchInput.value.trim();
  if (query.length < 2 || citySearchResults.length === 0) {
    return;
  }

  renderCitySearchResults();
}

function handleCitySearchKeydown(event) {
  if (event.key === "Escape") {
    hideCitySearchResults();
    return;
  }

  if (cityResultsEl.hidden || citySearchResults.length === 0) {
    return;
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();
    citySearchActiveIndex = (citySearchActiveIndex + 1) % citySearchResults.length;
    renderCitySearchResults();
    return;
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    citySearchActiveIndex =
      (citySearchActiveIndex - 1 + citySearchResults.length) % citySearchResults.length;
    renderCitySearchResults();
    return;
  }

  if (event.key === "Enter" && citySearchActiveIndex >= 0) {
    event.preventDefault();
    applyCitySelection(citySearchResults[citySearchActiveIndex]);
  }
}

function handleCityResultClick(event) {
  const resultButton = event.target.closest("[data-city-index]");
  if (!resultButton) {
    return;
  }

  const resultIndex = Number(resultButton.dataset.cityIndex);
  const city = citySearchResults[resultIndex];
  if (city) {
    applyCitySelection(city);
  }
}

function handleDocumentClick(event) {
  if (
    event.target === citySearchInput ||
    cityResultsEl.contains(event.target)
  ) {
    return;
  }

  hideCitySearchResults();
}

function populateLandmarkSelect() {
  const groups = new Map();
  for (const landmark of LANDMARKS) {
    if (!groups.has(landmark.region)) {
      groups.set(landmark.region, []);
    }
    groups.get(landmark.region).push(landmark);
  }

  for (const [region, landmarks] of groups) {
    const optgroup = document.createElement("optgroup");
    optgroup.label = region;

    for (const landmark of landmarks) {
      const option = document.createElement("option");
      option.value = landmark.id;
      option.textContent = `${landmark.name} - ${landmark.place}`;
      optgroup.append(option);
    }

    landmarkSelect.append(optgroup);
  }
}

function handleLandmarkSelection() {
  const landmark = LANDMARKS.find((entry) => entry.id === landmarkSelect.value);
  if (!landmark) {
    renderFromInputs();
    return;
  }

  clearSelectedCity();
  latitudeInput.value = landmark.latitude.toFixed(4);
  longitudeInput.value = landmark.longitude.toFixed(4);

  if (liveModeInput.checked) {
    setDateTimeInput(new Date());
  }

  renderFromInputs();
}

async function fetchCitySearchResults(query) {
  if (citySearchAbortController) {
    citySearchAbortController.abort();
  }

  citySearchAbortController = new AbortController();
  const url = new URL(GEOCODING_ENDPOINT);
  url.searchParams.set("name", query);
  url.searchParams.set("count", String(CITY_SEARCH_RESULT_LIMIT));
  url.searchParams.set("language", "en");
  url.searchParams.set("format", "json");

  try {
    const response = await fetch(url.toString(), {
      signal: citySearchAbortController.signal
    });

    if (!response.ok) {
      throw new Error(`Search failed with status ${response.status}`);
    }

    const payload = await response.json();
    if (citySearchInput.value.trim() !== query) {
      return;
    }

    citySearchResults = (payload.results || []).map(normalizeCityResult);
    citySearchActiveIndex = citySearchResults.length ? 0 : -1;

    if (citySearchResults.length === 0) {
      renderCitySearchState("No cities matched that search.");
      return;
    }

    renderCitySearchResults();
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    renderCitySearchState("City search is unavailable right now. You can still use landmarks or coordinates.");
  } finally {
    citySearchAbortController = null;
  }
}

function normalizeCityResult(result) {
  const subtitleParts = [];
  if (result.admin1 && result.admin1 !== result.name) {
    subtitleParts.push(result.admin1);
  }
  if (result.country) {
    subtitleParts.push(result.country);
  }

  const metaParts = [];
  if (subtitleParts.length) {
    metaParts.push(subtitleParts.join(", "));
  }
  if (result.timezone) {
    metaParts.push(result.timezone);
  }

  return {
    id: result.id,
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone || "",
    country: result.country || "",
    admin1: result.admin1 || "",
    label: formatCityLabel(result),
    meta: metaParts.join(" • ")
  };
}

function formatCityLabel(result) {
  const parts = [result.name];
  if (result.admin1 && result.admin1 !== result.name) {
    parts.push(result.admin1);
  }
  if (result.country) {
    parts.push(result.country);
  }
  return parts.join(", ");
}

function applyCitySelection(city) {
  selectedCity = city;
  citySearchInput.value = city.label;
  latitudeInput.value = city.latitude.toFixed(4);
  longitudeInput.value = city.longitude.toFixed(4);
  hideCitySearchResults();

  if (liveModeInput.checked) {
    setDateTimeInput(new Date());
  }

  renderFromInputs();
}

function renderCitySearchResults() {
  cityResultsEl.innerHTML = "";

  citySearchResults.forEach((city, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `search-result${index === citySearchActiveIndex ? " is-active" : ""}`;
    button.dataset.cityIndex = String(index);
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", index === citySearchActiveIndex ? "true" : "false");
    button.innerHTML = `
      <span class="search-result-title">${escapeHtml(city.name)}</span>
      <span class="search-result-meta">${escapeHtml(city.meta || city.label)}</span>
    `;
    cityResultsEl.append(button);
  });

  showCitySearchResults();
}

function renderCitySearchState(message) {
  citySearchResults = [];
  citySearchActiveIndex = -1;
  cityResultsEl.innerHTML = `<div class="search-result-state">${escapeHtml(message)}</div>`;
  showCitySearchResults();
}

function showCitySearchResults() {
  cityResultsEl.hidden = false;
  citySearchInput.setAttribute("aria-expanded", "true");
}

function hideCitySearchResults() {
  cityResultsEl.hidden = true;
  citySearchInput.setAttribute("aria-expanded", "false");
}

function clearCitySearchResults() {
  citySearchResults = [];
  citySearchActiveIndex = -1;
  hideCitySearchResults();

  if (citySearchAbortController) {
    citySearchAbortController.abort();
    citySearchAbortController = null;
  }
}

function clearSelectedCity() {
  selectedCity = null;
  citySearchInput.value = "";
  clearCitySearchResults();
}

function syncLiveMode() {
  if (liveTimer) {
    clearInterval(liveTimer);
    liveTimer = null;
  }

  datetimeInput.disabled = liveModeInput.checked;

  if (liveModeInput.checked) {
    setDateTimeInput(new Date());
    renderFromInputs();
    liveTimer = window.setInterval(() => {
      setDateTimeInput(new Date());
      renderFromInputs();
    }, 30000);
  }
}

function renderFromInputs() {
  const latitude = Number(latitudeInput.value);
  const longitude = Number(longitudeInput.value);
  const date = getSelectedDate();

  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    setStatus("Latitude must be between -90 and 90.");
    return;
  }

  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    setStatus("Longitude must be between -180 and 180.");
    return;
  }

  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    setStatus("Choose a valid date and time.");
    return;
  }

  const state = computeSkyState(latitude, longitude, date);
  const activeCity = syncSelectedCity(latitude, longitude);
  const matchedLandmark = syncLandmarkSelection(latitude, longitude);
  lastRenderContext = { activeCity };
  syncLocationTimeZone(latitude, longitude, activeCity);
  lastRenderState = state;
  drawSky(state);
  updateSummary(state, activeCity);

  if (activeCity) {
    setStatus(`Showing the clear sky over ${activeCity.label}.`);
    return;
  }

  if (matchedLandmark) {
    setStatus(`Showing the clear sky over ${matchedLandmark.name}, ${matchedLandmark.place}.`);
    return;
  }

  setStatus(`Showing the clear sky for ${formatSigned(latitude, "°")} latitude and ${formatSigned(longitude, "°")} longitude.`);
}

function redrawLastState() {
  if (lastRenderState) {
    drawSky(lastRenderState);
  }
}

function startLocationClock() {
  if (locationClockTimer) {
    clearInterval(locationClockTimer);
  }

  locationClockTimer = window.setInterval(refreshRenderedSummary, LOCATION_CLOCK_REFRESH_MS);
}

function computeSkyState(latitude, longitude, date) {
  const lst = localSiderealTime(date, longitude);
  const sunEquatorial = solarEquatorialPosition(date);
  const moonEquatorial = lunarEquatorialPosition(date, sunEquatorial.eclipticLongitude);
  const sunHorizontal = equatorialToHorizontal(sunEquatorial.ra, sunEquatorial.dec, latitude, lst);
  const moonHorizontal = equatorialToHorizontal(moonEquatorial.ra, moonEquatorial.dec, latitude, lst);
  const brightStars = BRIGHT_STARS
    .map((star) => ({ ...star, horizontal: equatorialToHorizontal(star.ra, star.dec, latitude, lst) }))
    .filter((star) => star.horizontal.altitude > -2);
  const faintStars = FAINT_STARS
    .map((star) => ({ ...star, horizontal: equatorialToHorizontal(star.ra, star.dec, latitude, lst) }))
    .filter((star) => star.horizontal.altitude > 0);

  return {
    latitude,
    longitude,
    date,
    sun: { ...sunEquatorial, ...sunHorizontal },
    moon: { ...moonEquatorial, ...moonHorizontal },
    brightStars,
    faintStars,
    darkness: computeDarknessFactor(sunHorizontal.altitude)
  };
}

function drawSky(state) {
  const dpr = window.devicePixelRatio || 1;
  const size = Math.min(canvas.clientWidth || 900, canvas.clientHeight || 900);
  canvas.width = Math.floor(size * dpr);
  canvas.height = Math.floor(size * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const width = size;
  const height = size;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = width * 0.44;

  ctx.clearRect(0, 0, width, height);

  drawBackdrop(width, height, state.sun.altitude);
  drawSkyDome(centerX, centerY, radius, state);
  drawCompass(centerX, centerY, radius);
  hoverTargets = buildHoverTargets(centerX, centerY, radius, state);
  hideSkyTooltip();
}

function drawBackdrop(width, height, sunAltitude) {
  const [top, middle, bottom] = getSkyPalette(sunAltitude);
  const background = ctx.createLinearGradient(0, 0, 0, height);
  background.addColorStop(0, top);
  background.addColorStop(0.6, middle);
  background.addColorStop(1, bottom);
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(width * 0.5, height * 0.85, 0, width * 0.5, height * 0.85, width * 0.6);
  glow.addColorStop(0, "rgba(255, 173, 103, 0.16)");
  glow.addColorStop(1, "rgba(255, 173, 103, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
}

function drawSkyDome(centerX, centerY, radius, state) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.clip();

  const dome = ctx.createRadialGradient(centerX, centerY, radius * 0.05, centerX, centerY, radius);
  const [zenith, mid, horizon] = getDomePalette(state.sun.altitude);
  dome.addColorStop(0, zenith);
  dome.addColorStop(0.55, mid);
  dome.addColorStop(1, horizon);
  ctx.fillStyle = dome;
  ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

  drawAltitudeGrid(centerX, centerY, radius);
  drawFaintStars(centerX, centerY, radius, state);
  drawConstellations(centerX, centerY, radius, state);
  drawBrightStars(centerX, centerY, radius, state);
  drawNamedObjects(centerX, centerY, radius, state);

  ctx.restore();

  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(235, 243, 255, 0.35)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawAltitudeGrid(centerX, centerY, radius) {
  ctx.save();
  ctx.strokeStyle = "rgba(223, 233, 255, 0.12)";
  ctx.setLineDash([4, 8]);
  [30, 60].forEach((altitude) => {
    const ringRadius = ((90 - altitude) / 90) * radius;
    ctx.beginPath();
    ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.setLineDash([]);
  ctx.restore();
}

function drawFaintStars(centerX, centerY, radius, state) {
  const alphaBase = state.darkness * 0.9;
  if (alphaBase < 0.06) {
    return;
  }

  for (const star of state.faintStars) {
    const point = projectAltAz(star.horizontal.altitude, star.horizontal.azimuth, centerX, centerY, radius);
    const alpha = alphaBase * (1 - (star.mag - 3.2) / 3.2);
    const size = Math.max(0.5, 1.4 - (star.mag - 3.2) * 0.2);
    ctx.beginPath();
    ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
    ctx.fill();
  }
}

function drawConstellations(centerX, centerY, radius, state) {
  if (state.darkness < 0.2) {
    return;
  }

  const starsByName = new Map(state.brightStars.map((star) => [star.name, star]));
  ctx.save();
  ctx.strokeStyle = `rgba(126, 170, 255, ${(state.darkness * 0.55).toFixed(3)})`;
  ctx.lineWidth = 1.25;

  for (const constellation of CONSTELLATIONS) {
    for (const [startName, endName] of constellation.lines) {
      const start = starsByName.get(startName);
      const end = starsByName.get(endName);
      if (!start || !end || start.horizontal.altitude <= 0 || end.horizontal.altitude <= 0) {
        continue;
      }

      const a = projectAltAz(start.horizontal.altitude, start.horizontal.azimuth, centerX, centerY, radius);
      const b = projectAltAz(end.horizontal.altitude, end.horizontal.azimuth, centerX, centerY, radius);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawBrightStars(centerX, centerY, radius, state) {
  if (state.darkness < 0.04) {
    return;
  }

  const visibleStars = state.brightStars
    .filter((star) => star.horizontal.altitude > 0)
    .sort((a, b) => a.mag - b.mag);

  for (const star of visibleStars) {
    const point = projectAltAz(star.horizontal.altitude, star.horizontal.azimuth, centerX, centerY, radius);
    const size = clamp(5 - star.mag, 1.4, 5);
    const glowRadius = size * 2.8;
    const alpha = clamp(state.darkness * (1.15 - star.mag / 5), 0, 1);
    if (alpha < 0.035) {
      continue;
    }

    const glow = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, glowRadius);
    glow.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, alpha).toFixed(3)})`);
    glow.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(point.x, point.y, glowRadius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(255, 255, 255, ${(0.7 + alpha * 0.3).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(point.x, point.y, size * 0.38, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawNamedObjects(centerX, centerY, radius, state) {
  if (state.darkness > 0.2) {
    const labelCandidates = state.brightStars
      .filter((star) => star.horizontal.altitude > 8 && star.mag < 1.25)
      .slice(0, 8);

    for (const star of labelCandidates) {
      const point = projectAltAz(star.horizontal.altitude, star.horizontal.azimuth, centerX, centerY, radius);
      drawLabel(star.name, point.x + 8, point.y - 8, "rgba(244, 247, 255, 0.9)");
    }
  }

  if (state.sun.altitude > -6) {
    const point = projectAltAz(state.sun.altitude, state.sun.azimuth, centerX, centerY, radius);
    drawSun(point.x, point.y, clamp(20 - state.sun.altitude * 0.08, 10, 16));
    drawLabel("Sun", point.x + 10, point.y - 12, "rgba(255, 214, 158, 0.95)");
  }

  if (state.moon.altitude > -3) {
    const point = projectAltAz(state.moon.altitude, state.moon.azimuth, centerX, centerY, radius);
    drawMoon(point.x, point.y, 10, state.moon.illumination, state.moon.waxing);
    drawLabel("Moon", point.x + 10, point.y - 12, "rgba(228, 236, 250, 0.95)");
  }
}

function drawSun(x, y, radius) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 2.8);
  glow.addColorStop(0, "rgba(255, 198, 92, 0.9)");
  glow.addColorStop(1, "rgba(255, 198, 92, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffb347";
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawMoon(x, y, radius, illumination, waxing) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(27, 34, 49, 0.92)";
  ctx.fill();
  ctx.clip();

  ctx.fillStyle = "#ebf0fb";
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  const phaseOffset = radius * 2 * illumination;
  ctx.fillStyle = "rgba(27, 34, 49, 0.92)";
  ctx.beginPath();
  ctx.arc(x + (waxing ? -phaseOffset : phaseOffset), y, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawLabel(text, x, y, color) {
  ctx.save();
  ctx.font = "600 12px 'Space Grotesk', sans-serif";
  ctx.fillStyle = "rgba(4, 7, 15, 0.45)";
  ctx.fillRect(x - 5, y - 12, ctx.measureText(text).width + 10, 18);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawCompass(centerX, centerY, radius) {
  const labels = [
    { text: "N", azimuth: 0 },
    { text: "E", azimuth: 90 },
    { text: "S", azimuth: 180 },
    { text: "W", azimuth: 270 }
  ];

  ctx.save();
  ctx.font = "700 16px 'Space Grotesk', sans-serif";
  ctx.fillStyle = "rgba(255, 246, 225, 0.8)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (const label of labels) {
    const point = projectAltAz(0, label.azimuth, centerX, centerY, radius + 26);
    ctx.fillText(label.text, point.x, point.y);
  }

  ctx.restore();
}

function buildHoverTargets(centerX, centerY, radius, state) {
  const starTargets = [];
  const constellationTargets = [];
  const starsByName = new Map(state.brightStars.map((star) => [star.name, star]));

  if (state.darkness >= 0.04) {
    const visibleStars = state.brightStars
      .filter((star) => star.horizontal.altitude > 0)
      .sort((a, b) => a.mag - b.mag);

    for (const star of visibleStars) {
      const alpha = clamp(state.darkness * (1.15 - star.mag / 5), 0, 1);
      if (alpha < 0.035) {
        continue;
      }

      const point = projectAltAz(star.horizontal.altitude, star.horizontal.azimuth, centerX, centerY, radius);
      const size = clamp(5 - star.mag, 1.4, 5);
      const constellationNames = STAR_CONSTELLATIONS.get(star.name) || [];
      starTargets.push({
        label: star.name,
        meta: constellationNames.length ? `Star • ${constellationNames.join(", ")}` : "Star",
        x: point.x,
        y: point.y,
        radius: Math.max(10, size * 3)
      });
    }
  }

  if (state.darkness >= 0.2) {
    for (const constellation of CONSTELLATIONS) {
      const segments = [];

      for (const [startName, endName] of constellation.lines) {
        const start = starsByName.get(startName);
        const end = starsByName.get(endName);
        if (!start || !end || start.horizontal.altitude <= 0 || end.horizontal.altitude <= 0) {
          continue;
        }

        segments.push({
          a: projectAltAz(start.horizontal.altitude, start.horizontal.azimuth, centerX, centerY, radius),
          b: projectAltAz(end.horizontal.altitude, end.horizontal.azimuth, centerX, centerY, radius)
        });
      }

      if (segments.length > 0) {
        constellationTargets.push({
          label: constellation.name,
          meta: "Constellation",
          segments,
          threshold: 10
        });
      }
    }
  }

  return { starTargets, constellationTargets };
}

function handleCanvasPointerMove(event) {
  if (!lastRenderState) {
    hideSkyTooltip();
    return;
  }

  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const target = findHoverTarget(x, y);
  if (!target) {
    hideSkyTooltip();
    return;
  }

  showSkyTooltip(target, event.clientX, event.clientY);
}

function findHoverTarget(x, y) {
  let nearestStar = null;
  let nearestStarDistance = Infinity;

  for (const target of hoverTargets.starTargets) {
    const distance = Math.hypot(x - target.x, y - target.y);
    if (distance <= target.radius && distance < nearestStarDistance) {
      nearestStar = target;
      nearestStarDistance = distance;
    }
  }

  if (nearestStar) {
    return nearestStar;
  }

  let nearestConstellation = null;
  let nearestConstellationDistance = Infinity;

  for (const target of hoverTargets.constellationTargets) {
    const distance = distanceToConstellation(x, y, target.segments);
    if (distance <= target.threshold && distance < nearestConstellationDistance) {
      nearestConstellation = target;
      nearestConstellationDistance = distance;
    }
  }

  return nearestConstellation;
}

function distanceToConstellation(x, y, segments) {
  let nearest = Infinity;

  for (const segment of segments) {
    nearest = Math.min(
      nearest,
      distanceToSegment(x, y, segment.a.x, segment.a.y, segment.b.x, segment.b.y)
    );
  }

  return nearest;
}

function distanceToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) {
    return Math.hypot(px - ax, py - ay);
  }

  const projection = clamp(((px - ax) * dx + (py - ay) * dy) / lengthSquared, 0, 1);
  const closestX = ax + projection * dx;
  const closestY = ay + projection * dy;
  return Math.hypot(px - closestX, py - closestY);
}

function showSkyTooltip(target, clientX, clientY) {
  skyTooltipLabelEl.textContent = target.label;
  skyTooltipMetaEl.textContent = target.meta;
  skyTooltipEl.hidden = false;
  canvas.style.cursor = "pointer";

  const shellRect = canvasShell.getBoundingClientRect();
  const tooltipWidth = skyTooltipEl.offsetWidth;
  const tooltipHeight = skyTooltipEl.offsetHeight;
  const maxLeft = Math.max(12, canvasShell.clientWidth - tooltipWidth - 12);
  const maxTop = Math.max(12, canvasShell.clientHeight - tooltipHeight - 12);
  const left = clamp(clientX - shellRect.left + 14, 12, maxLeft);
  const top = clamp(clientY - shellRect.top - tooltipHeight - 14, 12, maxTop);

  skyTooltipEl.style.left = `${left}px`;
  skyTooltipEl.style.top = `${top}px`;
}

function hideSkyTooltip() {
  skyTooltipEl.hidden = true;
  canvas.style.cursor = "";
}

function updateSummary(state, activeCity) {
  const instantLines = [`Your local instant: ${state.date.toLocaleString()} (${formatUtcOffset(state.date)})`];
  instantLines.push(...getLocationTimeLines(state.date, activeCity));

  const instantLabel = instantLines.join("\n");
  const sunLabel = `${state.sun.altitude >= 0 ? "Above horizon" : "Below horizon"}, alt ${formatSigned(state.sun.altitude, "°")}, az ${Math.round(state.sun.azimuth)}°`;
  const moonLabel = `${phaseName(state.moon.phaseAngle, state.moon.waxing)}, ${Math.round(state.moon.illumination * 100)}% lit, alt ${formatSigned(state.moon.altitude, "°")}`;
  const highlights = getVisibleHighlights(state);

  selectedInstantEl.textContent = instantLabel;
  sunSummaryEl.textContent = sunLabel;
  moonSummaryEl.textContent = moonLabel;
  highlightsSummaryEl.textContent = highlights.length ? highlights.join(", ") : "No bright objects above the horizon.";
}

function refreshRenderedSummary() {
  if (lastRenderState) {
    updateSummary(lastRenderState, lastRenderContext.activeCity);
  }
}

function getLocationTimeLines(selectedDate, activeCity) {
  const timeZoneInfo = getActiveLocationTimeZoneInfo(activeCity);
  if (timeZoneInfo) {
    return [
      `Chosen location then: ${formatDateInTimeZone(selectedDate, timeZoneInfo.timeZone)}${formatTimeZoneLabel(timeZoneInfo)}`,
      `Chosen location now: ${formatDateInTimeZone(new Date(), timeZoneInfo.timeZone)}${formatTimeZoneLabel(timeZoneInfo)}`
    ];
  }

  if (locationTimeZoneState.status === "loading") {
    return ["Chosen location now: Resolving timezone..."];
  }

  if (locationTimeZoneState.status === "unavailable") {
    return ["Chosen location now: Timezone unavailable for these coordinates."];
  }

  return [];
}

function getActiveLocationTimeZoneInfo(activeCity) {
  if (activeCity && activeCity.timezone) {
    return {
      timeZone: activeCity.timezone,
      abbreviation: ""
    };
  }

  if (!lastRenderState) {
    return null;
  }

  const currentKey = makeCoordinateKey(lastRenderState.latitude, lastRenderState.longitude);
  if (
    locationTimeZoneState.status === "resolved" &&
    locationTimeZoneState.key === currentKey &&
    locationTimeZoneState.timeZone
  ) {
    return {
      timeZone: locationTimeZoneState.timeZone,
      abbreviation: locationTimeZoneState.abbreviation
    };
  }

  return null;
}

function formatTimeZoneLabel(timeZoneInfo) {
  const label = timeZoneInfo.abbreviation || timeZoneInfo.timeZone;
  return label ? ` (${label})` : "";
}

function getVisibleHighlights(state) {
  const objects = [];

  if (state.sun.altitude > -6) {
    objects.push("Sun");
  }

  if (state.moon.altitude > 0) {
    objects.push("Moon");
  }

  const stars = state.darkness < 0.12
    ? []
    : state.brightStars
      .filter((star) => star.horizontal.altitude > 12 && star.mag < 1.55)
      .sort((a, b) => a.mag - b.mag)
      .slice(0, 5)
      .map((star) => star.name);

  return [...objects, ...stars];
}

function getSelectedDate() {
  return new Date(datetimeInput.value);
}

function syncSelectedCity(latitude, longitude) {
  if (!selectedCity) {
    return null;
  }

  if (
    nearlyEqual(selectedCity.latitude, latitude) &&
    nearlyEqual(selectedCity.longitude, longitude)
  ) {
    return selectedCity;
  }

  clearSelectedCity();
  return null;
}

function syncLandmarkSelection(latitude, longitude) {
  const matchedLandmark = LANDMARKS.find((landmark) =>
    nearlyEqual(landmark.latitude, latitude) && nearlyEqual(landmark.longitude, longitude)
  ) || null;

  const nextValue = matchedLandmark ? matchedLandmark.id : "";
  if (landmarkSelect.value !== nextValue) {
    landmarkSelect.value = nextValue;
  }

  return matchedLandmark;
}

function setDateTimeInput(date) {
  const timezoneOffsetMs = date.getTimezoneOffset() * 60000;
  const local = new Date(date.getTime() - timezoneOffsetMs).toISOString().slice(0, 16);
  datetimeInput.value = local;
}

async function syncLocationTimeZone(latitude, longitude, activeCity) {
  const key = makeCoordinateKey(latitude, longitude);

  if (activeCity && activeCity.timezone) {
    if (locationTimeZoneAbortController) {
      locationTimeZoneAbortController.abort();
      locationTimeZoneAbortController = null;
    }

    locationTimeZoneState = {
      key,
      status: "resolved",
      timeZone: activeCity.timezone,
      abbreviation: ""
    };
    locationTimeZoneCache.set(key, {
      timeZone: activeCity.timezone,
      abbreviation: ""
    });
    return;
  }

  const cached = locationTimeZoneCache.get(key);
  if (cached) {
    if (locationTimeZoneAbortController) {
      locationTimeZoneAbortController.abort();
      locationTimeZoneAbortController = null;
    }

    locationTimeZoneState = {
      key,
      status: "resolved",
      ...cached
    };
    return;
  }

  if (
    locationTimeZoneState.key === key &&
    (locationTimeZoneState.status === "loading" || locationTimeZoneState.status === "resolved")
  ) {
    return;
  }

  if (locationTimeZoneAbortController) {
    locationTimeZoneAbortController.abort();
  }

  locationTimeZoneState = {
    key,
    status: "loading",
    timeZone: "",
    abbreviation: ""
  };

  locationTimeZoneAbortController = new AbortController();

  const url = new URL(TIMEZONE_LOOKUP_ENDPOINT);
  url.searchParams.set("latitude", latitude.toFixed(4));
  url.searchParams.set("longitude", longitude.toFixed(4));
  url.searchParams.set("timezone", "auto");
  url.searchParams.set("forecast_days", "1");

  try {
    const response = await fetch(url.toString(), {
      signal: locationTimeZoneAbortController.signal
    });

    if (!response.ok) {
      throw new Error(`Timezone lookup failed with status ${response.status}`);
    }

    const payload = await response.json();
    const nextState = {
      key,
      status: payload.timezone ? "resolved" : "unavailable",
      timeZone: payload.timezone || "",
      abbreviation: payload.timezone_abbreviation || ""
    };

    locationTimeZoneState = nextState;
    if (nextState.status === "resolved") {
      locationTimeZoneCache.set(key, {
        timeZone: nextState.timeZone,
        abbreviation: nextState.abbreviation
      });
    }
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    locationTimeZoneState = {
      key,
      status: "unavailable",
      timeZone: "",
      abbreviation: ""
    };
  } finally {
    locationTimeZoneAbortController = null;
    refreshRenderedSummary();
  }
}

function setStatus(message) {
  statusEl.textContent = message;
}

function phaseName(phaseAngle, waxing) {
  if (phaseAngle < 10) {
    return "New moon";
  }
  if (phaseAngle < 80) {
    return waxing ? "Waxing crescent" : "Waning crescent";
  }
  if (phaseAngle < 100) {
    return waxing ? "First quarter" : "Last quarter";
  }
  if (phaseAngle < 170) {
    return waxing ? "Waxing gibbous" : "Waning gibbous";
  }
  return "Full moon";
}

function getSkyPalette(sunAltitude) {
  if (sunAltitude > 8) {
    return ["#9cd2ff", "#5fa9ff", "#ffd5a3"];
  }
  if (sunAltitude > -6) {
    return ["#4f6da4", "#2a3a73", "#ff9163"];
  }
  if (sunAltitude > -18) {
    return ["#111d37", "#0a1630", "#233153"];
  }
  return ["#040812", "#050d1d", "#101b33"];
}

function getDomePalette(sunAltitude) {
  if (sunAltitude > 8) {
    return ["rgba(195, 228, 255, 0.94)", "rgba(141, 195, 255, 0.92)", "rgba(255, 214, 165, 0.95)"];
  }
  if (sunAltitude > -6) {
    return ["rgba(60, 95, 165, 0.92)", "rgba(46, 67, 126, 0.95)", "rgba(255, 143, 98, 0.88)"];
  }
  if (sunAltitude > -18) {
    return ["rgba(8, 21, 50, 0.96)", "rgba(13, 29, 62, 0.98)", "rgba(42, 55, 88, 0.92)"];
  }
  return ["rgba(2, 7, 17, 0.98)", "rgba(5, 15, 32, 0.98)", "rgba(21, 33, 61, 0.95)"];
}

function computeDarknessFactor(sunAltitude) {
  return clamp((-sunAltitude - 2) / 18, 0, 1);
}

function projectAltAz(altitude, azimuth, centerX, centerY, radius) {
  const projectedRadius = ((90 - clamp(altitude, -5, 90)) / 90) * radius;
  const azimuthRad = toRadians(azimuth);
  return {
    x: centerX + projectedRadius * Math.sin(azimuthRad),
    y: centerY - projectedRadius * Math.cos(azimuthRad)
  };
}

function julianDate(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

function localSiderealTime(date, longitude) {
  const jd = julianDate(date);
  const daysSinceJ2000 = jd - 2451545.0;
  const gmst = normalizeDegrees(280.46061837 + 360.98564736629 * daysSinceJ2000);
  return normalizeHours((gmst + longitude) / 15);
}

function solarEquatorialPosition(date) {
  const jd = julianDate(date);
  const n = jd - 2451545.0;
  const meanLongitude = normalizeDegrees(280.46 + 0.9856474 * n);
  const meanAnomaly = normalizeDegrees(357.528 + 0.9856003 * n);
  const eclipticLongitude = normalizeDegrees(
    meanLongitude +
      1.915 * Math.sin(toRadians(meanAnomaly)) +
      0.02 * Math.sin(toRadians(2 * meanAnomaly))
  );
  const obliquity = 23.439 - 0.0000004 * n;
  const ra = normalizeHours(
    toDegrees(
      Math.atan2(
        Math.cos(toRadians(obliquity)) * Math.sin(toRadians(eclipticLongitude)),
        Math.cos(toRadians(eclipticLongitude))
      )
    ) / 15
  );
  const dec = toDegrees(
    Math.asin(
      Math.sin(toRadians(obliquity)) * Math.sin(toRadians(eclipticLongitude))
    )
  );

  return { ra, dec, eclipticLongitude };
}

function lunarEquatorialPosition(date, solarLongitude) {
  const jd = julianDate(date);
  const n = jd - 2451545.0;
  const meanLongitude = normalizeDegrees(218.316 + 13.176396 * n);
  const meanAnomaly = normalizeDegrees(134.963 + 13.064993 * n);
  const argumentOfLatitude = normalizeDegrees(93.272 + 13.22935 * n);
  const eclipticLongitude = normalizeDegrees(
    meanLongitude +
      6.289 * Math.sin(toRadians(meanAnomaly)) +
      1.274 * Math.sin(toRadians(2 * (meanLongitude - solarLongitude) - meanAnomaly)) +
      0.658 * Math.sin(toRadians(2 * (meanLongitude - solarLongitude))) +
      0.214 * Math.sin(toRadians(2 * meanAnomaly)) +
      0.11 * Math.sin(toRadians(meanLongitude - solarLongitude))
  );
  const eclipticLatitude =
    5.128 * Math.sin(toRadians(argumentOfLatitude)) +
    0.28 * Math.sin(toRadians(meanAnomaly + argumentOfLatitude)) +
    0.277 * Math.sin(toRadians(meanAnomaly - argumentOfLatitude)) +
    0.173 * Math.sin(toRadians(2 * (meanLongitude - solarLongitude) - argumentOfLatitude));
  const obliquity = 23.439 - 0.0000004 * n;

  const longitudeRad = toRadians(eclipticLongitude);
  const latitudeRad = toRadians(eclipticLatitude);
  const obliquityRad = toRadians(obliquity);

  const sinDec =
    Math.sin(latitudeRad) * Math.cos(obliquityRad) +
    Math.cos(latitudeRad) * Math.sin(obliquityRad) * Math.sin(longitudeRad);
  const dec = toDegrees(Math.asin(sinDec));
  const y =
    Math.sin(longitudeRad) * Math.cos(obliquityRad) -
    Math.tan(latitudeRad) * Math.sin(obliquityRad);
  const x = Math.cos(longitudeRad);
  const ra = normalizeHours(toDegrees(Math.atan2(y, x)) / 15);

  let phaseAngle = normalizeDegrees(eclipticLongitude - solarLongitude);
  if (phaseAngle > 180) {
    phaseAngle = 360 - phaseAngle;
  }
  const illumination = (1 - Math.cos(toRadians(normalizeDegrees(eclipticLongitude - solarLongitude)))) / 2;
  const waxing = normalizeDegrees(eclipticLongitude - solarLongitude) < 180;

  return {
    ra,
    dec,
    eclipticLongitude,
    illumination,
    waxing,
    phaseAngle
  };
}

function equatorialToHorizontal(ra, dec, latitude, lst) {
  const hourAngle = normalizeHours(lst - ra) * 15;
  const hourAngleRad = toRadians(hourAngle);
  const decRad = toRadians(dec);
  const latRad = toRadians(latitude);
  const sinAltitude =
    Math.sin(decRad) * Math.sin(latRad) +
    Math.cos(decRad) * Math.cos(latRad) * Math.cos(hourAngleRad);
  const altitude = toDegrees(Math.asin(sinAltitude));
  const y = -Math.sin(hourAngleRad);
  const x =
    Math.tan(decRad) * Math.cos(latRad) -
    Math.sin(latRad) * Math.cos(hourAngleRad);
  const azimuth = normalizeDegrees(toDegrees(Math.atan2(y, x)));
  return { altitude, azimuth };
}

function createFaintStars(count, seed) {
  const stars = [];
  let value = seed;
  for (let index = 0; index < count; index += 1) {
    value = (value * 1664525 + 1013904223) >>> 0;
    const ra = (value / 4294967296) * 24;
    value = (value * 1664525 + 1013904223) >>> 0;
    const dec = toDegrees(Math.asin((value / 4294967296) * 2 - 1));
    value = (value * 1664525 + 1013904223) >>> 0;
    const mag = 3.2 + (value / 4294967296) * 2.8;
    stars.push({ ra, dec, mag });
  }
  return stars;
}

function buildStarConstellationMap(constellations) {
  const map = new Map();

  for (const constellation of constellations) {
    const starNames = new Set(constellation.lines.flat());
    for (const starName of starNames) {
      if (!map.has(starName)) {
        map.set(starName, []);
      }
      map.get(starName).push(constellation.name);
    }
  }

  return map;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function nearlyEqual(a, b) {
  return Math.abs(a - b) < 0.0002;
}

function makeCoordinateKey(latitude, longitude) {
  return `${latitude.toFixed(4)},${longitude.toFixed(4)}`;
}

function normalizeDegrees(value) {
  return ((value % 360) + 360) % 360;
}

function normalizeHours(value) {
  return ((value % 24) + 24) % 24;
}

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function toDegrees(value) {
  return (value * 180) / Math.PI;
}

function formatSigned(value, unit) {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}${unit}`;
}

function formatUtcOffset(date) {
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const hours = String(Math.floor(Math.abs(offsetMinutes) / 60)).padStart(2, "0");
  const minutes = String(Math.abs(offsetMinutes) % 60).padStart(2, "0");
  return `UTC${sign}${hours}:${minutes}`;
}

function formatDateInTimeZone(date, timeZone) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone
    }).format(date);
  } catch (error) {
    return date.toLocaleString();
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");
}
