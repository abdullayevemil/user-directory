const list = document.getElementById("list");
const msg = document.getElementById("msg");

export function showMessage(text, isError = false) {
  msg.textContent = text;
  msg.style.color = isError ? "crimson" : "gray";
}

export function renderUsers(users, favs) {
  list.innerHTML = "";
  if (users.length === 0) return showMessage("No users found");
  showMessage(`${users.length} users`);
  for (const u of users) {
    const li = document.createElement("li");
    li.dataset.id = u.id;
    const btn = document.createElement("button");
    btn.className = "fav";
    btn.textContent = favs.includes(u.id) ? "★" : "☆";
    const info = document.createElement("span");
    info.textContent = ` ${u.name} - ${u.email} (${u.city})`;
    li.append(btn, info);
    list.append(li);
  }
}
