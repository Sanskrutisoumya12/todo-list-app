// Get Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");

const clearCompletedBtn = document.getElementById("clearCompleted");

// Store Tasks
let tasks = [];
let currentFilter = "all";

// Load Saved Tasks
window.onload = function () {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    setFilter("all"); // Sets default filter & renders tasks
};

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Event Listeners for Adding Tasks
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Event Listeners for Filter Buttons
allBtn.addEventListener("click", () => setFilter("all"));
activeBtn.addEventListener("click", () => setFilter("active"));
completedBtn.addEventListener("click", () => setFilter("completed"));

// Event Listener for Clear Completed
if (clearCompletedBtn) {
    clearCompletedBtn.addEventListener("click", clearCompleted);
}

// Add Task Function
function addTask() {
    const text = taskInput.value.trim();
    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    displayTasks();
}

// Set Active Filter with Visual Highlight
function setFilter(filter) {
    currentFilter = filter;

    // Toggle active CSS class on filter buttons
    [allBtn, activeBtn, completedBtn].forEach(btn => {
        if (btn) btn.classList.remove("active");
    });

    if (filter === "all" && allBtn) allBtn.classList.add("active");
    if (filter === "active" && activeBtn) activeBtn.classList.add("active");
    if (filter === "completed" && completedBtn) completedBtn.classList.add("active");

    displayTasks();
}

// Display / Render Tasks
function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="actions">
                <button class="complete-btn" onclick="toggleComplete(${task.id})">✔</button>
                <button class="edit-btn" onclick="editTask(${task.id})">✏</button>
                <button class="delete-btn" onclick="deleteTask(${task.id})">🗑</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    // Count remaining active tasks
    const activeTasks = tasks.filter(task => !task.completed).length;
    taskCount.textContent = `${activeTasks} Task${activeTasks !== 1 ? "s" : ""}`;
}

// Toggle Task Completion
function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });

    saveTasks();
    displayTasks();
}

// Edit Task Function
function editTask(id) {
    const taskToEdit = tasks.find(task => task.id === id);
    if (!taskToEdit) return;

    const newText = prompt("Edit your task:", taskToEdit.text);
    if (newText !== null && newText.trim() !== "") {
        taskToEdit.text = newText.trim();
        saveTasks();
        displayTasks();
    }
}

// Delete Single Task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    displayTasks();
}

// Clear All Completed Tasks
function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    displayTasks();
}