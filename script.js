const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveToLocalStorage() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.classList.add("todo-item");
    if (todo.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = todo.text;

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = todo.text;
    editInput.style.display = "none";

    const actions = document.createElement("div");
    actions.classList.add("actions");

    
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = todo.completed ? "✅" : "⬜";
    toggleBtn.title = "Tandai selesai";
    toggleBtn.addEventListener("click", () => toggleComplete(index));

    
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.title = "Edit";
    editBtn.addEventListener("click", () => {
      span.style.display = "none";
      editInput.style.display = "inline-block";
      editInput.focus();
    });

    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.title = "Hapus";
    deleteBtn.addEventListener("click", () => deleteTodo(index));

    
    editInput.addEventListener("blur", () => saveEdit());
    editInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") saveEdit();
    });
    function saveEdit() {
      const newText = editInput.value.trim();
      if (newText !== "") todos[index].text = newText;
      saveToLocalStorage();
      renderTodos();
    }

    actions.appendChild(toggleBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(editInput);
    li.appendChild(actions);

    todoList.appendChild(li);
  });
}

function addTodo() {
  const text = input.value.trim();
  if (text === "") return;
  todos.push({ text, completed: false });
  input.value = "";
  saveToLocalStorage();
  renderTodos();
}

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  saveToLocalStorage();
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  saveToLocalStorage();
  renderTodos();
}

addBtn.addEventListener("click", addTodo);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

renderTodos();
