import { fetchPlantsData } from './api.js';
import { updateKPIs, openForm, closeForm } from './ui.js';
import { validateForm } from './validation.js';
import { renderPlants } from './modal.js';
import './metheo.js';

let allPlants = [];
const STORAGE_KEY = 'floradesk_plants';
const $ = (id) => document.getElementById(id);

document.addEventListener('DOMContentLoaded', async () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  allPlants = saved ? JSON.parse(saved) : await fetchPlantsData();
  if (!saved) savePlantes();

  renderPlants(allPlants);
  updateKPIs(allPlants);
});

function savePlantes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allPlants));
}

function refreshApp() {
  savePlantes();
  filterPlants();
  updateKPIs(allPlants);
}

function filterPlants() {
  const searchValue = $('search-input').value.toLowerCase().trim();
  const categoryValue = $('filter-category').value;
  const sortValue = $('sort-select').value;

  const filtered = allPlants.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchValue) ||
      p.scientificName.toLowerCase().includes(searchValue);
    const matchesCategory = categoryValue === 'all' || p.category === categoryValue;
    return matchesSearch && matchesCategory;
  });

  const sorters = {
    'name-asc': (a, b) => a.name.localeCompare(b.name),
    'name-desc': (a, b) => b.name.localeCompare(a.name),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    'qty-asc': (a, b) => a.quantity - b.quantity
  };

  if (sorters[sortValue]) {
    filtered.sort(sorters[sortValue]);
  }

  renderPlants(filtered);
}

$('search-input').addEventListener('input', filterPlants);
$('filter-category').addEventListener('change', filterPlants);
$('sort-select').addEventListener('change', filterPlants);

$('plant-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  const id = $('plant-id').value;
  const plantData = {
    id: id || 'plt-' + Date.now(),
    name: $('name').value.trim(),
    scientificName: $('scientific').value.trim(),
    category: $('category').value,
    exposition: $('exposition').value,
    quantity: Number($('quantity').value),
    price: Number($('price').value),
    image: $('image').value.trim()
  };

  if (id) {
    const index = allPlants.findIndex((p) => p.id === id);
    if (index !== -1) allPlants[index] = plantData;
  } else {
    allPlants.unshift(plantData);
  }

  refreshApp();
  closeForm();
});

function editPlant(id) {
  const p = allPlants.find((item) => item.id === id);
  if (!p) return;

  $('form-title').textContent = 'Modifier la plante';
  $('plant-id').value = p.id;
  $('name').value = p.name;
  $('scientific').value = p.scientificName;
  $('category').value = p.category;
  $('exposition').value = p.exposition;
  $('quantity').value = p.quantity;
  $('price').value = p.price;
  $('image').value = p.image || '';

  openForm();
}

function deletePlant(id) {
  if (!confirm('Supprimer cette plante ?')) return;
  allPlants = allPlants.filter((p) => p.id !== id);
  refreshApp();
}

window.openForm = openForm;
window.closeForm = closeForm;
window.editPlant = editPlant;
window.deletePlant = deletePlant;