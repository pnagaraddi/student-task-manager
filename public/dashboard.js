// Backend server URL
const API_BASE_URL = "http://127.0.0.1:3000";

// Keep all fetched tasks in memory so search and status filters stay fast
let allTasks = [];

// Get HTML elements from dashboard.html
const userNameEl = document.getElementById("userName");
const logoutButton = document.getElementById("logoutButton");
const dashboardMessage = document.getElementById("dashboardMessage");

const totalTasksCount = document.getElementById("totalTasksCount");
const pendingTasksCount = document.getElementById("pendingTasksCount");
const inProgressTasksCount = document.getElementById("inProgressTasksCount");
const completedTasksCount = document.getElementById("completedTasksCount");

const taskForm = document.getElementById("taskForm");
const taskTitleInput = document.getElementById("taskTitle");
const taskDescriptionInput = document.getElementById("taskDescription");

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const taskList = document.getElementById("taskList");

const editModal = document.getElementById("editModal");
const editTaskForm = document.getElementById("editTaskForm");
const editTaskIdInput = document.getElementById("editTaskId");
const editTitleInput = document.getElementById("editTitle");
const editDescriptionInput = document.getElementById("editDescription");
const editStatusSelect = document.getElementById("editStatus");
const cancelEditBtn = document.getElementById("cancelEditBtn");

// Show a feedback message on the dashboard
function showMessage(text, type) {
    dashboardMessage.textContent = text;
    dashboardMessage.className = `message ${type}`;
}

// Hide and clear the feedback message
function clearMessage() {
    dashboardMessage.textContent = "";
    dashboardMessage.className = "message hidden";
}

// Map task status text to its CSS badge class
function getStatusClass(status) {
    if (status === "In Progress") {
        return "status-in-progress";
    }
    if (status === "Completed") {
        return "status-completed";
    }
    return "status-pending";
}

// Format SQLite timestamp into a readable date string
function formatDate(dateString) {
    if (!dateString) {
        return "";
    }
    const parsedDate = new Date(dateString.replace(" ", "T") + "Z");
    if (Number.isNaN(parsedDate.getTime())) {
        return dateString;
    }
    return parsedDate.toLocaleString();
}

// 1. Check whether the user has an active session
async function checkSession() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/me`, {
            method: "GET",
            credentials: "include"
        });

        if (response.status === 401 || !response.ok) {
            window.location.href = "index.html";
            return false;
        }

        const data = await response.json();
        if (data.user && data.user.name) {
            userNameEl.textContent = data.user.name;
        }
        return true;
    } catch (error) {
        console.error("Session check error:", error);
        showMessage("Unable to verify login session. Make sure the backend is running.", "error");
        return false;
    }
}

// 2. Load all tasks for the logged-in user
async function loadTasks() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/tasks`, {
            method: "GET",
            credentials: "include"
        });

        if (response.status === 401) {
            window.location.href = "index.html";
            return;
        }

        if (!response.ok) {
            const errorData = await response.json();
            showMessage(errorData.message || "Failed to load tasks.", "error");
            return;
        }

        allTasks = await response.json();
        updateSummaryCounts(allTasks);
        applyFilters();
    } catch (error) {
        console.error("Error loading tasks:", error);
        showMessage("Unable to load tasks. Please check your connection.", "error");
    }
}

// Update the 4 summary cards on the dashboard
function updateSummaryCounts(tasks) {
    let pending = 0;
    let inProgress = 0;
    let completed = 0;

    for (const task of tasks) {
        if (task.status === "Pending") {
            pending += 1;
        } else if (task.status === "In Progress") {
            inProgress += 1;
        } else if (task.status === "Completed") {
            completed += 1;
        }
    }

    totalTasksCount.textContent = String(tasks.length);
    pendingTasksCount.textContent = String(pending);
    inProgressTasksCount.textContent = String(inProgress);
    completedTasksCount.textContent = String(completed);
}

