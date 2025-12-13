const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const taskController = require('../controllers/taskController');
const { validateTask } = require('../middleware/validation');

// Protected routes
router.get('/', auth, taskController.getTasks);
router.post('/', auth, validateTask, taskController.createTask);
router.put('/:id', auth, validateTask, taskController.updateTask);
router.delete('/:id', auth, taskController.deleteTask);


module.exports = router;