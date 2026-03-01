const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const submitBtn = document.querySelector("#submit");
const taskList = document.querySelector("#task-list");
const emptyMessage = document.querySelector("#empty-message");

const tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];

function saveTasks() {
    return localStorage.setItem("tasks", JSON.stringify(tasks));
}

function isDuplicate(newTitle, excludeIndex = -1) {
    const isDuplicate = tasks.some(
        (task, index) =>
            task.title.trim().toLowerCase() === newTitle.trim().toLowerCase() &&
            excludeIndex !== index
    );
    return isDuplicate;
}

function clearEmptySpaces(value) {
    if (typeof value !== "string") return;
    return value.replace(/\s+/g, " ").trim();
}

todoForm.addEventListener("submit", addNewTask);

function addNewTask(e) {
    e.preventDefault();

    const value = clearEmptySpaces(todoInput.value);
    if (!value) {
        alert("Title cannot be empty!");
        return;
    }

    if (isDuplicate(value)) {
        alert("Task is already exist! Please enter a new task!");
        return;
    }

    tasks.push({
        title: value,
        completed: false,
    });

    saveTasks();
    renderTask();
    todoInput.value = "";
}

taskList.addEventListener("click", handleTaskAction);

function handleTaskAction(e) {
    const taskItem = e.target.closest(".task-item");
    if (!taskItem) return;
    const taskIndex = +taskItem.dataset.index;
    const task = tasks[taskIndex];

    if (e.target.closest(".edit")) {
        let newTitle = prompt("Enter a new title: ", task.title);
        newTitle = clearEmptySpaces(newTitle);

        if (!newTitle) {
            return;
        }

        if (isDuplicate(newTitle, taskIndex)) {
            alert("Task is already exist! Please enter a new task!");
            return;
        }

        task.title = newTitle;

        renderTask();
        saveTasks();
        return;
    }
    if (e.target.closest(".done")) {
        task.completed = !task.completed;
        renderTask();
        saveTasks();
        return;
    }
    if (e.target.closest(".delete")) {
        const accept = confirm("Delete this task?");
        if (accept) tasks.splice(taskIndex, 1);
        renderTask();
        saveTasks();
    }
}

function renderTask() {
    // Check if tasks are available or not to display empty message
    tasks.length === 0
        ? emptyMessage.classList.add("show")
        : emptyMessage.classList.remove("show");

    const items = tasks
        .map(
            (task, index) =>
                `
        <li class="task-item ${
            task.completed ? "completed" : ""
        }" data-index="${index}">
            <span class="task-title">${DOMPurify.sanitize(task.title, {
                ALLOWED_TAGS: [], // Remove HTML tags from user input & reduce chances of XSS attack
            })}</span>
            <div class="task-action">
                <button class="task-btn edit">Edit</button>
                <button class="task-btn done">${
                    task.completed ? "Mark as undone" : "Mark as done"
                }</button>
                <button class="task-btn delete">Delete</button>
            </div>
        </li>
        `
        )
        .join("");

    taskList.innerHTML = items;
}

// function renderTask() {
//     taskList.innerHTML = ""; // clear list

//     if (tasks.length === 0) {
//         emptyMessage.classList.add("show");
//         return;
//     }

//     emptyMessage.classList.remove("show");

//     tasks.forEach((task, index) => {
//         const li = document.createElement("li");
//         li.className = "task-item";
//         if (task.completed) li.classList.add("completed");
//         li.dataset.index = index;

//         // Title
//         const span = document.createElement("span");
//         span.className = "task-title";
//         span.textContent = task.title;

//         // Action wrapper
//         const actionDiv = document.createElement("div");
//         actionDiv.className = "task-action";

//         // Edit button
//         const editBtn = document.createElement("button");
//         editBtn.className = "task-btn edit";
//         editBtn.textContent = "Edit";

//         // Done button
//         const doneBtn = document.createElement("button");
//         doneBtn.className = "task-btn done";
//         doneBtn.textContent = task.completed
//             ? "Mark as undone"
//             : "Mark as done";

//         // Delete button
//         const deleteBtn = document.createElement("button");
//         deleteBtn.className = "task-btn delete";
//         deleteBtn.textContent = "Delete";

//         actionDiv.append(editBtn, doneBtn, deleteBtn);
//         li.append(span, actionDiv);
//         taskList.appendChild(li);
//     });
// }

// Render task that are currently available
renderTask();
