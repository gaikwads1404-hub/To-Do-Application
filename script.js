function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    const time = new Date().toLocaleString();

    const li = document.createElement("li");

    li.innerHTML = `
        <div class="task-text">${text}</div>
        <div class="time">Added: ${time}</div>
        <div class="buttons">
            <button onclick="completeTask(this)">✔</button>
            <button onclick="editTask(this)">✏</button>
            <button onclick="deleteTask(this)">🗑</button>
        </div>
    `;

    document.getElementById("pendingTasks").appendChild(li);
    input.value = "";
}

function completeTask(btn) {
    const li = btn.parentElement.parentElement;
    const time = new Date().toLocaleString();

    li.querySelector(".time").innerText = "Completed: " + time;
    document.getElementById("completedTasks").appendChild(li);
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}

function editTask(btn) {
    const li = btn.parentElement.parentElement;
    const taskText = li.querySelector(".task-text");
    const newText = prompt("Edit your task:", taskText.innerText);

    if (newText !== null && newText.trim() !== "") {
        taskText.innerText = newText;
    }
}