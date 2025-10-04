// Run this code only AFTER the HTML page has fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Get references to the input, button, and task list
  const todoInput = document.getElementById("todo-input");
  const addTaskButton = document.getElementById("add-task-btn");
  const todoList = document.getElementById("todo-list");

  // Load old tasks from localStorage (or use an empty list if none)
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // Show all saved tasks when the page opens
  tasks.forEach((task) => renderTask(task));

  // 👉 When user clicks "Add Task" button
  addTaskButton.addEventListener("click", () => {
    const taskText = todoInput.value.trim(); // remove extra spaces
    if (taskText === "") return; // ignore empty input

    // Make a new task object
    const newTask = {
      id: Date.now(), // unique ID using current time
      text: taskText, // the task text
      completed: false, // new task = not completed
    };

    // Add new task to our list
    tasks.push(newTask);

    // Save updated list in localStorage
    saveTasks();

    // Show the new task on the screen
    renderTask(newTask);

    // Clear input box
    todoInput.value = "";
  });

  // 👉 Function to create and show a task on the screen
  function renderTask(task) {
    const li = document.createElement("li"); // make a new <li>
    li.setAttribute("data-id", task.id); // set unique ID for this task

    // If task is already completed → add a class
    if (task.completed) li.classList.add("completed");

    // Add task text + delete button inside <li>
    li.innerHTML = `
      <span>${task.text}</span>
      <button>Delete</button>
    `;

    // 👉 Toggle complete (click on the task, not button)
    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return; // skip if button clicked
      task.completed = !task.completed; // switch true/false
      li.classList.toggle("completed"); // add/remove completed class
      saveTasks(); // save update
    });

    // 👉 Delete button (removes task)
    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation(); // stop event from toggling completion
      tasks = tasks.filter((t) => t.id !== task.id); // remove from array
      li.remove(); // remove from screen
      saveTasks(); // save update
    });

    // Add <li> to the list
    todoList.appendChild(li);
  }

  // 👉 Save all tasks to localStorage
  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
