import { getUsers } from "./api.js";
import { KEYS, load, save, saveCache, loadCache } from "./storage.js";
import { renderUsers, showMessage } from "./ui.js";

const state = {
  users: [],
  favs: load(KEYS.favs, []),
  search: "",
  favOnly: false,
};

function visibleUsers() {
  return state.users
    .filter((u) => u.name.toLowerCase().includes(state.search))
    .filter((u) => !state.favOnly || state.favs.includes(u.id));
}

const render = () => renderUsers(visibleUsers(), state.favs);

document.getElementById("search").addEventListener("input", (e) => {
  state.search = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById("favOnly").addEventListener("change", (e) => {
  state.favOnly = e.target.checked;
  render();
});

document.getElementById("list").addEventListener("click", (e) => {
  if (!e.target.matches(".fav")) return;
  const id = Number(e.target.closest("li").dataset.id);
  state.favs = state.favs.includes(id)
    ? state.favs.filter((f) => f !== id)
    : [...state.favs, id];
  save(KEYS.favs, state.favs);
  render();
});

const refreshBtn = document.getElementById("refresh");

async function loadUsers(force = false) {
  const cached = force ? null : loadCache(KEYS.users);
  if (cached) {
    state.users = cached;
    render();
    showMessage(`${cached.length} users (from cache)`);
    return;
  }
  showMessage("Loading...");
  refreshBtn.disabled = true;
  try {
    state.users = await getUsers();
    saveCache(KEYS.users, state.users);
    render();
  } catch (err) {
    showMessage(err.message, true);
  } finally {
    refreshBtn.disabled = false;
  }
}

refreshBtn.addEventListener("click", () => loadUsers(true));

loadUsers();
