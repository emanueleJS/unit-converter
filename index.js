/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const fmt = (n, d = 3) =>
  Number(n).toLocaleString(undefined, {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });

function compute(v) {
  const val = Number(v || 0);

  // Length
  const metersToFeet = val * 3.28084;
  const feetToMeters = val * 0.3048;
  document.getElementById("length").textContent = `${val} meters = ${fmt(
    metersToFeet
  )} feet | ${val} feet = ${fmt(feetToMeters)} meters`;

  // Volume (US gallons)
  const litersToGallons = val * 0.2641720524;
  const gallonsToLiters = val * 3.785411784;
  document.getElementById("volume").textContent = `${val} liters = ${fmt(
    litersToGallons
  )} gallons | ${val} gallons = ${fmt(gallonsToLiters)} liters`;

  // Mass
  const kilosToPounds = val * 2.2046226218;
  const poundsToKilos = val * 0.45359237;
  document.getElementById("mass").textContent = `${val} kilos = ${fmt(
    kilosToPounds
  )} pounds | ${val} pounds = ${fmt(poundsToKilos)} kilos`;
}

// Events
document.getElementById("convert").addEventListener("click", () => {
  compute(document.getElementById("value").value);
});
document.getElementById("value").addEventListener("keydown", (e) => {
  if (e.key === "Enter") compute(e.target.value);
});

// Initial compute
compute(20);
