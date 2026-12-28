// Список спорядження зі збереженням у localStorage
const STORAGE_KEY = "stalker-gear";
const boxes = document.querySelectorAll("#gear input");
const progressText = document.getElementById("progress");

function showProgress() {
  const count = document.querySelectorAll("#gear input:checked").length;
  progressText.textContent = "Зібрано: " + count + " з " + boxes.length;
}

function save() {
  const items = [];
  boxes.forEach(function (box) {
    if (box.checked) {
      items.push(box.dataset.item);
    }
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  showProgress();
}

const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
boxes.forEach(function (box) {
  box.checked = saved.includes(box.dataset.item);
  box.addEventListener("change", save);
});
showProgress();

document.getElementById("reset").addEventListener("click", function () {
  boxes.forEach(function (box) {
    box.checked = false;
  });
  save();
});
