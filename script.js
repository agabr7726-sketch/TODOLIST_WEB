let tasks = [];

// Load Tasks
window.onload = function () {

    let savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

    showTasks();

    document.getElementById("sort").addEventListener("change", sortTasks);
};

// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add Task
function addTask() {

    let title = document.getElementById("title").value.trim();
    let priority = document.getElementById("priority").value;
    let dueDate = document.getElementById("dueDate").value;

    if (title === "") {
        alert("Please enter task title");
        return;
    }

    let task = {
        id: Date.now(),
        title: title,
        priority: priority || 1,
        dueDate: dueDate || "No Date"
    };

    tasks.push(task);

    saveTasks();

    showTasks();

    document.getElementById("title").value = "";
    document.getElementById("priority").value = "";
    document.getElementById("dueDate").value = "";
}

// Show Tasks
function showTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = "<p class='empty'>No tasks available to display.</p>";
        return;
    }

    tasks.forEach(task => {

        taskList.innerHTML += `
        <div class="task">

            <h3>${task.title}</h3>

            <p><strong>Priority:</strong> ${task.priority}</p>

            <p><strong>Due Date:</strong> ${task.dueDate}</p>

            <div class="task-buttons">

                <button class="update-btn"
                        onclick="updateTask(${task.id})">
                    Update
                </button>

                <button class="delete-btn"
                        onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>

        </div>
        `;
    });
}

// Delete Task
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    showTasks();
}
// Update Task
function updateTask(id) {

    let newTitle = prompt("Enter new task title:");

    if (newTitle === null || newTitle.trim() === "") {
        return;
    }

    tasks.forEach(task => {
        if (task.id === id) {
            task.title = newTitle;
        }
    });

    saveTasks();
    showTasks();
}

// Search Task
function searchTask() {

    let keyword = document.getElementById("searchInput").value.toLowerCase();

    let result = tasks.filter(task =>
        task.title.toLowerCase().includes(keyword)
    );

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (result.length === 0) {
        taskList.innerHTML = "<p class='empty'>Task Not Found</p>";
        return;
    }

    result.forEach(task => {

        taskList.innerHTML += `
        <div class="task">

            <h3>${task.title}</h3>

            <p><strong>Priority:</strong> ${task.priority}</p>

            <p><strong>Due Date:</strong> ${task.dueDate}</p>

            <div class="task-buttons">

                <button class="update-btn"
                        onclick="updateTask(${task.id})">
                    Update
                </button>

                <button class="delete-btn"
                        onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>

        </div>
        `;
    });

}

// Sort Tasks
function sortTasks() {

    let sortValue = document.getElementById("sort").value;

    if (sortValue === "Priority") {

        tasks.sort((a, b) => Number(b.priority) - Number(a.priority));

    } else if (sortValue === "Due Date") {

        tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

    }

    showTasks();
}