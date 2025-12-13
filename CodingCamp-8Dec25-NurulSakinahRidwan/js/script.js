let todo = [];

window.onload = () => {
    document.querySelector(".todo-add").addEventListener("click", addTodo);
    document.querySelector(".delete-button").addEventListener("click", resetTodos);
    renderTodos();
};

function addTodo() {
    const todoInput = document.getElementById("todo-input");
    const todoDate = document.getElementById("todo-date");

    if (todoInput.value === "" || todoDate.value === "") {
        alert("Please fill in both the todo item and the date.");
        return;
    }

    const todoObj = {
        task: todoInput.value,
        date: todoDate.value,
        status: "Pending"
    };

    todo.push(todoObj);

    renderTodos();

    todoInput.value = "";
    todoDate.value = "";
}

function resetTodos() {
    todo = [];
    renderTodos();
}

function renderTodos() {
    const tbody = document.getElementById("task-id");
    tbody.innerHTML = "";

    if (todo.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="not-found">No task found</td>
            </tr>
        `;
        return;
    }

    todo.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${item.task}</td>
                <td>${item.date}</td>
                <td>${item.status}</td>
                <td>
                    <button onclick="markDone(${index})">Done</button>
                    <button onclick="deleteTask(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function markDone(i) {
    todo[i].status = "Done";
    renderTodos();
}

function deleteTask(i) {
    todo.splice(i, 1);
    renderTodos();
}
