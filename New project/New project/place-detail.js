const places = window.AURORA_PLACES || [];
const params = new URLSearchParams(window.location.search);
const placeId = params.get("place");
const place = places.find((item) => item.id === placeId) || places[0];

const title = document.querySelector("#detail-title");
const summary = document.querySelector("#detail-summary");
const category = document.querySelector("#detail-category");
const highlight = document.querySelector("#detail-highlight");
const image = document.querySelector("#detail-image");
const credit = document.querySelector("#detail-credit");
const body = document.querySelector("#detail-body");
const mapLink = document.querySelector("#detail-map-link");

if (place && title && summary && category && highlight && image && credit && body && mapLink) {
  const fallbackPhoto =
    "https://commons.wikimedia.org/wiki/Special:FilePath/Cayuga%20Lake.jpg";

  document.title = `${place.name} | Aurora Guide`;
  title.textContent = place.name;
  summary.textContent = place.summary;
  category.textContent = place.category;
  highlight.textContent = place.highlight;
  image.src = place.photo;
  image.alt = place.photoAlt;
  credit.textContent = place.photoCredit;
  image.onerror = () => {
    image.onerror = null;
    image.src = fallbackPhoto;
    image.alt = "View across Cayuga Lake in the Finger Lakes region";
    credit.textContent = "Fallback landscape image via Wikimedia Commons";
  };
  mapLink.href = `./index.html#${place.id}`;

  place.fullDescription.split("\n\n").forEach((paragraphText) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = paragraphText;
    body.append(paragraph);
  });
}
