import { createMember, deleteMember, getMembers } from "./api.js";

export async function populateMembers() {
  /** @type {HTMLUListElement} */
  const memberList = document.getElementById("member-list");

  /** @type {HTMLSelectElement} */
  const nameSelect = document.getElementById("name-to-add");

  /** @type {HTMLSelectElement} */
  const filterSelect = document.getElementById("name-to-filter");

  // ล้างข้อมูลเดิม
  memberList.innerHTML = "";
  nameSelect.innerHTML = "";
  filterSelect.innerHTML = "";

  // ค่าเริ่มต้น
  nameSelect.appendChild(
    new Option("-- เลือกผู้ฝากซื้อ --", "0"),
  );

  filterSelect.appendChild(
    new Option("-- ทั้งหมด --", "-- ทั้งหมด --"),
  );

  // ดึงสมาชิกจาก MongoDB
  const members = await getMembers();

  members.forEach((member) => {
    // =========================
    // รายชื่อสมาชิก
    // =========================

    const li = document.createElement("li");
    li.textContent = member.name;

    const deleteButton = document.createElement("button");
    deleteButton.innerText = "ลบ";

    deleteButton.addEventListener("click", async () => {
      await deleteMember(member._id);
      await populateMembers();
    });

    li.appendChild(deleteButton);
    memberList.appendChild(li);

    // =========================
    // ช่องเลือกสมาชิกตอนเพิ่ม Item
    // =========================
    // value = _id
    // text = name

    const option = new Option(member.name, member._id);
    nameSelect.appendChild(option);

    // =========================
    // ช่อง Filter
    // =========================
    // Filter ด้วยชื่อเหมือน Part 3

    const filterOption = new Option(member.name, member.name);
    filterSelect.appendChild(filterOption);
  });
}

export async function handleCreateMember() {
  const memberInput = document.getElementById("member-to-add");

  const name = memberInput.value.trim();

  if (name === "") {
    return;
  }

  await createMember(name);

  memberInput.value = "";

  await populateMembers();
}