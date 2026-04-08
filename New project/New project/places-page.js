const directory = document.querySelector("#places-directory");
const places = window.AURORA_PLACES || [];

if (directory) {
  places.forEach((place) => {
    const card = document.createElement("article");
    card.className = "detail-card";

    const label = document.createElement("p");
    label.className = "card-label";
    label.textContent = place.category;

    const title = document.createElement("h3");
    title.textContent = place.name;

    const summary = document.createElement("p");
    summary.textContent = place.description;

    const highlight = document.createElement("p");
    highlight.className = "place-card-meta";
    highlight.textContent = `Known for: ${place.highlight}`;

    const link = document.createElement("a");
    link.className = "ghost-link";
    link.href = `./place.html?place=${place.id}`;
    link.textContent = "Open full description";

    card.append(label, title, summary, highlight, link);
    directory.append(card);
  });
}
