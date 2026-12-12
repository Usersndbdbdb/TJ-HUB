// let addNote = document.getElementById('addNote');
// console.log(addNote);

function addTask(text) {
  taskList = document.getElementsByClassName("taskList");

  ScriptElement = document.createElement("p");
  ScriptElement.innerText = text;

  return taskList[0].appendChild(ScriptElement);
}
// addTask("task 4");

var numTask = 1;
var Required = 6;


