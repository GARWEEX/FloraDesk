import { fetchPlants } from "./api.js";
import { renderKPIs, renderPlants } from "./ui.js";

async function start() {
  const plants = await fetchPlants();
  renderKPIs(plants);
  renderPlants(plants);
}

start(); 