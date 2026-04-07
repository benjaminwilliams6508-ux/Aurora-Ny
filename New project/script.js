const places = [
  {
    id: "aurora-inn",
    name: "Aurora Inn",
    category: "Hospitality Landmark",
    highlight: "Lakefront views and historic village character",
    coords: [42.7346, -76.7017],
    summary:
      "The Aurora Inn is one of the village's best-known buildings and a major part of the refined lakefront atmosphere Aurora is known for today. It connects visitors to Main Street, hospitality spaces, and a clear sense of the village's preserved identity.",
    shortSummary:
      "Historic inn at the center of Aurora's waterfront district."
  },
  {
    id: "eb-morgan-house",
    name: "E.B. Morgan House",
    category: "Historic Mansion",
    highlight: "Architecture and dramatic shoreline setting",
    coords: [42.7342, -76.7012],
    summary:
      "E.B. Morgan House stands out as a lakefront mansion with a formal, historic presence. It helps explain why Aurora feels visually richer than a typical small village, with architecture that turns the shoreline into part of the experience.",
    shortSummary:
      "A grand historic house that amplifies Aurora's lakefront elegance."
  },
  {
    id: "wells-college",
    name: "Wells College Campus",
    category: "Historic Campus",
    highlight: "Stone buildings, lawns, and Cayuga Lake views",
    coords: [42.7358, -76.7032],
    summary:
      "Wells College shaped Aurora for generations and remains central to the village landscape. The campus grounds, substantial buildings, and shoreline relationship still define how many people picture Aurora, even as the college's recent history has changed.",
    shortSummary:
      "A landmark campus with historic buildings and broad Cayuga Lake views."
  },
  {
    id: "morgan-opera-house",
    name: "Morgan Opera House",
    category: "Cultural Site",
    highlight: "Historic community gathering space",
    coords: [42.7349, -76.6998],
    summary:
      "The Morgan Opera House adds an arts and events layer to Aurora's identity. It shows that the village is not only scenic and historic but also organized around community life, performance, and shared local spaces.",
    shortSummary:
      "A cultural landmark that adds performance and community energy."
  },
  {
    id: "mackenzie-childs",
    name: "MacKenzie-Childs",
    category: "Design Destination",
    highlight: "Shopping and recognizable Aurora style",
    coords: [42.7416, -76.6972],
    summary:
      "MacKenzie-Childs brings national visibility to Aurora through its distinctive design language and destination-shopping appeal. It gives the village a creative edge and broadens the reasons people choose to stop here.",
    shortSummary:
      "A design destination known for bold decor and village visibility."
  },
  {
    id: "patrick-tavern",
    name: "Patrick Tavern",
    category: "Historic Building",
    highlight: "Preservation and adaptive reuse",
    coords: [42.7353, -76.7008],
    summary:
      "Patrick Tavern reflects Aurora's pattern of reusing older structures while keeping the historic streetscape intact. It helps show how village heritage continues to be experienced through active buildings rather than isolated monuments.",
    shortSummary:
      "A preserved tavern site linking Aurora's past and present."
  },
  {
    id: "st-patricks",
    name: "St. Patrick's Church",
    category: "Historic Site",
    highlight: "Architecture and local heritage",
    coords: [42.7338, -76.7006],
    summary:
      "St. Patrick's Church adds depth to the village core and contributes to Aurora's layered architectural story. It is one of the stops that helps visitors understand the village as a lived community, not just a scenic destination.",
    shortSummary:
      "A historic church that anchors part of Aurora's character."
  },
  {
    id: "aurora-free-library",
    name: "Aurora Free Library",
    category: "Community Anchor",
    highlight: "Quiet civic life and local learning",
    coords: [42.7362, -76.6989],
    summary:
      "The Aurora Free Library represents the civic and everyday side of village life. It adds a smaller-scale, local counterpoint to the inns and destinations that many first-time visitors notice first.",
    shortSummary:
      "A community-centered stop that reflects everyday village life."
  },
  {
    id: "long-point-state-park",
    name: "Long Point State Park",
    category: "Outdoor Recreation",
    highlight: "Swimming, picnics, and open lake views",
    coords: [42.7218, -76.7056],
    summary:
      "Just south of the village, Long Point State Park extends the Aurora experience into a more public and open shoreline setting. It is useful for visitors who want to balance village architecture with direct access to Cayuga Lake.",
    shortSummary:
      "A nearby state park with water access and broad views across the lake."
  }
];

const placeTitle = document.querySelector("#place-title");
const placeSummary = document.querySelector("#place-summary");
const placeCategory = document.querySelector("#place-category");
const placeHighlight = document.querySelector("#place-highlight");
const placesList = document.querySelector("#places-list");
const locateButton = document.querySelector("#locate-button");
const locationStatus = document.querySelector("#location-status");
const mapElement = document.querySelector("#map");

if (mapElement && placeTitle && placeSummary && placeCategory && placeHighlight && placesList) {
  const map = L.map("map", {
    zoomControl: true,
    scrollWheelZoom: true
  }).setView([42.7348, -76.7018], 15);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const markers = new Map();
  let userMarker = null;
  let userAccuracyCircle = null;

  function renderSelectedPlace(place) {
    placeTitle.textContent = place.name;
    placeSummary.textContent = place.summary;
    placeCategory.textContent = place.category;
    placeHighlight.textContent = place.highlight;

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

    const body = document.createElement("p");
    body.textContent = place.shortSummary;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "ghost-button";
    button.textContent = "View on Map";
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      flyToPlace(place);
    });

    card.addEventListener("click", () => flyToPlace(place));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        flyToPlace(place);
      }
    });

    card.append(heading, body, button);
    placesList.append(card);
  }

  places.forEach((place) => {
    createPlaceCard(place);

    const marker = L.marker(place.coords)
      .addTo(map)
      .bindPopup(
        `<div><p class="popup-title">${place.name}</p><p>${place.shortSummary}</p></div>`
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
