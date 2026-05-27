const models = {
  "Urban E1": {
    range: "380 km",
    power: "150 kW",
    charge: "25 min",
    price: "USD 32.900"
  },
  "Ruta E4": {
    range: "450 km",
    power: "190 kW",
    charge: "23 min",
    price: "USD 41.500"
  },
  "Family E6": {
    range: "520 km",
    power: "230 kW",
    charge: "22 min",
    price: "USD 52.300"
  }
};

const select = document.getElementById("model-select");
const rangeEl = document.getElementById("spec-range");
const powerEl = document.getElementById("spec-power");
const chargeEl = document.getElementById("spec-charge");
const priceEl = document.getElementById("spec-price");

const updateSpecs = (modelName) => {
  const data = models[modelName];
  if (!data) {
    return;
  }

  rangeEl.textContent = data.range;
  powerEl.textContent = data.power;
  chargeEl.textContent = data.charge;
  priceEl.textContent = data.price;
};

if (select) {
  updateSpecs(select.value);
  select.addEventListener("change", (event) => {
    updateSpecs(event.target.value);
  });
}

const whatsappNumber = "598095070400";
const buyButtons = document.querySelectorAll(".buy-btn");

const buildWhatsAppUrl = (message) => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
};

buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const model = button.dataset.model || "un vehiculo";
    const price = button.dataset.price ? ` (${button.dataset.price})` : "";
    const message = `Hola, quiero comprar el ${model}${price}. ¿Podemos coordinar la entrega?`;
    window.location.href = buildWhatsAppUrl(message);
  });
});
