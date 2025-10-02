const form = document.getElementById('todo-form');
const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');

let tasks = [];

form.addEventListener('submit', function(e) {
  e.preventDefault();
  addTask(taskInput.value, dateInput.value);
  form.reset();
});

function addTask(text, datetime) {
  const task = {
    id: Date.now(),
    text,
    datetime,
    completed: false
  };
  tasks.push(task);
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');

    const info = document.createElement('span');
    info.className = 'task-info';
    info.textContent = task.text;

    const time = document.createElement('span');
    time.className = 'task-time';
    time.textContent = (new Date(task.datetime)).toLocaleString();

    const completeBtn = document.createElement('button');
    completeBtn.textContent = task.completed ? 'Undo' : 'Done';
    completeBtn.onclick = () => toggleComplete(task.id);

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => editTask(task.id);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => deleteTask(task.id);

    li.appendChild(info);
    li.appendChild(time);
    li.appendChild(completeBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

function toggleComplete(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newText = prompt('Edit task:', task.text);
  const newDate = prompt('Edit date & time (yyyy-mm-ddThh:mm):', task.datetime);
  if (newText !== null && newText.trim() !== '' && newDate !== null && newDate.trim() !== '') {
    task.text = newText;
    task.datetime = newDate;
    renderTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}