document.addEventListener('DOMContentLoaded', function() {
let tasks = JSON.parse(localStorage.getItem('dailyTasks')) || [];
let currentPriority = 'medium';
let currentFilter = 'all';
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const priorityBtns = document.querySelectorAll('.priority-btn');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompleted');
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const remainingTasksEl = document.getElementById('remainingTasks');
const progressFill = document.getElementById('progressFill');
const progressPercent = document.getElementById('progressPercent');
if (tasks.length === 0) {
tasks = [
{
id: 1,
text: 'Scroll Fesnuk',
completed: false,
priority: 'high',
date: 'Today'
},
{
id: 2,
text: 'Nge game',
completed: true,
priority: 'medium',
date: 'Today'
},
{
id: 3,
text: 'Coding',
completed: false,
priority: 'low',
date: 'Tomorrow'
}
];
saveTasks();
}
initApp();
function initApp() {
renderTasks();
updateStats();
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
if (e.key === 'Enter') addTask();
});
priorityBtns.forEach(btn => {
btn.addEventListener('click', function() {
priorityBtns.forEach(b => b.classList.remove('active'));
this.classList.add('active');
currentPriority = this.dataset.priority;
});
});
filterBtns.forEach(btn => {
btn.addEventListener('click', function() {
filterBtns.forEach(b => b.classList.remove('active'));
this.classList.add('active');
currentFilter = this.dataset.filter;
renderTasks();
});
});
clearCompletedBtn.addEventListener('click', clearCompleted);
}
function addTask() {
const text = taskInput.value.trim();
if (!text) return;
const task = {
id: Date.now(),
text: text,
completed: false,
priority: currentPriority,
date: getDateLabel()
};
tasks.unshift(task);
saveTasks();
renderTasks();
updateStats();
taskInput.value = '';
taskInput.focus();
}
function toggleTask(id) {
const task = tasks.find(t => t.id === id);
if (task) {
task.completed = !task.completed;
saveTasks();
renderTasks();
updateStats();
}
}
function deleteTask(id) {
tasks = tasks.filter(t => t.id !== id);
saveTasks();
renderTasks();
updateStats();
}
function clearCompleted() {
tasks = tasks.filter(t => !t.completed);
saveTasks();
renderTasks();
updateStats();
}
function getFilteredTasks() {
if (currentFilter === 'active') {
return tasks.filter(t => !t.completed);
} else if (currentFilter === 'completed') {
return tasks.filter(t => t.completed);
}
return tasks;
}
function renderTasks() {
const filteredTasks = getFilteredTasks();
if (filteredTasks.length === 0) {
emptyState.style.display = 'block';
taskList.innerHTML = '';
taskList.appendChild(emptyState);
return;
}
emptyState.style.display = 'none';
taskList.innerHTML = '';
filteredTasks.forEach(task => {
let priorityLabel = '';
if (task.priority === 'high') priorityLabel = 'Penting Banget';
else if (task.priority === 'medium') priorityLabel = 'Ga terlalu Penting';
else if (task.priority === 'low') priorityLabel = 'Ga penting';
const taskEl = document.createElement('div');
taskEl.className = `task-item fade-in ${task.completed ? 'completed' : ''}`;
taskEl.innerHTML = `
<div class="task-checkbox ${task.completed ? 'checked' : ''}" data-id="${task.id}"></div>
<div class="task-content">
<div class="task-text">${task.text}</div>
<div class="task-meta">
<span class="task-priority priority-${task.priority}">${priorityLabel}</span>
<span class="task-date">${task.date}</span>
</div>
</div>
<div class="task-actions">
<button class="task-btn delete-btn" data-id="${task.id}">
<i class="fas fa-trash"></i>
</button>
</div>
`;
taskList.appendChild(taskEl);
});
document.querySelectorAll('.task-checkbox').forEach(checkbox => {
checkbox.addEventListener('click', function() {
const id = parseInt(this.dataset.id);
toggleTask(id);
});
});
document.querySelectorAll('.delete-btn').forEach(btn => {
btn.addEventListener('click', function() {
const id = parseInt(this.dataset.id);
deleteTask(id);
});
});
}
function updateStats() {
const total = tasks.length;
const completed = tasks.filter(t => t.completed).length;
const active = total - completed;
const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
totalTasksEl.textContent = total;
completedTasksEl.textContent = completed;
remainingTasksEl.textContent = `${active} task${active !== 1 ? 's' : ''} left`;
progressFill.style.width = `${percent}%`;
progressPercent.textContent = `${percent}%`;
}
function saveTasks() {
localStorage.setItem('dailyTasks', JSON.stringify(tasks));
}
function getDateLabel() {
const now = new Date();
const hours = now.getHours();
if (hours < 12) return 'Today';
if (hours < 18) return 'Today';
return 'Tomorrow';
}
});
