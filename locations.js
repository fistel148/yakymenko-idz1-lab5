// Пошук і фільтр карток локацій
const searchField = document.getElementById("search");
const stageSelect = document.getElementById("stage");
const countText = document.getElementById("count");
const cards = document.querySelectorAll(".card");

function update() {
  const query = searchField.value.trim().toLowerCase();
  const stage = stageSelect.value;
  let shown = 0;

  cards.forEach(function (card) {
    const hasText = card.textContent.toLowerCase().includes(query);
    const hasStage = stage === "all" || card.dataset.stage === stage;
    card.hidden = !(hasText && hasStage);
    if (!card.hidden) {
      shown++;
    }
  });

  countText.textContent = "Знайдено локацій: " + shown + " з " + cards.length;
}

document.getElementById("filter").addEventListener("submit", function (event) {
  event.preventDefault(); // Enter у полі пошуку не перезавантажує сторінку
});
searchField.addEventListener("input", update);
stageSelect.addEventListener("change", update);
update();
