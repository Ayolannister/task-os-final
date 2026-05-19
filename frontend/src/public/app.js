const API_URL = "/api";

async function createTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (!task) return;

  try {
    await fetch(`${API_URL}/task`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task })
    });
    input.value = "";
    loadTasks();
  } catch (err) {
    console.error("Failed to create task:", err);
  }
}

async function loadTasks() {
  try {
    const res = await fetch(`${API_URL}/tasks`);
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(t => {
      const li = document.createElement("li");
      li.className = t.status;
      li.innerHTML = `<span>${t.task}</span><span class="status">${t.status}</span>`;
      list.appendChild(li);
    });
  } catch (err) {
    console.error("Failed to load tasks:", err);
  }
}

// Allow Enter key to submit
document.getElementById("taskInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") createTask();
});

// Auto-refresh every 3 seconds
setInterval(loadTasks, 3000);
loadTasks();
