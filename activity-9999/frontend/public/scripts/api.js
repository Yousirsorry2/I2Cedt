import { BACKEND_URL } from "./config.js";

/** @typedef {import("./config.js").Item} Item */
/** @typedef {import("./config.js").ItemPayload} ItemPayload */

/**
 * ดึงรายการ Item ทั้งหมด
 */
export async function getItems() {
  /** @type {Item[]} */
  const items = await fetch(`${BACKEND_URL}/items`).then((r) => r.json());

  return items;
}

/**
 * เพิ่ม Item
 * @param {ItemPayload} item
 */
export async function createItem(item) {
  await fetch(`${BACKEND_URL}/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(item),
  });
}

/**
 * แก้ไข Item
 * @param {string} id
 * @param {ItemPayload} item
 */
export async function editItem(id, item) {
  await fetch(`${BACKEND_URL}/items/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(item),
  });
}

/**
 * ลบ Item
 * @param {string} id
 */
export async function deleteItem(id) {
  await fetch(`${BACKEND_URL}/items/${id}`, {
    method: "DELETE",
  });
}

/**
 * Filter Item
 * @param {string} name
 * @param {string} minPrice
 * @param {string} maxPrice
 */
export async function filterItems(name, minPrice, maxPrice) {
  const params = new URLSearchParams();

  if (name && name !== "-- ทั้งหมด --") {
    params.set("name", name);
  }

  if (minPrice !== "") {
    params.set("minPrice", minPrice);
  }

  if (maxPrice !== "") {
    params.set("maxPrice", maxPrice);
  }

  /** @type {Item[]} */
  const items = await fetch(
    `${BACKEND_URL}/items/filter?${params.toString()}`,
  ).then((r) => r.json());

  return items;
}

// ==================== MEMBER ====================

/**
 * ดึงสมาชิกทั้งหมด
 */
export async function getMembers() {
  /** @type {{ _id: string, name: string }[]} */
  const members = await fetch(`${BACKEND_URL}/members`).then((r) => r.json());

  return members;
}

/**
 * เพิ่มสมาชิก
 * @param {string} name
 */
export async function createMember(name) {
  await fetch(`${BACKEND_URL}/members`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });
}

/**
 * ลบสมาชิกตาม MongoDB _id
 * @param {string} id
 */
export async function deleteMember(id) {
  await fetch(`${BACKEND_URL}/members/${id}`, {
    method: "DELETE",
  });
}