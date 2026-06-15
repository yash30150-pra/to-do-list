// Premium To‑Do List Application (Modular Namespace Pattern)

// ==========================================================================
// 1. STATE MANAGEMENT & BUSINESS LOGIC
// ==========================================================================
const TodoState = {
  STORAGE_KEY: "premium-todo-state",
  
  data: {
    tasks: [],          // Array of { id: string, title: string, completed: boolean }
    filter: "all",      // "all" | "active" | "completed"
    editingTaskId: null // ID of the task currently being edited inline
  },

  // Generates a unique task identifier
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
  },

  // Load persistent state from localStorage
  load() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.data.tasks = parsed.tasks || [];
        this.data.filter = parsed.filter || "all";
        // Clear editing state on load
        this.data.editingTaskId = null;
      } catch (e) {
        console.warn("Failed to load saved state. Starting fresh.", e);
      }
    }
  },

  // Save state back to localStorage
  save() {
    const stateToSave = {
      tasks: this.data.tasks,
      filter: this.data.filter
    };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(stateToSave));
  },

  // Create
  addTask(title) {
    const trimmed = title.trim();
    if (!trimmed) return;

    const newTask = {
      id: this.generateId(),
      title: trimmed,
      completed: false
    };
    this.data.tasks.push(newTask);
    this.save();
  },

  // Read (Filters active list items)
  getVisibleTasks() {
    switch (this.data.filter) {
      case "active":
        return this.data.tasks.filter(t => !t.completed);
      case "completed":
        return this.data.tasks.filter(t => t.completed);
      default:
        return this.data.tasks;
    }
  },

  // Update (Title)
  updateTask(id, newTitle) {
    if (this.data.editingTaskId !== id) return;

    const task = this.data.tasks.find(t => t.id === id);
    const trimmed = newTitle.trim();

    if (task) {
      if (trimmed) {
        task.title = trimmed;
      } else {
        // Delete if text is fully cleared
        this.data.tasks = this.data.tasks.filter(t => t.id !== id);
      }
    }
    this.data.editingTaskId = null;
    this.save();
  },

  // Update (Toggle completed status)
  toggleTask(id) {
    const task = this.data.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.save();
    }
  },

  // Delete
  deleteTask(id) {
    this.data.tasks = this.data.tasks.filter(t => t.id !== id);
    this.save();
  },

  // Delete all completed tasks
  clearCompleted() {
    this.data.tasks = this.data.tasks.filter(t => !t.completed);
    this.save();
  },

  // Change selected filter state
  setFilter(filter) {
    this.data.filter = filter;
    this.save();
  },

  // Set active inline editing task
  setEditingTaskId(id) {
    this.data.editingTaskId = id;
  }
};

