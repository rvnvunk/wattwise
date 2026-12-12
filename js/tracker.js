// Weekly habit tracker page.

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const LEVELS = [
  { min: 0, name: "Starter", next: "Reach 30% to become a Saver." },
  { min: 30, name: "Saver", next: "Reach 60% to become a Power Saver." },
  { min: 60, name: "Power Saver", next: "Reach 90% to become an Energy Hero." },
  { min: 90, name: "Energy Hero", next: "Top level. Keep it up!" }
];

let habits = Store.get("habits", DEFAULT_HABITS);
// checks looks like { "h1": [true, false, ...7 days] }
let checks = Store.get("checks", {});

// Monday = 0 ... Sunday = 6
const todayIndex = (new Date().getDay() + 6) % 7;

function save() {
  Store.set("habits", habits);
  Store.set("checks", checks);
  render();
}

function getChecks(id) {
  if (!Array.isArray(checks[id]) || checks[id].length !== 7) {
    checks[id] = [false, false, false, false, false, false, false];
  }
  return checks[id];
}

function render() {
  const table = document.getElementById("habit-table");
  table.innerHTML = "";

  const head = document.createElement("tr");
  head.innerHTML = `<th>Habit</th>` +
    DAYS.map((d, i) => `<th class="${i === todayIndex ? "today" : ""}">${d}${i === todayIndex ? "<br>today" : ""}</th>`).join("") +
    `<th></th>`;
  table.appendChild(head);

  habits.forEach(h => {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    nameCell.className = "habit-name";
    nameCell.textContent = h.text;
    const sub = document.createElement("small");
    sub.textContent = `saves about ${h.kwh} kWh / day`;
    nameCell.appendChild(sub);
    row.appendChild(nameCell);

    getChecks(h.id).forEach((done, i) => {
      const td = document.createElement("td");
      const btn = document.createElement("button");
      btn.className = "check" + (done ? " done" : "");
      btn.textContent = done ? "✓" : "";
      btn.setAttribute("aria-label", `${h.text}, ${DAYS[i]}`);
      btn.setAttribute("aria-pressed", done ? "true" : "false");
      btn.addEventListener("click", () => {
        checks[h.id][i] = !checks[h.id][i];
        save();
      });
      td.appendChild(btn);
      row.appendChild(td);
    });

    const delTd = document.createElement("td");
    const del = document.createElement("button");
    del.className = "habit-del";
    del.textContent = "🗑";
    del.setAttribute("aria-label", `Delete ${h.text}`);
    del.addEventListener("click", () => {
      habits = habits.filter(x => x.id !== h.id);
      delete checks[h.id];
      save();
      showToast("Habit removed");
    });
    delTd.appendChild(del);
    row.appendChild(delTd);
    table.appendChild(row);
  });

  if (habits.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="9" class="muted" style="text-align:center;padding:24px">No habits yet. Add one below or from the Tips page.</td>`;
    table.appendChild(row);
  }

  updateStats();
}

function updateStats() {
  const total = habits.length * 7;
  let done = 0;
  let kwh = 0;
  habits.forEach(h => {
    const c = getChecks(h.id);
    const n = c.filter(Boolean).length;
    done += n;
    kwh += n * h.kwh;
  });
  const pct = total ? Math.round((done / total) * 100) : 0;
  const rate = Store.get("rate", DEFAULT_RATE);

  document.getElementById("progress-text").textContent = `${pct}%`;
  document.getElementById("progress-bar").style.width = `${pct}%`;
  document.getElementById("progress-count").textContent = `${done} of ${total} checks`;
  document.getElementById("saved-kwh").textContent = `${formatNumber(kwh, 2)} kWh`;
  document.getElementById("saved-cost").textContent =
    `about ₩${formatNumber(kwh * rate)} and ${formatNumber(kwh * CO2_PER_KWH, 2)} kg CO₂`;

  const level = [...LEVELS].reverse().find(l => pct >= l.min);
  document.getElementById("level-name").textContent = level.name;
  document.getElementById("level-hint").textContent = level.next;
}

document.getElementById("reset-week").addEventListener("click", () => {
  checks = {};
  save();
  showToast("Checks reset for a new week");
});

document.getElementById("habit-form").addEventListener("submit", e => {
  e.preventDefault();
  const textEl = document.getElementById("habit-text");
  const kwhEl = document.getElementById("habit-kwh");
  const err = document.getElementById("habit-error");
  const text = textEl.value.trim();
  const kwh = kwhEl.value === "" ? 0.1 : Number(kwhEl.value);

  if (!text) { err.textContent = "Please type a habit."; return; }
  if (!(kwh >= 0 && kwh <= 10)) { err.textContent = "kWh saved per day should be between 0 and 10."; return; }
  if (habits.some(h => h.text.toLowerCase() === text.toLowerCase())) { err.textContent = "This habit is already in your list."; return; }

  err.textContent = "";
  habits.push({ id: "c" + Date.now().toString(36), text, kwh });
  textEl.value = "";
  kwhEl.value = "";
  save();
  showToast("Habit added");
});

render();
