document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const dateInput = document.getElementById("dateInput");
  const addBtn = document.getElementById("addBtn");
  const taskList = document.getElementById("taskList");
  const filter = document.getElementById("filter");
  const toggleMode = document.getElementById("toggleMode");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function renderTasks() {
    taskList.innerHTML = "";

    tasks.sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0));

    tasks.forEach((task, index) => {
      if (
        filter.value === "done" && !task.done ||
        filter.value === "notdone" && task.done
      ) return;

      const li = document.createElement("li");
      li.className = task.done ? "done" : "";

      li.innerHTML = `
        <span>${task.text} ${task.date ? "(" + new Date(task.date).toLocaleString() + ")" : ""}</span>
        <button onclick="toggleDone(${index})">✔</button>
        <button onclick="editTask(${index})">✏</button>
        <button onclick="deleteTask(${index})">❌</button>
      `;

      taskList.appendChild(li);
    });
  }

  window.toggleDone = function(index) {
    tasks[index].done = !tasks[index].done;
    saveTasks();
    renderTasks();
  };

  window.editTask = function(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    const newDate = prompt("Edit date/time (yyyy-mm-ddThh:mm):", tasks[index].date);
    if (newText !== null && newText.trim() !== "") tasks[index].text = newText.trim();
    if (newDate !== null && newDate.trim() !== "") tasks[index].date = newDate;
    saveTasks();
    renderTasks();
  };

  window.deleteTask = function(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  };

  addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const date = dateInput.value;
    if (!text) return;

    tasks.push({ text, date, done: false });
    saveTasks();
    renderTasks();

    taskInput.value = "";
    dateInput.value = "";
  });

  filter.addEventListener("change", renderTasks);

  // 🌙 Toggle Mode Fix
  toggleMode.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });

  renderTasks();
});
