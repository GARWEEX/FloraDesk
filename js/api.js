export async function fetchPlantsData() {
  try {
    const response = await fetch('./data/plants.json');
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    const data = await response.json();
    return data.plants || [];
  } catch (error) {
    console.error("Erreur lors du chargement des plantes :", error);
    return [];
  }
}