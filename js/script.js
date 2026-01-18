// ----------------------------
// DROPDOWN TOGGLE
// ----------------------------
document.querySelectorAll(".service-header").forEach(button => {
  button.addEventListener("click", () => {
    const content = button.nextElementSibling;
    content.style.display =
      content.style.display === "block" ? "none" : "block";
  });
});

// ----------------------------
// SEARCH (SERVICE + GAME NAMES)
// ----------------------------
const searchInput = document.getElementById("searchInput");
const services = document.querySelectorAll(".service");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();

  services.forEach(service => {
    const serviceName =
      service.querySelector(".service-header span")?.innerText
        .toLowerCase() || "";

    const gamesAttr = service.dataset.games || "";
    const games = gamesAttr
      .toLowerCase()
      .split(/\s+/) // split by spaces
      .filter(Boolean);

    const content = service.querySelector(".service-content");

    const matchesService = serviceName.includes(query);
    const matchesGame = games.some(game => game.includes(query));

    const match =
      query === "" || matchesService || matchesGame;

    // Show / hide service
    service.style.display = match ? "block" : "none";

    // Auto-expand matched services
    if (content) {
      content.style.display =
        match && query !== "" ? "block" : "none";
    }
  });
});
