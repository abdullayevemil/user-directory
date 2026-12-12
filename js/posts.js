const API = import.meta.env.VITE_API_URL;

export async function getPosts(userId) {
  const res = await fetch(`${API}/posts?userId=${userId}`);
  if (!res.ok) {
    throw new Error(`Could not load posts (HTTP ${res.status})`);
  }
  const data = await res.json();
  return data.map((p) => ({ id: p.id, title: p.title }));
}
