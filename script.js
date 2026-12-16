let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let taskName = document.createElement("span");

        taskName.textContent = task.name;

        if (task.completed) {
            taskName.classList.add("completed");
        }

        let buttons = document.createElement("div");

        buttons.className = "task-buttons";

        let completeBtn = document.createElement("button");

        completeBtn.textContent = "Done";

        completeBtn.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
        };

        let editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.onclick = function() {
            editTask(index);
        };

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function() {
            deleteTask(index);
        };

        buttons.appendChild(completeBtn);
        buttons.appendChild(editBtn);
        buttons.appendChild(deleteBtn);

        li.appendChild(taskName);
        li.appendChild(buttons);

        taskList.appendChild(li);

    });

    document.getElementById("taskCount").textContent =
        "Total Tasks: " + tasks.length;
}

function addTask() {

    let input = document.getElementById("taskInput");

    let taskValue = input.value.trim();

    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: taskValue,
        completed: false
    });

    input.value = "";

    saveTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
}

function editTask(index) {

    let newTask = prompt("Edit your task:", tasks[index].name);

    if (newTask !== null && newTask.trim() !== "") {

        tasks[index].name = newTask.trim();

        saveTasks();
    }
}

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

displayTasks();