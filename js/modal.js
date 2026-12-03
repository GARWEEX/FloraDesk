//modal de botton ajoute
function renderPlants(plants) {
  const container = document.getElementById('plants-container');
  const emptyMsg = document.getElementById('empty-msg');

  if (!plants || plants.length === 0) {
    container.innerHTML = '';
    emptyMsg.classList.remove('hidden');
    return;
  }

  emptyMsg.classList.add('hidden');

  container.innerHTML = plants.map(p => {
    const img = p.image && p.image.trim()

    const alertBadge = p.quantity < 6
      ? `<span class="bg-red-100 text-red-700 text-xs px-1.5 py-0.5 rounded font-semibold ml-1">Stock critique</span>` 
      : '';

    return `
      <div class="bg-white border border-gray-300 rounded p-3 flex flex-col justify-between">
        <div>
          <img src="${img}" alt="${p.name}" class="w-full h-36 object-cover rounded mb-2 bg-gray-100" />
          <h3 class="font-bold">${p.name}</h3>
          <p class="text-xs text-gray-500">${p.scientificName}</p>
          <p class="text-xs text-green-700 mt-1">${p.category} - ${p.exposition}</p>
        </div>
          <p class="font-bold">${p.price} DH</p>
          <p class="text-sm mb-2">Stock: ${p.quantity} ${alertBadge}</p>
          <div class="flex gap-2">
            <button onclick="editPlant('${p.id}')" class="bg-yellow-400 px-2 py-1 rounded text-xs flex-1 font-medium">Modifier</button>
            <button onclick="deletePlant('${p.id}')" class="bg-red-500 text-white px-2 py-1 rounded text-xs flex-1 font-medium">Supprimer</button>
          </div>
      </div>
    `;
  }).join('');
}
