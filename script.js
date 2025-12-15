// Wait for the HTML document to fully load
document.addEventListener("DOMContentLoaded", function () {
    // Select DOM elements
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // Load tasks from Local Storage on page load
    loadTasks();

    // Function to load tasks from Local Storage
    function loadTasks() {
        const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");

        storedTasks.forEach(function (taskText) {
            addTask(taskText, false);
        });
    }

    // Function to add a new task
    function addTask(taskText = null, save = true) {
        // If taskText is not passed, get it from input
        if (taskText === null) {
            taskText = taskInput.value.trim();
        }

        // Check if input is empty
        if (taskText === "") {
            alert("Please enter a task");
            return;
        }

        // Create list item
        const li = document.createElement("li");
        li.textContent = taskText;

        // Create remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.classList.add("remove-btn");

        // Remove task when button is clicked
        removeButton.onclick = function () {
            taskList.removeChild(li);

            // Update Local Storage after removal
            let storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
            storedTasks = storedTasks.filter(task => task !== taskText);
            localStorage.setItem("tasks", JSON.stringify(storedTasks));
        };

        // Append remove button to list item
        li.appendChild(removeButton);

        // Append list item to task list
        taskList.appendChild(li);

        // Save task to Local Storage
        if (save) {
            const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
            storedTasks.push(taskText);
            localStorage.setItem("tasks", JSON.stringify(storedTasks));
        }

        // Clear input field
        taskInput.value = "";
    }

    // Add task when button is clicked
    addButton.addEventListener("click", function () {
        addTask();
    });

    // Add task when Enter key is pressed
    taskInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            addTask();
        }
    });
});
