import { getUsers } from "./api.js";
import { getPosts } from "./posts.js";
import { KEYS, load, save, saveCache, loadCache } from "./storage.js";
import { renderUsers, showMessage } from "./ui.js";

const state = {
  users: [],
  favs: load(KEYS.favs, []),
  search: "",
  favOnly: false,
  openId: null,
  posts: null,
};

function visibleUsers() {
  return state.users
    .filter((u) => u.name.toLowerCase().includes(state.search))
    .filter((u) => !state.favOnly || state.favs.includes(u.id));
}

const render = () =>
  renderUsers(visibleUsers(), state.favs, state.openId, state.posts);

document.getElementById("search").addEventListener("input", (e) => {
  state.search = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById("favOnly").addEventListener("change", (e) => {
  state.favOnly = e.target.checked;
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

document.getElementById("list").addEventListener("click", (e) => {
  const li = e.target.closest("li[data-id]");
  if (!li) return;
  const id = Number(li.dataset.id);
  if (e.target.matches(".name")) {
    showPosts(id);
    return;
  }
  if (!e.target.matches(".fav")) return;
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
