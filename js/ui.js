//calcule est affichage de stock
function updateKPIs(plants) {
  const totalRef = plants.length;
  const totalQty = plants.reduce((sum, p) => sum + Number(p.quantity), 0);
  const totalVal = plants.reduce((sum, p) => sum + (Number(p.price) * Number(p.quantity)), 0);

  document.getElementById('kpi-ref').textContent = totalRef;
  document.getElementById('kpi-qty').textContent = totalQty;
  document.getElementById('kpi-val').textContent = `${totalVal} DH`;
}

function openForm() {
  
  document.getElementById('plantModal').classList.remove('hidden');
}

function closeForm() {
  document.getElementById('plantModal').classList.add('hidden');
  document.getElementById('plant-form').reset();
  document.getElementById('plant-id').value = '';
}

document.getElementById('plantModal').addEventListener('click', function(e) {
  if (e.target === this) closeForm();
});
