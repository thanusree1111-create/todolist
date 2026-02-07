let taskInput =  document.getElementById("taskInput");
let addTaskBtn =  document.getElementById("addtask_button");
let taskList =  document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);

function addTask(){
    let taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please Enter a Task");
        return;
    }

    let li = document.createElement("li");
    li.className = "task";

    let span = document.createElement("span");
    span.innerText = taskText;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";

    span.addEventListener("click", ()=>{
        li.classList.toggle("completed");
    });

    deleteBtn.addEventListener("click", ()=>{
        taskList.removeChild(li);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
}