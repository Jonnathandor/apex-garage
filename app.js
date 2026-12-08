"use strict";

const $ = (id) => document.getElementById(id);
const car = $("car");
const compare = $("compare");
const dialog = $("build-dialog");
const selections = $("controls").querySelectorAll("input[type=radio]");
let build = readBuild(location.search);
let showingOriginal = false;

function renderCar() {
  const paint = paints[showingOriginal ? "silver" : build.paint];
  const wheel = showingOriginal ? "sport" : build.wheels;
  car.style.setProperty("--car-paint", paint.color);
  car.dataset.wheels = wheel;
  car.setAttribute("aria-label", `GT-01 in ${paint.name} with ${wheels[wheel]} wheels`);
}

function render() {
  for (const radio of selections) {
    radio.checked = build[radio.name] === radio.value;
  }
  $("paint-name").textContent = paints[build.paint].name;
  $("summary-paint").textContent = paints[build.paint].name;
  $("summary-wheels").textContent = wheels[build.wheels];
  $("compare-label").textContent = showingOriginal ? "Back to my build" : "Show original";
  compare.setAttribute("aria-pressed", String(showingOriginal));
  renderCar();
}

function buildUrl() {
  const url = new URL(location.href);
  url.searchParams.set("paint", build.paint);
  url.searchParams.set("wheels", build.wheels);
  url.hash = "";
  return url;
}

for (const radio of selections) {
  radio.addEventListener("change", () => {
    build[radio.name] = radio.value;
    showingOriginal = false;
    if (location.protocol !== "file:") history.replaceState(null, "", buildUrl());
    render();
  });
}

compare.addEventListener("click", () => {
  showingOriginal = !showingOriginal;
  render();
});

$("sheet").addEventListener("click", () => {
  $("sheet-paint").textContent = paints[build.paint].name;
  $("sheet-wheels").textContent = wheels[build.wheels];
  $("share-url").value = buildUrl().href;
  $("copy-status").textContent = "";
  dialog.showModal();
});

$("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("share-url").value);
    $("copy-status").textContent = "Build link copied.";
  } catch {
    $("share-url").select();
    $("copy-status").textContent = "Link selected. Use your device’s copy command.";
  }
});

window.addEventListener("pageshow", () => {
  if (location.protocol !== "file:") build = readBuild(location.search);
  showingOriginal = false;
  render();
});
render();
