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
}

// Add click event listener to the delete button
const deleteButtonList = document.querySelectorAll(".deletebutton")
deleteButtonList.forEach(deleteButton => {
    deleteButton.addEventListener("click", handleClickDelete)
})

function handleClickDelete(event){
    const itemRow = event.target.parentElement.parentElement
    itemRow.remove()
}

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