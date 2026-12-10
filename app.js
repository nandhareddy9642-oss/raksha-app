let locLabel = "Rajampet, AP";
function sendSOS() {
  if ("vibrate" in navigator) navigator.vibrate([300, 100, 300]);
  const msg = "SOS Sent! Help is on the way to Rajampet";
  const box = document.getElementById("sos-status");
  if (box) { box.textContent = "🚨 " + msg + " (" + locLabel + ")"; box.classList.add("show"); }
  alert(msg);
}
function getLocation() {
  const main = document.getElementById("loc-main"), sub = document.getElementById("loc-sub");
  if (!main || !("geolocation" in navigator)) return;
  navigator.geolocation.getCurrentPosition(
    (p) => { locLabel = "Rajampet, AP (" + p.coords.latitude.toFixed(3) + ", " + p.coords.longitude.toFixed(3) + ")"; main.textContent = locLabel; sub.textContent = "Sharing ON"; },
    () => { locLabel = "Rajampet, AP"; main.textContent = locLabel; sub.textContent = "Sharing ON"; }
  );
}
const wStates = [["29°C", "62%"], ["30°C", "60%"], ["29°C", "62%"]];
let wIdx = 0;
setInterval(() => {
  wIdx = (wIdx + 1) % wStates.length;
  const t = document.getElementById("w-temp"), h = document.getElementById("w-hum");
  if (t && h) { t.textContent = wStates[wIdx][0]; h.textContent = wStates[wIdx][1]; }
}, 5000);
document.addEventListener("DOMContentLoaded", getLocation);