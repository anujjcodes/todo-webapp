let todoInput = document.getElementById("todoInput");
let todoList = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
renderTodos();

function addTodo() {
    let text = todoInput.value.trim();
    if (text === "") return;

    todos.push({ text, completed: false });
    todoInput.value = "";
    saveTodos();
    renderTodos();
}

function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = todo.text;
        span.onclick = () => toggleComplete(index);
        if (todo.completed) li.classList.add("completed");

        let actions = document.createElement("div");
        actions.className = "actions";

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = () => editTodo(index);

        let delBtn = document.createElement("button");
        delBtn.textContent = "Del";
        delBtn.className = "delete";
        delBtn.onclick = () => deleteTodo(index);

        actions.appendChild(editBtn);
        actions.appendChild(delBtn);

        li.appendChild(span);
        li.appendChild(actions);
        todoList.appendChild(li);
    });
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

function editTodo(index) {
    let newText = prompt("Edit task:", todos[index].text);
    if (newText !== null && newText.trim() !== "") {
        todos[index].text = newText.trim();
        saveTodos();
        renderTodos();
    }
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}
