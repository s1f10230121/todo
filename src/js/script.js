const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const sortIncompleteBtn = document.getElementById("sortIncomplete");
const sortCompleteBtn = document.getElementById("sortComplete");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
      span.classList.add("completed");
    }

    span.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "削除";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}


addBtn.onclick = () => {
  const text = input.value.trim();
  if (text === "") return;

  tasks.push({
    text: text,
    completed: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
};

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

renderTasks();

sortIncompleteBtn.onclick = () => {
  tasks.sort((a, b) => a.completed - b.completed);
  saveTasks();
  renderTasks();
};

sortCompleteBtn.onclick = () => {
  tasks.sort((a, b) => b.completed - a.completed);
  saveTasks();
  renderTasks();
};