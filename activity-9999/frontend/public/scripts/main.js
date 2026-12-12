import { populateMembers, handleCreateMember } from "./member.js";

import {
  fetchAndDrawTable,
  handleCreateItem,
  handleFilter,
} from "./table.js";

document.addEventListener("DOMContentLoaded", () => {
  // แสดง Item
  fetchAndDrawTable();

  // แสดง Member
  populateMembers();

  // =========================
  // เพิ่ม Member
  // =========================

  const addMemberButton = document.getElementById("add-member");

  addMemberButton.addEventListener("click", () => {
    handleCreateMember();
  });

  // =========================
  // เพิ่ม Item
  // =========================

  /** @type {HTMLButtonElement} */
  const addButton = document.getElementById("add-newrow");

  addButton.addEventListener("click", () => {
    handleCreateItem();
  });

  // =========================
  // Filter
  // =========================

  /** @type {HTMLButtonElement} */
  const filterButton = document.getElementById("filter-button");

  filterButton.addEventListener("click", () => {
    handleFilter();
  });
});