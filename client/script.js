
// ==========================================
// STUDY PLANNER - FRONTEND JAVASCRIPT
// ==========================================

// API URL
const API_URL = "/api/tasks";

// HTML Elements
const taskList = document.getElementById("taskList");
const taskModal = document.getElementById("taskModal");
const taskForm = document.getElementById("taskForm");
const messageBox = document.getElementById("message");

const addTaskBtn = document.getElementById("addTaskBtn");
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const priorityFilter = document.getElementById("priorityFilter");

// Global variables
let tasks = [];
let editingId = null;
let messageTimer;


// ==========================================
// 1. API REQUEST FUNCTION
// ==========================================

async function request(url, options = {}) {
    const response = await fetch(url, options);

    // DELETE returns 204 without JSON
    if (response.status === 204) {
        return null;
    }

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Request failed");
    }

    return data;
}


// ==========================================
// 2. MESSAGE FUNCTION
// ==========================================

function showMessage(message, type = "success") {
    if (!messageBox) {
        console.log(message);
        return;
    }

    messageBox.textContent = message;
    messageBox.className = `message ${type}`;

    clearTimeout(messageTimer);

    messageTimer = setTimeout(() => {
        messageBox.classList.add("hidden");
    }, 3000);
}


// ==========================================
// 3. LOAD TASKS FROM BACKEND
// ==========================================

async function loadTasks() {
    try {
        const params = new URLSearchParams();

        if (searchInput.value.trim()) {
            params.set("search", searchInput.value.trim());
        }

        if (statusFilter.value) {
            params.set("status", statusFilter.value);
        }

        if (priorityFilter.value) {
            params.set("priority", priorityFilter.value);
        }

        const data = await request(
            `${API_URL}?${params.toString()}`
        );

        // Save backend tasks into global array
        tasks = data.tasks;

        // Update page
        renderTasks();
        updateStats();

    } catch (error) {
        showMessage(error.message, "error");
        console.error("Load tasks error:", error);
    }
}


// ==========================================
// 4. DISPLAY TASKS
// ==========================================

function renderTasks() {
    taskList.innerHTML = "";

    if (!Array.isArray(tasks)) {
        console.error("Tasks must be an array:", tasks);
        return;
    }

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <p class="empty-message">
                No tasks found. Add your first task!
            </p>
        `;
        return;
    }

    tasks.forEach(task => {

        const card = document.createElement("div");
        card.className = "task-card";

        const info = document.createElement("div");
        info.className = "task-info";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const subject = document.createElement("p");
        subject.textContent = `Subject: ${task.subject}`;

        const description = document.createElement("p");
        description.textContent =
            task.description || "No description";

        const dueDate = document.createElement("p");
        dueDate.textContent = `Due date: ${task.dueDate}`;

        const meta = document.createElement("div");
        meta.className = "task-meta";

        const priority = document.createElement("span");
        priority.className =
            `tag priority-${task.priority.toLowerCase()}`;
        priority.textContent = task.priority;

        const status = document.createElement("span");
        status.className =
            `tag status-${task.status.toLowerCase().replace(" ", "-")}`;
        status.textContent = task.status;

        meta.append(priority, status);

        info.append(
            title,
            subject,
            description,
            dueDate,
            meta
        );

        // Action buttons
        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        actions.append(editButton, deleteButton);

        card.append(info, actions);

        taskList.appendChild(card);
    });
}


// ==========================================
// 5. UPDATE DASHBOARD STATISTICS
// ==========================================

function updateStats() {

    document.getElementById("totalTasks").textContent =
        tasks.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => task.status === "Pending").length;

    document.getElementById("progressTasks").textContent =
        tasks.filter(task => task.status === "In Progress").length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.status === "Completed").length;
}


// ==========================================
// 6. OPEN AND CLOSE MODAL
// ==========================================

function openModal() {
    taskModal.classList.remove("hidden");
}

function hideModal() {
    taskModal.classList.add("hidden");

    taskForm.reset();

    editingId = null;

    document.getElementById("modalTitle").textContent =
        "Add New Task";
}


// ==========================================
// 7. EDIT TASK
// ==========================================

function editTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) {
        showMessage("Task not found.", "error");
        return;
    }

    editingId = id;

    document.getElementById("modalTitle").textContent =
        "Edit Task";

    document.getElementById("title").value = task.title;

    document.getElementById("subject").value =
        task.subject;

    document.getElementById("description").value =
        task.description || "";

    document.getElementById("dueDate").value =
        task.dueDate;

    document.getElementById("priority").value =
        task.priority;

    document.getElementById("status").value =
        task.status;

    openModal();
}


// ==========================================
// 8. CREATE OR UPDATE TASK
// ==========================================

async function saveTask(event) {

    event.preventDefault();

    const taskData = {

        title: document.getElementById("title").value.trim(),

        subject: document.getElementById("subject").value.trim(),

        description:
            document.getElementById("description").value.trim(),

        dueDate: document.getElementById("dueDate").value,

        priority: document.getElementById("priority").value,

        status: document.getElementById("status").value
    };

    try {

        if (editingId !== null) {

            // UPDATE TASK
            await request(`${API_URL}/${editingId}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(taskData)
            });

            showMessage("Task updated successfully!");

        } else {

            // CREATE TASK
            await request(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(taskData)
            });

            showMessage("Task created successfully!");
        }

        hideModal();

        await loadTasks();

    } catch (error) {

        showMessage(error.message, "error");

        console.error("Save task error:", error);
    }
}


// ==========================================
// 9. DELETE TASK
// ==========================================

async function deleteTask(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
        return;
    }

    try {

        await request(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        showMessage("Task deleted successfully!");

        await loadTasks();

    } catch (error) {

        showMessage(error.message, "error");

        console.error("Delete task error:", error);
    }
}


// ==========================================
// 10. EVENT LISTENERS
// ==========================================

// Open Add Task modal
addTaskBtn.addEventListener("click", () => {

    editingId = null;

    taskForm.reset();

    document.getElementById("modalTitle").textContent =
        "Add New Task";

    openModal();
});


// Close modal
closeModal.addEventListener("click", hideModal);

cancelBtn.addEventListener("click", hideModal);


// Close modal by clicking outside
taskModal.addEventListener("click", event => {

    if (event.target === taskModal) {
        hideModal();
    }
});


// Save task form
taskForm.addEventListener("submit", saveTask);


// Search tasks
let searchTimer;

searchInput.addEventListener("input", () => {

    clearTimeout(searchTimer);

    searchTimer = setTimeout(loadTasks, 300);
});


// Filter by status
statusFilter.addEventListener("change", loadTasks);


// Filter by priority
priorityFilter.addEventListener("change", loadTasks);


// ==========================================
// 11. INITIALIZE APPLICATION
// ==========================================

document.addEventListener("DOMContentLoaded", loadTasks);
