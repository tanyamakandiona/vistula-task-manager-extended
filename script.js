
// Task Manager application

document.addEventListener("DOMContentLoaded", function () {
    const taskForm = document.getElementById("taskForm");

    // Temporary task storage for the first interface test.
    // We will replace this with Supabase in the next stage.
    let tasks = [];

    taskForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const title = document.getElementById("taskTitle").value;
        const description = document.getElementById("taskDescription").value;

        if (!title.trim()) {
            alert("Please enter a task title.");
            return;
        }

        const task = {
            id: Date.now(),
            title: title,
            description: description,
            completed: false
        };

        tasks.push(task);
        displayTasks();

        taskForm.reset();
    });

    function displayTasks() {
        const taskList = document.getElementById("taskList");
        taskList.innerHTML = "";

        if (tasks.length === 0) {
            taskList.innerHTML = "<p>No tasks yet. Add your first task!</p>";
            return;
        }

        tasks.forEach(function (task) {
            const taskElement = document.createElement("div");
            taskElement.className = "task-item";

            if (task.completed) {
                taskElement.classList.add("completed");
            }

            taskElement.innerHTML = `
                <h3>${escapeHTML(task.title)}</h3>
                <p>${escapeHTML(task.description)}</p>
                <div class="task-actions">
                    <button onclick="toggleTask(${task.id})">
                        ${task.completed ? "Mark Incomplete" : "Complete"}
                    </button>
                    <button onclick="deleteTask(${task.id})">
                        Delete
                    </button>
                </div>
            `;

            taskList.appendChild(taskElement);
        });
    }

    window.toggleTask = function (id) {
        const task = tasks.find(function (item) {
            return item.id === id;
        });

        if (task) {
            task.completed = !task.completed;
            displayTasks();
        }
    };

    window.deleteTask = function (id) {
        tasks = tasks.filter(function (task) {
            return task.id !== id;
        });

        displayTasks();
    };

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }

    displayTasks();
});
