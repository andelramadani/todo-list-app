const API_URL = "/api/todos";

// ======================
// Helper Functions
// ======================
function showMessage(text, type = "success") {
  const el = document.getElementById("formMessage");
  el.textContent = text;
  el.className = `message ${type}`;
  setTimeout(() => {
    el.className = "message";
    el.textContent = "";
  }, 3000);
}

function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ======================
// Render Functions
// ======================
function renderStats(stats) {
  document.getElementById("statTotal").textContent = stats.total;
  document.getElementById("statCompleted").textContent = stats.completed;
  document.getElementById("statPending").textContent = stats.pending;
  document.getElementById("statHigh").textContent = stats.highPriority;
}

function renderTodos(todos) {
  const container = document.getElementById("todoList");

  if (!todos || todos.length === 0) {
    container.innerHTML = `<p class="empty">Belum ada todo. Yuk tambah yang pertama!</p>`;
    return;
  }

  // Loop untuk render setiap todo
  let html = "";
  for (const todo of todos) {
    const priorityClass = todo.priority ? `priority-${todo.priority}` : "";
    const completedClass = todo.completed ? "completed" : "";
    const priorityBadge = todo.priority
      ? `<span class="badge badge-${todo.priority}">${todo.priority.toUpperCase()}</span>`
      : "";

    html += `
      <div class="todo-item ${completedClass} ${priorityClass}" data-id="${todo.id}">
        <div class="todo-content">
          <div class="todo-title">${escapeHtml(todo.title)}</div>
          ${todo.description ? `<div class="todo-desc">${escapeHtml(todo.description)}</div>` : ""}
          <div class="todo-meta">
  <span>${formatDate(todo.createdAt)}</span>
  ${priorityBadge}
</div>
          </div>
        </div>
        <div class="todo-actions">
          <button class="btn btn-success" onclick="toggleTodo(${todo.id})">
            ${todo.completed ? "↩️ Undo" : "✅ Selesai"}
          </button>
          <button class="btn btn-danger" onclick="deleteTodo(${todo.id})">
            🗑️ Hapus
          </button>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ======================
// API Calls (dengan Error Handling)
// ======================
async function fetchTodos() {
  try {
    const res = await fetch(API_URL);
    const json = await res.json();

    if (!res.ok) {
      throw new Error(json.message || "Gagal mengambil data");
    }

    renderTodos(json.data);
    if (json.stats) renderStats(json.stats);
  } catch (error) {
    console.error(error);
    document.getElementById("todoList").innerHTML =
      `<p class="empty" style="color:#c92a2a">Error: ${error.message}</p>`;
  }
}

async function createTodo(title, description, priority) {
  try {
    const body = { title, description };
    if (priority) body.priority = priority;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const json = await res.json();

    if (!res.ok) {
      throw new Error(json.message || "Gagal menambah todo");
    }

    showMessage(json.message, "success");
    document.getElementById("todoForm").reset();
    await fetchTodos();
  } catch (error) {
    showMessage(error.message, "error");
  }
}

async function toggleTodo(id) {
  try {
    const res = await fetch(`${API_URL}/${id}/toggle`, {
      method: "PATCH",
    });
    const json = await res.json();

    if (!res.ok) {
      throw new Error(json.message || "Gagal mengubah status");
    }

    await fetchTodos();
  } catch (error) {
    alert("Error: " + error.message);
  }
}

async function deleteTodo(id) {
  if (!confirm("Yakin ingin menghapus todo ini?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    const json = await res.json();

    if (!res.ok) {
      throw new Error(json.message || "Gagal menghapus todo");
    }

    await fetchTodos();
  } catch (error) {
    alert("Error: " + error.message);
  }
}

// ======================
// Event Listeners
// ======================
document.getElementById("todoForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const priority = document.getElementById("priority").value;

  if (!title) {
    showMessage("Judul tidak boleh kosong!", "error");
    return;
  }

  await createTodo(title, description, priority);
});

document.getElementById("refreshBtn").addEventListener("click", fetchTodos);

// Load data saat halaman dibuka
fetchTodos();
