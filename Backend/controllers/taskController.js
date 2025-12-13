const Task = require('../models/Task');


exports.getTasks = async (req, res) => {
try {
const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
res.json(tasks);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


exports.createTask = async (req, res) => {
try {
const { title, description } = req.body;
const task = new Task({ user: req.user.id, title, description });
await task.save();
res.status(201).json(task);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


exports.updateTask = async (req, res) => {
try {
const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
if (!task) return res.status(404).json({ message: 'Task not found' });


const { title, description, completed } = req.body;
task.title = title ?? task.title;
task.description = description ?? task.description;
task.completed = completed ?? task.completed;
await task.save();
res.json(task);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


exports.deleteTask = async (req, res) => {
try {
const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
if (!task) return res.status(404).json({ message: 'Task not found' });
res.json({ message: 'Task deleted' });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};