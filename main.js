let taskForm = document.getElementById("taskForm");
let taskInput = document.getElementById("taskInput");
let addTaskBtn = document.getElementById("taskSubmit");
let tasksContainer = document.getElementById("tasks");
let changeModeBtn = document.getElementById("modeBtn");
let page = document.querySelector("body");

taskForm.addEventListener("submit", (event) => {
  // Disable the defalut submition
  event.preventDefault();

  // Check if the task input is Empty
  if (taskInput.value !== "") {
    // Create task div and add class "task"
    let taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    // Create H3 for task
    let taskTaxt = document.createElement("h3");
    taskTaxt.textContent = taskInput.value;

    // Create Delete Button and add class "deleteTask"
    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("deleteTask");

    // Append taslsText and delBtn to the taskDiv
    taskDiv.appendChild(taskTaxt);
    taskDiv.appendChild(delBtn);

    // Append task info to the taskContainer
    tasksContainer.appendChild(taskDiv);

    // Clear the task input feild
    taskInput.value = "";

    // delete tasks using delBtn
    delBtn.addEventListener("click", (event) => {
      taskDiv.remove();
    });

    // Make tasks as complete
    taskDiv.addEventListener("click", (event) => {
      taskDiv.classList.toggle("completed");
    });
  } else {
    alert("Please write a task");
  }
});

// Change Mode
changeModeBtn.addEventListener("click", () => {
  page.classList.toggle("changeMode");
});
