let users = ["Ardit", "Elira"];

function renderUsers() {
  let list = document.getElementById("userList");
  list.innerHTML = "";

  users.forEach((user) => {
    let li = document.createElement("li");
    li.textContent = user;
    list.appendChild(li);
  });
}

function addUser() {
  let input = document.getElementById("username");
  users.push(input.value);
  renderUsers();
}

renderUsers();