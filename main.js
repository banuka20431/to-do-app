const taskInput = document.getElementById("input");
const taskSubmitBtn = document.getElementById("submit-task-btn");
const taskList = document.getElementById("task-list");
const taskListContainer = document.getElementById("task-list-container");

let tasks = new Map();
const LOCAL_STORAGE_KEY = 'ToDoAppTasks';

toggleTaskListVisibility();

taskSubmitBtn.addEventListener("click", getInput);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getInput();
  }
});

taskList.addEventListener("click", (event) => {
  let selectedBtn = event.target.closest(".close-task-btn");
  if (!selectedBtn) return;
  const clickedChild = selectedBtn.closest("li");
  let clickedChildId = clickedChild.dataset.id;
  tasks.delete(clickedChildId);
  clickedChild.remove();
  toggleTaskListVisibility();
});

function getInput() {
  let task = taskInput.value.trim();
  if (task.length != 0) {
    addTask(task);
  }
  taskInput.focus();
}

function addTask(task) {
 let id = crypto.randomUUID();

 const fragment = document.createDocumentFragment();

  const taskHtml = `
  <li data-id="${id}">
    <label>${task}</label>
    <button class="close-task-btn">Ⅹ</button>
  </li>
  `;
  
  let tempDiv = document.createElement("div");
  tempDiv.innerHTML = taskHtml.trim();
  fragment.appendChild(tempDiv);
  
  taskList.appendChild(fragment);
  
  tasks.set(id, task);
  taskInput.value = "";
  toggleTaskListVisibility();
}

function toggleTaskListVisibility() {
  taskListContainer.classList.toggle("hide", tasks.size == 0);
  taskListContainer.classList.toggle("show", tasks.size != 0);
}


const saveTasks = (tasks) => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
};

const getTasks = () => {
  let savedTasks = localStorage.getItem(LOCAL_STORAGE_KEY);

  return saveTasks? JSON.parse(saveTasks) : [];
}