// ==========================================================================
// 2. DOM RENDERING (STATE -> VIEW)
// ==========================================================================
const TodoRenderer = {
  // Main draw function
  render() {
    const listContainer = document.getElementById("task-list");
    listContainer.innerHTML = "";

    const visibleTasks = TodoState.getVisibleTasks();

    visibleTasks.forEach(task => {
      const isEditing = TodoState.data.editingTaskId === task.id;
      const li = document.createElement("li");
      li.className = `task-item ${task.completed ? "completed" : ""} ${isEditing ? "editing" : ""}`;
      li.dataset.id = task.id;

      if (isEditing) {
        // Render inline edit input field
        const input = document.createElement("input");
        input.type = "text";
        input.className = "task-edit-input";
        input.value = task.title;
        li.appendChild(input);

        // Autofocus and highlight text
        setTimeout(() => {
          input.focus();
          input.select();
        }, 0);
      } else {
        // Render custom circular checkbox toggle
        const checkboxWrapper = document.createElement("label");
        checkboxWrapper.className = "checkbox-wrapper";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-toggle";
        checkbox.checked = task.completed;

        const checkmark = document.createElement("span");
        checkmark.className = "checkmark";

        checkboxWrapper.appendChild(checkbox);
        checkboxWrapper.appendChild(checkmark);

        // Render text label
        const label = document.createElement("span");
        label.className = "task-label";
        label.textContent = task.title;

        // Render delete trash icon button
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "task-delete-btn";
        deleteBtn.title = "Delete task";
        deleteBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        `;

        li.appendChild(checkboxWrapper);
        li.appendChild(label);
        li.appendChild(deleteBtn);
      }

      listContainer.appendChild(li);
    });

    this.updateControls();
  },

  // Refresh status bar, active filters, and counters
  updateControls() {
    const footer = document.getElementById("app-footer");
    if (TodoState.data.tasks.length === 0) {
      footer.style.display = "none";
    } else {
      footer.style.display = "flex";

      // Calculate remaining active count
      const activeCount = TodoState.data.tasks.filter(t => !t.completed).length;
      const countElement = document.getElementById("task-count");
      countElement.textContent = `${activeCount} item${activeCount === 1 ? "" : "s"} left`;

      // Toggle visibility of clear completed button
      const completedCount = TodoState.data.tasks.length - activeCount;
      const clearBtn = document.getElementById("clear-completed");
      if (completedCount > 0) {
        clearBtn.classList.add("visible");
      } else {
        clearBtn.classList.remove("visible");
      }
    }

    // Toggle active visual class on matching filter button
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === TodoState.data.filter);
    });
  }
};

// ==========================================================================
// 3. EVENT BINDING (CONTROLLER)
// ==========================================================================
const TodoEvents = {
  // Bind all event listeners using efficient event delegation
  bind() {
    // 1. Submit Form Listener (Create Task)
    const form = document.getElementById("new-task-form");
    const input = document.getElementById("new-task-input");
    form.addEventListener("submit", e => {
      e.preventDefault();
      TodoState.addTask(input.value);
      input.value = "";
      TodoRenderer.render();
    });

    // 2. Delegated Filter Selection Listener
    const filterContainer = document.getElementById("task-filters");
    filterContainer.addEventListener("click", e => {
      const btn = e.target.closest(".filter-btn");
      if (btn) {
        TodoState.setFilter(btn.dataset.filter);
        TodoRenderer.render();
      }
    });

    // 3. Delegated Clear Completed Listener
    const clearBtn = document.getElementById("clear-completed");
    clearBtn.addEventListener("click", () => {
      TodoState.clearCompleted();
      TodoRenderer.render();
    });

    // 4. Delegated Task List Interactions (Toggle, Delete, Inline Edit)
    const taskList = document.getElementById("task-list");

    // Click handler for Checkboxes and Delete Buttons
    taskList.addEventListener("click", e => {
      const target = e.target;

      // Click on checkmark toggle
      if (target.classList.contains("task-toggle")) {
        const item = target.closest(".task-item");
        if (item) {
          TodoState.toggleTask(item.dataset.id);
          TodoRenderer.render();
        }
        return;
      }

      // Click on delete button
      const deleteBtn = target.closest(".task-delete-btn");
      if (deleteBtn) {
        const item = deleteBtn.closest(".task-item");
        if (item) {
          TodoState.deleteTask(item.dataset.id);
          TodoRenderer.render();
        }
        return;
      }
    });

    // Double-click handler to initiate Editing mode
    taskList.addEventListener("dblclick", e => {
      const target = e.target;
      if (target.classList.contains("task-label")) {
        const item = target.closest(".task-item");
        if (item) {
          TodoState.setEditingTaskId(item.dataset.id);
          TodoRenderer.render();
        }
      }
    });

    // Keydown handler (Enter to save, Escape to cancel)
    taskList.addEventListener("keydown", e => {
      const target = e.target;
      if (target.classList.contains("task-edit-input")) {
        const item = target.closest(".task-item");
        if (item) {
          if (e.key === "Enter") {
            TodoState.updateTask(item.dataset.id, target.value);
            TodoRenderer.render();
          } else if (e.key === "Escape") {
            TodoState.setEditingTaskId(null);
            TodoRenderer.render();
          }
        }
      }
    });

    // Focusout handler (Save edit when clicking away)
    taskList.addEventListener("focusout", e => {
      const target = e.target;
      if (target.classList.contains("task-edit-input")) {
        const item = target.closest(".task-item");
        if (item) {
          TodoState.updateTask(item.dataset.id, target.value);
          TodoRenderer.render();
        }
      }
    });
  }
};

// ==========================================================================
// 4. INITIALIZATION ENTRY POINT
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  TodoState.load();
  TodoEvents.bind();
  TodoRenderer.render();
});
