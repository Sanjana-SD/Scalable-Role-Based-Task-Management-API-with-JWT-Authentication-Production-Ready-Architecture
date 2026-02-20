const prisma = require('../models');
const { sendSuccess, sendError } = require('../utils/response');

const createTask = async (req, res, next) => {
    try {
        const { title, description, status } = req.body;
        const task = await prisma.task.create({
            data: {
                title,
                description,
                status: status || 'pending',
                userId: req.user.userId
            }
        });
        sendSuccess(res, task, 'Task created successfully', 201);
    } catch (error) {
        next(error);
    }
};

const getTasks = async (req, res, next) => {
    try {
        let tasks;
        if (req.user.role === 'admin') {
            tasks = await prisma.task.findMany({
                include: { user: { select: { name: true, email: true } } }
            });
        } else {
            tasks = await prisma.task.findMany({
                where: { userId: req.user.userId }
            });
        }
        sendSuccess(res, tasks, 'Tasks retrieved successfully');
    } catch (error) {
        next(error);
    }
};

const getTaskById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const task = await prisma.task.findUnique({
            where: { id: parseInt(id) }
        });

        if (!task) {
            return sendError(res, 'Task not found', 404);
        }

        if (req.user.role !== 'admin' && task.userId !== req.user.userId) {
            return sendError(res, 'Access denied', 403);
        }

        sendSuccess(res, task, 'Task retrieved successfully');
    } catch (error) {
        next(error);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, description, status } = req.body;

        const existingTask = await prisma.task.findUnique({
            where: { id: parseInt(id) }
        });

        if (!existingTask) {
            return sendError(res, 'Task not found', 404);
        }

        if (req.user.role !== 'admin' && existingTask.userId !== req.user.userId) {
            return sendError(res, 'Access denied', 403);
        }

        const task = await prisma.task.update({
            where: { id: parseInt(id) },
            data: { title, description, status }
        });

        sendSuccess(res, task, 'Task updated successfully');
    } catch (error) {
        next(error);
    }
};

const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const existingTask = await prisma.task.findUnique({
            where: { id: parseInt(id) }
        });

        if (!existingTask) {
            return res.status(404).json({ message: 'Task not found' });
        }

        if (req.user.role !== 'admin' && existingTask.userId !== req.user.userId) {
            return res.status(403).json({ message: 'Access denied' });
        }

        await prisma.task.delete({
            where: { id: parseInt(id) }
        });

        sendSuccess(res, null, 'Task deleted successfully');
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
