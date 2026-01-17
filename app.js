
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Selectors
const addtaskButton = document.getElementById("addtask");
const inputTaskName = document.getElementById("taskInput");
const inputCategory = document.getElementById("inputCategory");
const inputStatus = document.getElementById("inputStatus");
const inputDeadLine = document.getElementById("inputDeadLine");
const filterTask = document.getElementById("filtertask");
const taskList = document.getElementById("displayTask");

// Initial Render
renderTasks(tasks);

// Adding a task
addtaskButton.addEventListener("click", () => {
  // 1. Validate inputs first
  if (
    !inputTaskName.value ||
    !inputCategory.value ||
    !inputStatus.value ||
    !inputDeadLine.value
  ) {
    alert("Please fill in all fields");
    return;
  }

  let newTask = {
    id: Date.now(),
    name: inputTaskName.value.trim(),
    category: inputCategory.value,
    status: inputStatus.value,
    deadline: inputDeadLine.value,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks(tasks);

  // Clear inputs
  inputTaskName.value = "";
  inputDeadLine.value = "";
});

// Update Task Status
taskList.addEventListener("change", (event) => {
  if (event.target.tagName === "SELECT") {
    const taskId = Number(event.target.dataset.id);
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      task.status = event.target.value;
      saveTasks();
      renderTasks(tasks);
    }
  }
});

// Render function to display tasks
function renderTasks(taskArray) {
  taskList.innerHTML = ""; // Clear current list
  const now = new Date();

  taskArray.forEach((task) => {
    const isOverdue =
      new Date(task.deadline) < now && task.status !== "Completed";

    let tr = document.createElement("tr");
    if (isOverdue) tr.style.backgroundColor = "lightgrey"; 

    tr.innerHTML = `
            <td>${task.name}</td>
            <td>${task.category}</td>
            <td>${task.status}</td>
            <td>${task.deadline}</td>
            <td>
                <select data-id="${task.id}">
                    <option value="In Progress" ${task.status === "In Progress" ? "selected" : ""}>In Progress</option>
                    <option value="Completed" ${task.status === "Completed" ? "selected" : ""}>Completed</option>
                </select>
            </td>
        `;
    taskList.appendChild(tr);
  });
}

// Filter Logic
filterTask.addEventListener("change", () => {
  let filtered = tasks;
  if (filterTask.value !== "All") {
    filtered = tasks.filter((t) => t.status === filterTask.value);
  }
  renderTasks(filtered);
});

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// filterTask.addEventListener("change", () => {
//   const filtered = tasks.filter(
//     (t) => t.status === filterTask.value || filterTask.value === "All"
//   );
//   renderTasks(filtered);
// });

// // function filterTasks() {
// //   const filterValue = document.getElementById("filter").value;

// //   if (filterValue === "ALL") {
// //     // Pass the original full list of tasks
// //     displayTasks(tasks);
// //   } else {
// //     // Filter the global tasks array based on the status property
// //     const filtered = tasks.filter(task => task.status === filterValue);
// //     displayTasks(filtered);
// //   }
// }

// function checkOverDueTask() {
//   const now = new Date();
//   tasks.forEach((newTask) => {
//     // 4. Check if the deadline has passed AND the task isn't finished
//     if (newTask.deadline < now && newTask.status !== "completed") {
//       // 5. If both are true, add this specific task to our result array
//       overdueTasks.push(newTask);
//     }
//   });
//   saveTasks();
// }

// function applyFilters() {
//   let filtered = tasks;

//   if (filterTask.value !== "All") {
//     filtered = filtered.filter((t) => t.status === filterTask.value);
//   }

//   if (filterCategory.value !== "All") {
//     filtered = filtered.filter((t) => t.category === filterCategory.value);
//   }

//   renderTasks(filtered);
// }

// }

//JavaScript concepts, including arrays, objects, DOM manipulation, conditionals, and
// local storage to persist the task data.
