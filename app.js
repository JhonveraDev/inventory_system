const inventory = [...items];
const equipped = {};
const statSummary = document.querySelector('#stat-summary');
const inventoryGrid = document.querySelector('#inventory-grid');
const slots = document.querySelectorAll('.slot[data-slot]');
const status = document.querySelector('#drag-status');
const itemInspector = document.querySelector('#item-inspector');
const slotSymbols = { amulet: '⌁', ring: '◉', weapon: '⚔', boots: '♧', hat: '♙', cape: '♧', belt: '⌘', shield: '⬡' };
let touchDrag = null;

function itemMarkup(item, compact = false) {
  const bonuses = Object.entries(item.stats).map(([stat, amount]) => `+${amount} ${stat}`).join(' · ') || 'Consumible';
  const visual = item.image
    ? `<img class="item-image" src="${item.image}" alt="${item.name}" draggable="false">`
    : `<span class="item-icon">${item.icon}</span>`;
  return `<article class="item ${item.rarity} ${compact ? 'equipped-item' : ''}" draggable="true" data-id="${item.id}" title="${item.name}: ${bonuses}">
    ${visual}
  </article>`;
}

function renderInventory() {
  const vacantCells = Math.max(0, 35 - inventory.length);
  inventoryGrid.innerHTML = inventory.map(item => itemMarkup(item)).join('') + '<div class="empty-cell"></div>'.repeat(vacantCells);
  document.querySelector('#item-count').textContent = `${inventory.length}/24`;
  bindItems();
}

function renderSlots() {
  slots.forEach(slot => {
    const item = equipped[slot.dataset.slot];
    slot.innerHTML = item ? itemMarkup(item, true) : `<span>${slotSymbols[slot.dataset.slot]}<small>${slot.dataset.slot}</small></span>`;
    slot.classList.toggle('occupied', Boolean(item));
  });
  bindItems();
}

function bindItems() {
  document.querySelectorAll('.item').forEach(element => {
    element.addEventListener('dragstart', event => {
      event.dataTransfer.setData('text/plain', element.dataset.id);
      event.dataTransfer.effectAllowed = 'move';
      element.classList.add('dragging');
    });
    element.addEventListener('dragend', event => element.classList.remove('dragging'));
    element.addEventListener('click', () => {
      const item = items.find(entry => entry.id === element.dataset.id);
      if (item) showItemPreview(item);
    });
    element.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse') return;
      event.preventDefault();
      touchDrag = { id: element.dataset.id, pointerId: event.pointerId, element };
      element.setPointerCapture(event.pointerId);
      element.classList.add('dragging');
      status.textContent = 'Suelta el objeto en una ranura';
    });
    element.addEventListener('pointermove', event => {
      if (!touchDrag || touchDrag.pointerId !== event.pointerId) return;
      clearDropHighlight();
      const slot = document.elementFromPoint(event.clientX, event.clientY)?.closest('.slot[data-slot]');
      if (slot) slot.classList.add('over');
    });
    element.addEventListener('pointerup', event => {
      if (!touchDrag || touchDrag.pointerId !== event.pointerId) return;
      const item = items.find(entry => entry.id === touchDrag.id);
      const target = document.elementFromPoint(event.clientX, event.clientY);
      const slot = target?.closest('.slot[data-slot]');
      const backpack = target?.closest('#inventory-grid');
      clearDropHighlight();
      element.classList.remove('dragging');
      touchDrag = null;
      if (item && slot) equip(item, slot.dataset.slot);
      if (item && backpack) returnToInventory(item);
    });
    element.addEventListener('pointercancel', () => {
      clearDropHighlight();
      element.classList.remove('dragging');
      touchDrag = null;
    });
  });
}

function showItemPreview(item) {
  const bonuses = Object.entries(item.stats);
  const image = item.image
    ? `<img src="${item.image}" alt="${item.name}">`
    : `<span class="item-icon">${item.icon}</span>`;
  itemInspector.classList.remove('empty');
  itemInspector.innerHTML = `<div class="item-preview">
    <div class="preview-image ${item.rarity}">${image}</div>
    <div><h2 class="preview-title">${item.name}</h2><p class="preview-type">${item.slot} · ${item.rarity}</p>
      <div class="preview-bonuses">${bonuses.map(([stat, amount]) => `<span>+${amount} ${stat}</span>`).join('') || '<span>Sin bonificaciones</span>'}</div>
    </div>
  </div>`;
}

function clearDropHighlight() {
  document.querySelectorAll('.slot.over').forEach(slot => slot.classList.remove('over'));
}

function returnToInventory(item) {
  const slotName = Object.keys(equipped).find(key => equipped[key].id === item.id);
  if (!slotName) return;
  delete equipped[slotName];
  inventory.push(item);
  status.textContent = `${item.name} guardado`;
  renderInventory(); renderSlots(); updateStats();
}

function updateStats() {
  const result = { ...baseStats };
  Object.values(equipped).forEach(item => Object.entries(item.stats).forEach(([stat, amount]) => result[stat] += amount));
  statSummary.innerHTML = Object.entries(result).map(([stat, value]) => {
    const increase = value - baseStats[stat];
    return `<div><span>${stat}</span><strong>${value}</strong>${increase ? `<em>+${increase}</em>` : ''}</div>`;
  }).join('');
}

function equip(item, targetSlot) {
  if (item.slot !== targetSlot) {
    status.textContent = item.slot === 'consumable' ? 'Los consumibles no se equipan' : `Este objeto va en: ${item.slot}`;
    return;
  }
  const previous = equipped[targetSlot];
  if (previous) inventory.push(previous);
  const index = inventory.findIndex(entry => entry.id === item.id);
  if (index !== -1) inventory.splice(index, 1);
  else Object.keys(equipped).forEach(key => { if (equipped[key]?.id === item.id) delete equipped[key]; });
  equipped[targetSlot] = item;
  status.textContent = `${item.name} equipado`;
  renderInventory(); renderSlots(); updateStats();
}

slots.forEach(slot => {
  slot.addEventListener('dragover', event => { event.preventDefault(); slot.classList.add('over'); });
  slot.addEventListener('dragleave', () => slot.classList.remove('over'));
  slot.addEventListener('drop', event => {
    event.preventDefault(); slot.classList.remove('over');
    const item = items.find(entry => entry.id === event.dataTransfer.getData('text/plain'));
    if (item) equip(item, slot.dataset.slot);
  });
});

inventoryGrid.addEventListener('dragover', event => event.preventDefault());
inventoryGrid.addEventListener('drop', event => {
  event.preventDefault();
  const item = items.find(entry => entry.id === event.dataTransfer.getData('text/plain'));
  if (item) returnToInventory(item);
});

renderInventory(); renderSlots(); updateStats();
