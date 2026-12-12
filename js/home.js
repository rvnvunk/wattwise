// Home page snapshot: reads saved data from the other pages.

(function () {
  const devices = Store.get("devices", []);
  const rate = Store.get("rate", DEFAULT_RATE);
  const habits = Store.get("habits", DEFAULT_HABITS);
  const checks = Store.get("checks", {});

  const kwh = devices.reduce((s, d) => s + (d.watts * d.hours * d.qty * 30) / 1000, 0);

  let done = 0;
  let saved = 0;
  habits.forEach(h => {
    const c = Array.isArray(checks[h.id]) ? checks[h.id] : [];
    const n = c.filter(Boolean).length;
    done += n;
    saved += n * h.kwh;
  });
  const total = habits.length * 7;
  const pct = total ? Math.round((done / total) * 100) : 0;

  document.getElementById("sum-kwh").innerHTML = `${formatNumber(kwh, 1)} <small>kWh</small>`;
  document.getElementById("sum-cost").textContent = `₩${formatNumber(kwh * rate)}`;
  document.getElementById("sum-habits").textContent = `${pct}%`;
  document.getElementById("sum-saved").innerHTML = `${formatNumber(saved, 2)} <small>kWh</small>`;

  const hint = document.getElementById("sum-hint");
  if (devices.length) {
    hint.textContent = `Based on ${devices.length} device${devices.length > 1 ? "s" : ""} in your calculator.`;
  }
})();
