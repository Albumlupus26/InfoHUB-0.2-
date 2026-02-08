/* =========================
   GLOBAL STATE
   ========================= */

let currentUser = localStorage.getItem("user");
let posts = JSON.parse(localStorage.getItem("posts") || "[]");

/* =========================
   AUTH FUNCTIONS
   ========================= */

function login() {
    const input = document.getElementById("usernameInput");
    const name = input.value.trim();

    if (name.length < 2) {
        alert("Please enter a valid name");
        return;
    }

    localStorage.setItem("user", name);
    currentUser = name;
    initApp();
}

function logout() {
    localStorage.removeItem("user");
    location.reload();
}

/* =========================
   POST FUNCTIONS
   ========================= */

function addPost() {
    const contentEl = document.getElementById("postContent");
    const tagsEl = document.getElementById("postTags");

    const content = contentEl.value.trim();
    const tags = tagsEl.value.trim();

    if (!content) {
        alert("Post cannot be empty");
        return;
    }

    const post = {
        author: currentUser,
        content: content,
        tags: tags,
        time: new Date().toLocaleString(),
        comments: []
    };

    posts.unshift(post);
    savePosts();

    contentEl.value = "";
    tagsEl.value = "";

    renderPosts();
}

/* =========================
   COMMENTS
   ========================= */

function addComment(index, inputEl) {
    const text = inputEl.value.trim();
    if (!text) return;

    posts[index].comments.push({
        author: currentUser,
        text: text,
        time: new Date().toLocaleTimeString()
    });

    savePosts();
    renderPosts();
}

/* =========================
   STORAGE
   ========================= */

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

/* =========================
   RENDERING
   ========================= */

function renderPosts() {
    const container = document.getElementById("posts");
    container.innerHTML = "";

    posts.forEach((post, index) => {
        const div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <div class="author">${escapeHTML(post.author)}</div>
            <div class="time">${post.time}</div>

            <div class="content">${escapeHTML(post.content)}</div>

            ${post.tags ? `<div class="tags">#${escapeHTML(post.tags)}</div>` : ""}

            <div class="comment-box">
                <input
                    type="text"
                    placeholder="Write a comment..."
                    onkeydown="if(event.key==='Enter') addComment(${index}, this)"
                >
            </div>

            ${post.comments.map(c => `
                <div class="comment">
                    <b>${escapeHTML(c.author)}:</b>
                    ${escapeHTML(c.text)}
                </div>
            `).join("")}
        `;

        container.appendChild(div);
    });
}

/* =========================
   INIT
   ========================= */

function initApp() {
    const loginScreen = document.getElementById("loginScreen");
    const app = document.getElementById("app");

    if (currentUser) {
        loginScreen.style.display = "none";
        app.style.display = "block";
        renderPosts();
    } else {
        loginScreen.style.display = "block";
        app.style.display = "none";
    }
}

document.addEventListener("DOMContentLoaded", initApp);

/* =========================
   UTILS
   ========================= */

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, function (m) {
        return ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            "\"": "&quot;",
            "'": "&#039;"
        })[m];
    });
}
/* =========================
   GLOBAL STATE
   ========================= */

let currentUser = localStorage.getItem("user");
let posts = JSON.parse(localStorage.getItem("posts") || "[]");
let activeFilter = "all";

/* =========================
   AUTH
   ========================= */

function login() {
    const name = document.getElementById("usernameInput").value.trim();
    if (!name) return alert("Enter a name");

    localStorage.setItem("user", name);
    currentUser = name;
    initApp();
}

function logout() {
    localStorage.removeItem("user");
    location.reload();
}

/* =========================
   POSTS
   ========================= */

function addPost() {
    const content = document.getElementById("postContent").value.trim();
    const tags = document.getElementById("postTags").value.trim().toLowerCase();

    if (!content) return alert("Post is empty");

    posts.unshift({
        author: currentUser,
        content,
        tags,
        time: new Date().toLocaleString(),
        comments: []
    });

    savePosts();
    document.getElementById("postContent").value = "";
    document.getElementById("postTags").value = "";

    renderPosts();
}

/* =========================
   COMMENTS
   ========================= */

function addComment(index, input) {
    if (!input.value.trim()) return;

    posts[index].comments.push({
        author: currentUser,
        text: input.value.trim()
    });

    savePosts();
    renderPosts();
}

/* =========================
   FILTERING (THE FOLDER LOGIC)
   ========================= */

function filterPosts(tag) {
    activeFilter = tag;
    renderPosts();
}

/* =========================
   RENDER
   ========================= */

function renderPosts() {
    const container = document.getElementById("posts");
    container.innerHTML = "";

    posts.forEach((post, index) => {
        if (
            activeFilter !== "all" &&
            !post.tags.split(",").map(t => t.trim()).includes(activeFilter)
        ) {
            return;
        }

        const div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <div class="author">${escapeHTML(post.author)}</div>
            <div class="time">${post.time}</div>

            <div class="content">${escapeHTML(post.content)}</div>

            ${post.tags ? `<div class="tags">#${escapeHTML(post.tags)}</div>` : ""}

            <div class="comment-box">
                <input
                    placeholder="Write a comment..."
                    onkeydown="if(event.key==='Enter') addComment(${index}, this)"
                >
            </div>

            ${post.comments.map(c => `
                <div class="comment">
                    <b>${escapeHTML(c.author)}:</b> ${escapeHTML(c.text)}
                </div>
            `).join("")}
        `;

        container.appendChild(div);
    });
}

/* =========================
   STORAGE
   ========================= */

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

/* =========================
   INIT
   ========================= */

function initApp() {
    const loginScreen = document.getElementById("loginScreen");
    const app = document.getElementById("app");

    if (currentUser) {
        loginScreen.style.display = "none";
        app.style.display = "block";
        renderPosts();
    } else {
        loginScreen.style.display = "block";
        app.style.display = "none";
    }
}

document.addEventListener("DOMContentLoaded", initApp);

/* =========================
   SAFETY
   ========================= */

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, m => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#039;"
    })[m]);
}

/* ====== ASCII ART SIZE CONTROL ====== */
document.getElementById("sizeSlider").addEventListener('input', function(e) {
    const size = e.target.value;
    document.getElementById("asciiArt").style.fontSize = size + 'px';
    document.getElementById("sizeValue").textContent = size + 'px';
});
