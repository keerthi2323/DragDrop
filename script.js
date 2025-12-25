const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addTaskBtn");
const columns = document.querySelectorAll("[data-column]");
const searchInput = document.getElementById("searchTodo");
const todoColumn = document.getElementById("todoColumn");

let draggedCard = null;

taskInput.addEventListener("input", () => {
  addBtn.style.display = taskInput.value.trim() ? "inline-block" : "none";
});

function addDragEvents(card) {
  card.addEventListener("dragstart", () => {
    draggedCard = card;
    setTimeout(() => card.style.display = "none", 0);
  });

  card.addEventListener("dragend", () => {
    card.style.display = "block";
    draggedCard = null;
  });
}

document.querySelectorAll(".card").forEach(addDragEvents);

columns.forEach(column => {
  column.addEventListener("dragover", e => e.preventDefault());
  column.addEventListener("drop", () => {
    if (draggedCard) column.appendChild(draggedCard);
  });
});

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;

  const card = document.createElement("div");
  card.className = "card";
  card.textContent = text;
  card.draggable = true;

  addDragEvents(card);
  columns[0].appendChild(card);

  taskInput.value = "";
  addBtn.style.display = "none";
});

searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();
  const cards = todoColumn.querySelectorAll(".card");

  cards.forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(searchText)
      ? "block"
      : "none";
  });
});
