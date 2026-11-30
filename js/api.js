export async function fetchPlants() {
  const res = await fetch("./data/plants.json");
  const data = await res.json();
  return data.plants;
}