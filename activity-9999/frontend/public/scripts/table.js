import { createItem, deleteItem, filterItems, getItems } from "./api.js";

/** @typedef {import("./config.js").Item} Item */
/** @typedef {import("./config.js").ItemPayload} ItemPayload */

/**
 * @param {Item[]} items
 */
function drawTable(items) {
  /** @type {HTMLTableSectionElement} */
  const table = document.getElementById("main-table-body");

  table.innerHTML = "";

  for (const item of items) {
    const row = table.insertRow();

    row.insertCell().innerText = item.item;
    row.insertCell().innerText = item.name;
    row.insertCell().innerText = item.price;

    const button = document.createElement("button");

    button.addEventListener("click", () => handleDelete(item._id));

    button.innerText = "ลบ";

    row.insertCell().appendChild(button);
  }
}

export async function fetchAndDrawTable() {
  const items = await getItems();

  drawTable(items);
}

/**
 * @param {string} id
 */
export async function handleDelete(id) {
  await deleteItem(id);

  await fetchAndDrawTable();
}

export async function handleCreateItem() {
  /** @type {HTMLInputElement} */
  const itemToAdd = document.getElementById("item-to-add");

  /** @type {HTMLSelectElement} */
  const nameToAdd = document.getElementById("name-to-add");

  /** @type {HTMLInputElement} */
  const priceToAdd = document.getElementById("price-to-add");

  const selectedOption = nameToAdd.options[nameToAdd.selectedIndex];

  const payload = {
    item: itemToAdd.value,
    name: selectedOption.text,
    memberId: nameToAdd.value,
    price: Number(priceToAdd.value),
  };

  await createItem(payload);

  await fetchAndDrawTable();

  itemToAdd.value = "";
  nameToAdd.value = "0";
  priceToAdd.value = "";
}

export async function handleFilter() {
  /** @type {HTMLSelectElement} */
  const name = document.getElementById("name-to-filter");

  /** @type {HTMLInputElement} */
  const minPrice = document.getElementById("min-price");

  /** @type {HTMLInputElement} */
  const maxPrice = document.getElementById("max-price");

  // ถ้าไม่มีเงื่อนไขเลย ให้แสดงทั้งหมด
  if (
    name.value === "-- ทั้งหมด --" &&
    minPrice.value === "" &&
    maxPrice.value === ""
  ) {
    await fetchAndDrawTable();
    return;
  }

  const items = await filterItems(
    name.value,
    minPrice.value,
    maxPrice.value,
  );

  drawTable(items);
}