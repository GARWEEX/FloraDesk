let allPlants = [];

document.addEventListener('DOMContentLoaded', async () => {
  allPlants = await fetchPlantsData();
  renderPlants(allPlants);
  updateKPIs(allPlants);
});
