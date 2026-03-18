const tasks=[];
const completedTasks=[];


function Task(title, description){
    this.title = title;
    this.description = description;
    this.isCompleted = false;
    this.createdDate = new Date();
    this.completedDate = null;
}

function setTask(title, description){

    let newTask = new Task(title, description);
    tasks.push(newTask);
    console.log("задача добавлена");
    return tasks;
}


function showTask(){
  if(tasks.length<=0) return console.log("задачи отсутствует");
console.log("список задач")
  for (let i = 0; i<tasks.length; i++){
    
    const task = tasks[i];
    console.log(`${i}) название: ${task.title}
        описание: ${task.description}
        завершена: ${task.isCompleted}
        дата создания: ${task.createdDate.toLocaleString()}
        дата завершения: ${task.completedDate}\n`);
  }
}
let compCount = 0;
//Метод splice работает так: array.splice(индекс_начала, количество_элементов).
function completeTask(index){
 const compTask= tasks[index];
 if(compTask){
 compTask.isCompleted=true;
 compTask.completedDate = new Date();
completedTasks.push(compTask)?console.log("задача перемещенна в новый массив"): console.log("не получилось переместить");
compCount++;
//tasks.splice(index, 1);
return completedTasks;
} else{
    console.log("не вернай индекс задачи");
    return null;
}
}

setTask("Купить продукты","Молоко, хлеб, яйца");
setTask("Cходить в зя","Тонер, тушь, румяна");
setTask("Прочесть книгу","Зеленая миля, 10 стр");
setTask("Прочесть книгу","Сияние, 29 стр");

console.log(completeTask(3));



function deleteTask(index){
    const delTask = tasks[index];
    if (delTask.isCompleted===false){
    let answer = confirm(`Таска ${delTask.title} еще не выполнена, удалить?`)
    if(answer){
        tasks.splice(index,1)
        alert("таска удалена");
    } else {alert("не удаляем");}

    } else{
        tasks.splice(index,1);
        alert("задача удалена");
    }  
}

    
deleteTask(3);
showTask();

function clearTasks(){
    tasks.length = 0;
console.log("массив очищен");

}

clearTasks();
showTask();
