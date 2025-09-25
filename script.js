// Select elements
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Function to create a task item
function createTask(taskText) {
    // Create list item
    const li = document.createElement("li");
    li.className = "task-item";

    // Task text span
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskText;

    // Actions container
    const actions = document.createElement("div");
    actions.className = "actions";

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
        const newText = prompt("Edit your task:", span.textContent);
        if (newText !== null && newText.trim() !== "") {
            span.textContent = newText.trim();
        }
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => {
        li.remove();
    };

    // Append buttons
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    // Append text + actions to li
    li.appendChild(span);
    li.appendChild(actions);

    // Add li to task list
    taskList.appendChild(li);
}

// Add task on button click
addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
        createTask(taskText);
        taskInput.value = ""; // clear input
    }
});

// Add task on Enter key
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
});
