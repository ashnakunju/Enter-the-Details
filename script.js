let data = JSON.parse(localStorage.getItem("crudData")) || [];
const form = document.getElementById("crudForm");
const input = document.getElementById("nameInput");
const list = document.getElementById("dataList");

function renderList() {
  list.innerHTML = "";
  data.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <span>${item}</span>
      <div>
        <button class="btn btn-sm btn-warning me-2" onclick="editItem(${index})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deleteItem(${index})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = input.value.trim();
  if (name) {
    data.push(name);
    localStorage.setItem("crudData", JSON.stringify(data));
    input.value = "";
    renderList();
  }
});

function editItem(index) {
  const newName = prompt("Edit name:", data[index]);
  if (newName !== null && newName.trim() !== "") {
    data[index] = newName.trim();
    localStorage.setItem("crudData", JSON.stringify(data));
    renderList();
  }
}

function deleteItem(index) {
  if (confirm("Are you sure you want to delete this item?")) {
    data.splice(index, 1);
    localStorage.setItem("crudData", JSON.stringify(data));
    renderList();
  }
}

renderList();
