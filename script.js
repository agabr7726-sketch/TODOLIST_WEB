let tasks = [];

window.onload = function () {
    let savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

    showTasks();
};

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    let id = document.getElementById("id").value;
    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let priority = document.getElementById("priority").value;
    let dueDate = document.getElementById("dueDate").value;
    let status = document.getElementById("status").value;

    if (id === "" || title === "") {
        alert("ID and Title are required");
        return;
    }

    let task = {
        id: id,
        title: title,
        description: description,
        priority: priority,
        dueDate: dueDate,
        status: status
    };

    tasks.push(task);

    saveTasks();
    showTasks();

    document.getElementById("id").value = "";
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("priority").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("status").value = "";
}

function showTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = "<h3>No Tasks Found</h3>";
        return;
    }

    tasks.sort((a, b) => b.priority - a.priority);

    tasks.forEach(task => {

        taskList.innerHTML += `
            <div class="task">
                <h3>${task.title}</h3>

                <p><b>ID:</b> ${task.id}</p>
                <p><b>Description:</b> ${task.description}</p>
                <p><b>Priority:</b> ${task.priority}</p>
                <p><b>Due Date:</b> ${task.dueDate}</p>
                <p><b>Status:</b> ${task.status}</p>

                <button onclick="updateTask('${task.id}')">Update</button>

                <button onclick="deleteTask('${task.id}')">Delete</button>
            </div>
        `;
    });

}

function deleteTask(id) {

    tasks = tasks.filter(task => task.id != id);

    saveTasks();

    showTasks();
}

function updateTask(id) {

    let newStatus = prompt("Enter New Status");

    if (newStatus == null || newStatus === "")
        return;

    for (let task of tasks) {

        if (task.id == id) {
            task.status = newStatus;
            break;
        }
    }

    saveTasks();

    showTasks();
}

function searchTask() {

    let keyword = prompt("Enter ID or Title");

    if (keyword == null)
        return;

    let result = tasks.filter(task =>
        task.id == keyword ||
        task.title.toLowerCase().includes(keyword.toLowerCase())
    );

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (result.length == 0) {
        taskList.innerHTML = "<h3>Task Not Found</h3>";
        return;
    }

    result.forEach(task => {

        taskList.innerHTML += `
            <div class="task">
                <h3>${task.title}</h3>

                <p>ID : ${task.id}</p>
                <p>Description : ${task.description}</p>
                <p>Priority : ${task.priority}</p>
                <p>Due Date : ${task.dueDate}</p>
                <p>Status : ${task.status}</p>
            </div>
        `;
    });

}