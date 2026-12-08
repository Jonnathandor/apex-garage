const paints = Object.freeze({
  silver: { name: "Alloy Silver", color: "#aeb7bb" },
  blue: { name: "Circuit Blue", color: "#397cc2" },
  red: { name: "Signal Red", color: "#cc4c41" }
});

const wheels = Object.freeze({
  sport: "Split Sport",
  mesh: "Rally Mesh"
});

function readBuild(search) {
  const params = new URLSearchParams(search);
  const paint = params.get("paint");
  const wheel = params.get("wheels");
  return {
    paint: Object.hasOwn(paints, paint) ? paint : "silver",
    wheels: Object.hasOwn(wheels, wheel) ? wheel : "sport"
  };
}
