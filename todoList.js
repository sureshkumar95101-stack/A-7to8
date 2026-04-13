
let isEditEnabled = false;
let todoList = [];
let editData = '';

var close = document.getElementsByClassName("close");
var edit = document.getElementsByClassName("edit");
var taskIndex = -1;

function enableButton(value, buttonId){
  const btn = document.getElementById(buttonId);
  if(value == true)
  {
    btn.disabled = false;    
    btn.hidden = false;   
  }else{
    btn.disabled = true;
    btn.hidden = true;
  }
}


//Add New Data to todoListaddNewData
function addNewData(datetxt, detailtxt, prioritytxt, statustxt){

    const newTask = {
        date: datetxt,
        detail: detailtxt,
        priority: prioritytxt,
        status: statustxt,
        nodeId: taskIndex++
    };   
    todoList.push(newTask);    
   
    return newTask;

}


// Add a "checked" symbol when clicking on a list item
var list = document.getElementById('allTask');

list.addEventListener('click', function(ev) {
    if (ev.target.tagName === 'LI') {    
      const nodeId = ev.target.querySelector('#nodeId').textContent
      statusChange(nodeId);
      ev.target.classList.toggle('checked');
  }
}, false);

// Change status when selected
function statusChange(nodeId){  
  const arrayIndex = todoList.findIndex(x=> x.nodeId == nodeId); 
  todoList[arrayIndex].status = todoList[arrayIndex].status == true ? false : true;
}

// remove task when deleted
function removeTask(nodeId){  
  let newArray = todoList.filter(x=> x.nodeId != nodeId); 
  todoList = newArray;
}

// load task for edit
function loadTask(nodeId){  
  let data = todoList.find(x=> x.nodeId == nodeId); 
  const taskDate = document.getElementById('new-task-date');
  const taskDetail = document.getElementById('new-task-detail');
  const taskPriority = document.getElementById('optPriority');

  taskDate.value = data.date;
  taskDetail.value = data.detail;
  taskPriority.value = data.priority;

  enableButton(true, 'btnEdit');
  enableButton(true, 'btnCancel');
  enableButton(false, 'btnAdd');

  editData = data;

}

//Called intially to add dummy data
function updateAllTodolist(){
const liNode = document.querySelectorAll('#alldata')
  liNode.forEach(node => {
        document.getElementById('allTask').removeChild(node);    })
 

      todoList.forEach(data => {
      newElement(data, "allTask", "alldata");
    })
}

//Called when active tab is clicked
function updateActiveTodolist(){

  const liNode = document.querySelectorAll('#activedata')
  liNode.forEach(node => {
        document.getElementById('activeTask').removeChild(node);
    })
 
  const activeTodo = todoList.filter(data => data.status == false);
      activeTodo.forEach(data => {
      newElement(data, "activeTask", "activedata");
    })
}

//Called when completed tab is clicked
function updateCompletedTodolist(){

  const liNode = document.querySelectorAll('#completedData')
  liNode.forEach(node => {
        document.getElementById('completedTask').removeChild(node);
    })
 
  const activeTodo = todoList.filter(data => data.status == true);
      activeTodo.forEach(data => {
      newElement(data, "completedTask", "completedData");
    })
}




