"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const client_1 = require("@prisma/client");
dotenv_1.default.config();
const app = (0, express_1.default)();
const prisma = new client_1.PrismaClient();
const PORT = process.env.PORT || 3001;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Todo API is running' });
});
// GET /tasks - Get all tasks
app.get('/tasks', async (req, res) => {
    try {
        const tasks = await prisma.task.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(tasks);
    }
    catch (error) {
        console.error('Error fetching tasks:', error);
        res.status(500).json({ error: 'Failed to fetch tasks' });
    }
});
// POST /tasks - Create a new task
app.post('/tasks', async (req, res) => {
    try {
        const { title, color = 'blue' } = req.body;
        if (!title || title.trim() === '') {
            return res.status(400).json({ error: 'Title is required' });
        }
        const task = await prisma.task.create({
            data: {
                title: title.trim(),
                color,
                completed: false
            }
        });
        res.status(201).json(task);
    }
    catch (error) {
        console.error('Error creating task:', error);
        res.status(500).json({ error: 'Failed to create task' });
    }
});
// PUT /tasks/:id - Update a task
app.put('/tasks/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, color, completed } = req.body;
        const taskId = parseInt(id);
        if (isNaN(taskId)) {
            return res.status(400).json({ error: 'Invalid task ID' });
        }
        const updateData = {};
        if (title !== undefined)
            updateData.title = title.trim();
        if (color !== undefined)
            updateData.color = color;
        if (completed !== undefined)
            updateData.completed = completed;
        const task = await prisma.task.update({
            where: { id: taskId },
            data: updateData
        });
        res.json(task);
    }
    catch (error) {
        console.error('Error updating task:', error);
        if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
            res.status(404).json({ error: 'Task not found' });
        }
        else {
            res.status(500).json({ error: 'Failed to update task' });
        }
    }
});
// DELETE /tasks/:id - Delete a task
app.delete('/tasks/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const taskId = parseInt(id);
        if (isNaN(taskId)) {
            return res.status(400).json({ error: 'Invalid task ID' });
        }
        await prisma.task.delete({
            where: { id: taskId }
        });
        res.status(204).send();
    }
    catch (error) {
        console.error('Error deleting task:', error);
        if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
            res.status(404).json({ error: 'Task not found' });
        }
        else {
            res.status(500).json({ error: 'Failed to delete task' });
        }
    }
});
// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
// Graceful shutdown
process.on('SIGINT', async () => {
    await prisma.$disconnect();
    process.exit(0);
});
//# sourceMappingURL=index.js.map