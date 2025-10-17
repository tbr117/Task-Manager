/**
 * Task Manager Application
 * A fully functional task management system with local storage persistence
 */

class TaskManager {
  constructor() {
    this.tasks = this.loadTasks();
    this.currentFilter = "all";
    this.init();
  }

  /**
   * Initialize the application
   */
  init() {
    this.cacheElements();
    this.attachEventListeners();
    this.renderTasks();
    this.updateStats();
    this.initializeTheme();

    // Clear completed tasks with Ctrl/Cmd + Shift + C
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "c") {
        e.preventDefault();
        this.clearCompletedTasks();
      }
      // Toggle theme with Ctrl/Cmd + Shift + T
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "t") {
        e.preventDefault();
        this.toggleTheme();
      }
    });
  }

  /**
   * Cache DOM elements for better performance
   */
  cacheElements() {
    this.taskForm = document.getElementById("taskForm");
    this.taskInput = document.getElementById("taskInput");
    this.taskList = document.getElementById("taskList");
    this.emptyState = document.getElementById("emptyState");
    this.filterButtons = document.querySelectorAll(".filter-btn");
    this.totalTasksEl = document.getElementById("totalTasks");
    this.activeTasksEl = document.getElementById("activeTasks");
    this.completedTasksEl = document.getElementById("completedTasks");
    this.themeToggle = document.getElementById("themeToggle");
  }

  /**
   * Attach event listeners
   */
  attachEventListeners() {
    // Form submission
    this.taskForm.addEventListener("submit", (e) => {
      e.preventDefault();
      this.addTask();
    });

    // Filter buttons
    this.filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.setFilter(btn.dataset.filter);
      });
    });

    // Theme toggle
    if (this.themeToggle) {
      this.themeToggle.addEventListener("click", () => {
        this.toggleTheme();
      });
    }
  }

  /**
   * Initialize theme based on user preference or system preference
   */
  initializeTheme() {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
      // User has a saved preference
      document.body.classList.toggle("dark-mode", savedTheme === "dark");
      document.body.classList.toggle("light-mode", savedTheme === "light");
    } else {
      // Use system preference
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      if (prefersDark) {
        document.body.classList.add("dark-mode");
      }
    }
  }

  /**
   * Toggle between light and dark mode
   */
  toggleTheme() {
    const isDarkMode = document.body.classList.contains("dark-mode");

    if (isDarkMode) {
      document.body.classList.remove("dark-mode");
      document.body.classList.add("light-mode");
      localStorage.setItem("theme", "light");
      this.announceToScreenReader("Switched to light mode");
    } else {
      document.body.classList.remove("light-mode");
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
      this.announceToScreenReader("Switched to dark mode");
    }
  }

  /**
   * Add a new task
   */
  addTask() {
    const taskText = this.taskInput.value.trim();

    if (!taskText) {
      this.taskInput.focus();
      return;
    }

    const task = {
      id: Date.now().toString(),
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    this.tasks.unshift(task);
    this.saveTasks();
    this.renderTasks();
    this.updateStats();

    // Clear input and focus
    this.taskInput.value = "";
    this.taskInput.focus();

    // Announce to screen readers
    this.announceToScreenReader(`Task "${taskText}" added`);
  }

  /**
   * Delete a task
   */
  deleteTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    this.tasks = this.tasks.filter((t) => t.id !== id);
    this.saveTasks();
    this.renderTasks();
    this.updateStats();

    // Announce to screen readers
    if (task) {
      this.announceToScreenReader(`Task "${task.text}" deleted`);
    }
  }

  /**
   * Toggle task completion status
   */
  toggleTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.saveTasks();
      this.renderTasks();
      this.updateStats();

      // Announce to screen readers
      const status = task.completed ? "completed" : "marked as active";
      this.announceToScreenReader(`Task "${task.text}" ${status}`);
    }
  }

  /**
   * Set the current filter
   */
  setFilter(filter) {
    this.currentFilter = filter;

    // Update filter button states
    this.filterButtons.forEach((btn) => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive);
    });

    this.renderTasks();
  }

  /**
   * Get filtered tasks based on current filter
   */
  getFilteredTasks() {
    switch (this.currentFilter) {
      case "active":
        return this.tasks.filter((t) => !t.completed);
      case "completed":
        return this.tasks.filter((t) => t.completed);
      default:
        return this.tasks;
    }
  }

  /**
   * Render tasks to the DOM
   */
  renderTasks() {
    const filteredTasks = this.getFilteredTasks();

    // Show empty state if no tasks
    if (filteredTasks.length === 0) {
      this.taskList.innerHTML = "";
      this.emptyState.classList.add("show");
      return;
    }

    this.emptyState.classList.remove("show");

    // Render task items
    this.taskList.innerHTML = filteredTasks
      .map((task) => this.createTaskHTML(task))
      .join("");

    // Attach event listeners to task items
    this.attachTaskEventListeners();
  }

  /**
   * Create HTML for a task item
   */
  createTaskHTML(task) {
    return `
            <li class="task-item ${
              task.completed ? "completed" : ""
            }" data-task-id="${task.id}" role="listitem">
                <input 
                    type="checkbox" 
                    class="task-checkbox" 
                    ${task.completed ? "checked" : ""}
                    aria-label="Mark task as ${
                      task.completed ? "incomplete" : "complete"
                    }"
                >
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <button class="delete-btn" aria-label="Delete task: ${this.escapeHtml(
                  task.text
                )}">
                    Delete
                </button>
            </li>
        `;
  }

  /**
   * Attach event listeners to task items
   */
  attachTaskEventListeners() {
    // Checkbox toggles
    document.querySelectorAll(".task-checkbox").forEach((checkbox) => {
      checkbox.addEventListener("change", (e) => {
        const taskId = e.target.closest(".task-item").dataset.taskId;
        this.toggleTask(taskId);
      });
    });

    // Delete buttons
    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const taskId = e.target.closest(".task-item").dataset.taskId;
        this.deleteTask(taskId);
      });
    });
  }

  /**
   * Update task statistics
   */
  updateStats() {
    const total = this.tasks.length;
    const active = this.tasks.filter((t) => !t.completed).length;
    const completed = this.tasks.filter((t) => t.completed).length;

    this.totalTasksEl.textContent = total;
    this.activeTasksEl.textContent = active;
    this.completedTasksEl.textContent = completed;
  }

  /**
   * Clear all completed tasks
   */
  clearCompletedTasks() {
    const completedCount = this.tasks.filter((t) => t.completed).length;

    if (completedCount === 0) return;

    if (confirm(`Delete ${completedCount} completed task(s)?`)) {
      this.tasks = this.tasks.filter((t) => !t.completed);
      this.saveTasks();
      this.renderTasks();
      this.updateStats();

      this.announceToScreenReader(
        `${completedCount} completed task(s) deleted`
      );
    }
  }

  /**
   * Save tasks to local storage
   */
  saveTasks() {
    try {
      localStorage.setItem("tasks", JSON.stringify(this.tasks));
    } catch (error) {
      console.error("Failed to save tasks to local storage:", error);
    }
  }

  /**
   * Load tasks from local storage
   */
  loadTasks() {
    try {
      const tasks = localStorage.getItem("tasks");
      return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
      console.error("Failed to load tasks from local storage:", error);
      return [];
    }
  }

  /**
   * Escape HTML to prevent XSS attacks
   */
  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Announce messages to screen readers
   */
  announceToScreenReader(message) {
    const announcement = document.createElement("div");
    announcement.setAttribute("role", "status");
    announcement.setAttribute("aria-live", "polite");
    announcement.classList.add("visually-hidden");
    announcement.textContent = message;

    document.body.appendChild(announcement);

    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }
}

// Initialize the application when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new TaskManager();
});

// Export for potential testing or module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = TaskManager;
}
