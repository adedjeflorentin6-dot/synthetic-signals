const instruments = ["Volatility 10 Index","Volatility 25 Index","Volatility 50 Index","Volatility 75 Index","Volatility 100 Index","Boom 500 Index","Crash 500 Index"];
const prices = {};
const signals = [];
const $ = (id) => document.getElementById(id);
function seed() {
  instruments.forEach((name, i) => prices[name] = 1000 + i * 725 + Math.random() * 100);
}
function renderMarkets() {
  $("markets").innerHTML = instruments.map(name => `
    <article class="market">
      <div class="market-top"><span>${name}</span><span class="muted">H4</span></div>
      <div class="price">${prices[name].toFixed(2)}</div>
      <div class="muted">Prix fictif · simulation</div>
    </article>`).join("");
}
function addSimulation() {
  const now = new Date();
  const chosen = instruments[Math.floor(Math.random() * instruments.length)];
  const side = Math.random() > 0.5 ? "BUY" : "SELL";
  prices[chosen] += (Math.random() - 0.5) * 24;
  const item = {name: chosen, side, time: now.toLocaleString("fr-FR"), price: prices[chosen].toFixed(2)};
  signals.unshift(item);
  signals.splice(8);
  renderMarkets();
  renderSignals();
  $("status").textContent = `Simulation créée pour ${chosen}. Aucun prix réel n'a été consulté.`;
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(`Signal simulé ${side}`, {body: `${chosen} · H4 · prix fictif ${item.price}`});
  }
}
function renderSignals() {
  $("signals").innerHTML = signals.length ? signals.map(s => `
    <div class="signal"><div><strong>${s.name}</strong><div class="muted">${s.time} · H4 · ${s.price}</div></div><span class="${s.side.toLowerCase()}">${s.side}</span></div>`).join("") : '<p class="empty">Aucun signal pour le moment. Lance une simulation.</p>';
}
$("refreshBtn").addEventListener("click", addSimulation);
$("notifyBtn").addEventListener("click", async () => {
  if (!("Notification" in window)) { $("status").textContent = "Les notifications ne sont pas prises en charge par ce navigateur."; return; }
  const permission = await Notification.requestPermission();
  $("status").textContent = permission === "granted" ? "Notifications activées pour les signaux de démonstration." : "Autorisation de notification non accordée.";
});
seed(); renderMarkets();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./service-worker.js").catch(() => {});
}
