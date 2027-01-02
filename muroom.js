// Floor-plan distances only. Coordinates come from the top view of the 5.99 m scene.
(() => {
  const demo = document.querySelector(".mr-demo");
  const seat = demo.querySelector("#mr-seat");
  const map = demo.querySelector("svg");
  const left = demo.querySelector("#mr-left");
  const right = demo.querySelector("#mr-right");
  const viewWidth = map.viewBox.baseVal.width;
  const metresPerUnit = 5.99 / viewWidth;
  let format;

  function draw() {
    const x = viewWidth / 2 + seat.valueAsNumber;
    const distance = speakerX => format.format(Math.hypot(x - speakerX, 487 - 169) * metresPerUnit);
    demo.querySelector("#mr-point").setAttribute("transform", "translate(" + x + " 487)");
    demo.querySelector("#mr-lines").setAttribute("d", "M167 169 L" + x + " 487 L448 169");
    left.value = distance(167);
    right.value = distance(448);
    seat.setAttribute("aria-valuetext", [left, right].map(el => el.parentElement.firstElementChild.textContent + " " + el.value).join(", "));
  }

  function localize() {
    format = new Intl.NumberFormat(document.documentElement.lang, {
      style: "unit", unit: "meter", minimumFractionDigits: 2, maximumFractionDigits: 2
    });
    draw();
  }

  function position(event) {
    const rect = map.getBoundingClientRect();
    seat.value = ((event.clientX - rect.left) / rect.width - 0.5) * viewWidth;
    draw();
  }
  map.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    map.setPointerCapture(event.pointerId);
    position(event);
  });
  map.addEventListener("pointermove", event => {
    if (map.hasPointerCapture(event.pointerId)) position(event);
  });
  seat.addEventListener("input", draw);
  demo.querySelector("#mr-reset").addEventListener("click", () => {
    seat.value = 0;
    draw();
    seat.focus({ preventScroll: true });
  });
  document.addEventListener("mustreamer:langchange", localize);
  localize();
  demo.hidden = false;
})();
