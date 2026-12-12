// ============================================================================
// Task 2: Vanilla JavaScript To-Do List Application
// ============================================================================

const STORAGE_KEY = "elevate_labs_todo_tasks_v1";

// DOM Selections
const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const formError = document.getElementById("form-error");
const taskList = document.getElementById("task-list");
const remainingCount = document.getElementById("remaining-count");
const emptyState = document.getElementById("empty-state");
const clearCompletedBtn = document.getElementById("clear-completed-btn");
const filterButtons = document.querySelectorAll(".filter-btn");

// Application State
let tasks = loadTasks();
let currentFilter = "all";

/**
 * Load saved tasks from localStorage if available.
 */
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Persist current tasks array to localStorage.
 */
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage errors (e.g., private browsing restrictions)
  }
}

/**
 * Create a single <li> DOM element for a task object.
 */
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.id = task.id;
  if (task.completed) {
    li.classList.add("completed");
  }

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "task-toggle-btn";
  toggleBtn.setAttribute(
    "aria-label",
    task.completed ? `Mark "${task.text}" as incomplete` : `Mark "${task.text}" as complete`
  );

  const checkBox = document.createElement("span");
  checkBox.className = "task-check";
  checkBox.setAttribute("aria-hidden", "true");
  checkBox.textContent = "✓";

  const textSpan = document.createElement("span");
  textSpan.className = "task-text";
  textSpan.textContent = task.text;

  toggleBtn.append(checkBox, textSpan);

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "remove-btn";
  removeBtn.textContent = "Remove";
  removeBtn.setAttribute("aria-label", `Remove "${task.text}"`);

  li.append(toggleBtn, removeBtn);
  return li;
}

/**
 * Render filtered tasks into the list container and update counters.
 */
function renderTasks() {
  taskList.innerHTML = "";

  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  visibleTasks.forEach((task) => {
    taskList.appendChild(createTaskElement(task));
  });

  const activeCount = tasks.filter((task) => !task.completed).length;
  remainingCount.textContent = String(activeCount);

  if (tasks.length === 0) {
    emptyState.textContent = "No tasks yet. Add your first task above!";
    emptyState.hidden = false;
  } else if (visibleTasks.length === 0) {
    emptyState.textContent = `No ${currentFilter} tasks found.`;
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
  }
}

/**
 * Add a new task to state and update UI immediately.
 */
function addTask(text) {
  const newTask = {
    id: String(Date.now()) + Math.random().toString(16).slice(2, 6),
    text,
    completed: false,
  };

  tasks.unshift(newTask);
  saveTasks();
  renderTasks();
}

/**
 * Toggle completed state for a task by ID and update the DOM class/UI.
 */
function toggleTaskComplete(taskId, listItem) {
  const targetTask = tasks.find((task) => task.id === taskId);
  if (!targetTask) return;

  targetTask.completed = !targetTask.completed;
  if (listItem) {
    listItem.classList.toggle("completed", targetTask.completed);
  }
  saveTasks();
  renderTasks();
}

/**
 * Delete a task by ID and re-render.
 */
function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasks();
  renderTasks();
}

// ============================================================================
// Event Listeners
// ============================================================================

// Handle Add Task form submission (supports both button click and Enter key)
todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();
  if (!text) {
    formError.hidden = false;
    taskInput.focus();
    return;
  }

  formError.hidden = true;
  addTask(text);
  taskInput.value = "";
  taskInput.focus();
});

// Hide validation error as soon as the user types
taskInput.addEventListener("input", () => {
  if (!formError.hidden && taskInput.value.trim()) {
    formError.hidden = true;
  }
});

// Event Delegation on the <ul> list container for Complete & Remove actions
taskList.addEventListener("click", (event) => {
  const listItem = event.target.closest(".task-item");
  if (!listItem) return;

  const taskId = listItem.dataset.id;

  if (event.target.closest(".remove-btn")) {
    deleteTask(taskId);
    return;
  }

  if (event.target.closest(".task-toggle-btn")) {
    toggleTaskComplete(taskId, listItem);
  }
});

// Filter buttons (All / Active / Completed)
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

// Clear all completed tasks
clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

// Initial render on page load
renderTasks();
