let taskInput = document.getElementById("taskInput");

let addBtn = document.getElementById("addBtn");

let taskList = document.getElementById("taskList");

let total = document.getElementById("total");

let completed = document.getElementById("completed");

let remaining = document.getElementById("remaining");

let filters = document.querySelectorAll(".filter");

let clearCompleted = document.getElementById("clearCompleted");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
  total.innerHTML = tasks.length;

  let done = 0;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed) {
      done++;
    }
  }

  completed.innerHTML = done;

  remaining.innerHTML = tasks.length - done;
}


function showTasks() {
  taskList.innerHTML = "";

  let displayTasks = [];

  
  if (currentFilter == "all") {
    displayTasks = tasks;
  } else if (currentFilter == "completed") {
    displayTasks = tasks.filter(function (task) {
      return task.completed == true;
    });
  } else if (currentFilter == "pending") {
    displayTasks = tasks.filter(function (task) {
      return task.completed == false;
    });
  }

  for (let i = 0; i < displayTasks.length; i++) {
    let task = displayTasks[i];

    let li = document.createElement("li");

    let left = document.createElement("div");

    left.className = "task-left";

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.checked = task.completed;

    checkbox.onclick = function () {
      task.completed = !task.completed;

      saveTasks();

      showTasks();
    };

    let text = document.createElement("span");

    text.innerHTML = task.text;

    if (task.completed) {
      text.className = "completed";
    }

    left.appendChild(checkbox);

    left.appendChild(text);

  let buttons = document.createElement("div");

    buttons.className = "actions";

    let editBtn = document.createElement("button");

    editBtn.innerHTML = "Edit";

    editBtn.onclick = function () {
      let newTask = prompt("Edit your task", task.text);

      if (newTask != null && newTask != "") {
        task.text = newTask;

        saveTasks();

        showTasks();
      }
    };

 
    let deleteBtn = document.createElement("button");

    deleteBtn.innerHTML = "Delete";

    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function () {
      let index = tasks.indexOf(task);

      tasks.splice(index, 1);

      saveTasks();

      showTasks();
    };

    buttons.appendChild(editBtn);

    buttons.appendChild(deleteBtn);

    li.appendChild(left);

    li.appendChild(buttons);

    taskList.appendChild(li);
  }

  updateCounter();
}

addBtn.onclick = function () {
  let text = taskInput.value.trim();

  if (text == "") {
    alert("Please Enter some text!");
    return;
  }

  let newTask = {
    text: text,

    completed: false,
  };

  tasks.push(newTask);

  taskInput.value = "";

  saveTasks();

  showTasks();
};

taskInput.onkeypress = function (event) {
  if (event.key == "Enter") {
    addBtn.click();
  }
};

for (let i = 0; i < filters.length; i++) {
  filters[i].onclick = function () {
    for (let j = 0; j < filters.length; j++) {
      filters[j].classList.remove("active");
    }

    this.classList.add("active");

    currentFilter = this.dataset.filter;

    showTasks();
  };
}

clearCompleted.onclick = function () {
  let newTasks = [];

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed == false) {
      newTasks.push(tasks[i]);
    }
  }

  tasks = newTasks;

  saveTasks();

  showTasks();
};

showTasks();
