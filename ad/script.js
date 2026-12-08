const picker = document.querySelector("#paint-picker");
const car = document.querySelector("#ad-car");
const paintName = document.querySelector("#paint-name");
const buildLink = document.querySelector("#build-link");

function renderPaint() {
  const selected = picker.elements.paint.value;
  const paint = paints[selected];
  car.style.setProperty("--car-paint", paint.color);
  paintName.textContent = paint.name;
  buildLink.href = "../index.html?paint=" + encodeURIComponent(selected);
}

picker.addEventListener("change", renderPaint);
car.parentElement.classList.add("ready");
window.addEventListener("pageshow", renderPaint);
renderPaint();
