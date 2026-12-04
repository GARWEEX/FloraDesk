//array
let allPlants = [];
const STORAGE_KEY = 'floradesk_plants';

document.addEventListener('DOMContentLoaded', async () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    allPlants = JSON.parse(saved);
  } else {
    allPlants = await fetchPlantsData();
    savePlantes();
  }
  renderPlants(allPlants);
  updateKPIs(allPlants);
});

function filterPlants() {
    const searchValue = document.getElementById('search-input').value.toLowerCase().trim();
    const categoryValue = document.getElementById('filter-category').value;
    const sortValue = document.getElementById('sort-select').value;
    let filtered = allPlants.filter(p => {
        const matchesSearch = 
        p.name.toLowerCase().includes(searchValue) || 
        p.scientificName.toLowerCase().includes(searchValue);
        const matchesCategory =
        categoryValue == 'all' || p.category === categoryValue;
        return matchesSearch && matchesCategory;
    });
    if (sortValue === 'name-asc') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === 'name-desc') {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortValue === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'qty-asc') {
        filtered.sort((a, b) => a.quantity - b.quantity);
    }
    renderPlants(filtered);
}

//add plant
document.getElementById('search-input').addEventListener('input', filterPlants);
document.getElementById('filter-category').addEventListener('change', filterPlants);
document.getElementById('sort-select').addEventListener('change', filterPlants);

function savePlantes() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allPlants));
}

document.getElementById('plant-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  const id = document.getElementById('plant-id').value;
  const plantData = {
    id: id || 'plt-' + Date.now(),
    name: document.getElementById('name').value.trim(),
    scientificName: document.getElementById('scientific').value.trim(),
    category: document.getElementById('category').value,
    exposition: document.getElementById('exposition').value,
    quantity: Number(document.getElementById('quantity').value),
    price: Number(document.getElementById('price').value),
    image: document.getElementById('image').value.trim()
  };

  if (id) {
    const index = allPlants.findIndex(p => p.id === id);
    if (index !== -1) allPlants[index] = plantData;
  } else {
    allPlants.unshift(plantData);
  }

  savePlantes();
  filterPlants();
  updateKPIs(allPlants);
  closeForm();
});

//editPlant
function editPlant(id) {
  const p = allPlants.find(item => item.id === id);
  if (!p) return;

  document.getElementById('form-title').textContent = 'Modifier la plante';
  document.getElementById('plant-id').value = p.id;
  document.getElementById('name').value = p.name;
  document.getElementById('scientific').value = p.scientificName;
  document.getElementById('category').value = p.category;
  document.getElementById('exposition').value = p.exposition;
  document.getElementById('quantity').value = p.quantity;
  document.getElementById('price').value = p.price;
  document.getElementById('image').value = p.image || '';

  openForm();
}

//delete
function deletePlant(id) {
  if (!confirm('Supprimer cette plante ?')) return;
  allPlants = allPlants.filter(p => p.id !== id);
  savePlantes();
  filterPlants();
  updateKPIs(allPlants);
}