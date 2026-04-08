const places = window.AURORA_PLACES || [];

const placeTitle = document.querySelector("#place-title");
const placeSummary = document.querySelector("#place-summary");
const placeDescription = document.querySelector("#place-description");
const placeCategory = document.querySelector("#place-category");
const placeHighlight = document.querySelector("#place-highlight");
const placeImage = document.querySelector("#place-image");
const placeImageCredit = document.querySelector("#place-image-credit");
const placesList = document.querySelector("#places-list");
const locateButton = document.querySelector("#locate-button");
const locationStatus = document.querySelector("#location-status");
const mapElement = document.querySelector("#map");

if (
  mapElement &&
  placeTitle &&
  placeSummary &&
  placeDescription &&
  placeCategory &&
  placeHighlight &&
  placeImage &&
  placeImageCredit &&
  placesList
) {
  const map = L.map("map", {
    zoomControl: true,
    scrollWheelZoom: true
  }).setView([42.75375, -76.7021], 15);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  window.addEventListener("load", () => {
    map.invalidateSize();
  });

  setTimeout(() => {
    map.invalidateSize();
  }, 250);

  const markers = new Map();
  let userMarker = null;
  let userAccuracyCircle = null;
  const fallbackPhoto =
    "https://commons.wikimedia.org/wiki/Special:FilePath/Cayuga%20Lake.jpg";

  function renderSelectedPlace(place) {
    placeTitle.textContent = place.name;
    placeSummary.textContent = place.summary;
    placeDescription.textContent = place.description;
    placeCategory.textContent = place.category;
    placeHighlight.textContent = place.highlight;
    placeImage.src = place.photo;
    placeImage.alt = place.photoAlt;
    placeImageCredit.textContent = place.photoCredit;
    placeImage.onerror = () => {
      placeImage.onerror = null;
      placeImage.src = fallbackPhoto;
      placeImage.alt = "View across Cayuga Lake in the Finger Lakes region";
      placeImageCredit.textContent = "Fallback landscape image via Wikimedia Commons";
    };

    document.querySelectorAll(".place-card").forEach((card) => {
      card.classList.toggle("is-active", card.dataset.placeId === place.id);
    });
  }

  function flyToPlace(place) {
    map.flyTo(place.coords, 16, { duration: 1.2 });
    const marker = markers.get(place.id);
    if (marker) {
      marker.openPopup();
    }
    renderSelectedPlace(place);
  }

  function createPlaceCard(place) {
    const card = document.createElement("article");
    card.className = "place-card";
    card.dataset.placeId = place.id;
    card.tabIndex = 0;

    const heading = document.createElement("h3");
    heading.textContent = place.name;

    const category = document.createElement("p");
    category.className = "place-card-meta";
    category.textContent = `${place.category} | ${place.highlight}`;

    const summary = document.createElement("p");
    summary.textContent = place.shortSummary;

    const detail = document.createElement("p");
    detail.className = "place-card-detail";
    detail.textContent = place.description;

    const actionRow = document.createElement("div");
    actionRow.className = "card-actions";

    const mapButton = document.createElement("button");
    mapButton.type = "button";
    mapButton.className = "ghost-button";
    mapButton.textContent = "View on Map";
    mapButton.addEventListener("click", (event) => {
      event.stopPropagation();
      flyToPlace(place);
    });

    const pageLink = document.createElement("a");
    pageLink.className = "ghost-link";
    pageLink.href = `./place.html?place=${place.id}`;
    pageLink.textContent = "Read Full Description";
    pageLink.addEventListener("click", (event) => event.stopPropagation());

    actionRow.append(mapButton, pageLink);
    card.addEventListener("click", () => flyToPlace(place));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        flyToPlace(place);
      }
    });

    card.append(heading, category, summary, detail, actionRow);
    placesList.append(card);
  }

  places.forEach((place) => {
    createPlaceCard(place);

    const marker = L.marker(place.coords)
      .addTo(map)
      .bindPopup(
        `<div>
          <img class="popup-image" src="${place.photo}" alt="${place.photoAlt}" onerror="this.onerror=null;this.src='${fallbackPhoto}'">
          <p class="popup-title">${place.name}</p>
          <p>${place.summary}</p>
          <p>${place.description}</p>
          <p><a href="./place.html?place=${place.id}">Read the full description</a></p>
        </div>`
      );

    marker.on("click", () => renderSelectedPlace(place));
    markers.set(place.id, marker);
  });

  renderSelectedPlace(places[0]);

  function updateUserLocation(position) {
    const { latitude, longitude, accuracy } = position.coords;
    const userLatLng = [latitude, longitude];

    if (userMarker) {
      userMarker.setLatLng(userLatLng);
      userAccuracyCircle.setLatLng(userLatLng).setRadius(accuracy);
    } else {
      const userIcon = L.divIcon({
        className: "",
        html: '<div class="user-location-dot" aria-hidden="true"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });

      userMarker = L.marker(userLatLng, { icon: userIcon })
        .addTo(map)
        .bindPopup("You are here");

      userAccuracyCircle = L.circle(userLatLng, {
        radius: accuracy,
        color: "#ff6a3d",
        fillColor: "#ff6a3d",
        fillOpacity: 0.12,
        weight: 1
      }).addTo(map);
    }

    if (locationStatus) {
      locationStatus.textContent =
        "Your location is shown on the map. Accuracy depends on your device and signal.";
    }

    map.flyTo(userLatLng, 15, { duration: 1.2 });
    userMarker.openPopup();
  }

  function handleLocationError(error) {
    if (!locationStatus) {
      return;
    }

    const messages = {
      1: "Location access was denied. Enable it in your browser to see where you are.",
      2: "Your location could not be determined right now. Try again in a moment.",
      3: "Location request timed out. Try again with a stronger connection."
    };

    locationStatus.textContent =
      messages[error.code] || "There was a problem retrieving your location.";
  }

  if (locateButton) {
    locateButton.addEventListener("click", () => {
      if (!("geolocation" in navigator)) {
        if (locationStatus) {
          locationStatus.textContent =
            "This browser does not support geolocation for live location sharing.";
        }
        return;
      }

      if (locationStatus) {
        locationStatus.textContent = "Requesting your location...";
      }

      navigator.geolocation.getCurrentPosition(
        updateUserLocation,
        handleLocationError,
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    });
  }
}
