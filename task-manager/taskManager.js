const fs = require('fs');
const path = require('path');

const TASKS_FILE = path.join(__dirname, 'tasks.json');

// Initialize tasks file if it doesn't exist
function initializeTasksFile() {
  if (!fs.existsSync(TASKS_FILE)) {
    fs.writeFileSync(TASKS_FILE, JSON.stringify([], null, 2));
  }
}

// Read all tasks from JSON file
function readTasks() {
  initializeTasksFile();
  const data = fs.readFileSync(TASKS_FILE, 'utf8');
  return JSON.parse(data);
}

// Write tasks to JSON file
function writeTasks(tasks) {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
}

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Add a new task
function addTask(title) {
  if (!title || title.trim() === '') {
    throw new Error('Task title cannot be empty');
  }

  const tasks = readTasks();
  const newTask = {
    id: generateId(),
    title: title.trim(),
    status: 'not-started',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  tasks.push(newTask);
  writeTasks(tasks);
  return newTask;
}

// Update task title
function updateTask(taskId, newTitle) {
  if (!newTitle || newTitle.trim() === '') {
    throw new Error('Task title cannot be empty');
  }

  const tasks = readTasks();
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    throw new Error(`Task with ID "${taskId}" not found`);
  }

  task.title = newTitle.trim();
  task.updatedAt = new Date().toISOString();
  writeTasks(tasks);
  return task;
}

// Delete a task
function deleteTask(taskId) {
  const tasks = readTasks();
  const initialLength = tasks.length;
  const filteredTasks = tasks.filter(t => t.id !== taskId);

  if (filteredTasks.length === initialLength) {
    throw new Error(`Task with ID "${taskId}" not found`);
  }

  writeTasks(filteredTasks);
  return { message: `Task "${taskId}" deleted successfully` };
}

// Mark task as in progress
function markInProgress(taskId) {
  const tasks = readTasks();
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    throw new Error(`Task with ID "${taskId}" not found`);
  }

  task.status = 'in-progress';
  task.updatedAt = new Date().toISOString();
  writeTasks(tasks);
  return task;
}

// Mark task as done
function markDone(taskId) {
  const tasks = readTasks();
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    throw new Error(`Task with ID "${taskId}" not found`);
  }

  task.status = 'done';
  task.updatedAt = new Date().toISOString();
  writeTasks(tasks);
  return task;
}

// List all tasks
function listAllTasks() {
  const tasks = readTasks();
  if (tasks.length === 0) {
    console.log('No tasks found.');
    return;
  }
  console.log('\n=== All Tasks ===');
  displayTasks(tasks);
}

// List done tasks
function listDoneTasks() {
  const tasks = readTasks();
  const doneTasks = tasks.filter(t => t.status === 'done');
  if (doneTasks.length === 0) {
    console.log('No completed tasks found.');
    return;
  }
  console.log('\n=== Done Tasks ===');
  displayTasks(doneTasks);
}

// List not done tasks
function listNotDoneTasks() {
  const tasks = readTasks();
  const notDoneTasks = tasks.filter(t => t.status !== 'done');
  if (notDoneTasks.length === 0) {
    console.log('No incomplete tasks found.');
    return;
  }
  console.log('\n=== Not Done Tasks ===');
  displayTasks(notDoneTasks);
}

// List in progress tasks
function listInProgressTasks() {
  const tasks = readTasks();
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress');
  if (inProgressTasks.length === 0) {
    console.log('No tasks in progress.');
    return;
  }
  console.log('\n=== In Progress Tasks ===');
  displayTasks(inProgressTasks);
}

// Display tasks in formatted table
function displayTasks(tasks) {
  const tableData = tasks.map(task => ({
    ID: task.id,
    Title: task.title,
    Status: task.status,
    'Created At': new Date(task.createdAt).toLocaleString(),
    'Updated At': new Date(task.updatedAt).toLocaleString()
  }));

  console.table(tableData);
}

module.exports = {
  addTask,
  updateTask,
  deleteTask,
  markInProgress,
  markDone,
  listAllTasks,
  listDoneTasks,
  listNotDoneTasks,
  listInProgressTasks,
  readTasks
};
