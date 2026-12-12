// Usage calculator page.

const form = document.getElementById("device-form");
const applianceSel = document.getElementById("appliance");
const wattsInput = document.getElementById("watts");
const hoursInput = document.getElementById("hours");
const qtyInput = document.getElementById("qty");
const customWrap = document.getElementById("custom-name-wrap");
const customName = document.getElementById("custom-name");
const errorMsg = document.getElementById("form-error");
const rateInput = document.getElementById("rate");

let devices = Store.get("devices", []);
let rate = Store.get("rate", DEFAULT_RATE);

// Fill the device dropdown.
APPLIANCES.forEach(a => {
  const opt = document.createElement("option");
  opt.value = a.id;
  opt.textContent = a.name;
  applianceSel.appendChild(opt);
});

function onApplianceChange() {
  const a = APPLIANCES.find(x => x.id === applianceSel.value);
  wattsInput.value = a.watts;
  customWrap.style.display = a.id === "custom" ? "block" : "none";
}
applianceSel.addEventListener("change", onApplianceChange);
onApplianceChange();

rateInput.value = rate;
rateInput.addEventListener("input", () => {
  const v = Number(rateInput.value);
  if (v > 0 && v <= 1000) {
    rate = v;
    Store.set("rate", rate);
    render();
  }
});

function monthlyKwh(d) {
  return (d.watts * d.hours * d.qty * 30) / 1000;
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const a = APPLIANCES.find(x => x.id === applianceSel.value);
  const watts = Number(wattsInput.value);
  const hours = Number(hoursInput.value);
  const qty = Number(qtyInput.value);
  const name = a.id === "custom" ? customName.value.trim() : a.name;

  // Input checks
  if (a.id === "custom" && !name) return showError("Please enter a name for your device.");
  if (!(watts >= 1 && watts <= 5000)) return showError("Power should be between 1 and 5000 W.");
  if (!(hours > 0 && hours <= 24)) return showError("Hours per day should be between 0.1 and 24.");
  if (!(Number.isInteger(qty) && qty >= 1 && qty <= 20)) return showError("Count should be a whole number from 1 to 20.");

  errorMsg.textContent = "";
  devices.push({ id: Date.now().toString(36), name, watts, hours, qty });
  save();
  showToast(`${name} added`);
  customName.value = "";
});

function showError(msg) {
  errorMsg.textContent = msg;
}

function removeDevice(id) {
  devices = devices.filter(d => d.id !== id);
  save();
}

function save() {
  Store.set("devices", devices);
  render();
}

document.getElementById("clear-btn").addEventListener("click", () => {
  if (devices.length === 0) return;
  devices = [];
  save();
  showToast("All devices cleared");
});

document.getElementById("sample-btn").addEventListener("click", () => {
  // Bug fix: the sample used to replace the user's own list without warning.
  if (devices.length > 0) {
    showToast("Clear your list first to load the sample room");
    return;
  }
  devices = [
    { id: "s1", name: "Laptop", watts: 60, hours: 6, qty: 1 },
    { id: "s2", name: "Monitor", watts: 30, hours: 5, qty: 1 },
    { id: "s3", name: "Mini fridge", watts: 50, hours: 24, qty: 1 },
    { id: "s4", name: "Electric heater", watts: 1000, hours: 3, qty: 1 },
    { id: "s5", name: "Phone charger", watts: 10, hours: 3, qty: 2 },
    { id: "s6", name: "Desk lamp (LED)", watts: 8, hours: 5, qty: 1 }
  ];
  save();
  showToast("Sample room loaded");
});

function render() {
  const list = document.getElementById("device-list");
  const empty = document.getElementById("empty-msg");
  list.innerHTML = "";

  devices.forEach(d => {
    const li = document.createElement("li");
    li.className = "device-item";
    li.innerHTML = `
      <div>
        <div class="name"></div>
        <div class="meta">${d.watts} W × ${d.hours} h/day × ${d.qty}</div>
      </div>
      <div class="kwh">${formatNumber(monthlyKwh(d), 1)} kWh</div>
      <button class="remove-btn" aria-label="Remove">✕</button>`;
    // Use textContent for the name so user input is never read as HTML.
    li.querySelector(".name").textContent = d.name;
    li.querySelector(".remove-btn").addEventListener("click", () => removeDevice(d.id));
    list.appendChild(li);
  });
  empty.style.display = devices.length ? "none" : "block";

  const total = devices.reduce((s, d) => s + monthlyKwh(d), 0);
  document.getElementById("total-kwh").textContent = `${formatNumber(total, 1)} kWh`;
  document.getElementById("total-cost").textContent = `₩${formatNumber(total * rate)}`;
  document.getElementById("total-co2").innerHTML = `${formatNumber(total * CO2_PER_KWH, 1)} <small>kg</small>`;

  // Breakdown bars, biggest first.
  const bars = document.getElementById("bar-list");
  bars.innerHTML = "";
  const sorted = [...devices].sort((a, b) => monthlyKwh(b) - monthlyKwh(a));
  sorted.forEach(d => {
    const pct = total ? (monthlyKwh(d) / total) * 100 : 0;
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="bar-label"><span class="bar-name"></span><span>${formatNumber(pct)}%</span></div>
      <div class="bar"><span style="width:${pct}%"></span></div>`;
    li.querySelector(".bar-name").textContent = d.name;
    bars.appendChild(li);
  });

  // Insight message about the biggest device.
  const insight = document.getElementById("insight");
  if (sorted.length) {
    const top = sorted[0];
    const topPct = (monthlyKwh(top) / total) * 100;
    const oneHourLess = (top.watts * top.qty * 30) / 1000;
    insight.textContent = "";
    const strong = document.createElement("strong");
    strong.textContent = top.name;
    insight.append(strong, ` uses ${formatNumber(topPct)}% of your total. `);
    if (top.hours >= 1) {
      insight.append(`Using it 1 hour less per day would save about ${formatNumber(oneHourLess, 1)} kWh (₩${formatNumber(oneHourLess * rate)}) a month.`);
    }
  } else {
    insight.textContent = "Add devices to see which one uses the most.";
  }
}

render();
