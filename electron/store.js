const fs = require('fs');
const path = require('path');
const { app } = require('electron');

function getDataPath() {
  const userDataPath = app.getPath('userData');
  return path.join(userDataPath, 'tasks.json');
}

function loadTasks() {
  const filePath = getDataPath();
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(data);
      return parsed.tasks || [];
    }
  } catch (err) {
    console.error('Failed to load tasks:', err);
  }
  return [];
}

function saveTasks(tasks) {
  const filePath = getDataPath();
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify({ tasks }, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save tasks:', err);
  }
}

module.exports = { loadTasks, saveTasks };
