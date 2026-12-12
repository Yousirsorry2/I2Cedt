import { MEMBERS } from "./config.js";

export function populateMembers() {
  / @type {HTMLUListElement} */
  const memberList = document.getElementById("member-list");

  / @type {HTMLSelectElement} /
  const nameSelect = document.getElementById("name-to-add");

  / @type {HTMLSelectElement}/
  const filterSelect = document.getElementById("name-to-filter");

  // ล้างข้อมูลเดิมก่อน
  memberList.innerHTML = "";
  nameSelect.innerHTML = "";
  filterSelect.innerHTML = "";

  // ค่าเริ่มต้นของช่องเพิ่มรายการ
  nameSelect.appendChild(
    new Option("-- เลือกผู้ฝากซื้อ --", "0")
  );

  // ค่าเริ่มต้นของ Filter
  filterSelect.appendChild(
    new Option("-- ทั้งหมด --", "-- ทั้งหมด --")
  );

  MEMBERS.forEach((member) => {
    // แสดงชื่อสมาชิก
    const li = document.createElement("li");
    li.textContent = member;
    memberList.appendChild(li);

    // เพิ่มสมาชิกในช่องเลือกตอนเพิ่มรายการ
    const option = document.createElement("option");
    option.value = member;
    option.textContent = member;
    nameSelect.appendChild(option);

    // เพิ่มสมาชิกในช่อง Filter
    filterSelect.appendChild(
      new Option(member, member)
    );
  });
}