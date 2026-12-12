import { populateMembers } from "./member.js";
import {
  fetchAndDrawTable,
  handleCreateItem,
  handleFilter,
} from "./table.js";

document.addEventListener("DOMContentLoaded", () => {
  // แสดงรายการทั้งหมดตอนเปิดเว็บ
  fetchAndDrawTable();

  // แสดงรายชื่อสมาชิก
  populateMembers();

  // ปุ่มเพิ่มรายการ
  / @type {HTMLButtonElement} */
  const addButton = document.getElementById("add-newrow");

  addButton.addEventListener("click", () => {
    handleCreateItem();
  });

  // ปุ่มกรอง
  / @type {HTMLButtonElement} */
  const filterButton = document.getElementById("filter-button");

  filterButton.addEventListener("click", () => {
    handleFilter();
  });
});