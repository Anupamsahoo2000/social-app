const API_BASE = "http://localhost:4000/api";

async function fetchPosts() {
  const res = await fetch(`${API_BASE}/posts`);
  const posts = await res.json();
  renderPosts(posts);
}

function renderPosts(posts) {
  const feed = document.getElementById("feed");
  feed.innerHTML = "";
  posts.forEach((post) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <p>${escapeHtml(post.description || "")}</p>
      <img class="post-img" src="${escapeAttr(
        post.imageUrl
      )}" onerror="this.style.display='none'">
      <div class="post-actions">
        <button class="toggle">Show Comments (${post.comments.length})</button>
      </div>
      <div class="comments">
        <div class="comment-list"></div>
        <input class="comment-input" placeholder="Write a comment...">
        <button class="add-comment">Send</button>
      </div>
    `;

    const commentList = div.querySelector(".comment-list");
    post.comments.forEach((c) => {
      const el = document.createElement("div");
      el.className = "comment";
      el.textContent = c.text;
      commentList.appendChild(el);
    });

    const toggleBtn = div.querySelector(".toggle");
    const commentsDiv = div.querySelector(".comments");
    toggleBtn.addEventListener("click", () => {
      const visible = commentsDiv.style.display === "block";
      commentsDiv.style.display = visible ? "none" : "block";
      toggleBtn.textContent = visible
        ? `Show Comments (${post.comments.length})`
        : "Hide Comments";
    });

    const addBtn = div.querySelector(".add-comment");
    const commentInput = div.querySelector(".comment-input");
    addBtn.addEventListener("click", async () => {
      const text = commentInput.value.trim();
      if (!text) return alert("Enter comment");
      const res = await fetch(`${API_BASE}/posts/${post.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) return alert("Error adding comment");
      const created = await res.json();
      const el = document.createElement("div");
      el.className = "comment";
      el.textContent = created.text;
      commentList.appendChild(el);
      commentInput.value = "";
    });

    feed.appendChild(div);
  });
}

document.getElementById("createBtn").addEventListener("click", async () => {
  const imageUrl = document.getElementById("imageUrl").value.trim();
  const description = document.getElementById("description").value.trim();
  if (!imageUrl) return alert("Image URL required");
  const res = await fetch(`${API_BASE}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ imageUrl, description }),
  });
  if (!res.ok) return alert("Error creating post");
  document.getElementById("imageUrl").value = "";
  document.getElementById("description").value = "";
  fetchPosts();
});

function escapeHtml(s) {
  return s.replace(
    /[&<>"']/g,
    (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
        m
      ])
  );
}
function escapeAttr(s) {
  return escapeHtml(s);
}

fetchPosts();
