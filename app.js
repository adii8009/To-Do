document.addEventListener("DOMContentLoaded", ()=>{
    const storedTasks = JSON.parse(localStorage.getItem('tasks'))

    if(storedTasks){
        storedTasks.forEach((tasks)=> task.push(tasks))
        updateTaskList();
        updateStats();
    }
})
let task = [];

const saveTask =()=>{
    localStorage.setItem('task',JSON.stringify(task))
}

const addTask = ()=>{
    const taskInput = document.getElementById("taskInput");
    const text = taskInput.value.trim();

    if(text){
        task.push({text: text, completed: false});
        updateTaskList();
        updateStats();
        saveTask();
    }

};

const toggleTaskComplete = (index)=>{
    task[index].completed = !task[index].completed;
    updateTaskList();
    updateStats();
    saveTask();
}

const deleteTask = (index) =>{
    task.splice(index,1);
    updateTaskList();
    updateStats();
    saveTask();
};

const editTask = (index) =>{
    const taskInput = document.getElementById('taskInput')
    taskInput.value = task[index].text
    task.splice(index,1);
    updateTaskList();
    updateStats();
    saveTask();
}

const updateStats = ()=>{
    const completeTask = task.filter(tasks=> tasks.completed).length
    const totalTasks = task.length
    const progress = (completeTask/totalTasks)*100
    const progressBar = document.getElementById('progress')

    progressBar.style.width = `${progress}%`
    document.getElementById('numbers').innerHTML = `${completeTask} / ${totalTasks}`

    if(task.length && completeTask === totalTasks){
        blast();
    }
}

const updateTaskList = ()=>{
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = "";

    task.forEach((tasks, index)=>{
        const listItem = document.createElement("li");

        listItem.innerHTML = `
        <div class="taskItem">
            <div class="tasks ${tasks.completed ? "completed" : ""}" >
                <input type="checkbox" class="checkbox" ${tasks.completed ? "checked" : ""}/>
                <p> ${tasks.text} </p>
                
            </div>
            <div class="icons">
                <img src="/4226577.png" onclick="editTask(${index})"/>
                <img src="/bin.png" onclick="deleteTask(${index})"></img>
            </div>
        </div>
        `;

        listItem.addEventListener('change',()=> toggleTaskComplete(index));
        taskList.append(listItem);
    });
}
document.getElementById("newTask").addEventListener("click", function(e){
    e.preventDefault()

    addTask();
})

const blast = () =>{
    const defaults = {
  spread: 360,
  ticks: 50,
  gravity: 0,
  decay: 0.94,
  startVelocity: 30,
  shapes: ["star"],
  colors: ["FFE400", "FFBD00", "E89400", "FFCA6C", "FDFFB8"],
};

function shoot() {
  confetti({
    ...defaults,
    particleCount: 40,
    scalar: 1.2,
    shapes: ["star"],
  });

  confetti({
    ...defaults,
    particleCount: 10,
    scalar: 0.75,
    shapes: ["circle"],
  });
}

setTimeout(shoot, 0);
setTimeout(shoot, 100);
setTimeout(shoot, 200);
}