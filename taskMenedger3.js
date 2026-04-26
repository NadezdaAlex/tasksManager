let tasks = [];
const completedTasks = [];
let compCount = 0;

function Task(
  title,
  description,
  isCompleted = false,
  createdDate,
  completedDate = null,
) {
  this.title = title;
  this.description = description;
  this.isCompleted = isCompleted;
  this.createdDate = createdDate ? new Date(createdDate) : new Date();
  this.completedDate = completedDate ? new Date(completedDate) : null;
}

function setTask(title, description, isCompleted, createdDate, completedDate) {
  const newTask = new Task(
    title,
    description,
    isCompleted,
    createdDate,
    completedDate,
  );
  tasks.push(newTask);
  console.log(`задача ${title} добавлена`);
  return tasks;
}

setTask(
  "Купить продукты",
  "Молоко, хлеб, яйца",
  true,
  "2026-04-01",
  "2026-4-23",
);
setTask("Cходить в зя", "Тонер, тушь, румяна");
setTask("Стир", "Черное", true, "2026-4-1", "2026-4-24");
setTask("Прочесть книгу", "Зеленая миля, 10 стр");
setTask("Прочесть книгу", "Сияние, 29 стр", true);

function getTasksDecription() {
  return (newArr = tasks.map((element) => element.description));
}

function getLongTasks(arr) {
  const newArr = arr.filter(
    (element) => element.title.length > 10 || element.description.length > 10,
  );
  return newArr;
}

//задача 3
function getTasksByDateRange(arr, startDate, endDate, isCompleted = false) {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : start;
  const newArr = [];
  const finalArr = arr.filter((element) => {
    const first = element.createdDate >= start && element.createdDate <= end;
    const second =
      element.completedDate >= start && element.completedDate <= end;

    return first || second;
  });

  for (let n of finalArr) {
    if (isCompleted && n.isCompleted) {
      newArr.push(n);
    }
    if (!isCompleted) {
      newArr.push(n);
    }
  }

  return newArr;
}
console.log(tasks.length);
//задача 4
function clearShortTasks() {
  const filtArr = tasks.filter((element) => element.title.length >= 5);
  tasks = filtArr;
  return tasks;
}

//задача 5
function setNewTitle(index, newTitle) {
  if (index >= 0 && tasks.length > index) {
    tasks[index].title = newTitle;
  }
  return tasks[index];
}

//задача 6
function completeTask(index) {
  if (index < 0 || index > tasks.length) {
    console.log("Неверный индекс задачи");
    return null;
  }

  tasks[index].isCompleted = true;
  tasks[index].completedDate = new Date();
  completedTasks.push(tasks[index]);
  compCount++;
  return completedTasks;
}
//задача 7
function showTasks() {
  tasks.forEach((element) => {
    console.log(`Название задачи ${element.title} 
    описание задачи ${element.description}
    завершена ${element.isCompleted}
    дата создания ${element.createdDate}  
    дата окончания ${element.completedDate}`);
  });
}

//console.log(getTasksDecription(tasks));
//console.log(getLongTasks(tasks));
//console.log(tasks);
//console.log(getTasksByDateRange(tasks, "2026-4-1", "2026-04-25", true));
//console.log(clearShortTasks());
//console.log(tasks.length);
//console.log(setNewTitle(0, "новая задача"));
//console.log(completeTask(2));
showTasks();
