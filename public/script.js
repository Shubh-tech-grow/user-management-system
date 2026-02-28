const API_URL = "http://localhost:5000/items";

function fetchItems() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById("itemList");
      table.innerHTML = "";

      data.forEach(item => {
        table.innerHTML += `
          <tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.email}</td>
            <td>${item.location}</td>
            <td>${item.skill}</td>
            <td>
              <button class="action-btn edit-btn" onclick="editItem(${item.id})">Edit</button>
              <button class="action-btn delete-btn" onclick="deleteItem(${item.id})">Del</button>
            </td>
          </tr>
        `;
      });
    });
}

function addItem() {
  const name = prompt("Name:");
  const email = prompt("Email:");
  const location = prompt("Location:");
  const skill = prompt("Skill:");

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      email,
      location,
      skill
    })
  }).then(fetchItems);
}

function editItem(id) {
  const name = prompt("New Name:");
  const email = prompt("New Email:");
  const location = prompt("New Location:");
  const skill = prompt("New Skill:");

  fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      email,
      location,
      skill
    })
  }).then(fetchItems);
}

function deleteItem(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  }).then(fetchItems);
}

fetchItems();
