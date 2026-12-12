import { getUsers } from "./api.js";
import { filterUsers, sortUsers } from "./filter.js";
import { getPosts } from "./posts.js";
import { KEYS, load, save, saveCache, loadCache } from "./storage.js";
import { renderUsers, showMessage } from "./ui.js";

const state = {
  users: [],
  favs: load(KEYS.favs, []),
  search: "",
  favOnly: false,
  sort: document.getElementById("sort").value,
  openId: null,
  posts: null,
};

const visibleUsers = () =>
  sortUsers(filterUsers(state.users, state), state.sort);
const render = () =>
  renderUsers(visibleUsers(), state.favs, state.openId, state.posts);

document.getElementById("search").addEventListener("input", (e) => {
  state.search = e.target.value;
  render();
});

document.getElementById("favOnly").addEventListener("change", (e) => {
  state.favOnly = e.target.checked;
  render();
});

document.getElementById("sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

async function showPosts(id) {
  if (state.openId === id) {
    state.openId = null;
    state.posts = null;
    render();
    return;
  }
  const key = KEYS.posts + id;
  let posts = load(key, null);
  if (!posts) {
    showMessage("Loading posts...");
    try {
      posts = await getPosts(id);
      save(key, posts);
    } catch (err) {
      showMessage(err.message, true);
      return;
    }
  }
  state.openId = id;
  state.posts = posts;
  render();
}

document.getElementById("list").addEventListener("click", async (e) => {
  const li = e.target.closest("li[data-id]");
  if (!li) return;
  const id = Number(li.dataset.id);
  if (e.target.matches(".name")) {
    await showPosts(id);
    document.querySelector(`[data-id="${id}"] .name`)?.focus();
    return;
  }
  if (!e.target.matches(".fav")) return;
  state.favs = state.favs.includes(id)
    ? state.favs.filter((f) => f !== id)
    : [...state.favs, id];
  save(KEYS.favs, state.favs);
  render();
  document.querySelector(`[data-id="${id}"] .fav`)?.focus();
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
