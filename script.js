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
  if (title === "" || subteam === "" || assignee === "") {
    alert("Please fill in all fields.");
    return;
  }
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
  console.log(INITIAL_TASKS);
  for (let i = 0; i < INITIAL_TASKS.length; i++) {
    if(document.getElementById("task-"+INITIAL_TASKS[i].id)!==null){
      document.getElementById("task-"+INITIAL_TASKS[i].id).remove();
    }
  }
  for (let i = 0; i < INITIAL_TASKS.length; i++) {
    if(INITIAL_TASKS[i].status == "To-Do"){
      let temp=document.getElementById("todolist")
      let temp2=document.createElement("div")
      let temp3=document.createElement("button")
      let temp4=document.createElement("button")
      temp4.textContent="Delete"
      temp4.addEventListener("click", function(){
        document.getElementById("task-"+INITIAL_TASKS[i].id).remove();
        INITIAL_TASKS.splice(i, 1);
        update();
      })
      temp3.textContent="Start"
      temp3.addEventListener("click", function(){
        INITIAL_TASKS[i].status = "In-Progress";
        update();
      })
      temp.append(temp2);
      temp2.id = "task-" + INITIAL_TASKS[i].id;
      temp2.textContent = INITIAL_TASKS[i].title + " - " + INITIAL_TASKS[i].subteam + " - " + INITIAL_TASKS[i].assignee;
      temp2.append(temp3);
      temp2.append(temp4);
    }else if(INITIAL_TASKS[i].status == "In-Progress"){
      let temp=document.getElementById("in-progresslist")
      let temp2=document.createElement("div")
      let temp3=document.createElement("button")
      let temp4=document.createElement("button")
      temp3.textContent="Mark as Completed"
      temp3.addEventListener("click", function(){
        INITIAL_TASKS[i].status = "Completed";
        update();
      })
      temp4.textContent="Delete"
      temp4.addEventListener("click", function(){
        document.getElementById("task-"+INITIAL_TASKS[i].id).remove();
        INITIAL_TASKS.splice(i, 1);
        update();
      })
      temp.append(temp2);
      temp2.id = "task-" + INITIAL_TASKS[i].id;
      temp2.textContent = INITIAL_TASKS[i].title + " - " + INITIAL_TASKS[i].subteam + " - " + INITIAL_TASKS[i].assignee;
      temp2.append(temp3);
      temp2.append(temp4);
    }else if(INITIAL_TASKS[i].status == "Completed"){
      let temp=document.getElementById("completedlist")
      let temp2=document.createElement("div")
      let temp3=document.createElement("button")
      temp3.textContent="Delete"
      temp3.addEventListener("click", function(){
        document.getElementById("task-"+INITIAL_TASKS[i].id).remove();
        INITIAL_TASKS.splice(i, 1);
        update();
      })
      temp.append(temp2);
      temp2.id = "task-" + INITIAL_TASKS[i].id;
      temp2.textContent = INITIAL_TASKS[i].title + " - " + INITIAL_TASKS[i].subteam + " - " + INITIAL_TASKS[i].assignee;
      temp2.append(temp3);
    }
  }
}