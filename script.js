addEventListener("DOMContentLoaded", function() {
update();
});
const INITIAL_TASKS = [
  { id: 1, title: "Mount intake roller brackets", subteam: "Build", assignee: "Maya", status: "To-Do" },
  { id: 2, title: "Tune PID drive straight routine", subteam: "Coding", assignee: "Colin", status: "In-Progress" },
  { id: 3, title: "Create portfolio framework on Canva", subteam: "Portfolio", assignee: "Noah", status: "Completed" }
];
function addTask() {
  let title = document.getElementById("task-title").value;
  let subteam = document.getElementById("task-subteam").value;
  let assignee = document.getElementById("task-assignee").value;
  const newTask = {
    id: INITIAL_TASKS.length + 1,
    title: title,
    subteam: subteam,
    assignee: assignee,
    status: "To-Do"
  };
  INITIAL_TASKS.push(newTask);
  update();
}
function update(){
  for (let i = 0; i < INITIAL_TASKS.length; i++) {
    if(document.getElementById("task-"+INITIAL_TASKS[i].id)!==null){
      document.getElementById("task-"+INITIAL_TASKS[i].id).remove();
    }
  }
  for (let i = 0; i < INITIAL_TASKS.length; i++) {
    if(INITIAL_TASKS[i].status == "To-Do"){
      let temp=document.getElementById("todolist")
      let temp2=document.createElement("div")
      temp.append(temp2);
      temp2.id = "task-" + INITIAL_TASKS[i].id;
      temp2.textContent = INITIAL_TASKS[i].title + " - " + INITIAL_TASKS[i].subteam + " - " + INITIAL_TASKS[i].assignee;
    }else if(INITIAL_TASKS[i].status == "In-Progress"){
      let temp=document.getElementById("in-progresslist")
      let temp2=document.createElement("div")
      temp.append(temp2);
      temp2.id = "task-" + INITIAL_TASKS[i].id;
      temp2.textContent = INITIAL_TASKS[i].title + " - " + INITIAL_TASKS[i].subteam + " - " + INITIAL_TASKS[i].assignee;
    }else if(INITIAL_TASKS[i].status == "Completed"){
      let temp=document.getElementById("completedlist")
      let temp2=document.createElement("div")
      temp.append(temp2);
      temp2.id = "task-" + INITIAL_TASKS[i].id;
      temp2.textContent = INITIAL_TASKS[i].title + " - " + INITIAL_TASKS[i].subteam + " - " + INITIAL_TASKS[i].assignee;
    }
  }
}