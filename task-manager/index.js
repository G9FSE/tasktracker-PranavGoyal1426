#!/usr/bin/env node

const taskManager = require('./taskManager');

function showHelp() {
  console.log(`
Task Manager CLI - Command Line Task Management Tool

Usage: node index.js <command> [arguments]

Commands:
  add <title>              Add a new task
                          Example: node index.js add "Buy groceries"

  update <id> <title>      Update a task title
                          Example: node index.js update abc123 "New title"

  delete <id>              Delete a task
                          Example: node index.js delete abc123

  in-progress <id>         Mark a task as in progress
                          Example: node index.js in-progress abc123

  done <id>                Mark a task as done
                          Example: node index.js done abc123

  list                     List all tasks

  list-done                List all done tasks

  list-not-done            List all not done tasks

  list-in-progress         List all in progress tasks

  help                     Show this help message
`);
}

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === 'help' || args[0] === '--help' || args[0] === '-h') {
    showHelp();
    return;
  }

  const command = args[0];

  try {
    switch (command) {
      case 'add':
        if (!args[1]) {
          throw new Error('Please provide a task title');
        }
        const newTask = taskManager.addTask(args.slice(1).join(' '));
        console.log('\n✓ Task added successfully!');
        console.log(`  ID: ${newTask.id}`);
        console.log(`  Title: ${newTask.title}`);
        console.log(`  Status: ${newTask.status}`);
        break;

      case 'update':
        if (!args[1]) {
          throw new Error('Please provide a task ID');
        }
        if (!args[2]) {
          throw new Error('Please provide a new task title');
        }
        const taskId = args[1];
        const newTitle = args.slice(2).join(' ');
        const updatedTask = taskManager.updateTask(taskId, newTitle);
        console.log('\n✓ Task updated successfully!');
        console.log(`  ID: ${updatedTask.id}`);
        console.log(`  Title: ${updatedTask.title}`);
        console.log(`  Status: ${updatedTask.status}`);
        break;

      case 'delete':
        if (!args[1]) {
          throw new Error('Please provide a task ID');
        }
        taskManager.deleteTask(args[1]);
        console.log(`\n✓ Task deleted successfully!`);
        break;

      case 'in-progress':
        if (!args[1]) {
          throw new Error('Please provide a task ID');
        }
        const progressTask = taskManager.markInProgress(args[1]);
        console.log('\n✓ Task marked as in progress!');
        console.log(`  ID: ${progressTask.id}`);
        console.log(`  Title: ${progressTask.title}`);
        console.log(`  Status: ${progressTask.status}`);
        break;

      case 'done':
        if (!args[1]) {
          throw new Error('Please provide a task ID');
        }
        const doneTask = taskManager.markDone(args[1]);
        console.log('\n✓ Task marked as done!');
        console.log(`  ID: ${doneTask.id}`);
        console.log(`  Title: ${doneTask.title}`);
        console.log(`  Status: ${doneTask.status}`);
        break;

      case 'list':
        taskManager.listAllTasks();
        break;

      case 'list-done':
        taskManager.listDoneTasks();
        break;

      case 'list-not-done':
        taskManager.listNotDoneTasks();
        break;

      case 'list-in-progress':
        taskManager.listInProgressTasks();
        break;

      default:
        console.error(`\n✗ Unknown command: "${command}"`);
        console.log('Use "node index.js help" to see available commands.');
        process.exit(1);
    }
  } catch (error) {
    console.error(`\n✗ Error: ${error.message}`);
    process.exit(1);
  }
}

main();
