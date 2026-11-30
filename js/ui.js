import { initSidebar } from "./menu.js";

initSidebar();

export function renderKPIs(plants) {
  let totalQty = 0;
  let totalVal = 0;

  for (const p of plants) {
    totalQty += p.quantity;
    totalVal += p.quantity * p.price;
  }

  document.getElementById("kpi-references").textContent = plants.length;
  document.getElementById("kpi-quantity").textContent = totalQty;
  document.getElementById("kpi-value").textContent = totalVal + " MAD";
}

export function renderPlants(plants) {
  const grid = document.getElementById("plants-grid");
  let html = "";

  for (const p of plants) {
    html += `
      <article class="bg-white p-4 rounded-xl border border-stone-200">
        <img src="${p.image}" alt="${p.name}" class="h-40 w-full object-cover rounded-lg mb-3" />
        <h3 class="font-bold text-stone-900">${p.name}</h3>
        <p class="text-xs text-stone-500">${p.category}</p>
        <div class="mt-2 flex justify-between items-center text-sm">
          <span class="font-bold text-green-700">${p.price} MAD</span>
          <span>Stock : ${p.quantity}</span>
        </div>
        ${p.quantity <= 5 ? `<span class="inline-block mt-2 bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded">Stock critique</span>` : ""}
      </article>
    `;
  }

  grid.innerHTML = html;
}