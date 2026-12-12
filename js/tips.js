// Saving tips page: category filter, search, and "add to tracker".

const grid = document.getElementById("tip-grid");
const filterBar = document.getElementById("filter-bar");
const searchInput = document.getElementById("search");
const countText = document.getElementById("tip-count");
const noTips = document.getElementById("no-tips");

let activeCat = "All";
const categories = ["All", ...new Set(TIPS.map(t => t.cat))];

// Category buttons
categories.forEach(cat => {
  const chip = document.createElement("button");
  chip.className = "chip" + (cat === "All" ? " active" : "");
  chip.textContent = cat;
  chip.type = "button";
  chip.addEventListener("click", () => {
    activeCat = cat;
    document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === chip));
    render();
  });
  filterBar.insertBefore(chip, searchInput);
});

searchInput.addEventListener("input", render);

function isInTracker(tip) {
  const habits = Store.get("habits", DEFAULT_HABITS);
  return habits.some(h => h.id === tip.id || h.text.toLowerCase() === tip.title.toLowerCase());
}

function addToTracker(tip) {
  const habits = Store.get("habits", DEFAULT_HABITS);
  if (isInTracker(tip)) return;
  habits.push({ id: tip.id, text: tip.title, kwh: tip.kwh });
  Store.set("habits", habits);
  showToast("Added to your weekly tracker");
  render();
}

function render() {
  const q = searchInput.value.trim().toLowerCase();
  const shown = TIPS.filter(t =>
    (activeCat === "All" || t.cat === activeCat) &&
    (t.title.toLowerCase().includes(q) || t.body.toLowerCase().includes(q))
  );

  grid.innerHTML = "";
  shown.forEach(t => {
    const card = document.createElement("article");
    card.className = "card tip-card";
    const added = isInTracker(t);
    card.innerHTML = `
      <span class="cat">${t.cat}</span>
      <h3>${t.title}</h3>
      <p>${t.body}</p>
      <div class="tip-foot">
        <span class="badge">≈ ${t.kwh} kWh / day</span>
        <button class="btn small ${added ? "secondary" : ""}" ${added ? "disabled" : ""}>${added ? "In tracker ✓" : "+ Add to tracker"}</button>
      </div>`;
    if (!added) card.querySelector("button").addEventListener("click", () => addToTracker(t));
    grid.appendChild(card);
  });

  countText.textContent = `Showing ${shown.length} of ${TIPS.length} tips`;
  noTips.style.display = shown.length ? "none" : "block";
}

render();