// Add New elements when new task is added 
function newElement(data, node, nodeType) {  

  var li = document.createElement("li");
  li.id = nodeType;

  var span = document.createElement("SPAN");
  var inputDate = data.date;
  var t1 = document.createTextNode(inputDate);
  span.id = "date";
  span.className = "date";
  span.appendChild(t1);
  li.appendChild(span);

   var span = document.createElement("SPAN");
  var inputPriority = data.priority;
  var t3 = document.createTextNode(inputPriority);
  span.id = "priority";
  if(inputPriority == 'high'){
     span.className = "highPriority";
  } else if(inputPriority == 'low'){
     span.className = "lowPriority";
  } else {
    span.className = "mediumPriority";
  }
  
  span.appendChild(t3);
  li.appendChild(span);

  var span = document.createElement("SPAN");
  var inputValue = data.detail;
  var t2 = document.createTextNode(inputValue);
  span.appendChild(t2);
  span.className = 'detail';
  li.appendChild(span);  
  document.getElementById(node).appendChild(li);

  var span = document.createElement("SPAN");
  var inputNode = data.nodeId;
  var t4 = document.createTextNode(inputNode);
  span.id = "nodeId";
  span.className = "node";
  span.appendChild(t4);
  li.appendChild(span);

  
  var span = document.createElement("SPAN");
  var txtedit = document.createTextNode("\u270E");
  span.className = "edit"; 
  span.appendChild(txtedit);
  li.appendChild(span);
  
  //triggred when edit is clicked
  for (let i = 0; i < edit.length; i++) {
    edit[i].onclick = function() {     
      var div = this.parentElement;
      const nodeId = div.querySelector('#nodeId').textContent
      loadTask(nodeId);      
    }
  }

  var span = document.createElement("SPAN");
  var txt = document.createTextNode("\u00D7");
  span.className = "close"; 
  span.appendChild(txt);
  li.appendChild(span);

  //triggred when delete is clicked
  for (let i = 0; i < close.length; i++) {
    close[i].onclick = function() {
      if(confirm('Do you want to delete') == true){
      var div = this.parentElement;
      const nodeId = div.querySelector('#nodeId').textContent
      removeTask(nodeId);
      div.style.display = "none";
      }
    }
  }
}

//Called when New task is added
function addNewTask(){
  const taskDate = document.getElementById('new-task-date');
  const taskDetail = document.getElementById('new-task-detail');
  const taskPriority = document.getElementById('optPriority');

  if(taskDate.value != '' &&  taskDetail.value != '' && taskPriority.value != '')
  {
    
    const newData = addNewData(taskDate.value, taskDetail.value, taskPriority.value, false);
    newElement(newData, "allTask", "alldata");
    taskDate.value = '';
    taskDetail.value = '';
    taskPriority.value = '';
  }
  else{
    alert('Enter All Value');
  }
}

function cancel(){
  const taskDate = document.getElementById('new-task-date');
  const taskDetail = document.getElementById('new-task-detail');
  const taskPriority = document.getElementById('optPriority');
  taskDate.value = '';
  taskDetail.value = '';
  taskPriority.value = '';
 enableButton(isEditEnabled, 'btnEdit');
 enableButton(isEditEnabled, 'btnCancel');
 enableButton(true, 'btnAdd');

}

function editTask(){
  if(editData != '')
  {
    const arrayIndex = todoList.findIndex(x=> x.nodeId == editData.nodeId); 

   const taskDate = document.getElementById('new-task-date');
   const taskDetail = document.getElementById('new-task-detail');
   const taskPriority = document.getElementById('optPriority');
  
   if(taskDate.value != '' &&  taskDetail.value != '' && taskPriority.value != '')
  {
    todoList[arrayIndex].date = taskDate.value;
    todoList[arrayIndex].detail = taskDetail.value;
    todoList[arrayIndex].priority = taskPriority.value;
  }
   updateAllTodolist();
   updateActiveTodolist();
   updateCompletedTodolist();
   taskDate.value = '';
  taskDetail.value = '';
  taskPriority.value = '';
 enableButton(isEditEnabled, 'btnEdit');
 enableButton(isEditEnabled, 'btnCancel');
 enableButton(true, 'btnAdd');
  }

}

//adding dummy data
function addDummyData(){
   
    addNewData('2026-01-12', 'Car Booking' , 'medium', false);   
    addNewData('2026-01-26', 'Bike Booking' , 'high', false);   
    addNewData('2026-02-23', 'Iphone' , 'low', false);
    updateAllTodolist();
}

addDummyData();
enableButton(isEditEnabled, 'btnEdit');
enableButton(isEditEnabled, 'btnCancel');