// Apply search text and status filter together, then render
function applyFilters() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedStatus = statusFilter.value;

    const filteredTasks = allTasks.filter((task) => {
        const titleMatch = task.title.toLowerCase().includes(searchTerm);
        const descriptionMatch = (task.description || "").toLowerCase().includes(searchTerm);
        const matchesSearch = !searchTerm || titleMatch || descriptionMatch;
        const matchesStatus = !selectedStatus || task.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    renderTasks(filteredTasks);
}

// Safely build and display task cards using DOM methods and textContent
function renderTasks(tasks) {
    taskList.replaceChildren();

    if (tasks.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-state";
        emptyMessage.textContent =
            allTasks.length === 0
                ? "No tasks yet. Add your first task above!"
                : "No tasks match your search or filter.";
        taskList.appendChild(emptyMessage);
        return;
    }

    for (const task of tasks) {
        const card = document.createElement("div");
        card.className = "task-card";

        const infoDiv = document.createElement("div");
        infoDiv.className = "task-info";

        const headerDiv = document.createElement("div");
        headerDiv.className = "task-header";

        const titleEl = document.createElement("h3");
        titleEl.className = "task-title";
        titleEl.textContent = task.title;

        const statusBadge = document.createElement("span");
        statusBadge.className = `status-badge ${getStatusClass(task.status)}`;
        statusBadge.textContent = task.status;

        headerDiv.appendChild(titleEl);
        headerDiv.appendChild(statusBadge);

        const descEl = document.createElement("p");
        descEl.className = "task-description";
        descEl.textContent = task.description || "No description provided.";

        const dateEl = document.createElement("p");
        dateEl.className = "task-date";
        dateEl.textContent = `Created: ${formatDate(task.created_at)}`;

        infoDiv.appendChild(headerDiv);
        infoDiv.appendChild(descEl);
        infoDiv.appendChild(dateEl);

        const actionsDiv = document.createElement("div");
        actionsDiv.className = "task-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-secondary btn-sm";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => openEditModal(task));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn btn-danger btn-sm";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteTask(task.id, task.title));

        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);

        card.appendChild(infoDiv);
        card.appendChild(actionsDiv);
        taskList.appendChild(card);
    }
}

// 3. Add a new task
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();

    const title = taskTitleInput.value.trim();
    const description = taskDescriptionInput.value.trim();

    if (!title) {
        showMessage("Please enter a task title.", "error");
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/tasks`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ title, description })
        });

        if (response.status === 401) {
            window.location.href = "index.html";
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            showMessage(data.message || "Failed to add task.", "error");
            return;
        }

        taskForm.reset();
        showMessage(data.message || "Task added successfully!", "success");
        await loadTasks();
    } catch (error) {
        console.error("Error adding task:", error);
        showMessage("Unable to add task. Please check your connection.", "error");
    }
});

// 4. Open and close the Edit Task modal
function openEditModal(task) {
    editTaskIdInput.value = String(task.id);
    editTitleInput.value = task.title;
    editDescriptionInput.value = task.description || "";
    editStatusSelect.value = task.status;
    editModal.classList.remove("hidden");
}

function closeEditModal() {
    editModal.classList.add("hidden");
    editTaskForm.reset();
}

cancelEditBtn.addEventListener("click", closeEditModal);

// Close modal when clicking outside the modal card
editModal.addEventListener("click", (event) => {
    if (event.target === editModal) {
        closeEditModal();
    }
});

// Save task updates via PUT /api/tasks/:id
editTaskForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();

    const taskId = editTaskIdInput.value;
    const title = editTitleInput.value.trim();
    const description = editDescriptionInput.value.trim();
    const status = editStatusSelect.value;

    if (!title) {
        showMessage("Task title cannot be empty.", "error");
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ title, description, status })
        });

        if (response.status === 401) {
            window.location.href = "index.html";
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            showMessage(data.message || "Failed to update task.", "error");
            return;
        }

        closeEditModal();
        showMessage(data.message || "Task updated successfully!", "success");
        await loadTasks();
    } catch (error) {
        console.error("Error updating task:", error);
        showMessage("Unable to update task. Please check your connection.", "error");
    }
});

// 5. Delete a task after confirmation
async function deleteTask(taskId, taskTitle) {
    const confirmed = window.confirm(`Are you sure you want to delete "${taskTitle}"?`);
    if (!confirmed) {
        return;
    }

    clearMessage();

    try {
        const response = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`, {
            method: "DELETE",
            credentials: "include"
        });

        if (response.status === 401) {
            window.location.href = "index.html";
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            showMessage(data.message || "Failed to delete task.", "error");
            return;
        }

        showMessage(data.message || "Task deleted successfully!", "success");
        await loadTasks();
    } catch (error) {
        console.error("Error deleting task:", error);
        showMessage("Unable to delete task. Please check your connection.", "error");
    }
}

// 6. Live search and status filter listeners
searchInput.addEventListener("input", applyFilters);
statusFilter.addEventListener("change", applyFilters);

// 7. Logout button handler
logoutButton.addEventListener("click", async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/logout`, {
            method: "POST",
            credentials: "include"
        });

        if (!response.ok) {
            const data = await response.json();
            showMessage(data.message || "Failed to log out.", "error");
            return;
        }

        window.location.href = "index.html";
    } catch (error) {
        console.error("Logout error:", error);
        showMessage("Unable to log out. Please check your connection.", "error");
    }
});

// Initialize dashboard when the page loads
async function initDashboard() {
    const isLoggedIn = await checkSession();
    if (isLoggedIn) {
        await loadTasks();
    }
}

initDashboard();

