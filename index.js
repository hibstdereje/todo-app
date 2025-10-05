const form = document.getElementById("input");
const body = document.querySelector("tbody");


document.addEventListener("DOMContentLoaded", loadTasks);

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const num = document.getElementById("num").value;
    const task = document.getElementById("task").value;
    const date = document.getElementById("due-date").value;
    const status = document.getElementById("status").value;

    const taskObj = { num, task, date, status };

    addTaskToTable(taskObj);
    saveTask(taskObj);

    form.reset(); 
});

e
function addTaskToTable(taskObj) {
    const row = document.createElement("tr");

    const numData = document.createElement("td");
    const taskData = document.createElement("td");
    const dueDateData = document.createElement("td");
    const statusData = document.createElement("td");
    const actions = document.createElement("td");

    numData.textContent = taskObj.num;
    taskData.textContent = taskObj.task;
    dueDateData.textContent = taskObj.date;
    statusData.textContent = taskObj.status;

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.classList.add("doneBtn");

    doneBtn.addEventListener("click", function() {
        row.remove();
        removeTask(taskObj);
    });

    actions.appendChild(doneBtn);

    row.appendChild(numData);
    row.appendChild(taskData);
    row.appendChild(dueDateData);
    row.appendChild(statusData);
    row.appendChild(actions);

    body.appendChild(row);
}

function saveTask(taskObj) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(taskObj);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => addTaskToTable(task));
}

function removeTask(taskObj) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(
        t => !(t.num === taskObj.num && t.task === taskObj.task && t.date === taskObj.date)
    );
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
