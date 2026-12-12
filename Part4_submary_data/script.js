// Add click event listener to the add button
document.querySelector("#addbutton").addEventListener("click", handleClickAdd)

function handleClickAdd(event){
    const nameInput = document.querySelector("#itemname-input")
    const personSelect = document.querySelector("#new-person")
    const priceInput = document.querySelector("#new-price")

    const itemName = nameInput.value.trim()
    const personName = personSelect.value
    const price = priceInput.value.trim()

    if (itemName === "" || personName === "" || price === "") {
        alert("กรุณากรอกข้อมูลให้ครบทุกช่องก่อนกดเพิ่ม")
        return
    }

    const table = document.querySelector("#itemlist-table")
    const newRow = document.createElement("tr")
    newRow.className = "item"
    newRow.innerHTML = "<td>" + itemName + "</td><td>" + personName + "</td><td>" + price + "</td><td><button type='button' class='deletebutton'>ลบ</button></td>"
    newRow.querySelector(".deletebutton").addEventListener("click", handleClickDelete)
    table.querySelector("tbody").appendChild(newRow)

    // เคลียร์ค่าที่กรอกไว้หลังเพิ่มรายการสำเร็จ
    nameInput.value = ""
    personSelect.value = ""
    priceInput.value = ""

    updateSummary()
}

// Add click event listener to the delete button
const deleteButtonList = document.querySelectorAll(".deletebutton")
deleteButtonList.forEach(deleteButton => {
    deleteButton.addEventListener("click", handleClickDelete)
})

function handleClickDelete(event){
    const itemRow = event.target.parentElement.parentElement
    itemRow.remove()
    updateSummary()
}

// สรุปยอดเงินรวม แจกแจงตามชื่อผู้ฝากซื้อ
function updateSummary(){
    const itemRows = document.querySelectorAll("#itemlist-table tbody .item")
    const totalsByPerson = {}
    let grandTotal = 0

    itemRows.forEach(row => {
        const personName = row.querySelector("td:nth-child(2)").textContent
        const price = parseFloat(row.querySelector("td:nth-child(3)").textContent) || 0

        if (totalsByPerson[personName] === undefined) {
            totalsByPerson[personName] = 0
        }
        totalsByPerson[personName] += price
        grandTotal += price
    })

    const summaryBody = document.querySelector("#summary-body")
    summaryBody.innerHTML = ""

    for (const personName in totalsByPerson) {
        const row = document.createElement("tr")
        row.innerHTML = "<td>" + personName + "</td><td>" + totalsByPerson[personName].toFixed(2) + "</td>"
        summaryBody.appendChild(row)
    }

    document.querySelector("#grand-total").textContent = grandTotal.toFixed(2)
}

// คำนวณสรุปยอดครั้งแรกตอนโหลดหน้าเว็บ
updateSummary()

// An example of how to get the value of the input field
// Try executing this function in the console
function testGetInputValue() {
    alert(document.querySelector("#itemname-input").value)
}

// An example of how add a new row to the table
function testAddRow() {
    const table = document.querySelector("#itemlist-table")
    const newRow = document.createElement("tr")
    newRow.className = "item"
    newRow.innerHTML = "<td>ยุปปี้</td><td>นางสาวปุ๊บปิ๊บ มาใหม่</td><td>25</td><td><button class='deletebutton'>ลบ</button></td>"
    newRow.querySelector(".deletebutton").addEventListener("click", handleClickDelete)
    table.querySelector("tbody").appendChild(newRow)
}

// An example of how to remove a random row from the table
function testDeleteRandomRow(){
    const table = document.querySelector("#itemlist-table")
    const randomRowIndex = Math.floor(Math.random() * table.querySelectorAll(".item").length)
    const randomRow = table.querySelectorAll(".item")[randomRowIndex]
    randomRow.remove()
}